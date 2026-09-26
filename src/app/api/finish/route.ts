import { errorResponse, finishStory, sameOrigin } from "@/lib/server-game";
export async function POST(request: Request) {
  try { sameOrigin(request); return Response.json(await finishStory()); }
  catch (error) { return errorResponse(error); }
}
