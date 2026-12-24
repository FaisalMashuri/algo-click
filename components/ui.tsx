// Komponen yang dipakai semua halaman, supaya tampilannya sama.
import Link from 'next/link';

export type Crumb={label:string;href?:string};

export function AppHeader({crumbs=[],title,children}:{crumbs?:Crumb[];title?:string;children?:React.ReactNode}){
  return <header className="app-header">
    <Link className="app-brand" href="/"><span aria-hidden="true">∅</span> NULL &amp; VOID</Link>
    {crumbs.length>0&&<nav className="app-crumbs" aria-label="Lokasi">{crumbs.map(c=>c.href?<Link key={c.label} href={c.href}>{c.label}</Link>:<strong key={c.label}>{c.label}</strong>)}</nav>}
    {title&&<h1>{title}</h1>}
    <div className="app-actions">{children??<nav aria-label="Utama"><Link href="/learn">DSA</Link></nav>}</div>
  </header>;
}

export function Card({href,children}:{href?:string;children:React.ReactNode}){
  return href?<Link className="ui-card link" href={href}>{children}</Link>:<div className="ui-card">{children}</div>;
}

export function Badge({tone='plain',children}:{tone?:'plain'|'ready'|'easy'|'medium'|'hard';children:React.ReactNode}){
  return <span className={'ui-badge '+tone}>{children}</span>;
}
