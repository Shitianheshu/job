'use client'

import Link from 'next/link'
import { use, useState, useEffect } from 'react'
import { getProperty } from '@/lib/api/services/property.service'
import { getConstructions } from '@/lib/api/services/construction.service'
import { Property, Construction } from '@/lib/api/types'
import { ApiClientError } from '@/lib/api/client'

export default function PropertyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [activeTab, setActiveTab] = useState('overview')
  const [property, setProperty] = useState<Property | null>(null)
  const [constructions, setConstructions] = useState<Construction[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const [propertyData, constructionsData] = await Promise.all([
          getProperty(id),
          getConstructions({ propertyId: id }),
        ])

        setProperty(propertyData)
        setConstructions(constructionsData.data)
      } catch (err) {
        if (err instanceof ApiClientError) {
          setError(err.message)
        } else {
          setError('データの取得に失敗しました')
        }
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">読み込み中...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-md">
          <div className="text-red-600 mb-4">エラーが発生しました</div>
          <p className="text-gray-600">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-primary-600 text-white rounded hover:bg-primary-700"
          >
            再読み込み
          </button>
        </div>
      </div>
    )
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-600">物件が見つかりません</div>
      </div>
    )
  }

  const activeConstructions = constructions.filter(c => c.status === 'IN_PROGRESS')
  const completedConstructions = constructions.filter(c => c.status === 'COMPLETED')

  const propertyTypeLabel = property.propertyType === 'OFFICE_BUILDING' ? 'オフィスビル' :
                            property.propertyType === 'HOUSE' ? '一戸建て' :
                            property.propertyType === 'APARTMENT' ? '集合住宅' : '-'

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ヘッダー */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-8">
              <Link href="/" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                  工
                </div>
                <span className="text-lg font-semibold text-gray-900">工事管理システム</span>
              </Link>

              <nav className="hidden md:flex items-center gap-1">
                <Link href="/" className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition">
                  ダッシュボード
                </Link>
                <Link href="/constructions" className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition">
                  工事
                </Link>
                <Link href="/customers" className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition">
                  顧客
                </Link>
                <Link href="/properties" className="px-3 py-2 text-sm font-medium text-primary-600 bg-primary-50 rounded-md">
                  物件
                </Link>
                <div className="relative group">
                  <button className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition flex items-center gap-1">
                    <span>その他</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div className="absolute left-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <Link href="/reports" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 first:rounded-t-lg">報告書</Link>
                    <Link href="/memos" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">メモ</Link>
                    <Link href="/photos" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">写真</Link>
                    <Link href="/documents" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">書類</Link>
                    <div className="border-t border-gray-200 my-1"></div>
                    <Link href="/users" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">ユーザー</Link>
                    <Link href="/employees" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">社員</Link>
                    <Link href="/roles" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">権限</Link>
                    <Link href="/promotions" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">プロモーション</Link>
                    <Link href="/events" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">イベント</Link>
                    <div className="border-t border-gray-200 my-1"></div>
                    <Link href="/master" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">マスタ管理</Link>
                    <Link href="/templates" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 last:rounded-b-lg">テンプレート管理</Link>
                  </div>
                </div>
              </nav>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/properties"
                className="px-4 py-2 text-gray-700 hover:text-gray-900 text-sm font-medium"
              >
                一覧に戻る
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* タイトルセクション */}
        <div className="mb-8">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-gray-900">{property.name}</h1>
                <span className={`px-3 py-1 rounded-lg text-sm font-medium ${
                  property.propertyType === 'OFFICE_BUILDING' ? 'bg-blue-100 text-blue-700' :
                  property.propertyType === 'HOUSE' ? 'bg-green-100 text-green-700' :
                  property.propertyType === 'APARTMENT' ? 'bg-purple-100 text-purple-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {propertyTypeLabel}
                </span>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span>{property.address || '住所未登録'}</span>
                {property.customer && (
                  <Link href={`/customers/${property.customerId}`} className="text-primary-600 hover:text-primary-700">
                    {property.customer.name}
                  </Link>
                )}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href={`/properties/${property.id}/edit`}
                className="px-4 py-2 text-sm font-medium text-white bg-primary-600 border border-primary-600 rounded-lg hover:bg-primary-700 transition-colors"
              >
                編集
              </Link>
            </div>
          </div>

          {/* タブナビゲーション */}
          <div className="flex gap-2 mt-6 border-b border-gray-200">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition ${
                activeTab === 'overview'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              基本情報
            </button>
            <button
              onClick={() => setActiveTab('constructions')}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition ${
                activeTab === 'constructions'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              工事履歴 ({constructions.length})
            </button>
          </div>
        </div>

        {/* 基本情報タブ */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* KPI */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-600">工事件数</span>
                  <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                </div>
                <div className="text-3xl font-bold text-gray-900">{constructions.length}</div>
                <div className="text-xs text-gray-500 mt-1">件</div>
              </div>

              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-600">進行中</span>
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                </div>
                <div className="text-3xl font-bold text-gray-900">{activeConstructions.length}</div>
                <div className="text-xs text-gray-500 mt-1">件</div>
              </div>

              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-600">完了</span>
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <div className="text-3xl font-bold text-gray-900">{completedConstructions.length}</div>
                <div className="text-xs text-gray-500 mt-1">件</div>
              </div>
            </div>

            {/* 物件情報 */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">物件情報</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">物件名</p>
                  <p className="text-base text-gray-900">{property.name}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">物件タイプ</p>
                  <p className="text-base text-gray-900">{propertyTypeLabel}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">郵便番号</p>
                  <p className="text-base text-gray-900 font-mono">{property.postalCode ? `〒${property.postalCode}` : '-'}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">所有者</p>
                  <p className="text-base text-gray-900">{property.owner || '-'}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm font-medium text-gray-500 mb-1">住所</p>
                  <p className="text-base text-gray-900">{property.address || '-'}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">建物構造</p>
                  <p className="text-base text-gray-900">{property.structure || '-'}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">階数</p>
                  <p className="text-base text-gray-900">{property.floors ? `${property.floors}階` : '-'}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">延床面積</p>
                  <p className="text-base text-gray-900 font-mono">{property.totalFloorArea ? `${Number(property.totalFloorArea).toLocaleString('ja-JP', { maximumFractionDigits: 0 })}㎡` : '-'}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">築年</p>
                  <p className="text-base text-gray-900">{property.buildYear || '-'}</p>
                </div>
                {property.notes && (
                  <div className="col-span-2">
                    <p className="text-sm font-medium text-gray-500 mb-1">備考</p>
                    <p className="text-base text-gray-900 whitespace-pre-wrap">{property.notes}</p>
                  </div>
                )}
              </div>
            </div>

            {/* 顧客情報 */}
            {property.customer && (
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-6">顧客情報</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">顧客名</p>
                    <Link href={`/customers/${property.customer.id}`} className="text-base text-primary-600 hover:text-primary-700">
                      {property.customer.name}
                    </Link>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">顧客コード</p>
                    <p className="text-base text-gray-900 font-mono">{property.customer.customerCode}</p>
                  </div>
                  {property.customer.companyName && (
                    <div>
                      <p className="text-sm font-medium text-gray-500 mb-1">会社名</p>
                      <p className="text-base text-gray-900">{property.customer.companyName}</p>
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">電話番号</p>
                    <p className="text-base text-gray-900 font-mono">{property.customer.phone || '-'}</p>
                  </div>
                  {property.customer.email && (
                    <div className="col-span-2">
                      <p className="text-sm font-medium text-gray-500 mb-1">メールアドレス</p>
                      <p className="text-base text-gray-900 font-mono">{property.customer.email}</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 工事履歴タブ */}
        {activeTab === 'constructions' && (
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">工事履歴</h2>
              <p className="text-sm text-gray-500 mt-0.5">全{constructions.length}件の工事</p>
            </div>

            <div className="divide-y divide-gray-200">
              {constructions.length === 0 ? (
                <div className="px-6 py-12 text-center text-gray-500">
                  工事履歴はありません
                </div>
              ) : (
                constructions.map((construction) => {
                  const getStatusLabel = (status: string): string => {
                    const statusMap: { [key: string]: string } = {
                      PLANNING: '計画中',
                      IN_PROGRESS: '進行中',
                      COMPLETED: '完了',
                      ON_HOLD: '保留中',
                      CANCELLED: 'キャンセル',
                    }
                    return statusMap[status] || status
                  }

                  const getStatusColor = (status: string): string => {
                    const colorMap: { [key: string]: string } = {
                      PLANNING: 'bg-yellow-100 text-yellow-800',
                      IN_PROGRESS: 'bg-green-100 text-green-800',
                      COMPLETED: 'bg-blue-100 text-blue-800',
                      ON_HOLD: 'bg-orange-100 text-orange-800',
                      CANCELLED: 'bg-gray-100 text-gray-800',
                    }
                    return colorMap[status] || 'bg-gray-100 text-gray-800'
                  }

                  return (
                    <div key={construction.id} className="px-6 py-4 hover:bg-gray-50 transition">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <Link href={`/constructions/${construction.id}`} className="text-base font-medium text-primary-600 hover:text-primary-700">
                            {construction.name}
                          </Link>
                          <p className="text-xs text-gray-500 font-mono mt-1">{construction.constructionCode}</p>
                        </div>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(construction.status)}`}>
                          {getStatusLabel(construction.status)}
                        </span>
                      </div>
                      <div className="grid grid-cols-4 gap-4">
                        <div>
                          <p className="text-xs text-gray-500">開始日</p>
                          <p className="text-sm font-medium text-gray-900">
                            {construction.startDate ? new Date(construction.startDate).toLocaleDateString('ja-JP') : '-'}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">完了予定日</p>
                          <p className="text-sm font-medium text-gray-900">
                            {construction.endDate ? new Date(construction.endDate).toLocaleDateString('ja-JP') : '-'}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">予算</p>
                          <p className="text-sm font-medium text-gray-900 font-mono">
                            {construction.budget ? `¥${Number(construction.budget).toLocaleString('ja-JP', { maximumFractionDigits: 0 })}` : '-'}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">実績</p>
                          <p className="text-sm font-medium text-gray-900 font-mono">
                            {construction.spent ? `¥${Number(construction.spent).toLocaleString('ja-JP', { maximumFractionDigits: 0 })}` : '-'}
                          </p>
                        </div>
                      </div>
                    </div>
                  )
                })
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
