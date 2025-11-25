'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createDocument } from '@/lib/api/services/document.service'
import { getConstructions, Construction } from '@/lib/api/services/construction.service'
import { ApiClientError } from '@/lib/api/client'

export default function NewDocumentPage() {
  const router = useRouter()
  const [constructions, setConstructions] = useState<Construction[]>([])
  const [loading, setLoading] = useState(false)
  const [loadingConstructions, setLoadingConstructions] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const [formData, setFormData] = useState({
    constructionId: '',
    title: '',
    isPublic: false,
  })

  useEffect(() => {
    const loadConstructions = async () => {
      try {
        setLoadingConstructions(true)
        const response = await getConstructions()
        setConstructions(response.data)
      } catch (err) {
        console.error('Failed to fetch constructions:', err)
      } finally {
        setLoadingConstructions(false)
      }
    }
    loadConstructions()
  }, [])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!file) {
      setError('ファイルを選択してください')
      return
    }

    if (!formData.constructionId) {
      setError('工事を選択してください')
      return
    }

    setLoading(true)
    setError(null)

    try {
      await createDocument({
        title: formData.title,
        constructionId: formData.constructionId,
        isPublic: formData.isPublic,
        file: file,
      })

      router.push('/documents')
    } catch (err) {
      if (err instanceof ApiClientError) {
        setError(err.message)
      } else {
        setError('書類のアップロードに失敗しました')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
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
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/documents"
                className="px-4 py-2 text-gray-700 hover:text-gray-900 text-sm font-medium"
              >
                一覧に戻る
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">書類アップロード</h1>
          <p className="text-sm text-gray-500 mt-1">工事の書類を登録します</p>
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
                  工事 <span className="text-red-600">*</span>
                </label>
                <select
                  required
                  disabled={loadingConstructions}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500 disabled:bg-gray-100"
                  value={formData.constructionId}
                  onChange={e => setFormData({...formData, constructionId: e.target.value})}
                >
                  <option value="">{loadingConstructions ? '読み込み中...' : '選択してください'}</option>
                  {constructions.map((construction) => (
                    <option key={construction.id} value={construction.id}>
                      {construction.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  ファイル選択 <span className="text-red-600">*</span>
                </label>
                <input
                  type="file"
                  onChange={handleFileChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                />
                {file && (
                  <p className="text-xs text-gray-600 mt-1">選択されたファイル: {file.name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  タイトル <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="例: 契約書"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                />
              </div>

              <div>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                    checked={formData.isPublic}
                    onChange={e => setFormData({...formData, isPublic: e.target.checked})}
                  />
                  <span className="text-sm font-medium text-gray-700">
                    公開する
                  </span>
                </label>
                <p className="text-xs text-gray-500 mt-1 ml-6">※ 公開すると関係者全員が閲覧できます</p>
              </div>
            </div>

            <div className="mt-6 flex gap-4 justify-end">
              <Link
                href="/documents"
                className="px-6 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-md transition"
              >
                キャンセル
              </Link>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-md disabled:opacity-50 transition"
              >
                {loading ? 'アップロード中...' : 'アップロード'}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}
