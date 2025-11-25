'use client'

import Link from 'next/link'
import { use, useState, useEffect } from 'react'
import { getMemos } from '@/lib/api/services/memo.service'

export default function ConstructionMemosPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [memos, setMemos] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const memosRes = await getMemos({ constructionId: id })
        setMemos(memosRes.data)
      } catch (err) {
        console.error('Error fetching memos:', err)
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
        <h2 className="text-xl font-semibold text-gray-900">社内メモ</h2>
        <Link
          href={`/constructions/${id}/memos/new`}
          className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors"
        >
          新規メモ
        </Link>
      </div>
      {memos.length === 0 ? (
        <p className="text-gray-500 text-center py-12">メモはありません</p>
      ) : (
        <div className="space-y-4">
          {memos.map((memo) => (
            <div
              key={memo.id}
              className={`rounded-lg p-4 transition-colors ${
                memo.isPinned
                  ? 'border-2 border-yellow-300 bg-yellow-50'
                  : 'border border-gray-200 hover:bg-gray-50'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  {memo.isPinned && (
                    <span className="text-yellow-600 font-semibold text-xs">重要</span>
                  )}
                  <h3 className="text-lg font-semibold text-gray-900">{memo.title}</h3>
                </div>
                <span className="text-xs text-gray-500 font-mono">
                  {new Date(memo.createdAt).toLocaleDateString('ja-JP')}
                </span>
              </div>
              <p className="text-sm text-gray-700 mb-2">{memo.content}</p>
              <p className="text-xs text-gray-500">作成者: {memo.creator?.employee?.name || '-'}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
