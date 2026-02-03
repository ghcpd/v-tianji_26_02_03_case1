# Internal notes (not for public roadmap)

- sync.ts: hydrateV2FromV1 runs on every load, can create duplicates if v1 has more items. No id mapping.
- AddTask writes to both v1 and v2. If one fails we're inconsistent.
- SprintPanel subscribes to all task changes; every task update re-renders the whole panel. Fine for small lists, bad when we scale.
- No error boundary. One thrown component blanks the app.
- V1 returns new array every getTasksV1() (copy), V2 returns live state reference. Easy to mutate by accident in V2.
