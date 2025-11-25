'use client'

import Link from 'next/link'
import { use, useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { getConstruction } from '@/lib/api/services/construction.service'
import { Construction } from '@/lib/api/types'
import { ApiClientError } from '@/lib/api/client'

export default function ConstructionDetailLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const pathname = usePathname()
  const [construction, setConstruction] = useState<Construction | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Determine active tab from pathname
  const getActiveTab = () => {
    if (pathname.includes('/budget')) return 'budget'
    if (pathname.includes('/milestones')) return 'milestones'
    if (pathname.includes('/schedules')) return 'schedules'
    if (pathname.includes('/members')) return 'members'
    if (pathname.includes('/photos') && !pathname.includes('/photo-albums')) return 'photos'
    if (pathname.includes('/photo-albums')) return 'photo-albums'
    if (pathname.includes('/documents')) return 'documents'
    if (pathname.includes('/reports')) return 'reports'
    if (pathname.includes('/memos')) return 'memos'
    if (pathname.includes('/report-output')) return 'report-output'
    return 'overview'
  }

  const activeTab = getActiveTab()

  useEffect(() => {
    const fetchConstruction = async () => {
      try {
        setLoading(true)
        const constructionData = await getConstruction(id)
        setConstruction(constructionData)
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

    fetchConstruction()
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

  if (error && !construction) {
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

  if (!construction) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-md">
          <div className="text-gray-600">工事が見つかりません</div>
        </div>
      </div>
    )
  }

  const tabs = [
    { key: 'overview', label: '基本情報', href: `/constructions/${id}` },
    { key: 'budget', label: '予算', href: `/constructions/${id}/budget` },
    { key: 'milestones', label: 'マイルストーン', href: `/constructions/${id}/milestones` },
    { key: 'schedules', label: '工程', href: `/constructions/${id}/schedules` },
    { key: 'members', label: 'メンバー', href: `/constructions/${id}/members` },
    { key: 'photos', label: '写真', href: `/constructions/${id}/photos` },
    { key: 'photo-albums', label: '写真台帳', href: `/constructions/${id}/photo-albums` },
    { key: 'documents', label: '資料', href: `/constructions/${id}/documents` },
    { key: 'reports', label: '報告', href: `/constructions/${id}/reports` },
    { key: 'memos', label: 'メモ', href: `/constructions/${id}/memos` },
    { key: 'report-output', label: '帳票出力', href: `/constructions/${id}/report-output` },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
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
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
                >
                  ダッシュボード
                </Link>
                <Link
                  href="/constructions"
                  className="px-4 py-2 text-sm font-medium text-primary-600 bg-primary-50 rounded-md"
                >
                  工事
                </Link>
                <Link
                  href="/customers"
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
                >
                  顧客
                </Link>
                <Link
                  href="/properties"
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
                >
                  物件
                </Link>
                <div className="relative group">
                  <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors">
                    その他
                    <svg className="inline-block ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div className="absolute left-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <div className="py-1">
                      <Link href="/reports" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        報告書
                      </Link>
                      <Link href="/memos" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        メモ
                      </Link>
                      <Link href="/photos" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        写真
                      </Link>
                      <Link href="/documents" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        書類
                      </Link>
                      <div className="border-t border-gray-200 my-1"></div>
                      <Link href="/users" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        ユーザー
                      </Link>
                      <Link href="/employees" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        社員
                      </Link>
                      <Link href="/roles" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        権限
                      </Link>
                      <Link href="/promotions" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        プロモーション
                      </Link>
                      <Link href="/events" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        イベント
                      </Link>
                      <div className="border-t border-gray-200 my-1"></div>
                      <Link href="/master" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        マスタ管理
                      </Link>
                      <Link href="/templates" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        テンプレート管理
                      </Link>
                    </div>
                  </div>
                </div>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <Link
                href="/constructions"
                className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
              >
                一覧に戻る
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Construction Title Section */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{construction.name}</h1>
              {construction.location && (
                <p className="text-sm text-gray-500 mt-1">
                  場所: {construction.location}
                </p>
              )}
            </div>
            <span className={`px-4 py-2 rounded-lg text-sm font-semibold ${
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

          {/* Tab Navigation */}
          <div className="flex gap-2 overflow-x-auto">
            {tabs.map(tab => (
              <Link
                key={tab.key}
                href={tab.href}
                className={`px-4 py-2 text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
                  activeTab === tab.key
                    ? 'bg-primary-100 text-primary-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                {tab.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  )
}
