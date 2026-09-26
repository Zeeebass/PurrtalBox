import { notFound } from "next/navigation";
import { TapConfirmation } from "@/components/TapConfirmation";
import { isTapTarget } from "@/lib/game";

export default async function TapPage({ params }: { params: Promise<{ champion: string }> }) {
  const { champion } = await params;
  if (!isTapTarget(champion)) notFound();
  return <TapConfirmation champion={champion} />;
}
