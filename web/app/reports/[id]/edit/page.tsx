'use client'

import { useState, useEffect, use } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getReport, updateReport, Report } from '@/lib/api/services/report.service'
import { getConstructions, Construction } from '@/lib/api/services/construction.service'
import { ApiClientError } from '@/lib/api/client'

export default function EditReportPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [loadingData, setLoadingData] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [constructions, setConstructions] = useState<Construction[]>([])
  const [formData, setFormData] = useState({
    reportType: 'OTHER',
    title: '',
    content: '',
    reportDate: new Date().toISOString().split('T')[0],
    constructionId: '',
  })

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoadingData(true)
        const [reportData, constructionsRes] = await Promise.all([
          getReport(id),
          getConstructions(),
        ])

        setConstructions(constructionsRes.data)

        // Initialize form with existing report data
        setFormData({
          reportType: reportData.reportType || 'OTHER',
          title: reportData.title || '',
          content: reportData.content || '',
          reportDate: reportData.reportDate ? reportData.reportDate.split('T')[0] : new Date().toISOString().split('T')[0],
          constructionId: reportData.constructionId || '',
        })
      } catch (err) {
        if (err instanceof ApiClientError) {
          setError(err.message)
        } else {
          setError('報告書の取得に失敗しました')
        }
      } finally {
        setLoadingData(false)
      }
    }
    loadData()
  }, [id])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      await updateReport(id, {
        reportType: formData.reportType,
        title: formData.title,
        content: formData.content,
        reportDate: formData.reportDate,
        constructionId: formData.constructionId || null,
      })

      router.push(`/reports/${id}`)
    } catch (err) {
      if (err instanceof ApiClientError) {
        setError(err.message)
      } else {
        setError('報告の更新に失敗しました')
      }
    } finally {
      setLoading(false)
    }
  }

  if (loadingData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">読み込み中...</p>
        </div>
      </div>
    )
  }

  if (error && loadingData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-md">
          <div className="text-red-600 mb-4">エラーが発生しました</div>
          <p className="text-gray-600">{error}</p>
          <div className="mt-4 flex gap-4">
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-primary-600 text-white rounded hover:bg-primary-700"
            >
              再読み込み
            </button>
            <Link
              href="/reports"
              className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
            >
              一覧に戻る
            </Link>
          </div>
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
                    <Link href="/events" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">イベント</Link>
                    <div className="border-t border-gray-200 my-1"></div>
                    <Link href="/master" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 font-medium">マスター管理</Link>
                    <Link href="/templates" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 font-medium last:rounded-b-lg">テンプレート管理</Link>
                  </div>
                </div>
              </nav>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href={`/reports/${id}`}
                className="px-4 py-2 text-gray-700 hover:text-gray-900 text-sm font-medium"
              >
                詳細に戻る
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">報告編集</h1>
          <p className="text-sm text-gray-500 mt-1">工事の進捗や作業内容を更新します</p>
        </div>

        {error && !loadingData && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <form onSubmit={handleSubmit}>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  報告種別 <span className="text-red-600">*</span>
                </label>
                <select
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  value={formData.reportType}
                  onChange={e => setFormData({...formData, reportType: e.target.value})}
                >
                  <option value="DAILY_REPORT">日報</option>
                  <option value="PROGRESS_REPORT">進捗報告</option>
                  <option value="SALES_REPORT">営業報告</option>
                  <option value="OTHER">その他</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  関連工事
                </label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  value={formData.constructionId}
                  onChange={e => setFormData({...formData, constructionId: e.target.value})}
                >
                  <option value="">工事を選択（任意）</option>
                  {constructions.map((construction) => (
                    <option key={construction.id} value={construction.id}>
                      {construction.name}
                    </option>
                  ))}
                </select>
                <p className="text-xs text-gray-500 mt-1">※ 特定の工事に関連しない報告の場合は選択不要です</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  タイトル <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="例: 2025年1月 進捗報告"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  報告日 <span className="text-red-600">*</span>
                </label>
                <input
                  type="date"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  value={formData.reportDate}
                  onChange={e => setFormData({...formData, reportDate: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  内容 <span className="text-red-600">*</span>
                </label>
                <textarea
                  required
                  rows={10}
                  placeholder="報告内容を詳しく入力してください&#13;&#10;&#13;&#10;例:&#13;&#10;1. 本日の作業内容&#13;&#10;- 基礎工事の配筋作業を実施&#13;&#10;- 型枠の設置完了&#13;&#10;&#13;&#10;2. 進捗状況&#13;&#10;- 予定通り進行中（全体の30%完了）&#13;&#10;&#13;&#10;3. 課題・懸念事項&#13;&#10;- 特になし"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  value={formData.content}
                  onChange={e => setFormData({...formData, content: e.target.value})}
                />
              </div>

            </div>

            <div className="mt-6 flex gap-4 justify-end">
              <Link
                href={`/reports/${id}`}
                className="px-6 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-md transition"
              >
                キャンセル
              </Link>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-md disabled:opacity-50 transition"
              >
                {loading ? '更新中...' : '更新する'}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}
