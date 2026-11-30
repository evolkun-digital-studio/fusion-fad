import { DeleteObjectCommand } from "@aws-sdk/client-s3";
import { ObjectId } from "mongodb";
import { authError, requireUser } from "@/lib/auth";
import { getDatabase } from "@/lib/mongodb";
import { getR2, r2Bucket } from "@/lib/r2";

export const runtime = "nodejs";

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const token = await requireUser(request);
    const { id } = await params;
    if (!ObjectId.isValid(id)) return Response.json({ error: "Invalid post." }, { status: 400 });

    const db = await getDatabase();
    const post = await db.collection("posts").findOne<{ objectKey: string; authorUid: string }>({ _id: new ObjectId(id) });
    if (!post) return Response.json({ error: "Post not found." }, { status: 404 });
    if (post.authorUid !== token.uid) return Response.json({ error: "You cannot delete this post." }, { status: 403 });

    await getR2().send(new DeleteObjectCommand({ Bucket: r2Bucket(), Key: post.objectKey }));
    await Promise.all([
      db.collection("posts").deleteOne({ _id: new ObjectId(id), authorUid: token.uid }),
      db.collection("saves").deleteMany({ postId: id }),
    ]);
    return Response.json({ ok: true });
  } catch (error) {
    return authError(error);
  }
}

