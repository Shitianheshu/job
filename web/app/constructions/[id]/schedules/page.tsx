'use client'

import Link from 'next/link'
import { use, useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import { getConstruction } from '@/lib/api/services/construction.service'
import { updateSchedule } from '@/lib/api/services/schedule.service'
import { Construction } from '@/lib/api/types'
import { ApiClientError } from '@/lib/api/client'

const GanttChart = dynamic(() => import('@/components/GanttChart'), {
  ssr: false,
  loading: () => <div className="text-center py-12">読み込み中...</div>,
})

export default function ConstructionSchedulesPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [construction, setConstruction] = useState<Construction | null>(null)
  const [schedules, setSchedules] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const constructionData = await getConstruction(id)
        setConstruction(constructionData)
        setSchedules(constructionData.schedules || [])
      } catch (err) {
        console.error('Error fetching construction:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [id])

  if (loading || !construction) {
    return null
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900">工程表（ガントチャート）</h2>
        <Link
          href={`/constructions/${id}/schedules/new`}
          className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors"
        >
          新規工程
        </Link>
      </div>
      <GanttChart
        schedules={schedules}
        onTaskChange={async (taskId: string, start: Date, end: Date) => {
          try {
            await updateSchedule(taskId, {
              startDate: start.toISOString().split('T')[0],
              endDate: end.toISOString().split('T')[0],
            })

            // Update local state
            setSchedules(schedules.map(s =>
              s.id === taskId
                ? { ...s, startDate: start.toISOString(), endDate: end.toISOString() }
                : s
            ))
          } catch (error) {
            console.error('Error updating schedule:', error)
            if (error instanceof ApiClientError) {
              alert(error.message)
            } else {
              alert('工程の更新に失敗しました')
            }
          }
        }}
      />
    </div>
  )
}
