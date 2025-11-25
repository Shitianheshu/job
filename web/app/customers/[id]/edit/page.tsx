'use client'

import { use, useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getCustomer, updateCustomer, deleteCustomer } from '@/lib/api/services/customer.service'
import { Customer, UpdateCustomerInput } from '@/lib/api/types'
import { ApiClientError } from '@/lib/api/client'

export default function EditCustomerPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [initialLoading, setInitialLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [customer, setCustomer] = useState<Customer | null>(null)
  const [formData, setFormData] = useState<UpdateCustomerInput>({
    customerCode: '',
    name: '',
    kana: '',
    customerType: 'INDIVIDUAL',
    postalCode: '',
    address: '',
    phone: '',
    email: '',
    representative: '',
    contactPerson: '',
    salesRepId: '',
    businessStartDate: '',
    creditLimit: undefined,
    paymentTerms: '',
    notes: '',
  })

  useEffect(() => {
    const loadData = async () => {
      try {
        const customerData = await getCustomer(id)
        setCustomer(customerData)
        setFormData({
          customerCode: customerData.customerCode || '',
          name: customerData.name || '',
          kana: customerData.kana || '',
          customerType: customerData.customerType || 'INDIVIDUAL',
          postalCode: customerData.postalCode || '',
          address: customerData.address || '',
          phone: customerData.phone || '',
          email: customerData.email || '',
          representative: customerData.representative || '',
          contactPerson: customerData.contactPerson || '',
          salesRepId: customerData.salesRepId || '',
          businessStartDate: customerData.businessStartDate || '',
          creditLimit: customerData.creditLimit || undefined,
          paymentTerms: customerData.paymentTerms || '',
          notes: customerData.notes || '',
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
      // Remove empty string values
      const cleanedData = Object.fromEntries(
        Object.entries(formData).filter(([_, v]) => v !== '')
      ) as UpdateCustomerInput

      await updateCustomer(id, cleanedData)
      router.push(`/customers/${id}`)
      router.refresh()
    } catch (err) {
      if (err instanceof ApiClientError) {
        setError(err.message)
      } else {
        setError('顧客の更新に失敗しました')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('本当に削除しますか？この操作は取り消せません。')) return

    try {
      await deleteCustomer(id)
      router.push('/customers')
      router.refresh()
    } catch (err) {
      if (err instanceof ApiClientError) {
        alert(`削除に失敗しました: ${err.message}`)
      } else {
        alert('顧客の削除に失敗しました')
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

  if (error && !customer) {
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
                <Link href="/customers" className="px-3 py-2 text-sm font-medium text-primary-600 bg-primary-50 rounded-md">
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
              <Link href={`/customers/${id}`} className="px-4 py-2 text-gray-700 hover:text-gray-900 text-sm font-medium">
                詳細に戻る
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-bold mb-6">顧客情報編集</h2>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-6">
              {/* 基本情報 */}
              <div>
                <label className="block text-sm font-semibold mb-2">顧客コード <span className="text-red-600">*</span></label>
                <input
                  type="text"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  placeholder="CUST-001"
                  value={formData.customerCode}
                  onChange={e => setFormData({...formData, customerCode: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">顧客名 <span className="text-red-600">*</span></label>
                <input
                  type="text"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div className="col-span-2">
                <label className="block text-sm font-semibold mb-2">顧客名（カナ）</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  value={formData.kana || ''}
                  onChange={e => setFormData({...formData, kana: e.target.value})}
                />
              </div>

              {/* 顧客タイプ */}
              <div className="col-span-2">
                <label className="block text-sm font-semibold mb-2">顧客タイプ <span className="text-red-600">*</span></label>
                <div className="flex gap-6">
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="customerType"
                      value="INDIVIDUAL"
                      checked={formData.customerType === 'INDIVIDUAL'}
                      onChange={e => setFormData({...formData, customerType: e.target.value as 'INDIVIDUAL' | 'CORPORATE'})}
                      className="w-4 h-4"
                    />
                    <span>個人</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="customerType"
                      value="CORPORATE"
                      checked={formData.customerType === 'CORPORATE'}
                      onChange={e => setFormData({...formData, customerType: e.target.value as 'INDIVIDUAL' | 'CORPORATE'})}
                      className="w-4 h-4"
                    />
                    <span>法人</span>
                  </label>
                </div>
              </div>

              {/* 担当者情報 */}
              <div>
                <label className="block text-sm font-semibold mb-2">代表者名</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  value={formData.representative || ''}
                  onChange={e => setFormData({...formData, representative: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">担当者名</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  value={formData.contactPerson || ''}
                  onChange={e => setFormData({...formData, contactPerson: e.target.value})}
                />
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

              <div>
                <label className="block text-sm font-semibold mb-2">電話番号</label>
                <input
                  type="tel"
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  placeholder="03-1234-5678"
                  value={formData.phone || ''}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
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

              <div className="col-span-2">
                <label className="block text-sm font-semibold mb-2">メールアドレス</label>
                <input
                  type="email"
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  value={formData.email || ''}
                  onChange={e => setFormData({...formData, email: e.target.value})}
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
                  href={`/customers/${id}`}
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
