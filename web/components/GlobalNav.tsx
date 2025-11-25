import Link from 'next/link'

interface GlobalNavProps {
  currentPath?: string
}

export default function GlobalNav({ currentPath }: GlobalNavProps) {
  const isActive = (path: string) => {
    return currentPath === path ? 'text-primary-600 bg-primary-50' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
  }

  return (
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
              <Link href="/" className={`px-3 py-2 text-sm font-medium rounded-md transition ${isActive('/')}`}>
                ダッシュボード
              </Link>
              <Link href="/constructions" className={`px-3 py-2 text-sm font-medium rounded-md transition ${isActive('/constructions')}`}>
                工事
              </Link>
              <Link href="/customers" className={`px-3 py-2 text-sm font-medium rounded-md transition ${isActive('/customers')}`}>
                顧客
              </Link>
              <Link href="/properties" className={`px-3 py-2 text-sm font-medium rounded-md transition ${isActive('/properties')}`}>
                物件
              </Link>
              <div className="relative group">
                <button className={`px-3 py-2 text-sm font-medium rounded-md flex items-center gap-1 ${
                  ['/reports', '/memos', '/photos', '/documents', '/users', '/employees', '/roles', '/promotions', '/events', '/master', '/templates'].some(p => currentPath?.startsWith(p))
                    ? 'text-primary-600 bg-primary-50'
                    : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
                } transition`}>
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
            {/* 各ページで個別のアクションボタンを追加できるようにslotを用意 */}
          </div>
        </div>
      </div>
    </header>
  )
}
