import { handleTask } from "@/lib/groq";
import { parsePlan, planPrompt, planSchema, readPlanInput } from "@/lib/plan";

export const maxDuration = 20;

export function POST(request: Request) {
  return handleTask(request, {
    name: "app_plan",
    prompt: planPrompt,
    schema: planSchema,
    readInput: readPlanInput,
    parse: parsePlan,
  });
}
