import { Codex } from "@openai/codex-sdk";

const workspace = process.env.CAIPCC_TEST_WORKSPACE;
if (!workspace) {
  throw new Error("Set CAIPCC_TEST_WORKSPACE to an absolute path to a disposable Git repository.");
}

const codex = new Codex();
const thread = codex.startThread({
  workingDirectory: workspace,
  sandboxMode: "read-only",
  threadSource: "caipcc-stage2-smoke",
});

console.log(`Started Codex thread: ${thread.id ?? "unknown"}`);
console.log(`Workspace: ${workspace}`);
console.log("Sandbox: read-only");

try {
  const { events } = await thread.runStreamed(
    "Inspect this repository. Do not modify any files. Report its purpose, main components, and one useful next development step.",
  );

  let sawCompletion = false;
  for await (const event of events) {
    if (event.type === "item.completed") {
      const item = event.item as { type?: string; text?: string; phase?: string };
      if (item.type === "agent_message" && item.text) {
        console.log(item.text);
      } else {
        console.log(`[completed item: ${item.type ?? "unknown"}]`);
      }
    } else if (event.type === "turn.completed") {
      sawCompletion = true;
      console.log("[Codex turn completed]");
    } else if (event.type === "turn.failed") {
      console.error("[Codex turn failed]");
    }
  }

  if (!sawCompletion) {
    throw new Error("Codex stream ended without a turn.completed event.");
  }
} finally {
  await thread.close();
}
