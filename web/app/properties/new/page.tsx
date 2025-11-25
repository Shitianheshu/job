'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getCustomers } from '@/lib/api/services/customer.service'
import { createProperty } from '@/lib/api/services/property.service'
import { CreatePropertyInput, Customer } from '@/lib/api/types'
import { ApiClientError } from '@/lib/api/client'

export default function NewPropertyPage() {
  const router = useRouter()
  const [customers, setCustomers] = useState<Customer[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState<CreatePropertyInput>({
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
    const loadCustomers = async () => {
      try {
        const response = await getCustomers()
        setCustomers(response.data)
      } catch (err) {
        console.error('Failed to load customers:', err)
      }
    }
    loadCustomers()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      // Remove empty string values and convert to appropriate types
      const cleanedData: CreatePropertyInput = {
        customerId: formData.customerId,
        name: formData.name,
        postalCode: formData.postalCode || null,
        address: formData.address || null,
        propertyType: formData.propertyType || null,
        structure: formData.structure || null,
        floors: formData.floors || null,
        totalFloorArea: formData.totalFloorArea || null,
        buildYear: formData.buildYear || null,
        owner: formData.owner || null,
        notes: formData.notes || null,
      }

      const property = await createProperty(cleanedData)
      router.push(`/properties/${property.id}`)
      router.refresh()
    } catch (err) {
      if (err instanceof ApiClientError) {
        setError(err.message)
      } else {
        setError('物件の作成に失敗しました')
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
              <Link href="/properties" className="px-4 py-2 text-gray-700 hover:text-gray-900 text-sm font-medium">
                一覧に戻る
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-bold mb-6">物件情報</h2>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-6">
              {/* 基本情報 */}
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

              <div>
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

              {/* 住所情報 */}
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
                  placeholder="東京都千代田区丸の内1-1-1 〇〇ビル 5F"
                  value={formData.address || ''}
                  onChange={e => setFormData({...formData, address: e.target.value})}
                />
              </div>

              {/* 建物情報 */}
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
                  placeholder="5"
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
                  placeholder="100.00"
                  value={formData.totalFloorArea || ''}
                  onChange={e => setFormData({...formData, totalFloorArea: e.target.value ? Number(e.target.value) : undefined})}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">築年</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  placeholder="2010"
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

            <div className="mt-6 flex gap-4 justify-end">
              <Link
                href="/properties"
                className="px-6 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded"
              >
                キャンセル
              </Link>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded disabled:opacity-50"
              >
                {loading ? '登録中...' : '登録する'}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}
