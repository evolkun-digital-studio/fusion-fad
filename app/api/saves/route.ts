import { authError, requireUser } from "@/lib/auth";
import { getDatabase } from "@/lib/mongodb";

export const runtime = "nodejs";

export async function GET(request: Request) {
  try {
    const token = await requireUser(request);
    const db = await getDatabase();
    const saves = await db.collection("saves").find<{ postId: string }>({ uid: token.uid }).sort({ createdAt: -1 }).toArray();
    return Response.json({ saved: saves.map((save) => save.postId) });
  } catch (error) {
    return authError(error);
  }
}

export async function POST(request: Request) {
  try {
    const token = await requireUser(request);
    const { postId } = (await request.json()) as { postId?: string };
    if (!postId || postId.length > 100) return Response.json({ error: "Invalid post." }, { status: 400 });

    const db = await getDatabase();
    const saves = db.collection("saves");
    const existing = await saves.findOne({ uid: token.uid, postId });
    if (existing) {
      await saves.deleteOne({ _id: existing._id });
      return Response.json({ saved: false });
    }
    await saves.insertOne({ uid: token.uid, postId, createdAt: new Date() });
    return Response.json({ saved: true });
  } catch (error) {
    return authError(error);
  }
}
