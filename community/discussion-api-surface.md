# Discussion: Public API surface

**Excerpt from maintainer reply:**

We have `tasksV1` as the documented surface for contributors and integrations. The v2 module is internal and may change. Please don't depend on `tasksV2` from outside this repo — we're iterating on it for performance and will stabilize later. If you need a guaranteed contract, use the V1 API only.

**External contributor:**

But the UI uses V2 everywhere for rendering. So the "public" API isn't what the app actually uses. Which one is source of truth?

*No resolution.*
