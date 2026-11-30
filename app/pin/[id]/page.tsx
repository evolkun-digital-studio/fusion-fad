import type { Metadata } from "next";
import PinPage from "@/components/board/PinPage";
import { seedPins } from "@/lib/data";

type Params = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const pin = seedPins.find((p) => p.id === decodeURIComponent(id));
  if (!pin) return { title: "Post" };
  return {
    title: pin.title,
    description: `${pin.title} by @${pin.handle} on the FusionFad board.`,
    openGraph: { title: pin.title, images: [pin.src] },
  };
}

export default async function Page({ params }: Params) {
  const { id } = await params;
  return <PinPage id={decodeURIComponent(id)} />;
}
