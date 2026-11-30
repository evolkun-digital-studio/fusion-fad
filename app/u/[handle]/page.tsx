import type { Metadata } from "next";
import ProfileView from "@/components/board/ProfileView";
import { slugify } from "@/lib/board-store";

// Served at /@handle through a rewrite in next.config.ts.
type Params = { params: Promise<{ handle: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { handle } = await params;
  return { title: `@${slugify(decodeURIComponent(handle))}` };
}

export default async function ProfilePage({ params }: Params) {
  const { handle } = await params;
  return <ProfileView handle={slugify(decodeURIComponent(handle))} />;
}
