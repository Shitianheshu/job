'use client'

import Link from 'next/link'
import { use, useState, useEffect } from 'react'
import { getMilestones } from '@/lib/api/services/milestone.service'

export default function ConstructionMilestonesPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [milestones, setMilestones] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const milestonesRes = await getMilestones({ constructionId: id })
        setMilestones(milestonesRes.data)
      } catch (err) {
        console.error('Error fetching milestones:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [id])

  if (loading) {
    return null
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900">マイルストーン</h2>
        <Link
          href={`/constructions/${id}/milestones/new`}
          className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors"
        >
          新規作成
        </Link>
      </div>
      {milestones.length === 0 ? (
        <p className="text-gray-500 text-center py-12">マイルストーンはありません</p>
      ) : (
        <div className="space-y-4">
          {milestones.map((milestone) => (
            <div key={milestone.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`inline-flex px-3 py-1 rounded-md text-xs font-semibold ${
                      milestone.status === 'COMPLETED' ? 'bg-green-100 text-green-700' :
                      milestone.status === 'IN_PROGRESS' ? 'bg-blue-100 text-blue-700' :
                      milestone.status === 'DELAYED' ? 'bg-red-100 text-red-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {milestone.status === 'COMPLETED' ? '完了' :
                       milestone.status === 'IN_PROGRESS' ? '進行中' :
                       milestone.status === 'DELAYED' ? '遅延' : '未着手'}
                    </span>
                    <h3 className="text-lg font-semibold text-gray-900">{milestone.name}</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{milestone.description || ''}</p>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <label className="text-gray-500 font-medium">目標日</label>
                      <p className="text-gray-900 font-mono">{new Date(milestone.targetDate).toLocaleDateString('ja-JP')}</p>
                    </div>
                    <div>
                      <label className="text-gray-500 font-medium">実績日</label>
                      <p className="text-gray-900 font-mono">{milestone.actualDate ? new Date(milestone.actualDate).toLocaleDateString('ja-JP') : '-'}</p>
                    </div>
                    <div>
                      <label className="text-gray-500 font-medium">順序</label>
                      <p className="text-gray-900">{milestone.order}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
