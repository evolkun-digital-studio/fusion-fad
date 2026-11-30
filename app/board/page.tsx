import type { Metadata } from "next";
import BoardView from "@/components/board/BoardView";

export const metadata: Metadata = {
  title: "The board",
  description: "A free, open board for clothing sellers. Post pieces, drops and shop windows in any format.",
};

export default function BoardPage() {
  return <BoardView />;
}
