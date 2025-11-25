'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createSchedule } from '@/lib/api/services/schedule.service'
import { getEmployees, Employee } from '@/lib/api/services/employee.service'
import { ApiClientError } from '@/lib/api/client'

export default function NewSchedulePage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [employees, setEmployees] = useState<Employee[]>([])
  const [loading, setLoading] = useState(false)
  const [loadingEmployees, setLoadingEmployees] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    startDate: '',
    endDate: '',
    description: '',
    assignedTo: '',
    status: 'PLANNED' as const,
  })

  useEffect(() => {
    const loadEmployees = async () => {
      try {
        setLoadingEmployees(true)
        const response = await getEmployees()
        setEmployees(response.data)
      } catch (err) {
        console.error('Failed to fetch employees:', err)
      } finally {
        setLoadingEmployees(false)
      }
    }
    loadEmployees()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      await createSchedule({
        constructionId: params.id,
        name: formData.name,
        startDate: formData.startDate,
        endDate: formData.endDate,
        description: formData.description || null,
        assignedTo: formData.assignedTo || null,
        status: formData.status,
      })

      router.push(`/constructions/${params.id}`)
    } catch (err) {
      if (err instanceof ApiClientError) {
        setError(err.message)
      } else {
        setError('スケジュールの作成に失敗しました')
      }
    } finally {
      setLoading(false)
    }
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
                <Link href="/constructions" className="px-3 py-2 text-sm font-medium text-primary-600 bg-primary-50 rounded-md">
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
                    <Link href="/master" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">マスタ管理</Link>
                    <Link href="/templates" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 last:rounded-b-lg">テンプレート管理</Link>
                  </div>
                </div>
              </nav>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href={`/constructions/${params.id}`}
                className="px-4 py-2 text-gray-700 hover:text-gray-900 text-sm font-medium"
              >
                工事詳細に戻る
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">スケジュール新規作成</h1>
          <p className="text-sm text-gray-500 mt-1">工事のスケジュールを登録します</p>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <form onSubmit={handleSubmit}>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  タスク名 <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="例: 基礎工事"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    開始日 <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                    value={formData.startDate}
                    onChange={e => setFormData({...formData, startDate: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    終了日 <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                    value={formData.endDate}
                    onChange={e => setFormData({...formData, endDate: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  説明
                </label>
                <textarea
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  担当者
                </label>
                <select
                  disabled={loadingEmployees}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500 disabled:bg-gray-100"
                  value={formData.assignedTo}
                  onChange={e => setFormData({...formData, assignedTo: e.target.value})}
                >
                  <option value="">{loadingEmployees ? '読み込み中...' : '選択してください（任意）'}</option>
                  {employees.map((employee) => (
                    <option key={employee.id} value={employee.id}>
                      {employee.name} ({employee.employeeCode})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  ステータス
                </label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  value={formData.status}
                  onChange={e => setFormData({...formData, status: e.target.value as 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED' | 'DELAYED'})}
                >
                  <option value="PLANNED">予定</option>
                  <option value="IN_PROGRESS">進行中</option>
                  <option value="COMPLETED">完了</option>
                  <option value="DELAYED">遅延</option>
                </select>
              </div>
            </div>

            <div className="mt-6 flex gap-4 justify-end">
              <Link
                href={`/constructions/${params.id}`}
                className="px-6 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-md transition"
              >
                キャンセル
              </Link>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-md disabled:opacity-50 transition"
              >
                {loading ? '登録中...' : '登録する'}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}
