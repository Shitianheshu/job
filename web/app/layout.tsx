import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '統合PF',
  description: '工事管理統合プラットフォーム',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  )
}
