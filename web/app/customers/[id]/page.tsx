'use client'

import Link from 'next/link'
import { use, useState, useEffect } from 'react'
import { getCustomer } from '@/lib/api/services/customer.service'
import { getProperties } from '@/lib/api/services/property.service'
import { getConstructions } from '@/lib/api/services/construction.service'
import { Customer, Property, Construction } from '@/lib/api/types'
import { ApiClientError } from '@/lib/api/client'

export default function CustomerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [activeTab, setActiveTab] = useState('overview')
  const [customer, setCustomer] = useState<Customer | null>(null)
  const [properties, setProperties] = useState<Property[]>([])
  const [constructions, setConstructions] = useState<Construction[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const [customerData, propertiesData, constructionsData] = await Promise.all([
          getCustomer(id),
          getProperties({ customerId: id }),
          getConstructions({ customerId: id }),
        ])

        setCustomer(customerData)
        setProperties(propertiesData.data)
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

  if (!customer) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-600">顧客が見つかりません</div>
      </div>
    )
  }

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
                <Link
                  href="/"
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  ダッシュボード
                </Link>
                <Link
                  href="/constructions"
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  工事
                </Link>
                <Link
                  href="/customers"
                  className="px-4 py-2 text-sm font-medium text-primary-600 bg-primary-50 rounded-lg transition-colors"
                >
                  顧客
                </Link>
                <Link
                  href="/properties"
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  物件
                </Link>
                <div className="relative group">
                  <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">
                    その他
                  </button>
                  <div className="absolute left-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <Link href="/reports" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 first:rounded-t-lg">
                      報告書
                    </Link>
                    <Link href="/memos" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      メモ
                    </Link>
                    <Link href="/photos" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      写真
                    </Link>
                    <Link href="/documents" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      書類
                    </Link>
                    <Link href="/users" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      ユーザー
                    </Link>
                    <Link href="/employees" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      社員
                    </Link>
                    <Link href="/permissions" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      権限
                    </Link>
                    <Link href="/promotions" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      プロモーション
                    </Link>
                    <Link href="/events" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 last:rounded-b-lg">
                      イベント
                    </Link>
                  </div>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </header>

      {/* ページヘッダー */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-bold text-gray-900">{customer.name}</h1>
                <span className={`px-3 py-1 rounded-lg text-sm font-medium ${
                  customer.customerType === 'CORPORATE' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
                }`}>
                  {customer.customerType === 'CORPORATE' ? '法人' : '個人'}
                </span>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span className="font-mono">{customer.customerCode}</span>
                {customer.kana && <span>{customer.kana}</span>}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href={`/customers/${customer.id}/edit`}
                className="px-4 py-2 text-sm font-medium text-white bg-primary-600 border border-primary-600 rounded-lg hover:bg-primary-700 transition-colors"
              >
                編集
              </Link>
              <Link
                href="/customers"
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                一覧に戻る
              </Link>
            </div>
          </div>

          {/* タブナビゲーション */}
          <div className="flex gap-1 border-b border-gray-200">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'overview'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
              }`}
            >
              基本情報
            </button>
            <button
              onClick={() => setActiveTab('properties')}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'properties'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
              }`}
            >
              物件一覧 ({properties.length})
            </button>
            <button
              onClick={() => setActiveTab('constructions')}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'constructions'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
              }`}
            >
              工事履歴 ({constructions.length})
            </button>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 基本情報タブ */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* KPI */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                  <span className="text-sm font-medium text-gray-600">物件数</span>
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                  </div>
                </div>
                <div className="text-3xl font-bold text-gray-900">{properties.length}</div>
                <div className="text-xs text-gray-500 mt-1">件</div>
              </div>
            </div>

            {/* 基本情報 */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6 pb-4 border-b border-gray-200">顧客情報</h2>
              <div className="grid grid-cols-2 gap-x-8 gap-y-6">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-2">顧客コード</p>
                  <p className="font-mono text-sm text-gray-900">{customer.customerCode}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-2">顧客タイプ</p>
                  <p className="text-gray-900">{customer.customerType === 'CORPORATE' ? '法人' : '個人'}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-2">顧客名</p>
                  <p className="text-gray-900">{customer.name}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-2">フリガナ</p>
                  <p className="text-gray-900">{customer.kana || '-'}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-2">代表者名</p>
                  <p className="text-gray-900">{customer.representative || '-'}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-2">担当者名</p>
                  <p className="text-gray-900">{customer.contactPerson || '-'}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-2">郵便番号</p>
                  <p className="font-mono text-gray-900">{customer.postalCode || '-'}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-2">電話番号</p>
                  <p className="font-mono text-gray-900">{customer.phone || '-'}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm font-medium text-gray-600 mb-2">住所</p>
                  <p className="text-gray-900">{customer.address || '-'}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm font-medium text-gray-600 mb-2">メールアドレス</p>
                  <p className="font-mono text-sm text-gray-900">{customer.email || '-'}</p>
                </div>
                {customer.paymentTerms && (
                  <div className="col-span-2">
                    <p className="text-sm font-medium text-gray-600 mb-2">支払条件</p>
                    <p className="text-gray-900">{customer.paymentTerms}</p>
                  </div>
                )}
                {customer.creditLimit && (
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-2">与信限度額</p>
                    <p className="text-gray-900">¥{Number(customer.creditLimit).toLocaleString('ja-JP', { maximumFractionDigits: 0 })}</p>
                  </div>
                )}
                <div className="col-span-2">
                  <p className="text-sm font-medium text-gray-600 mb-2">備考</p>
                  <p className="text-gray-900 whitespace-pre-wrap">{customer.notes || '-'}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 物件一覧タブ */}
        {activeTab === 'properties' && (
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">物件一覧</h2>
            {properties.length === 0 ? (
              <div className="text-center py-12">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <p className="mt-2 text-sm text-gray-500">登録されている物件はありません</p>
              </div>
            ) : (
              <div className="space-y-4">
                {properties.map((property) => {
                  const propertyTypeLabel = property.propertyType === 'OFFICE_BUILDING' ? 'オフィスビル' :
                                           property.propertyType === 'HOUSE' ? '一戸建て' :
                                           property.propertyType === 'APARTMENT' ? '集合住宅' : '-'

                  return (
                    <div key={property.id} className="border border-gray-200 rounded-lg p-5 hover:border-gray-300 hover:shadow-sm transition-all">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <Link
                            href={`/properties/${property.id}`}
                            className="text-lg font-semibold text-primary-600 hover:text-primary-700"
                          >
                            {property.name}
                          </Link>
                          <p className="text-xs text-gray-500 mt-1">{property.address || '住所未登録'}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <p className="text-xs font-medium text-gray-600 mb-1">郵便番号</p>
                          <p className="text-sm text-gray-900">{property.postalCode ? `〒${property.postalCode}` : '-'}</p>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-600 mb-1">物件タイプ</p>
                          <p className="text-sm text-gray-900">{propertyTypeLabel}</p>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-600 mb-1">建物構造</p>
                          <p className="text-sm text-gray-900">{property.structure || '-'}</p>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-600 mb-1">階数</p>
                          <p className="text-sm text-gray-900">{property.floors ? `${property.floors}階` : '-'}</p>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-600 mb-1">延床面積</p>
                          <p className="text-sm text-gray-900">{property.totalFloorArea ? `${Number(property.totalFloorArea).toLocaleString('ja-JP', { maximumFractionDigits: 0 })}㎡` : '-'}</p>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-600 mb-1">築年</p>
                          <p className="text-sm text-gray-900">{property.buildYear || '-'}</p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}

        {/* 工事履歴タブ */}
        {activeTab === 'constructions' && (
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">工事履歴</h2>
            {constructions.length === 0 ? (
              <div className="text-center py-12">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <p className="mt-2 text-sm text-gray-500">工事履歴はありません</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">工事コード</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">工事名</th>
                      <th className="px-4 py-3 text-center text-xs font-medium text-gray-600 uppercase tracking-wider">ステータス</th>
                      <th className="px-4 py-3 text-center text-xs font-medium text-gray-600 uppercase tracking-wider">期間</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase tracking-wider">見積額</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase tracking-wider">実績額</th>
                      <th className="px-4 py-3 text-center text-xs font-medium text-gray-600 uppercase tracking-wider">操作</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {constructions.map((construction) => (
                      <tr key={construction.id} className="hover:bg-gray-50">
                        <td className="px-4 py-4 font-mono text-xs text-gray-900">
                          {construction.constructionCode}
                        </td>
                        <td className="px-4 py-4">
                          <Link
                            href={`/constructions/${construction.id}`}
                            className="text-sm font-medium text-primary-600 hover:text-primary-700"
                          >
                            {construction.name}
                          </Link>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className={`inline-flex px-2.5 py-1 rounded-lg text-xs font-medium ${
                            construction.status === 'COMPLETED' ? 'bg-blue-100 text-blue-700' :
                            construction.status === 'IN_PROGRESS' ? 'bg-green-100 text-green-700' :
                            construction.status === 'PLANNING' ? 'bg-yellow-100 text-yellow-700' :
                            construction.status === 'ON_HOLD' ? 'bg-orange-100 text-orange-700' :
                            construction.status === 'CANCELLED' ? 'bg-gray-100 text-gray-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {construction.status === 'COMPLETED' ? '完了' :
                             construction.status === 'IN_PROGRESS' ? '進行中' :
                             construction.status === 'PLANNING' ? '計画中' :
                             construction.status === 'ON_HOLD' ? '保留中' :
                             construction.status === 'CANCELLED' ? 'キャンセル' : construction.status}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-center text-sm text-gray-900">
                          {construction.startDate && construction.endDate ? (
                            <div className="text-xs">
                              <div>{new Date(construction.startDate).toLocaleDateString('ja-JP')}</div>
                              <div className="text-gray-500">〜</div>
                              <div>{new Date(construction.endDate).toLocaleDateString('ja-JP')}</div>
                            </div>
                          ) : '-'}
                        </td>
                        <td className="px-4 py-4 text-right font-mono text-sm text-gray-900">
                          {construction.budget ? `¥${Number(construction.budget).toLocaleString('ja-JP', { maximumFractionDigits: 0 })}` : '-'}
                        </td>
                        <td className="px-4 py-4 text-right font-mono text-sm text-gray-900">
                          {construction.spent ? `¥${Number(construction.spent).toLocaleString('ja-JP', { maximumFractionDigits: 0 })}` : '-'}
                        </td>
                        <td className="px-4 py-4 text-center">
                          <Link
                            href={`/constructions/${construction.id}`}
                            className="inline-flex items-center px-3 py-1.5 bg-primary-600 text-white text-xs font-medium rounded-lg hover:bg-primary-700 transition-colors"
                          >
                            詳細
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

      </main>
    </div>
  )
}
