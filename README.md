# Mastra minimal reproduction: missing `threadId` and `resourceId` in scorer hook payload

This reproduction isolates a bug in `@mastra/core@1.9.0` where scorer hook payloads can miss memory identifiers.

## Expected behavior

Running the script with:

- `memory.thread.id = "thread-123"`
- `memory.resource = "resource-456"`

should produce scorer hook output containing:

- `"threadId": "thread-123"`
- `"resourceId": "resource-456"`

## Actual behavior

The scorer hook output contains:

- `"threadId": undefined`
- `"resourceId": undefined`

## Environment

- Node.js: `>=22.13.0`
- Package manager: `npm` (any compatible manager is fine)
- OS: macOS (also reproducible on Linux)
- `@mastra/core`: `1.9.0`
- `@mastra/evals`: `1.1.2`

## Steps to reproduce

1. Copy `.env.example` to `.env` and set `OPENAI_API_KEY`.
2. Install dependencies.
3. Run the repro script.
4. Inspect the printed scorer hook payload.

```bash
cp .env.example .env
npm install
npm run repro
```

## Trigger action

The trigger action is a single call to `agent.generate(...)` in `src/repro.ts` with memory context:

- `thread.id = "thread-123"`
- `resource = "resource-456"`

## Relevant file

- `src/repro.ts`
