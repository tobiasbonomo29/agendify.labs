import { handleTask } from "@/lib/groq";
import { ideaPrompt, ideaSchema, parseIdea, readIdea } from "@/lib/idea";

export const maxDuration = 20;

export function POST(request: Request) {
  return handleTask(request, {
    name: "app_idea",
    prompt: ideaPrompt,
    schema: ideaSchema,
    readInput: readIdea,
    parse: parseIdea,
  });
}
