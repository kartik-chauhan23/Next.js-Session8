import Layout from '../components/Layout';
import { fetchLatestAlbums } from '../lib/mockGraphql';

export async function getStaticProps() {
  const albums = await fetchLatestAlbums();
  return { props: { albums }, revalidate: 1800 };
}

export default function LatestAlbums({ albums }) {
  return (
    <Layout title="Latest Albums" subtitle="GraphQL query executed inside getStaticProps.">
      <section className="section-heading"><span className="pill">GraphQL</span><h2>Fresh from the mock music API</h2><p>The page runs a typed GraphQL query for exactly five albums during static generation.</p></section>
      <section className="album-list">
        {albums.map((album, index) => (
          <article className="album-card" key={album.id}><div className="album-number">{String(index + 1).padStart(2, '0')}</div><div><h3>{album.name}</h3><p>{album.artist}</p></div><span>{album.year}</span></article>
        ))}
      </section>
      <pre className="code-preview">{`query LatestAlbums($limit: Int!) {\n  latestAlbums(limit: $limit) {\n    id\n    name\n    artist\n    year\n  }\n}`}</pre>
    </Layout>
  );
}
