'use client'

import Link from 'next/link'
import { use, useState, useEffect } from 'react'
import { getEmployee } from '@/lib/api/services/employee.service'
import { getConstructions } from '@/lib/api/services/construction.service'
import { Employee, Construction } from '@/lib/api/types'
import { ApiClientError } from '@/lib/api/client'

export default function EmployeeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [employee, setEmployee] = useState<Employee | null>(null)
  const [constructions, setConstructions] = useState<Construction[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const [employeeData, constructionsData] = await Promise.all([
          getEmployee(id),
          getConstructions({ managerId: id }),
        ])

        setEmployee(employeeData)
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

  if (!employee) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-600">社員が見つかりません</div>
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
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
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
                    <div className="border-t border-gray-200 my-1"></div>
                    <Link href="/users" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      ユーザー
                    </Link>
                    <Link href="/employees" className="block px-4 py-2 text-sm text-primary-600 bg-primary-50 font-medium">
                      社員
                    </Link>
                    <Link href="/roles" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      権限
                    </Link>
                    <Link href="/promotions" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      プロモーション
                    </Link>
                    <Link href="/events" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      イベント
                    </Link>
                    <div className="border-t border-gray-200 my-1"></div>
                    <Link href="/master" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 font-medium">マスター管理</Link>
                    <Link href="/templates" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 font-medium last:rounded-b-lg">テンプレート管理</Link>
                  </div>
                </div>
              </nav>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/employees"
                className="px-4 py-2 text-gray-700 hover:text-gray-900 text-sm font-medium"
              >
                一覧に戻る
              </Link>
              <Link
                href={`/employees/${id}/edit`}
                className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition"
              >
                編集
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* タイトルセクション */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{employee.name}</h1>
              <p className="text-sm text-gray-500 mt-1">社員コード: {employee.employeeCode}</p>
            </div>
            <div>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                employee.isActive
                  ? 'bg-green-100 text-green-800'
                  : 'bg-gray-100 text-gray-800'
              }`}>
                {employee.isActive ? '在籍中' : '退職'}
              </span>
            </div>
          </div>
        </div>

        {/* 基本情報カード */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">基本情報</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium text-gray-600">氏名</label>
              <p className="mt-1 text-sm text-gray-900">{employee.name}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">カナ</label>
              <p className="mt-1 text-sm text-gray-900">{employee.kana || '-'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">部署</label>
              <p className="mt-1 text-sm text-gray-900">{employee.department?.name || '-'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">メールアドレス</label>
              <p className="mt-1 text-sm text-gray-900">{employee.email}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">電話番号</label>
              <p className="mt-1 text-sm text-gray-900">{employee.phone || '-'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">入社日</label>
              <p className="mt-1 text-sm text-gray-900 font-mono">
                {employee.hireDate ? new Date(employee.hireDate).toLocaleDateString('ja-JP') : '-'}
              </p>
            </div>
            {employee.retirementDate && (
              <div>
                <label className="text-sm font-medium text-gray-600">退職日</label>
                <p className="mt-1 text-sm text-gray-900 font-mono">
                  {new Date(employee.retirementDate).toLocaleDateString('ja-JP')}
                </p>
              </div>
            )}
            {employee.notes && (
              <div className="md:col-span-2">
                <label className="text-sm font-medium text-gray-600">備考</label>
                <p className="mt-1 text-sm text-gray-900 whitespace-pre-wrap">{employee.notes}</p>
              </div>
            )}
          </div>
        </div>

        {/* 担当工事 */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">担当工事</h2>
          {constructions.length === 0 ? (
            <p className="text-gray-500 text-center py-8">担当している工事はありません</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">工事名</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">ステータス</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">期間</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-900">予算</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900">アクション</th>
                  </tr>
                </thead>
                <tbody>
                  {constructions.map((construction) => (
                    <tr key={construction.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm text-gray-900">{construction.name}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex px-2 py-1 rounded-md text-xs font-semibold ${
                          construction.status === 'COMPLETED' ? 'bg-green-100 text-green-700' :
                          construction.status === 'IN_PROGRESS' ? 'bg-blue-100 text-blue-700' :
                          construction.status === 'CANCELLED' ? 'bg-red-100 text-red-700' :
                          construction.status === 'ON_HOLD' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {construction.status === 'COMPLETED' ? '完了' :
                           construction.status === 'IN_PROGRESS' ? '施工中' :
                           construction.status === 'CANCELLED' ? '中止' :
                           construction.status === 'ON_HOLD' ? '保留' : '計画中'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600 font-mono">
                        {construction.startDate ? new Date(construction.startDate).toLocaleDateString('ja-JP', { month: '2-digit', day: '2-digit' }) : '-'}
                        {' - '}
                        {construction.endDate ? new Date(construction.endDate).toLocaleDateString('ja-JP', { month: '2-digit', day: '2-digit' }) : '-'}
                      </td>
                      <td className="px-4 py-3 text-sm text-right text-gray-900">
                        ¥{(construction.budget || 0).toLocaleString('ja-JP', { maximumFractionDigits: 0 })}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <Link
                          href={`/constructions/${construction.id}`}
                          className="text-sm font-medium text-primary-600 hover:text-primary-700"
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
      </main>
    </div>
  )
}
