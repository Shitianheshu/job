'use client'

import { useEffect, useState } from 'react'
import { Gantt, Task, ViewMode } from 'gantt-task-react'
import 'gantt-task-react/dist/index.css'

interface Schedule {
  id: string
  name: string
  startDate: string
  endDate: string
  actualStartDate?: string
  actualEndDate?: string
  status: string
  progress: number
  parentId?: string | null
  order: number
}

interface GanttChartProps {
  schedules: Schedule[]
  onTaskChange: (taskId: string, start: Date, end: Date) => Promise<void>
}

export default function GanttChart({ schedules, onTaskChange }: GanttChartProps) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.Month)

  useEffect(() => {
    // Convert schedules to Gantt tasks
    const ganttTasks: Task[] = schedules.map((schedule) => {
      const start = new Date(schedule.startDate)
      const end = new Date(schedule.endDate)

      // Determine task type based on whether it has children
      const hasChildren = schedules.some(s => s.parentId === schedule.id)
      const type = hasChildren ? 'project' : 'task'

      return {
        id: schedule.id,
        name: schedule.name,
        start,
        end,
        progress: schedule.progress,
        type,
        project: schedule.parentId || undefined,
        dependencies: [],
        styles: {
          backgroundColor: getStatusColor(schedule.status),
          backgroundSelectedColor: getStatusColor(schedule.status),
          progressColor: getProgressColor(schedule.status),
          progressSelectedColor: getProgressColor(schedule.status),
        },
      }
    })

    setTasks(ganttTasks)
  }, [schedules])

  const handleTaskChange = async (task: Task) => {
    // Update task in local state
    setTasks(tasks.map(t => t.id === task.id ? task : t))

    // Call the update function
    await onTaskChange(task.id, task.start, task.end)
  }

  const handleProgressChange = async (task: Task) => {
    setTasks(tasks.map(t => t.id === task.id ? task : t))
    // You can add progress update API call here if needed
  }

  const handleExpanderClick = (task: Task) => {
    setTasks(tasks.map(t =>
      t.id === task.id ? { ...t, hideChildren: !t.hideChildren } : t
    ))
  }

  if (tasks.length === 0) {
    return (
      <div className="flex items-center justify-center py-12 text-gray-500">
        工程データがありません
      </div>
    )
  }

  return (
    <div className="gantt-container">
      <div className="mb-4 flex gap-2">
        <button
          onClick={() => setViewMode(ViewMode.Day)}
          className={`px-3 py-1 text-sm rounded ${
            viewMode === ViewMode.Day
              ? 'bg-primary-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          日
        </button>
        <button
          onClick={() => setViewMode(ViewMode.Week)}
          className={`px-3 py-1 text-sm rounded ${
            viewMode === ViewMode.Week
              ? 'bg-primary-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          週
        </button>
        <button
          onClick={() => setViewMode(ViewMode.Month)}
          className={`px-3 py-1 text-sm rounded ${
            viewMode === ViewMode.Month
              ? 'bg-primary-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          月
        </button>
      </div>

      <div className="gantt-wrapper" style={{ overflow: 'auto' }}>
        <Gantt
          tasks={tasks}
          viewMode={viewMode}
          onDateChange={handleTaskChange}
          onProgressChange={handleProgressChange}
          onExpanderClick={handleExpanderClick}
          listCellWidth="200px"
          columnWidth={viewMode === ViewMode.Month ? 60 : viewMode === ViewMode.Week ? 80 : 40}
          locale="ja"
        />
      </div>

      <style jsx global>{`
        .gantt-container {
          width: 100%;
        }

        .gantt-wrapper {
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 0.5rem;
          padding: 1rem;
        }

        /* Customize gantt styles */
        .gantt-task-list-header {
          background-color: #f9fafb;
          border-bottom: 2px solid #e5e7eb;
        }

        .gantt-task-list-header-separator {
          background-color: #e5e7eb;
        }

        .gantt-bar-task {
          cursor: move;
        }

        .gantt-bar-task:hover {
          opacity: 0.9;
        }

        .gantt-bar-project {
          fill: #4f46e5;
        }

        .gantt-bar-progress {
          fill: #818cf8;
        }
      `}</style>
    </div>
  )
}

function getStatusColor(status: string): string {
  switch (status) {
    case 'COMPLETED':
      return '#10b981'
    case 'IN_PROGRESS':
      return '#3b82f6'
    case 'DELAYED':
      return '#ef4444'
    case 'NOT_STARTED':
      return '#94a3b8'
    default:
      return '#6b7280'
  }
}

function getProgressColor(status: string): string {
  switch (status) {
    case 'COMPLETED':
      return '#059669'
    case 'IN_PROGRESS':
      return '#2563eb'
    case 'DELAYED':
      return '#dc2626'
    case 'NOT_STARTED':
      return '#64748b'
    default:
      return '#4b5563'
  }
}
