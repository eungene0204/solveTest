export default function ExamLinks({ links }: { links: { href: string; label: string }[] }) {
  return (
    <ul>
      {links.map(({ href, label }) => (
        <li key={href}>
          <a href={href}>
            {label}
            <span aria-hidden="true">›</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
