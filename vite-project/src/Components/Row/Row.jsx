import MovieCard from "../MovieCard/MovieCard";
import styles from "./Row.module.css";

export default function Row({ title, movies }) {
  return (
    <section className={styles.row}>
      <h2>{title}</h2>
      <div className={styles.list}>
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}
