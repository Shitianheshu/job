'use client'

import { use, useState } from 'react'
import { getConstruction } from '@/lib/api/services/construction.service'

export default function ConstructionReportOutputPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [generatingReport, setGeneratingReport] = useState(false)

  const generateDataList = async (listType: string, format: string) => {
    setGeneratingReport(true)

    try {
      // For now, implement basic CSV export
      // Full PDF/Excel generation would require backend API implementation
      if (format === 'csv') {
        const construction = await getConstruction(id)
        let csvContent = ''
        let filename = `${listType}_${new Date().toISOString().split('T')[0]}.csv`

        // Generate CSV based on list type
        switch (listType) {
          case 'constructions':
            csvContent = 'ID,工事名,ステータス,予算,実績\n'
            csvContent += `${construction?.id},${construction?.name},${construction?.status},${construction?.budget || 0},${construction?.spent || 0}\n`
            break
          default:
            alert(`${listType}のエクスポート機能は準備中です`)
            return
        }

        // Download CSV
        const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' })
        const link = document.createElement('a')
        link.href = URL.createObjectURL(blob)
        link.download = filename
        link.click()
        URL.revokeObjectURL(link.href)
      } else {
        // PDF and Excel export require backend API implementation
        alert(`${format}形式での出力にはバックエンドAPI実装が必要です。現在はCSV形式のみ対応しています。`)
      }
    } catch (error) {
      console.error('Error generating data list:', error)
      alert('データ一覧の生成に失敗しました')
    } finally {
      setGeneratingReport(false)
    }
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">データ一覧出力</h2>
        <p className="text-sm text-gray-500">システムに登録されているデータをExcelまたはPDF形式で一覧出力できます</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* 工事一覧 */}
        <div className="border border-gray-200 rounded-lg p-6 hover:border-primary-300 transition-colors">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">工事一覧</h3>
              <p className="text-sm text-gray-600">すべての工事情報を一覧形式で出力します</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => generateDataList('constructions', 'excel')}
              disabled={generatingReport}
              className="flex-1 px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700 disabled:opacity-50 transition-colors"
            >
              Excel
            </button>
            <button
              onClick={() => generateDataList('constructions', 'pdf')}
              disabled={generatingReport}
              className="flex-1 px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700 disabled:opacity-50 transition-colors"
            >
              PDF
            </button>
          </div>
        </div>

        {/* 顧客一覧 */}
        <div className="border border-gray-200 rounded-lg p-6 hover:border-primary-300 transition-colors">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">顧客一覧</h3>
              <p className="text-sm text-gray-600">すべての顧客情報を一覧形式で出力します</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => generateDataList('customers', 'excel')}
              disabled={generatingReport}
              className="flex-1 px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700 disabled:opacity-50 transition-colors"
            >
              Excel
            </button>
            <button
              onClick={() => generateDataList('customers', 'pdf')}
              disabled={generatingReport}
              className="flex-1 px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700 disabled:opacity-50 transition-colors"
            >
              PDF
            </button>
          </div>
        </div>

        {/* 物件一覧 */}
        <div className="border border-gray-200 rounded-lg p-6 hover:border-primary-300 transition-colors">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">物件一覧</h3>
              <p className="text-sm text-gray-600">すべての物件情報を一覧形式で出力します</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => generateDataList('properties', 'excel')}
              disabled={generatingReport}
              className="flex-1 px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700 disabled:opacity-50 transition-colors"
            >
              Excel
            </button>
            <button
              onClick={() => generateDataList('properties', 'pdf')}
              disabled={generatingReport}
              className="flex-1 px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700 disabled:opacity-50 transition-colors"
            >
              PDF
            </button>
          </div>
        </div>

        {/* 従業員一覧 */}
        <div className="border border-gray-200 rounded-lg p-6 hover:border-primary-300 transition-colors">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">従業員一覧</h3>
              <p className="text-sm text-gray-600">すべての従業員情報を一覧形式で出力します</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => generateDataList('employees', 'excel')}
              disabled={generatingReport}
              className="flex-1 px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700 disabled:opacity-50 transition-colors"
            >
              Excel
            </button>
            <button
              onClick={() => generateDataList('employees', 'pdf')}
              disabled={generatingReport}
              className="flex-1 px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700 disabled:opacity-50 transition-colors"
            >
              PDF
            </button>
          </div>
        </div>

        {/* 写真一覧 */}
        <div className="border border-gray-200 rounded-lg p-6 hover:border-primary-300 transition-colors">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">写真一覧</h3>
              <p className="text-sm text-gray-600">すべての写真情報を一覧形式で出力します</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => generateDataList('photos', 'excel')}
              disabled={generatingReport}
              className="flex-1 px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700 disabled:opacity-50 transition-colors"
            >
              Excel
            </button>
            <button
              onClick={() => generateDataList('photos', 'pdf')}
              disabled={generatingReport}
              className="flex-1 px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700 disabled:opacity-50 transition-colors"
            >
              PDF
            </button>
          </div>
        </div>

        {/* 資料一覧 */}
        <div className="border border-gray-200 rounded-lg p-6 hover:border-primary-300 transition-colors">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">資料一覧</h3>
              <p className="text-sm text-gray-600">すべての資料情報を一覧形式で出力します</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => generateDataList('documents', 'excel')}
              disabled={generatingReport}
              className="flex-1 px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700 disabled:opacity-50 transition-colors"
            >
              Excel
            </button>
            <button
              onClick={() => generateDataList('documents', 'pdf')}
              disabled={generatingReport}
              className="flex-1 px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700 disabled:opacity-50 transition-colors"
            >
              PDF
            </button>
          </div>
        </div>

        {/* 報告一覧 */}
        <div className="border border-gray-200 rounded-lg p-6 hover:border-primary-300 transition-colors">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">報告一覧</h3>
              <p className="text-sm text-gray-600">すべての報告情報を一覧形式で出力します</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => generateDataList('reports', 'excel')}
              disabled={generatingReport}
              className="flex-1 px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700 disabled:opacity-50 transition-colors"
            >
              Excel
            </button>
            <button
              onClick={() => generateDataList('reports', 'pdf')}
              disabled={generatingReport}
              className="flex-1 px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700 disabled:opacity-50 transition-colors"
            >
              PDF
            </button>
          </div>
        </div>

        {/* 工程一覧 */}
        <div className="border border-gray-200 rounded-lg p-6 hover:border-primary-300 transition-colors">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">工程一覧</h3>
              <p className="text-sm text-gray-600">すべての工程情報を一覧形式で出力します</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => generateDataList('schedules', 'excel')}
              disabled={generatingReport}
              className="flex-1 px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700 disabled:opacity-50 transition-colors"
            >
              Excel
            </button>
            <button
              onClick={() => generateDataList('schedules', 'pdf')}
              disabled={generatingReport}
              className="flex-1 px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700 disabled:opacity-50 transition-colors"
            >
              PDF
            </button>
          </div>
        </div>

        {/* イベント一覧 */}
        <div className="border border-gray-200 rounded-lg p-6 hover:border-primary-300 transition-colors">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">イベント一覧</h3>
              <p className="text-sm text-gray-600">すべてのイベント情報を一覧形式で出力します</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => generateDataList('events', 'excel')}
              disabled={generatingReport}
              className="flex-1 px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700 disabled:opacity-50 transition-colors"
            >
              Excel
            </button>
            <button
              onClick={() => generateDataList('events', 'pdf')}
              disabled={generatingReport}
              className="flex-1 px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700 disabled:opacity-50 transition-colors"
            >
              PDF
            </button>
          </div>
        </div>
      </div>

      {generatingReport && (
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center gap-3">
            <svg className="animate-spin h-5 w-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span className="text-sm text-blue-800">データ一覧を生成しています...</span>
          </div>
        </div>
      )}

      <div className="mt-8 p-4 bg-gray-50 rounded-lg">
        <h3 className="text-sm font-semibold text-gray-900 mb-2">データ一覧出力について</h3>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>• Excel形式では編集可能な一覧表が出力されます</li>
          <li>• PDF形式では印刷に適した一覧表が出力されます</li>
          <li>• システムに登録されている最新データが出力されます</li>
          <li>• 各データは登録日時順でソートされています</li>
        </ul>
      </div>
    </div>
  )
}
