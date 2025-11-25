'use client'

import Link from 'next/link'
import { use, useState, useEffect } from 'react'
import { getDocuments } from '@/lib/api/services/document.service'
import { createDocumentFolder as createDocumentFolderAPI, getDocumentFolders } from '@/lib/api/services/document-folder.service'
import { ApiClientError } from '@/lib/api/client'

export default function ConstructionDocumentsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [documents, setDocuments] = useState<any[]>([])
  const [documentFolders, setDocumentFolders] = useState<any[]>([])
  const [selectedDocumentFolder, setSelectedDocumentFolder] = useState<string | null>(null)
  const [showDocumentFolderModal, setShowDocumentFolderModal] = useState(false)
  const [newFolderName, setNewFolderName] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const [documentsRes, documentFoldersRes] = await Promise.all([
          getDocuments({ constructionId: id }).catch(() => ({ data: [] })),
          getDocumentFolders({ constructionId: id }).catch(() => ({ data: [] })),
        ])
        setDocuments(documentsRes.data)
        setDocumentFolders(documentFoldersRes.data)
      } catch (err) {
        console.error('Error fetching documents:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [id])

  const createDocumentFolder = async () => {
    if (!newFolderName.trim()) {
      alert('フォルダ名を入力してください')
      return
    }

    try {
      await createDocumentFolderAPI({
        constructionId: id,
        name: newFolderName.trim(),
      })
      alert('フォルダを作成しました')
      setShowDocumentFolderModal(false)
      setNewFolderName('')
      // Refresh document folders list
      const documentFoldersRes = await getDocumentFolders({ constructionId: id })
      setDocumentFolders(documentFoldersRes.data)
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

  const filteredDocuments = selectedDocumentFolder
    ? documents.filter(d => d.folderId === selectedDocumentFolder)
    : documents

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900">資料管理</h2>
        <div className="flex gap-2">
          <button
            onClick={() => setShowDocumentFolderModal(true)}
            className="px-4 py-2 bg-gray-600 text-white text-sm font-medium rounded-lg hover:bg-gray-700 transition-colors"
          >
            フォルダ作成
          </button>
          <Link
            href={`/constructions/${id}/documents/new`}
            className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors"
          >
            アップロード
          </Link>
        </div>
      </div>

      {/* Folder List */}
      {documentFolders.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <button
              onClick={() => setSelectedDocumentFolder(null)}
              className={`px-3 py-1 text-sm rounded-md transition ${
                selectedDocumentFolder === null
                  ? 'bg-primary-100 text-primary-700 font-medium'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              すべて
            </button>
            {documentFolders.map((folder) => (
              <button
                key={folder.id}
                onClick={() => setSelectedDocumentFolder(folder.id)}
                className={`px-3 py-1 text-sm rounded-md transition flex items-center gap-1 ${
                  selectedDocumentFolder === folder.id
                    ? 'bg-primary-100 text-primary-700 font-medium'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                </svg>
                {folder.name} ({folder.documents?.length || 0})
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Document Table */}
      {filteredDocuments.length === 0 ? (
        <p className="text-gray-500 text-center py-12">資料はありません</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="px-4 py-3 text-left font-semibold text-gray-900">タイトル</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-900">ファイル名</th>
                <th className="px-4 py-3 text-center font-semibold text-gray-900">サイズ</th>
                <th className="px-4 py-3 text-center font-semibold text-gray-900">バージョン</th>
                <th className="px-4 py-3 text-center font-semibold text-gray-900">公開</th>
                <th className="px-4 py-3 text-center font-semibold text-gray-900">更新日</th>
              </tr>
            </thead>
            <tbody>
              {filteredDocuments.map((doc) => (
                <tr key={doc.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">{doc.title}</td>
                  <td className="px-4 py-3 font-mono text-xs text-gray-600">{doc.fileName}</td>
                  <td className="px-4 py-3 text-center text-gray-900">{(doc.fileSize / 1024).toFixed(1)} KB</td>
                  <td className="px-4 py-3 text-center text-gray-900">v{doc.version}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`inline-flex px-2 py-1 rounded-md text-xs font-semibold ${
                      doc.isPublic ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {doc.isPublic ? '公開' : '非公開'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center font-mono text-xs text-gray-900">
                    {new Date(doc.updatedAt).toLocaleDateString('ja-JP')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Create Folder Modal */}
      {showDocumentFolderModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">資料フォルダ作成</h3>
            <input
              type="text"
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              placeholder="フォルダ名を入力"
              className="w-full px-3 py-2 border border-gray-300 rounded-md mb-4"
              onKeyPress={(e) => e.key === 'Enter' && createDocumentFolder()}
            />
            <div className="flex gap-2 justify-end">
              <button
                onClick={() => {
                  setShowDocumentFolderModal(false)
                  setNewFolderName('')
                }}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
              >
                キャンセル
              </button>
              <button
                onClick={createDocumentFolder}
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
