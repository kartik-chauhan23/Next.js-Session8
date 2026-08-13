import Layout from '../components/Layout';
import { getTrendingMovies } from '../lib/mockApi';

export async function getStaticProps() {
  const movies = await getTrendingMovies();
  return {
    props: { movies },
    revalidate: 3600
  };
}

export default function TrendingMovies({ movies }) {
  return (
    <Layout title="Trending Movies" subtitle="Static Generation with getStaticProps + ISR.">
      <section className="section-heading"><span className="pill">SSG</span><h2>Trending now</h2><p>Movie data is prepared at build time and refreshed every hour.</p></section>
      <section className="movie-grid">
        {movies.map((movie) => (
          <article className="movie-card" key={movie.id}>
            <img src={movie.poster} alt={`${movie.title} poster`} />
            <div className="card-content"><span>{movie.genre} • {movie.year}</span><h3>{movie.title}</h3></div>
          </article>
        ))}
      </section>
    </Layout>
  );
}
