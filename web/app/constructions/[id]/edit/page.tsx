'use client'

import { use, useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getConstruction, updateConstruction, deleteConstruction } from '@/lib/api/services/construction.service'
import { getProperties } from '@/lib/api/services/property.service'
import { getConstructionTypes } from '@/lib/api/services/construction-type.service'
import { getEmployees } from '@/lib/api/services/employee.service'
import { Construction, UpdateConstructionInput, Property, ConstructionType, Employee } from '@/lib/api/types'
import { ApiClientError } from '@/lib/api/client'

export default function EditConstructionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const [properties, setProperties] = useState<Property[]>([])
  const [constructionTypes, setConstructionTypes] = useState<ConstructionType[]>([])
  const [employees, setEmployees] = useState<Employee[]>([])
  const [construction, setConstruction] = useState<Construction | null>(null)
  const [loading, setLoading] = useState(false)
  const [initialLoading, setInitialLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState<UpdateConstructionInput>({
    customerId: '',
    propertyId: '',
    name: '',
    constructionTypeId: '',
    managerId: '',
    location: '',
    startDate: '',
    endDate: '',
    actualEndDate: '',
    budget: undefined,
    spent: undefined,
    progress: undefined,
    status: 'PLANNING',
    notes: '',
    detailsRichText: '',
  })

  useEffect(() => {
    const loadData = async () => {
      try {
        const [propertiesData, typesData, employeesData, constructionData] = await Promise.all([
          getProperties(),
          getConstructionTypes(),
          getEmployees(),
          getConstruction(id),
        ])

        setProperties(propertiesData.data)
        setConstructionTypes(typesData.data)
        setEmployees(employeesData.data)
        setConstruction(constructionData)
        setFormData({
          customerId: constructionData.customerId,
          propertyId: constructionData.propertyId,
          name: constructionData.name,
          constructionTypeId: constructionData.constructionTypeId || '',
          managerId: constructionData.managerId || '',
          location: constructionData.location || '',
          startDate: constructionData.startDate ? constructionData.startDate.split('T')[0] : '',
          endDate: constructionData.endDate ? constructionData.endDate.split('T')[0] : '',
          actualEndDate: constructionData.actualEndDate ? constructionData.actualEndDate.split('T')[0] : '',
          budget: constructionData.budget || undefined,
          spent: constructionData.spent || undefined,
          progress: constructionData.progress || undefined,
          status: constructionData.status,
          notes: constructionData.notes || '',
          detailsRichText: constructionData.detailsRichText || '',
        })
        setInitialLoading(false)
      } catch (err) {
        if (err instanceof ApiClientError) {
          setError(err.message)
        } else {
          setError('データの読み込みに失敗しました')
        }
        setInitialLoading(false)
      }
    }

    loadData()
  }, [id])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const cleanedData: UpdateConstructionInput = {
        customerId: formData.customerId,
        propertyId: formData.propertyId || null,
        name: formData.name,
        constructionTypeId: formData.constructionTypeId || null,
        managerId: formData.managerId || null,
        location: formData.location || null,
        startDate: formData.startDate || null,
        endDate: formData.endDate || null,
        actualEndDate: formData.actualEndDate || null,
        budget: formData.budget || null,
        spent: formData.spent || null,
        progress: formData.progress || null,
        status: formData.status,
        notes: formData.notes || null,
        detailsRichText: formData.detailsRichText || null,
      }

      await updateConstruction(id, cleanedData)
      router.push(`/constructions/${id}`)
      router.refresh()
    } catch (err) {
      if (err instanceof ApiClientError) {
        setError(err.message)
      } else {
        setError('工事の更新に失敗しました')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('本当に削除しますか？この操作は取り消せません。')) return

    try {
      await deleteConstruction(id)
      router.push('/constructions')
      router.refresh()
    } catch (err) {
      if (err instanceof ApiClientError) {
        alert(`削除に失敗しました: ${err.message}`)
      } else {
        alert('工事の削除に失敗しました')
      }
    }
  }

  if (initialLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">読み込み中...</p>
        </div>
      </div>
    )
  }

  if (error && !construction) {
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
              <Link href="/constructions" className="px-4 py-2 text-gray-700 hover:text-gray-900 text-sm font-medium">
                一覧に戻る
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-bold mb-6">工事情報編集</h2>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold mb-2">物件 <span className="text-red-600">*</span></label>
                <select
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  value={formData.propertyId}
                  onChange={e => setFormData({...formData, propertyId: e.target.value})}
                >
                  <option value="">選択してください</option>
                  {properties.map((property) => (
                    <option key={property.id} value={property.id}>
                      {property.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">工事種別</label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  value={formData.constructionTypeId || ''}
                  onChange={e => setFormData({...formData, constructionTypeId: e.target.value})}
                >
                  <option value="">選択してください</option>
                  {constructionTypes.map((type) => (
                    <option key={type.id} value={type.id}>
                      {type.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">担当者</label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  value={formData.managerId || ''}
                  onChange={e => setFormData({...formData, managerId: e.target.value})}
                >
                  <option value="">選択してください</option>
                  {employees.map((employee) => (
                    <option key={employee.id} value={employee.id}>
                      {employee.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-span-2">
                <label className="block text-sm font-semibold mb-2">工事名 <span className="text-red-600">*</span></label>
                <input
                  type="text"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div className="col-span-2">
                <label className="block text-sm font-semibold mb-2">場所</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  value={formData.location || ''}
                  onChange={e => setFormData({...formData, location: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">予算</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  value={formData.budget || ''}
                  onChange={e => setFormData({...formData, budget: e.target.value ? Number(e.target.value) : undefined})}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">実績</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  value={formData.spent || ''}
                  onChange={e => setFormData({...formData, spent: e.target.value ? Number(e.target.value) : undefined})}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">進捗率（%）</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  value={formData.progress || ''}
                  onChange={e => setFormData({...formData, progress: e.target.value ? Number(e.target.value) : undefined})}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">着工日</label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  value={formData.startDate || ''}
                  onChange={e => setFormData({...formData, startDate: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">完工予定日</label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  value={formData.endDate || ''}
                  onChange={e => setFormData({...formData, endDate: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">実際の完工日</label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  value={formData.actualEndDate || ''}
                  onChange={e => setFormData({...formData, actualEndDate: e.target.value})}
                />
              </div>

              <div className="col-span-2">
                <label className="block text-sm font-semibold mb-2">ステータス</label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  value={formData.status}
                  onChange={e => setFormData({...formData, status: e.target.value as 'PLANNING' | 'IN_PROGRESS' | 'COMPLETED' | 'ON_HOLD' | 'CANCELLED'})}
                >
                  <option value="PLANNING">計画中</option>
                  <option value="IN_PROGRESS">施工中</option>
                  <option value="COMPLETED">完了</option>
                  <option value="ON_HOLD">保留中</option>
                  <option value="CANCELLED">中止</option>
                </select>
              </div>

              <div className="col-span-2">
                <label className="block text-sm font-semibold mb-2">備考</label>
                <textarea
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  value={formData.notes || ''}
                  onChange={e => setFormData({...formData, notes: e.target.value})}
                />
              </div>
            </div>

            <div className="mt-6 flex gap-4 justify-between">
              <button
                type="button"
                onClick={handleDelete}
                className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded"
              >
                削除
              </button>
              <div className="flex gap-4">
                <Link
                  href="/constructions"
                  className="px-6 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded"
                >
                  キャンセル
                </Link>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded disabled:opacity-50"
                >
                  {loading ? '更新中...' : '更新する'}
                </button>
              </div>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}
