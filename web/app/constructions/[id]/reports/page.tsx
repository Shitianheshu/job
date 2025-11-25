'use client'

import Link from 'next/link'
import { use, useState, useEffect } from 'react'
import { getReports } from '@/lib/api/services/report.service'

export default function ConstructionReportsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [reports, setReports] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const reportsRes = await getReports({ constructionId: id })
        setReports(reportsRes.data)
      } catch (err) {
        console.error('Error fetching reports:', err)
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
        <h2 className="text-xl font-semibold text-gray-900">報告書</h2>
        <Link
          href={`/constructions/${id}/reports/new`}
          className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors"
        >
          新規報告
        </Link>
      </div>
      {reports.length === 0 ? (
        <p className="text-gray-500 text-center py-12">報告書はありません</p>
      ) : (
        <div className="space-y-4">
          {reports.map((report) => (
            <div key={report.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`inline-flex px-3 py-1 rounded-md text-xs font-semibold ${
                      report.status === 'APPROVED' ? 'bg-green-100 text-green-700' :
                      report.status === 'SUBMITTED' ? 'bg-blue-100 text-blue-700' :
                      report.status === 'REJECTED' ? 'bg-red-100 text-red-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {report.status === 'APPROVED' ? '承認済' :
                       report.status === 'SUBMITTED' ? '提出済' :
                       report.status === 'REJECTED' ? '却下' : '下書き'}
                    </span>
                    <h3 className="text-lg font-semibold text-gray-900">{report.title}</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{report.content.substring(0, 100)}...</p>
                  <div className="flex gap-4 text-sm text-gray-500">
                    <span>報告日: {new Date(report.reportDate).toLocaleDateString('ja-JP')}</span>
                    <span>作成者: {report.creator?.employee?.name || '-'}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
