import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Neil Patel — Data Science & Business', description: 'Neil Patel, B.S. in Data Science candidate at UNC Chapel Hill. Exploring the intersection of finance, analytics, consulting, and artificial intelligence.', robots: { index: true, follow: true } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: `try{document.documentElement.dataset.theme=localStorage.getItem('theme')||'dark'}catch{}` }} /></head><body>{children}</body></html>;
}
