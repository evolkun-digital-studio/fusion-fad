import { HeadObjectCommand } from "@aws-sdk/client-s3";
import { ObjectId } from "mongodb";
import { authError, requireUser } from "@/lib/auth";
import { getDatabase } from "@/lib/mongodb";
import { getR2, publicR2Url, r2Bucket } from "@/lib/r2";
import { cleanText, isSellerType, safeLink } from "@/lib/validators";
import type { Pin } from "@/lib/data";

export const runtime = "nodejs";

type PostDocument = Omit<Pin, "id" | "createdAt" | "local"> & {
  _id: ObjectId;
  authorUid: string;
  objectKey: string;
  createdAt: Date;
};

const serialize = (post: PostDocument): Pin => ({
  id: post._id.toHexString(),
  src: post.src,
  ratio: post.ratio,
  title: post.title,
  handle: post.handle,
  sellerName: post.sellerName,
  type: post.type,
  link: post.link,
  mediaType: post.mediaType || "image",
  createdAt: post.createdAt.getTime(),
  local: true,
});

export async function GET() {
  try {
    const db = await getDatabase();
    const posts = await db.collection<PostDocument>("posts").find().sort({ createdAt: -1 }).limit(150).toArray();
    return Response.json({ posts: posts.map(serialize) }, { headers: { "Cache-Control": "public, s-maxage=30, stale-while-revalidate=120" } });
  } catch (error) {
    console.error(error);
    return Response.json({ posts: [] });
  }
}

export async function POST(request: Request) {
  try {
    const token = await requireUser(request);
    const body = (await request.json()) as Record<string, unknown>;
    const objectKey = cleanText(body.objectKey, 300);
    const title = cleanText(body.title, 80);
    const ratio = cleanText(body.ratio, 20);
    const link = safeLink(body.link);
    const mediaType = body.mediaType === "video" ? "video" : body.mediaType === "image" ? "image" : null;

    if (!objectKey.startsWith(`posts/${token.uid}/`) || !title || !/^\d+(?:\.\d+)?:\d+(?:\.\d+)?$/.test(ratio) || !mediaType || !isSellerType(body.type) || link === null) {
      return Response.json({ error: "The post details are invalid." }, { status: 400 });
    }

    const db = await getDatabase();
    const profile = await db.collection("users").findOne<{ handle: string; name: string }>({ uid: token.uid });
    if (!profile) return Response.json({ error: "Finish setting up your profile first." }, { status: 409 });

    try {
      await getR2().send(new HeadObjectCommand({ Bucket: r2Bucket(), Key: objectKey }));
    } catch {
      return Response.json({ error: "The upload could not be verified." }, { status: 400 });
    }

    const document = {
      authorUid: token.uid,
      objectKey,
      src: publicR2Url(objectKey),
      mediaType,
      ratio,
      title,
      handle: profile.handle,
      sellerName: profile.name,
      type: body.type,
      link,
      createdAt: new Date(),
    };
    const result = await db.collection("posts").insertOne(document);
    return Response.json({ post: serialize({ ...document, _id: result.insertedId } as PostDocument) }, { status: 201 });
  } catch (error) {
    return authError(error);
  }
}

