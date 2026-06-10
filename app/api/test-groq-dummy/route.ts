import { GroqService } from "@/services/ai/groq.service";

export async function GET() {
  const groqService = new GroqService();
  
  const result = await groqService.generateResponse("Write 3 lines about Next.js");
  
  return Response.json({ result });
}