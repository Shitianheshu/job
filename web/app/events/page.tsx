'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { getEvents, Event } from '@/lib/api/services/event.service'
import { ApiClientError } from '@/lib/api/client'

function getEventTypeLabel(type: string): string {
  const typeMap: { [key: string]: string } = {
    INQUIRY: '問い合わせ',
    MEETING: '打ち合わせ',
    VISIT: '訪問',
    PHONE_CALL: '電話',
    EMAIL: 'メール',
    ESTIMATE: '見積もり',
    CONTRACT: '契約',
    OTHER: 'その他',
  }
  return typeMap[type] || type
}

function getEventTypeBadgeColor(type: string): string {
  const colorMap: { [key: string]: string } = {
    INQUIRY: 'bg-blue-100 text-blue-800',
    MEETING: 'bg-purple-100 text-purple-800',
    VISIT: 'bg-green-100 text-green-800',
    PHONE_CALL: 'bg-yellow-100 text-yellow-800',
    EMAIL: 'bg-gray-100 text-gray-800',
    ESTIMATE: 'bg-orange-100 text-orange-800',
    CONTRACT: 'bg-red-100 text-red-800',
    OTHER: 'bg-gray-100 text-gray-600',
  }
  return colorMap[type] || 'bg-gray-100 text-gray-800'
}

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadEvents = async () => {
      try {
        setLoading(true)
        const response = await getEvents()
        setEvents(response.data)
      } catch (err) {
        if (err instanceof ApiClientError) {
          setError(err.message)
        } else {
          setError('イベントデータの取得に失敗しました')
        }
      } finally {
        setLoading(false)
      }
    }
    loadEvents()
  }, [])

  // 統計計算
  const totalEvents = events.length
  const meetingEvents = events.filter(e => e.type === 'MEETING').length
  const contractEvents = events.filter(e => e.type === 'CONTRACT').length
  const estimateEvents = events.filter(e => e.type === 'ESTIMATE').length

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
                <Link href="/properties" className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition">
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
                    <Link href="/events" className="block px-4 py-2 text-sm text-primary-600 bg-primary-50">イベント</Link>
                    <div className="border-t border-gray-200 my-1"></div>
                    <Link href="/master" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">マスタ管理</Link>
                    <Link href="/templates" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 last:rounded-b-lg">テンプレート管理</Link>
                  </div>
                </div>
              </nav>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/events/new"
                className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded-md transition flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span>新規イベント</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* KPIサマリー */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">総イベント数</span>
              <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900">{totalEvents}</div>
            <div className="text-xs text-gray-500 mt-1">件</div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">打ち合わせ</span>
              <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900">{meetingEvents}</div>
            <div className="text-xs text-gray-500 mt-1">件</div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">契約</span>
              <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900">{contractEvents}</div>
            <div className="text-xs text-gray-500 mt-1">件</div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">見積もり</span>
              <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900">{estimateEvents}</div>
            <div className="text-xs text-gray-500 mt-1">件</div>
          </div>
        </div>

        {/* イベント一覧 */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">イベント履歴</h2>
                <p className="text-sm text-gray-500 mt-0.5">全{totalEvents}件のイベント</p>
              </div>
            </div>
          </div>

          <div className="divide-y divide-gray-200">
            {events.map((event) => (
              <div key={event.id} className="p-6 hover:bg-gray-50 transition">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getEventTypeBadgeColor(event.type)}`}>
                        {getEventTypeLabel(event.type)}
                      </span>
                      <Link href={`/events/${event.id}`} className="text-lg font-semibold text-primary-600 hover:text-primary-700">
                        {event.title}
                      </Link>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                      {event.customer && (
                        <span>顧客: <Link href={`/customers/${event.customer.id}`} className="text-primary-600 hover:underline font-medium">
                          {event.customer.name}
                        </Link></span>
                      )}
                      <span>日付: {new Date(event.eventDate).toLocaleDateString('ja-JP')}</span>
                      {event.location && <span>場所: {event.location}</span>}
                    </div>
                    {event.description && (
                      <p className="text-sm text-gray-700 mt-2">{event.description}</p>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Link
                    href={`/events/${event.id}`}
                    className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded-md transition"
                  >
                    詳細
                  </Link>
                  <Link
                    href={`/events/${event.id}/edit`}
                    className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white text-sm font-medium rounded-md transition"
                  >
                    編集
                  </Link>
                  {event.customer && (
                    <Link
                      href={`/customers/${event.customer.id}`}
                      className="px-4 py-2 bg-white hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-md border border-gray-300 transition"
                    >
                      顧客を見る
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
