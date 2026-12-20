'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '../AppProvider';

const LINKS = [
  ['/', 'Home'],
  ['/templates', 'Templates'],
  ['/saved', 'My Resumes'],
];

export default function Nav() {
  const pathname = usePathname();
  const { newResume } = useApp();
  if (pathname === '/builder') return null; // the builder has its own toolbar
  return (
    <header className="top">
      <Link href="/" className="lg">
        Resume<em>Maker</em>
      </Link>
      <nav>
        {LINKS.map(([href, label]) => (
          <Link key={href} href={href} className={'nl' + (pathname === href ? ' on' : '')}>
            {label}
          </Link>
        ))}
      </nav>
      <button className="btn" onClick={newResume}>
        Create My Resume
      </button>
    </header>
  );
}
