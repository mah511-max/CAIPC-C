# Local Setup — Stage 2

This guide gets the first Codex SDK smoke test running on the Mac. It does not yet deploy CAIPCC as an always-on service.

## 1. Prerequisites

- Node.js 22 or newer.
- Git.
- npm.
- Codex CLI.
- A disposable local Git repository to use as the test workspace.

Install Codex CLI on macOS using the official installer:

    curl -fsSL https://chatgpt.com/codex/install.sh | sh

Alternatively:

    npm install -g @openai/codex

Start Codex once and sign in with ChatGPT:

    codex
    codex login

The first interactive launch can present the sign-in flow. Verify authentication with:

    codex login status

Codex CLI can use ChatGPT subscription authentication for local work, subject to the plan's Codex limits. API-key authentication is separately billed.

## 2. Get the Stage 2 branch

Clone the repository if it is not already on the machine, then:

    git fetch origin
    git checkout stage-2-execution-adapter

## 3. Install and check the project

From the repository root:

    npm install
    npm run typecheck
    npm test

## 4. Create a disposable test workspace

Do not point the first smoke test at a sensitive or production repository.

    mkdir -p ~/caipcc-test-workspace
    cd ~/caipcc-test-workspace
    git init
    printf "# CAIPCC test workspace\n" > README.md
    git add README.md
    git commit -m "Initialize disposable test workspace"

## 5. Run the read-only Codex smoke test

In a second terminal, from the CAIPCC repository:

    export CAIPCC_TEST_WORKSPACE="$HOME/caipcc-test-workspace"
    npm run codex:smoke

The smoke test:
- Starts a Codex thread in the disposable repository.
- Uses read-only sandbox permissions.
- Streams structured events.
- Prints completed assistant messages.
- Confirms that a turn-completed event was received.
- Closes the thread.

It intentionally does not edit files. A successful run proves that the CAIPCC Node process can invoke the locally authenticated Codex runtime and receive its event stream.

## 6. What this does not prove yet

- Durable execution records in PostgreSQL.
- Recovery after the CAIPCC process or machine restarts.
- Interactive approval routing through Command HQ.
- Remote/always-on execution.
- Safe multi-agent parallelism.
- Production workspace isolation.

Those are subsequent Stage 2 and Stage 3 acceptance tests. Do not use this local smoke test as authorization for unattended production work.

## Security

Treat the Codex CLI authentication cache as a password. Never commit it, paste it into chat, or expose it to agents. Keep production credentials out of repository files, prompts, and test workspaces.
