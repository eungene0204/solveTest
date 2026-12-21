import 'katex/dist/katex.min.css';
import '../styles/global.css';
import type { Metadata, Viewport } from 'next';
import SearchForm from '../components/SearchForm';
import Tracking from '../components/Tracking';
import { pageMeta, SITE_URL } from '../lib/meta';
import { PREVIEW } from '../lib/problems';
import { statisticsPages, statisticsPath } from '../lib/statistics';
import { SITE_NAME } from '../site';

export const metadata: Metadata = { metadataBase: new URL(SITE_URL), ...pageMeta({ title: SITE_NAME }), verification: { google: 'cOA8DP13fw3PpXDn9N9_fsSPMHXQ8r98E7iRKy4n4bo', other: { 'naver-site-verification': 'fb7c49032d8923f67231d5a996d3f010daef24db' } } };
export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      {!PREVIEW && (
        <head>
          <script dangerouslySetInnerHTML={{ __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          ` }} />
          <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-WLKWHH3N" />
          <script
            async
            src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8335444243080631"
            crossOrigin="anonymous"
          />
        </head>
      )}
      <body>
        <header className="site-header">
          <div className="wrap">
            <a className="brand" href="/">
              {SITE_NAME}
            </a>
            <nav className="site-statistics-nav" aria-label="통계 메뉴">
              {statisticsPages.map(({ category, title }) => (
                <a key={category} href={statisticsPath(category)}>{title}</a>
              ))}
            </nav>
            <SearchForm />
          </div>
        </header>
        <main className="wrap">{children}</main>
        <footer>
          <div className="wrap footer-content">
            <small className="footer-copyright">© 2026 {SITE_NAME}</small>
            <nav className="footer-links" aria-label="사이트 안내">
              <a href="/contact/">문의하기</a>
              <a href="/terms/">이용약관</a>
            </nav>
          </div>
        </footer>
        <Tracking />
      </body>
    </html>
  );
}
