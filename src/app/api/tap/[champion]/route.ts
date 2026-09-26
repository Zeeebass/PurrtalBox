import { isTapTarget } from "@/lib/game";
import { applyTap, errorResponse, GameError, sameOrigin, validToken } from "@/lib/server-game";
export async function POST(request: Request, context: { params: Promise<{ champion: string }> }) {
  try {
    sameOrigin(request);
    const { champion } = await context.params;
    if (!isTapTarget(champion)) throw new GameError("This path does not exist.", 404);
    const { token } = await request.json();
    if (!validToken(champion, token)) throw new GameError("This tap could not be recognised. Please scan the tag on the box again.", 403);
    await applyTap(champion);
    return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) { return errorResponse(error); }
}
