'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { getRoles } from '@/lib/api/services/role.service'
import { Role } from '@/lib/api/types'
import { ApiClientError } from '@/lib/api/client'

export default function RolesPage() {
  const [roles, setRoles] = useState<Role[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadRoles = async () => {
      try {
        setLoading(true)
        const response = await getRoles()
        setRoles(response.data)
      } catch (err) {
        if (err instanceof ApiClientError) {
          setError(err.message)
        } else {
          setError('権限データの取得に失敗しました')
        }
      } finally {
        setLoading(false)
      }
    }
    loadRoles()
  }, [])

  // 統計計算
  const totalRoles = roles.length
  const activeRoles = roles.filter(r => r.isActive).length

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
                    <Link href="/master" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">マスタ管理</Link>
                    <Link href="/templates" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 last:rounded-b-lg">テンプレート管理</Link>
                  </div>
                </div>
              </nav>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/roles/new" className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition">
                新規作成
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">総ロール数</span>
              <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900">{totalRoles}</div>
            <div className="text-xs text-gray-500 mt-1">登録ロール総数</div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">有効なロール</span>
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900">{activeRoles}</div>
            <div className="text-xs text-gray-500 mt-1">アクティブな権限</div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">無効なロール</span>
              <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                </svg>
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900">{totalRoles - activeRoles}</div>
            <div className="text-xs text-gray-500 mt-1">無効化された権限</div>
          </div>
        </div>

        {/* Roles List */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">ロール一覧</h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {roles.map((role: any) => (
                <div key={role.id} className="border border-gray-200 rounded-lg p-6 hover:border-gray-300 transition">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <Link href={`/roles/${role.id}`} className="text-xl font-semibold text-primary-600 hover:text-primary-700">
                        {role.name}
                      </Link>
                      <p className="text-sm text-gray-600 mt-1">{role.description || '説明なし'}</p>
                    </div>
                    <span className={`px-3 py-1 rounded text-xs font-medium ${
                      role.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {role.isActive ? '有効' : '無効'}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <p className="text-xs font-medium text-gray-500 mb-2">権限</p>
                      <div className="flex flex-wrap gap-2">
                        {role.permissions && role.permissions.length > 0 ? (
                          role.permissions.map((permission: any) => (
                            <span key={permission.id} className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium">
                              {permission.name}
                            </span>
                          ))
                        ) : (
                          <span className="text-sm text-gray-500">権限が設定されていません</span>
                        )}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-gray-200">
                      <p className="text-xs text-gray-500">
                        作成日: {new Date(role.createdAt).toLocaleDateString('ja-JP')}
                      </p>
                    </div>

                    <div className="flex gap-2 pt-3 border-t border-gray-200">
                      <Link
                        href={`/roles/${role.id}`}
                        className="flex-1 px-3 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 text-center transition"
                      >
                        詳細
                      </Link>
                      <Link
                        href={`/roles/${role.id}/edit`}
                        className="flex-1 px-3 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 text-center transition"
                      >
                        編集
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
