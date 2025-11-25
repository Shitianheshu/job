'use client'

import Link from 'next/link'
import { use, useState, useEffect } from 'react'
import { getPhotos } from '@/lib/api/services/photo.service'
import { createPhotoFolder as createPhotoFolderAPI, getPhotoFolders } from '@/lib/api/services/photo-folder.service'
import { ApiClientError } from '@/lib/api/client'

export default function ConstructionPhotosPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [photos, setPhotos] = useState<any[]>([])
  const [photoFolders, setPhotoFolders] = useState<any[]>([])
  const [selectedPhotoFolder, setSelectedPhotoFolder] = useState<string | null>(null)
  const [showPhotoFolderModal, setShowPhotoFolderModal] = useState(false)
  const [newFolderName, setNewFolderName] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const [photosRes, photoFoldersRes] = await Promise.all([
          getPhotos({ constructionId: id }).catch(() => ({ data: [] })),
          getPhotoFolders({ constructionId: id }).catch(() => ({ data: [] })),
        ])
        setPhotos(photosRes.data)
        setPhotoFolders(photoFoldersRes.data)
      } catch (err) {
        console.error('Error fetching photos:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [id])

  const createPhotoFolder = async () => {
    if (!newFolderName.trim()) {
      alert('フォルダ名を入力してください')
      return
    }

    try {
      await createPhotoFolderAPI({
        constructionId: id,
        name: newFolderName.trim(),
      })
      alert('フォルダを作成しました')
      setShowPhotoFolderModal(false)
      setNewFolderName('')
      // Refresh photo folders list
      const photoFoldersRes = await getPhotoFolders({ constructionId: id })
      setPhotoFolders(photoFoldersRes.data)
    } catch (err) {
      if (err instanceof ApiClientError) {
        alert(`エラー: ${err.message}`)
      } else {
        alert('フォルダの作成に失敗しました')
      }
    }
  }

  if (loading) {
    return null
  }

  const filteredPhotos = selectedPhotoFolder
    ? photos.filter(p => p.folderId === selectedPhotoFolder)
    : photos

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900">写真管理</h2>
        <div className="flex gap-2">
          <button
            onClick={() => setShowPhotoFolderModal(true)}
            className="px-4 py-2 bg-gray-600 text-white text-sm font-medium rounded-lg hover:bg-gray-700 transition-colors"
          >
            フォルダ作成
          </button>
          <Link
            href={`/constructions/${id}/photos/new`}
            className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors"
          >
            アップロード
          </Link>
        </div>
      </div>

      {/* Folder List */}
      {photoFolders.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <button
              onClick={() => setSelectedPhotoFolder(null)}
              className={`px-3 py-1 text-sm rounded-md transition ${
                selectedPhotoFolder === null
                  ? 'bg-primary-100 text-primary-700 font-medium'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              すべて
            </button>
            {photoFolders.map((folder) => (
              <button
                key={folder.id}
                onClick={() => setSelectedPhotoFolder(folder.id)}
                className={`px-3 py-1 text-sm rounded-md transition flex items-center gap-1 ${
                  selectedPhotoFolder === folder.id
                    ? 'bg-primary-100 text-primary-700 font-medium'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                </svg>
                {folder.name} ({folder.photos?.length || 0})
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Photo Grid */}
      {filteredPhotos.length === 0 ? (
        <p className="text-gray-500 text-center py-12">写真はありません</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredPhotos.map((photo) => (
            <div key={photo.id} className="border border-gray-200 rounded-lg p-3 hover:bg-gray-50 transition-colors">
              <div className="bg-gray-100 h-40 rounded-lg mb-2 flex items-center justify-center text-gray-400">
                {photo.url ? (
                  <img src={photo.url} alt={photo.title} className="w-full h-full object-cover rounded-lg" />
                ) : (
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                )}
              </div>
              <p className="text-sm font-medium text-gray-900 truncate">{photo.title || photo.fileName}</p>
              <p className="text-xs text-gray-500 font-mono">{photo.takenAt ? new Date(photo.takenAt).toLocaleDateString('ja-JP') : '-'}</p>
              <p className="text-xs text-gray-400">{(photo.fileSize / 1024).toFixed(1)} KB</p>
            </div>
          ))}
        </div>
      )}

      {/* Create Folder Modal */}
      {showPhotoFolderModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">写真フォルダ作成</h3>
            <input
              type="text"
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              placeholder="フォルダ名を入力"
              className="w-full px-3 py-2 border border-gray-300 rounded-md mb-4"
              onKeyPress={(e) => e.key === 'Enter' && createPhotoFolder()}
            />
            <div className="flex gap-2 justify-end">
              <button
                onClick={() => {
                  setShowPhotoFolderModal(false)
                  setNewFolderName('')
                }}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
              >
                キャンセル
              </button>
              <button
                onClick={createPhotoFolder}
                className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700"
              >
                作成
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
