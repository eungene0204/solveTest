import { SITE_URL } from '../lib/meta';
import { PREVIEW } from '../lib/problems';
import JsonLd from './JsonLd';

type Crumb = { label: string; href: string };

export default function Breadcrumbs({ parents = [], current, indexable = true }: {
  parents?: Crumb[];
  current: Crumb;
  indexable?: boolean;
}) {
  const links = [{ label: '시험 목록', href: '/' }, ...parents];

  return (
    <nav className="crumbs" aria-label="현재 위치">
      <ol>
        {links.map(({ label, href }) => <li key={href}><a href={href}>{label}</a></li>)}
        <li aria-current="page">{current.label}</li>
      </ol>
      {indexable && !PREVIEW && <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [...links, current].map(({ label, href }, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: label,
          item: new URL(href, SITE_URL).href,
        })),
      }} />}
    </nav>
  );
}
