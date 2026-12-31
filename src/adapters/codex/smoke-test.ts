import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { CodexSdkAdapter } from "./codex-sdk.adapter.js";

const execFileAsync = promisify(execFile);

async function main(): Promise<void> {
  const workspacePath = await mkdtemp(join(tmpdir(), "caipcc-codex-smoke-"));

  try {
    await execFileAsync("git", ["init", "--quiet"], { cwd: workspacePath });
    await execFileAsync("git", ["config", "user.name", "CAIPCC Smoke Test"], { cwd: workspacePath });
    await execFileAsync("git", ["config", "user.email", "caipcc-smoke@example.invalid"], { cwd: workspacePath });
    await writeFile(
      join(workspacePath, "README.md"),
      "# CAIPCC disposable Codex test\n\nThis directory is temporary.\n",
      "utf8",
    );
    await execFileAsync("git", ["add", "README.md"], { cwd: workspacePath });
    await execFileAsync("git", ["commit", "-m", "Initial disposable workspace"], { cwd: workspacePath });

    const adapter = new CodexSdkAdapter();
    const result = await adapter.execute(
      {
        taskId: `codex-smoke-${Date.now()}`,
        workspacePath,
        prompt:
          "Create hello.ts exporting a function greet(name: string): string that returns a friendly greeting. Do not modify any other file. Do not access files outside this workspace.",
        timeoutMs: 120_000,
      },
      async (event) => {
        const detail = event.message ? ` — ${event.message.slice(0, 160)}` : "";
        process.stdout.write(`[${event.type}]${detail}\n`);
      },
    );

    console.log("\nSmoke-test result:");
    console.log(JSON.stringify(result, null, 2));

    const { stdout: status } = await execFileAsync(
      "git", ["status", "--short"], { cwd: workspacePath },
    );
    console.log("Workspace changes:");
    console.log(status || "(no changes reported)");

    if (result.status !== "completed") {
      throw new Error(`Codex smoke test ended with status: ${result.status}`);
    }
  } finally {
    await rm(workspacePath, { recursive: true, force: true });
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
