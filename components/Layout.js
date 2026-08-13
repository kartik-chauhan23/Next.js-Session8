import Link from 'next/link';

export default function Layout({ children, title, subtitle }) {
  return (
    <main className="site-shell">
      <header className="topbar">
        <div>
          <span className="eyebrow">Next.js Assignment</span>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
        <nav>
          <Link href="/">Home</Link>
          <Link href="/trending-movies">Movies</Link>
          <Link href="/my-orders">Orders</Link>
          <Link href="/latest-albums">Albums</Link>
        </nav>
      </header>
      {children}
      <footer>SSR • SSG • Dynamic Routes • GraphQL</footer>
    </main>
  );
}
