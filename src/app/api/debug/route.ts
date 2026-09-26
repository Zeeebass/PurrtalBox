import { champions, isTapTarget } from "@/lib/game";
import { applyTap, errorResponse, GameError, getState, isPreview, resetPreview, sameOrigin } from "@/lib/server-game";
export async function POST(request: Request) {
  try {
    sameOrigin(request);
    if (!isPreview()) throw new GameError("Preview tools are disabled.", 403);
    const { action } = await request.json();
    if (action === "reset") return Response.json(await resetPreview());
    if (action === "all") { for (const c of champions) await applyTap(c); return Response.json(await getState()); }
    if (isTapTarget(action)) return Response.json(await applyTap(action));
    throw new GameError("Unknown preview action.", 400);
  } catch (error) { return errorResponse(error); }
}
