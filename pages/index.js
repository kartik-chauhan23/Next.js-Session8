import Link from 'next/link';
import Layout from '../components/Layout';

const tasks = [
  ['01', 'Trending Movies', '/trending-movies', 'SSG with getStaticProps'],
  ['02', 'My Orders', '/my-orders', 'SSR with getServerSideProps'],
  ['03', 'Product Details', '/products/FK101', 'Dynamic SSG with getStaticPaths'],
  ['04', 'Latest Albums', '/latest-albums', 'GraphQL inside getStaticProps'],
  ['05', 'SSR vs SSG Diagram', '/diagrams/ssr-vs-ssg.png', 'Visual comparison + explanation']
];

export default function Home() {
  return (
    <Layout title="Next.js Rendering Lab" subtitle="A polished implementation of five SSR, SSG, dynamic routing and GraphQL tasks.">
      <section className="hero-card">
        <div>
          <span className="pill">Production-style structure</span>
          <h2>Rendering strategies, demonstrated clearly.</h2>
          <p>Open each assignment from the cards below. The project uses the Next.js Pages Router and keeps data, UI components and utilities separated.</p>
        </div>
        <div className="hero-stat"><strong>5</strong><span>Tasks completed</span></div>
      </section>
      <section className="task-grid">
        {tasks.map(([number, name, href, method]) => (
          <Link className="task-card" href={href} key={number}>
            <span className="task-number">{number}</span>
            <h3>{name}</h3>
            <p>{method}</p>
            <span className="open-link">Open →</span>
          </Link>
        ))}
      </section>
    </Layout>
  );
}
