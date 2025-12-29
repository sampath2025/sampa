import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import './button.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Job Hunter AI - The Last Job Tool You Need',
  description: 'Unified job aggregation, Kanban tracking, and AI resume tailoring.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
