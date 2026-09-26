import { answerZileanQuestion, errorResponse, sameOrigin } from "@/lib/server-game";

export async function POST(request: Request) {
  try {
    sameOrigin(request);
    const { answer } = await request.json();
    return Response.json(await answerZileanQuestion(answer));
  } catch (error) { return errorResponse(error); }
}
