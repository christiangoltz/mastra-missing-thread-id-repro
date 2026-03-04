import "dotenv/config";
import { openai } from "@ai-sdk/openai";
import { Agent } from "@mastra/core/agent";
import { AvailableHooks, registerHook } from "@mastra/core/hooks";
import { createAnswerRelevancyScorer } from "@mastra/evals/scorers/prebuilt";

const scorer = createAnswerRelevancyScorer({
  model: openai("gpt-4o-mini")
});

registerHook(AvailableHooks.ON_SCORER_RUN, (payload) => {
  console.log(
    JSON.stringify(
      {
        scorerId: payload.scorer.id,
        threadId: payload.threadId,
        resourceId: payload.resourceId
      },
      null,
      2
    )
  );
});

const agent = new Agent({
  id: "repro-agent",
  name: "repro-agent",
  instructions: "Return a short response.",
  model: openai("gpt-4o-mini"),
  scorers: async () => ({
    [scorer.id]: {
      scorer,
      sampling: { type: "ratio", rate: 1 }
    }
  })
});

await agent.generate("Say hello in one sentence.", {
  memory: {
    thread: { id: "thread-123" },
    resource: "resource-456"
  }
});
