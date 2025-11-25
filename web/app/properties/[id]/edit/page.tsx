'use client'

import { use, useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getCustomers } from '@/lib/api/services/customer.service'
import { getProperty, updateProperty, deleteProperty } from '@/lib/api/services/property.service'
import { Property, Customer, UpdatePropertyInput } from '@/lib/api/types'
import { ApiClientError } from '@/lib/api/client'

export default function EditPropertyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const [customers, setCustomers] = useState<Customer[]>([])
  const [loading, setLoading] = useState(false)
  const [initialLoading, setInitialLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [property, setProperty] = useState<Property | null>(null)
  const [formData, setFormData] = useState<UpdatePropertyInput>({
    customerId: '',
    name: '',
    postalCode: '',
    address: '',
    propertyType: null,
    structure: '',
    floors: undefined,
    totalFloorArea: undefined,
    buildYear: undefined,
    owner: '',
    notes: '',
  })

  useEffect(() => {
    const loadData = async () => {
      try {
        const [customersData, propertyData] = await Promise.all([
          getCustomers(),
          getProperty(id),
        ])

        setCustomers(customersData.data)
        setProperty(propertyData)
        setFormData({
          customerId: propertyData.customerId,
          name: propertyData.name,
          postalCode: propertyData.postalCode || '',
          address: propertyData.address || '',
          propertyType: propertyData.propertyType || null,
          structure: propertyData.structure || '',
          floors: propertyData.floors || undefined,
          totalFloorArea: propertyData.totalFloorArea || undefined,
          buildYear: propertyData.buildYear || undefined,
          owner: propertyData.owner || '',
          notes: propertyData.notes || '',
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
      const cleanedData: UpdatePropertyInput = {
        customerId: formData.customerId,
        name: formData.name,
        postalCode: formData.postalCode || null,
        address: formData.address || null,
        propertyType: formData.propertyType,
        structure: formData.structure || null,
        floors: formData.floors || null,
        totalFloorArea: formData.totalFloorArea || null,
        buildYear: formData.buildYear || null,
        owner: formData.owner || null,
        notes: formData.notes || null,
      }

      await updateProperty(id, cleanedData)
      router.push(`/properties/${id}`)
      router.refresh()
    } catch (err) {
      if (err instanceof ApiClientError) {
        setError(err.message)
      } else {
        setError('物件の更新に失敗しました')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('本当に削除しますか？この操作は取り消せません。')) return

    try {
      await deleteProperty(id)
      router.push('/properties')
      router.refresh()
    } catch (err) {
      if (err instanceof ApiClientError) {
        alert(`削除に失敗しました: ${err.message}`)
      } else {
        alert('物件の削除に失敗しました')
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

  if (error && !property) {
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
                <Link href="/constructions" className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition">
                  工事
                </Link>
                <Link href="/customers" className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition">
                  顧客
                </Link>
                <Link href="/properties" className="px-3 py-2 text-sm font-medium text-primary-600 bg-primary-50 rounded-md">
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
              <Link href={`/properties/${id}`} className="px-4 py-2 text-gray-700 hover:text-gray-900 text-sm font-medium">
                詳細に戻る
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-bold mb-6">物件情報編集</h2>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold mb-2">顧客 <span className="text-red-600">*</span></label>
                <select
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  value={formData.customerId}
                  onChange={e => setFormData({...formData, customerId: e.target.value})}
                >
                  <option value="">選択してください</option>
                  {customers.map((customer) => (
                    <option key={customer.id} value={customer.id}>
                      {customer.name} ({customer.customerCode})
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-span-2">
                <label className="block text-sm font-semibold mb-2">物件名 <span className="text-red-600">*</span></label>
                <input
                  type="text"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">物件タイプ</label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  value={formData.propertyType || ''}
                  onChange={e => setFormData({...formData, propertyType: e.target.value ? e.target.value as 'OFFICE_BUILDING' | 'HOUSE' | 'APARTMENT' : null})}
                >
                  <option value="">選択してください</option>
                  <option value="OFFICE_BUILDING">オフィスビル</option>
                  <option value="HOUSE">一戸建て</option>
                  <option value="APARTMENT">集合住宅</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">郵便番号</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  placeholder="123-4567"
                  value={formData.postalCode || ''}
                  onChange={e => setFormData({...formData, postalCode: e.target.value})}
                />
              </div>

              <div className="col-span-2">
                <label className="block text-sm font-semibold mb-2">住所</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  placeholder="東京都千代田区..."
                  value={formData.address || ''}
                  onChange={e => setFormData({...formData, address: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">建物構造</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  placeholder="鉄筋コンクリート造"
                  value={formData.structure || ''}
                  onChange={e => setFormData({...formData, structure: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">階数</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  placeholder="10"
                  value={formData.floors || ''}
                  onChange={e => setFormData({...formData, floors: e.target.value ? Number(e.target.value) : undefined})}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">延床面積（㎡）</label>
                <input
                  type="number"
                  step="0.01"
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  placeholder="1000.00"
                  value={formData.totalFloorArea || ''}
                  onChange={e => setFormData({...formData, totalFloorArea: e.target.value ? Number(e.target.value) : undefined})}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">築年</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  placeholder="2020"
                  value={formData.buildYear || ''}
                  onChange={e => setFormData({...formData, buildYear: e.target.value ? Number(e.target.value) : undefined})}
                />
              </div>

              <div className="col-span-2">
                <label className="block text-sm font-semibold mb-2">所有者</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  value={formData.owner || ''}
                  onChange={e => setFormData({...formData, owner: e.target.value})}
                />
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
                  href={`/properties/${id}`}
                  className="px-6 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded inline-block text-center"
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
