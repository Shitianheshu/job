'use client'

import Link from 'next/link'
import { use, useState, useEffect } from 'react'
import { getPhotoAlbums } from '@/lib/api/services/photo-album.service'

export default function ConstructionPhotoAlbumsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [photoAlbums, setPhotoAlbums] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const photoAlbumsRes = await getPhotoAlbums({ constructionId: id })
        setPhotoAlbums(photoAlbumsRes.data)
      } catch (err) {
        console.error('Error fetching photo albums:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [id])

  if (loading) {
    return null
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900">写真台帳</h2>
        <Link
          href={`/constructions/${id}/photo-albums/new`}
          className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors"
        >
          新規作成
        </Link>
      </div>

      {photoAlbums.length === 0 ? (
        <p className="text-gray-500 text-center py-12">写真台帳はありません</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {photoAlbums.map((album) => (
            <Link
              key={album.id}
              href={`/constructions/${id}/photo-albums/${album.id}`}
              className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 hover:border-primary-300 transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{album.name}</h3>
                  {album.description && (
                    <p className="text-sm text-gray-600 line-clamp-2">{album.description}</p>
                  )}
                </div>
                <svg className="w-5 h-5 text-gray-400 flex-shrink-0 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div className="flex items-center gap-4 text-xs text-gray-500">
                <div className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {album.photoIds ? JSON.parse(album.photoIds).length : 0}枚
                </div>
                <div className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {new Date(album.updatedAt).toLocaleDateString('ja-JP')}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
