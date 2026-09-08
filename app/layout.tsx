import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Han Li - Software Engineer',
  description: 'Software Engineer specializing in operating systems, virtualization, and full-stack development. Currently at Isuzu, previously an intern on QEMU/KVM at IBM, and pursuing Computer Science at the University of Michigan.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}

