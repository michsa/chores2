import { store } from './redux/store'
import { actions as tags } from './redux/slices/tags'
import { actions as tasks } from './redux/slices/tasks'
import { actions as completions } from './redux/slices/completions'
import { Task, Tag, Completion, DateTime, Frequency } from './types'

/**
 * Temporary dev-only seed data so the task list has something to show before
 * real data exists. Runs once (skips if the store already has tasks), and is
 * gated on import.meta.env.DEV in App.tsx. Remove when real data entry exists.
 */

const day = 24 * 60 * 60 * 1000
const now = new Date()

const date = (offsetDays: number): DateTime => {
  const d = new Date(now.getTime() + offsetDays * day)
  return { date: [d.getFullYear(), d.getMonth(), d.getDate()] }
}

export const devSeed = () => {
  const state = store.getState()
  if ((state.tasks.ids as string[]).length > 0) return

  const createdAt = (daysAgo: number) => now.getTime() - daysAgo * day

  const tagList: Tag[] = [
    { id: 'tag-home', name: 'home' },
    { id: 'tag-outdoors', name: 'outdoors' },
    { id: 'tag-health', name: 'health' },
  ]

  const trash: Task = {
    id: 'task-trash',
    settings: {
      name: 'Take out trash',
      points: 5,
      priority: 0,
      type: 'recurring',
      interval: { frequency: Frequency.WEEK, count: 1 },
      scheduled: date(0),
      notes: 'tie the bags tight',
    },
    createdAt: createdAt(5),
    tagIds: ['tag-home'],
    completionIds: [],
    runningPoints: 0,
  }
  const bathroom: Task = {
    id: 'task-bathroom',
    settings: {
      name: 'Clean bathroom',
      points: 20,
      priority: 1,
      type: 'once',
      scheduled: date(-2),
    },
    createdAt: createdAt(3),
    tagIds: ['tag-home'],
    completionIds: ['c-bathroom'],
    runningPoints: 0,
  }
  const rent: Task = {
    id: 'task-rent',
    settings: {
      name: 'Pay rent',
      points: 50,
      priority: 2,
      type: 'recurring',
      interval: { frequency: Frequency.MONTH, count: 1 },
      deadline: date(3),
      deadlineWarning: { frequency: Frequency.WEEK, count: 1 },
    },
    createdAt: createdAt(20),
    tagIds: [],
    completionIds: [],
    runningPoints: 0,
  }
  const desk: Task = {
    id: 'task-desk',
    settings: {
      name: 'Tidy desk',
      points: 20,
      priority: 0,
      type: 'bucket',
      interval: { frequency: Frequency.WEEK, count: 1 },
    },
    createdAt: createdAt(6),
    tagIds: ['tag-home'],
    completionIds: ['c-desk'],
    runningPoints: 0,
  }
  const chair: Task = {
    id: 'task-chair',
    settings: {
      name: 'Fix wobbly chair',
      points: 10,
      priority: 1,
      type: 'once',
    },
    createdAt: createdAt(10),
    tagIds: [],
    completionIds: [],
    runningPoints: 0,
  }
  const run: Task = {
    id: 'task-run',
    settings: {
      name: 'Run 5k',
      points: 15,
      priority: -1,
      type: 'once',
      scheduled: date(1),
    },
    createdAt: createdAt(2),
    tagIds: ['tag-health', 'tag-outdoors'],
    completionIds: [],
    runningPoints: 0,
  }

  const bathroomComplete: Completion = {
    id: 'c-bathroom',
    taskId: 'task-bathroom',
    date: date(-1),
    points: 20,
    isFull: true,
  }
  const deskComplete: Completion = {
    id: 'c-desk',
    taskId: 'task-desk',
    date: date(0),
    points: 8,
    isFull: false,
  }

  store.dispatch(tags.upsertMany(tagList))
  store.dispatch(completions.add(bathroomComplete))
  store.dispatch(completions.add(deskComplete))
  store.dispatch(tasks.add(trash))
  store.dispatch(tasks.add(bathroom))
  store.dispatch(tasks.add(rent))
  store.dispatch(tasks.add(desk))
  store.dispatch(tasks.add(chair))
  store.dispatch(tasks.add(run))
}
