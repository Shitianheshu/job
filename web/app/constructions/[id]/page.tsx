'use client'

import Link from 'next/link'
import { use, useState, useEffect } from 'react'
import { getConstruction } from '@/lib/api/services/construction.service'
import { Construction } from '@/lib/api/types'
import { ApiClientError } from '@/lib/api/client'

export default function ConstructionOverviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [construction, setConstruction] = useState<Construction | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const constructionData = await getConstruction(id)
        setConstruction(constructionData)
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

  const budget = Number(construction.budget || 0)
  const spent = Number(construction.spent || 0)
  const remainingAmount = budget - spent

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">ステータス</span>
            <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-900">
            {construction.status === 'COMPLETED' ? '完了' :
             construction.status === 'IN_PROGRESS' ? '施工中' :
             construction.status === 'CANCELLED' ? '中止' : '計画中'}
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">予算</span>
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-900">¥{budget.toLocaleString('ja-JP', { maximumFractionDigits: 0 })}</div>
          <div className="text-xs text-gray-500 mt-1">予算総額</div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">実績</span>
            <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-900">¥{spent.toLocaleString('ja-JP', { maximumFractionDigits: 0 })}</div>
          <div className="text-xs text-gray-500 mt-1">実績総額</div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">残金額</span>
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
              remainingAmount >= 0 ? 'bg-green-100' : 'bg-red-100'
            }`}>
              <svg className={`w-5 h-5 ${remainingAmount >= 0 ? 'text-green-600' : 'text-red-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div className={`text-2xl font-bold ${remainingAmount >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            ¥{remainingAmount.toLocaleString('ja-JP', { maximumFractionDigits: 0 })}
          </div>
          <div className="text-xs text-gray-500 mt-1">残金額</div>
        </div>
      </div>

      {/* Construction Information */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">工事情報</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-sm font-medium text-gray-600">ステータス</label>
            <div className="mt-1">
              <span className={`inline-flex px-3 py-1 rounded-md text-sm font-semibold ${
                construction.status === 'COMPLETED' ? 'bg-green-100 text-green-700' :
                construction.status === 'IN_PROGRESS' ? 'bg-blue-100 text-blue-700' :
                construction.status === 'CANCELLED' ? 'bg-red-100 text-red-700' :
                'bg-gray-100 text-gray-700'
              }`}>
                {construction.status === 'COMPLETED' ? '完了' :
                 construction.status === 'IN_PROGRESS' ? '施工中' :
                 construction.status === 'CANCELLED' ? '中止' : '計画中'}
              </span>
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">進捗率</label>
            <p className="mt-1 text-sm text-gray-900">
              {construction.progress !== null ? `${construction.progress}%` : '-'}
            </p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">物件</label>
            <p className="mt-1 text-sm">
              {construction.property ? (
                <Link href={`/properties/${construction.property.id}`} className="text-primary-600 hover:text-primary-700 font-medium">
                  {construction.property.name}
                </Link>
              ) : '-'}
            </p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">工事種別</label>
            <p className="mt-1 text-sm text-gray-900">{construction.constructionType?.name || '-'}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">着工日</label>
            <p className="mt-1 text-sm text-gray-900 font-mono">
              {construction.startDate ? new Date(construction.startDate).toLocaleDateString('ja-JP') : '-'}
            </p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">完工予定日</label>
            <p className="mt-1 text-sm text-gray-900 font-mono">
              {construction.endDate ? new Date(construction.endDate).toLocaleDateString('ja-JP') : '-'}
            </p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">予算</label>
            <p className="mt-1 text-sm text-gray-900">
              {budget > 0 ? `¥${budget.toLocaleString('ja-JP', { maximumFractionDigits: 0 })}` : '-'}
            </p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">実績</label>
            <p className="mt-1 text-sm text-gray-900">
              {spent > 0 ? `¥${spent.toLocaleString('ja-JP', { maximumFractionDigits: 0 })}` : '-'}
            </p>
          </div>
          {construction.location && (
            <div className="md:col-span-2">
              <label className="text-sm font-medium text-gray-600">場所</label>
              <p className="mt-1 text-sm text-gray-900">{construction.location}</p>
            </div>
          )}
          <div className="md:col-span-2">
            <label className="text-sm font-medium text-gray-600">備考</label>
            <p className="mt-1 text-sm text-gray-900 whitespace-pre-wrap">{construction.notes || '-'}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
