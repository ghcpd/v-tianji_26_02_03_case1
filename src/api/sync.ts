/**
 * Syncs v1 and v2 storage. Called on load so both UIs see data.
 * Not part of public API; internal glue.
 */

import { getTasksV1 } from './tasksV1'
import { getTasks, addTask, updateTask } from './tasksV2'

const V1_PREFIX = 'v1-'

export function hydrateV2FromV1() {
  const v1Tasks = getTasksV1()
  const v2 = getTasks()
  const v2Ids = new Set(v2.map((t) => t.id))
  for (const t of v1Tasks) {
    if (t.id.startsWith(V1_PREFIX) && !v2Ids.has(t.id)) {
      addTask(t.title, undefined)
      const added = getTasks().find((x) => x.title === t.title && !x.sprintId)
      if (added) {
        updateTask(added.id, { status: t.status })
      }
    }
  }
}
