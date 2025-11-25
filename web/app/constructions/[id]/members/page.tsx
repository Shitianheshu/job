'use client'

import Link from 'next/link'
import { use, useState, useEffect } from 'react'
import { getConstruction } from '@/lib/api/services/construction.service'
import { Construction } from '@/lib/api/types'

export default function ConstructionMembersPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [construction, setConstruction] = useState<Construction | null>(null)
  const [members, setMembers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const constructionData = await getConstruction(id)
        setConstruction(constructionData)
        setMembers(constructionData.members || [])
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
        <h2 className="text-xl font-semibold text-gray-900">工事メンバー</h2>
        <Link
          href={`/constructions/${id}/members/new`}
          className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors"
        >
          メンバー追加
        </Link>
      </div>
      {members.length === 0 ? (
        <p className="text-gray-500 text-center py-12">メンバーが割り当てられていません</p>
      ) : (
        <div className="space-y-4">
          {members.map((member) => (
            <div key={member.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
              <div className="flex justify-between items-center">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{member.employee?.name || '-'}</h3>
                    <span className="inline-flex px-3 py-1 bg-blue-100 text-blue-700 rounded-md text-xs font-semibold">
                      {member.role}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <label className="text-gray-500 font-medium">所属</label>
                      <p className="text-gray-900">{member.employee?.department?.name || '-'}</p>
                    </div>
                    <div>
                      <label className="text-gray-500 font-medium">参加日</label>
                      <p className="text-gray-900 font-mono">{new Date(member.startDate).toLocaleDateString('ja-JP')}</p>
                    </div>
                    <div>
                      <label className="text-gray-500 font-medium">離脱日</label>
                      <p className="text-gray-900 font-mono">{member.endDate ? new Date(member.endDate).toLocaleDateString('ja-JP') : '-'}</p>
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
