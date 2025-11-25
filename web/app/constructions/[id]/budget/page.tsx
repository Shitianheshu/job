'use client'

import { use, useState, useEffect } from 'react'
import { getConstruction } from '@/lib/api/services/construction.service'
import { Construction } from '@/lib/api/types'

export default function ConstructionBudgetPage({ params }: { params: Promise<{ id: string }> }) {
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
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">予算管理</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="border border-gray-200 rounded-lg p-6">
          <label className="text-sm font-medium text-gray-600 mb-2 block">予算</label>
          <p className="text-3xl font-bold text-gray-900">¥{budget.toLocaleString('ja-JP', { maximumFractionDigits: 0 })}</p>
        </div>
        <div className="border border-gray-200 rounded-lg p-6">
          <label className="text-sm font-medium text-gray-600 mb-2 block">実績</label>
          <p className="text-3xl font-bold text-gray-900">¥{spent.toLocaleString('ja-JP', { maximumFractionDigits: 0 })}</p>
        </div>
        <div className="border border-gray-200 rounded-lg p-6">
          <label className="text-sm font-medium text-gray-600 mb-2 block">残金額</label>
          <p className={`text-3xl font-bold ${remainingAmount >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            ¥{remainingAmount.toLocaleString('ja-JP', { maximumFractionDigits: 0 })}
          </p>
        </div>
      </div>

      {budget > 0 && (
        <div className="mt-6">
          <label className="text-sm font-medium text-gray-600 mb-2 block">消化率</label>
          <div className="relative pt-1">
            <div className="flex mb-2 items-center justify-between">
              <div>
                <span className={`text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full ${
                  (spent / budget * 100) > 100 ? 'text-red-600 bg-red-200' :
                  (spent / budget * 100) > 90 ? 'text-yellow-600 bg-yellow-200' :
                  'text-green-600 bg-green-200'
                }`}>
                  {((spent / budget) * 100).toFixed(1)}%
                </span>
              </div>
            </div>
            <div className="overflow-hidden h-4 mb-4 text-xs flex rounded bg-gray-200">
              <div
                style={{ width: `${Math.min((spent / budget) * 100, 100)}%` }}
                className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center ${
                  (spent / budget * 100) > 100 ? 'bg-red-500' :
                  (spent / budget * 100) > 90 ? 'bg-yellow-500' :
                  'bg-green-500'
                }`}
              ></div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
