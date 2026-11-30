import { randomUUID } from "node:crypto";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { authError, requireUser } from "@/lib/auth";
import { getR2, publicR2Url, r2Bucket } from "@/lib/r2";

export const runtime = "nodejs";

const IMAGE_MAX = 20 * 1024 * 1024;
const VIDEO_MAX = 200 * 1024 * 1024;
const imageTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);
const videoTypes = new Set(["video/mp4", "video/webm", "video/quicktime"]);
const extensions: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "video/mp4": "mp4",
  "video/webm": "webm",
  "video/quicktime": "mov",
};

export async function POST(request: Request) {
  try {
    const user = await requireUser(request);
    const body = (await request.json()) as { contentType?: string; size?: number };
    const contentType = body.contentType || "";
    const size = Number(body.size);
    const mediaType = imageTypes.has(contentType) ? "image" : videoTypes.has(contentType) ? "video" : null;
    const limit = mediaType === "image" ? IMAGE_MAX : VIDEO_MAX;

    if (!mediaType || !Number.isFinite(size) || size <= 0 || size > limit) {
      return Response.json({ error: "Unsupported file type or file size." }, { status: 400 });
    }

    const key = `posts/${user.uid}/${new Date().getUTCFullYear()}/${randomUUID()}.${extensions[contentType]}`;
    const command = new PutObjectCommand({
      Bucket: r2Bucket(),
      Key: key,
      ContentType: contentType,
      CacheControl: "public, max-age=31536000, immutable",
    });
    const uploadUrl = await getSignedUrl(getR2(), command, { expiresIn: 10 * 60 });

    return Response.json({ uploadUrl, key, publicUrl: publicR2Url(key), mediaType });
  } catch (error) {
    return authError(error);
  }
}

