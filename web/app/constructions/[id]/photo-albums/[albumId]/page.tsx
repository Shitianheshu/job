'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getPhotoAlbum, updatePhotoAlbum, PhotoAlbum } from '@/lib/api/services/photo-album.service'
import { getPhotos, Photo } from '@/lib/api/services/photo.service'
import { ApiClientError, downloadFile } from '@/lib/api/client'

export default function PhotoAlbumDetailPage({ params }: { params: { id: string; albumId: string } }) {
  const router = useRouter()
  const [album, setAlbum] = useState<PhotoAlbum | null>(null)
  const [photos, setPhotos] = useState<Photo[]>([])
  const [selectedPhotos, setSelectedPhotos] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showPhotoSelector, setShowPhotoSelector] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [albumData, photosData] = await Promise.all([
          getPhotoAlbum(params.albumId),
          getPhotos({ constructionId: params.id }),
        ])

        setAlbum(albumData)
        setPhotos(photosData.data)

        // Load selected photos
        if (albumData.photoIds) {
          setSelectedPhotos(JSON.parse(albumData.photoIds))
        }
      } catch (err) {
        console.error('Error fetching data:', err)
        if (err instanceof ApiClientError) {
          setError(err.message)
        } else {
          setError('データの読み込みに失敗しました')
        }
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [params.albumId, params.id])

  const handleSaveLayout = async () => {
    if (!album) return

    setSaving(true)
    setError(null)

    try {
      await updatePhotoAlbum(params.albumId, {
        name: album.name,
        description: album.description,
        photoIds: JSON.stringify(selectedPhotos),
        coverText: album.coverText,
        headerText: album.headerText,
        footerText: album.footerText,
        photosPerPage: album.photosPerPage,
        columnsPerPage: album.columnsPerPage,
        layout: null,
      })

      alert('保存しました')
    } catch (err) {
      if (err instanceof ApiClientError) {
        setError(err.message)
        alert(err.message)
      } else {
        setError('保存に失敗しました')
        alert('保存に失敗しました')
      }
    } finally {
      setSaving(false)
    }
  }

  const togglePhotoSelection = (photoId: string) => {
    if (selectedPhotos.includes(photoId)) {
      setSelectedPhotos(selectedPhotos.filter(id => id !== photoId))
    } else {
      setSelectedPhotos([...selectedPhotos, photoId])
    }
  }

  const movePhoto = (index: number, direction: 'up' | 'down') => {
    const newPhotos = [...selectedPhotos]
    const targetIndex = direction === 'up' ? index - 1 : index + 1

    if (targetIndex >= 0 && targetIndex < newPhotos.length) {
      [newPhotos[index], newPhotos[targetIndex]] = [newPhotos[targetIndex], newPhotos[index]]
      setSelectedPhotos(newPhotos)
    }
  }

  const removePhoto = (photoId: string) => {
    setSelectedPhotos(selectedPhotos.filter(id => id !== photoId))
  }

  if (loading) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center">読み込み中...</div>
  }

  if (!album) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center">写真台帳が見つかりません</div>
  }

  const selectedPhotoData = photos.filter(p => selectedPhotos.includes(p.id))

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
              <button
                onClick={handleSaveLayout}
                disabled={saving}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-md disabled:opacity-50 transition"
              >
                {saving ? '保存中...' : '保存'}
              </button>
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

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">{album.name}</h1>
          {album.description && (
            <p className="text-sm text-gray-500 mt-1">{album.description}</p>
          )}
          <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
            <span>{selectedPhotos.length}枚の写真を選択中</span>
          </div>
        </div>

        {/* Layout Configuration Panel */}
        <div className="mb-6 bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">レイアウト設定</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                1ページあたりの写真数
              </label>
              <input
                type="number"
                min="1"
                max="12"
                value={album.photosPerPage || 6}
                onChange={(e) => setAlbum({ ...album, photosPerPage: parseInt(e.target.value) || 6 })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                1ページあたりの列数
              </label>
              <input
                type="number"
                min="1"
                max="4"
                value={album.columnsPerPage || 2}
                onChange={(e) => setAlbum({ ...album, columnsPerPage: parseInt(e.target.value) || 2 })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <div className="md:col-span-2 lg:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                表紙テキスト
              </label>
              <textarea
                value={album.coverText || ''}
                onChange={(e) => setAlbum({ ...album, coverText: e.target.value })}
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                placeholder="表紙に表示するテキストを入力"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                ヘッダーテキスト
              </label>
              <input
                type="text"
                value={album.headerText || ''}
                onChange={(e) => setAlbum({ ...album, headerText: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="各ページ上部に表示"
              />
            </div>
            <div className="md:col-span-2 lg:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                フッターテキスト
              </label>
              <input
                type="text"
                value={album.footerText || ''}
                onChange={(e) => setAlbum({ ...album, footerText: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="各ページ下部に表示"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Photo Selection Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-gray-900">写真選択</h2>
                <button
                  onClick={() => setShowPhotoSelector(!showPhotoSelector)}
                  className="px-3 py-1 bg-primary-600 text-white text-sm rounded-md hover:bg-primary-700 transition"
                >
                  {showPhotoSelector ? '閉じる' : '写真を追加'}
                </button>
              </div>

              {showPhotoSelector && (
                <div className="mb-4 max-h-96 overflow-y-auto border border-gray-200 rounded-md p-2">
                  <div className="grid grid-cols-2 gap-2">
                    {photos.map((photo) => (
                      <button
                        key={photo.id}
                        onClick={() => togglePhotoSelection(photo.id)}
                        className={`relative border-2 rounded-md p-1 transition ${
                          selectedPhotos.includes(photo.id)
                            ? 'border-primary-600 bg-primary-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="aspect-square bg-gray-100 rounded flex items-center justify-center overflow-hidden">
                          {photo.url ? (
                            <img src={photo.url} alt={photo.title} className="w-full h-full object-cover" />
                          ) : (
                            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                          )}
                        </div>
                        <p className="text-xs text-gray-600 truncate mt-1">{photo.title}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="text-sm text-gray-600">
                <p className="mb-2 font-medium">選択済み写真一覧</p>
                {selectedPhotoData.length === 0 ? (
                  <p className="text-gray-400">写真を選択してください</p>
                ) : (
                  <ul className="space-y-1">
                    {selectedPhotoData.map((photo, index) => (
                      <li key={photo.id} className="flex items-center gap-2 text-xs">
                        <div className="flex gap-1">
                          <button
                            onClick={() => movePhoto(index, 'up')}
                            disabled={index === 0}
                            className="px-1 py-0.5 bg-gray-200 rounded disabled:opacity-30"
                          >
                            ↑
                          </button>
                          <button
                            onClick={() => movePhoto(index, 'down')}
                            disabled={index === selectedPhotoData.length - 1}
                            className="px-1 py-0.5 bg-gray-200 rounded disabled:opacity-30"
                          >
                            ↓
                          </button>
                        </div>
                        <span className="flex-1 truncate">{photo.title}</span>
                        <button
                          onClick={() => removePhoto(photo.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          ×
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>

          {/* Photo Album Preview */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">写真台帳プレビュー</h2>

              {selectedPhotoData.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                  <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p>写真を選択すると、ここにプレビューが表示されます</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  {selectedPhotoData.map((photo, index) => (
                    <div key={photo.id} className="border border-gray-200 rounded-lg p-3">
                      <div className="aspect-video bg-gray-100 rounded mb-2 flex items-center justify-center overflow-hidden">
                        {photo.url ? (
                          <img src={photo.url} alt={photo.title} className="w-full h-full object-cover" />
                        ) : (
                          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        )}
                      </div>
                      <p className="text-sm font-medium text-gray-900">{photo.title}</p>
                      {photo.description && (
                        <p className="text-xs text-gray-500 mt-1">{photo.description}</p>
                      )}
                      <p className="text-xs text-gray-400 mt-1">
                        {photo.takenAt ? new Date(photo.takenAt).toLocaleDateString('ja-JP') : '-'}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-4 flex gap-4">
              <button
                className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition"
                onClick={async () => {
                  try {
                    const filename = `${album?.name || '写真台帳'}.pdf`
                    await downloadFile(`/photo-albums/${params.albumId}/pdf`, filename)
                  } catch (err) {
                    if (err instanceof ApiClientError) {
                      alert(`PDF生成エラー: ${err.message}`)
                    } else {
                      alert('PDF生成に失敗しました')
                    }
                  }
                }}
              >
                PDF出力
              </button>
              <button
                onClick={() => router.push(`/constructions/${params.id}`)}
                className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white text-sm font-medium rounded-lg transition"
              >
                閉じる
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
