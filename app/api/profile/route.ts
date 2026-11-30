import { authError, requireUser } from "@/lib/auth";
import { getDatabase } from "@/lib/mongodb";
import { cleanText, isSellerType } from "@/lib/validators";
import { slugify, type Profile } from "@/lib/board-store";

export const runtime = "nodejs";

type UserDocument = Profile & { uid: string; updatedAt: Date };

const publicProfile = (user: UserDocument): Profile => ({
  uid: user.uid,
  name: user.name,
  handle: user.handle,
  type: user.type,
  provider: "google",
  email: user.email,
  photoURL: user.photoURL,
  createdAt: user.createdAt,
});

export async function GET(request: Request) {
  try {
    const token = await requireUser(request);
    const db = await getDatabase();
    const user = await db.collection<UserDocument>("users").findOne({ uid: token.uid });
    return Response.json({
      profile: user ? publicProfile(user) : null,
      account: { name: token.name || "", email: token.email || "", photoURL: token.picture || "" },
    });
  } catch (error) {
    return authError(error);
  }
}

export async function POST(request: Request) {
  try {
    const token = await requireUser(request);
    const body = (await request.json()) as Record<string, unknown>;
    const name = cleanText(body.name, 80);
    const handle = slugify(cleanText(body.handle, 30));
    const type = body.type;
    if (name.length < 2 || handle.length < 2 || !isSellerType(type)) {
      return Response.json({ error: "Enter a valid shop name, handle, and category." }, { status: 400 });
    }

    const db = await getDatabase();
    const users = db.collection<UserDocument>("users");
    await users.createIndex({ uid: 1 }, { unique: true });
    await users.createIndex({ handle: 1 }, { unique: true });
    const now = new Date();

    try {
      const user = await users.findOneAndUpdate(
        { uid: token.uid },
        {
          $set: {
            name,
            handle,
            type,
            provider: "google",
            email: token.email || "",
            photoURL: token.picture || "",
            updatedAt: now,
          },
          $setOnInsert: { uid: token.uid, createdAt: now.getTime() },
        },
        { upsert: true, returnDocument: "after" }
      );
      if (!user) throw new Error("Profile could not be created.");
      return Response.json({ profile: publicProfile(user) });
    } catch (error) {
      if (error && typeof error === "object" && "code" in error && error.code === 11000) {
        return Response.json({ error: `@${handle} is already claimed. Try another name.` }, { status: 409 });
      }
      throw error;
    }
  } catch (error) {
    return authError(error);
  }
}

