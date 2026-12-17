import { Play, Plus, ThumbsUp } from "lucide-react";
import styles from "./MovieCard.module.css";

export default function MovieCard({ movie }) {
  return (
    <article className={styles.card}>
      <img className={styles.poster} src={movie.poster} alt={movie.title} />
      <div className={styles.hover}>
        <img className={styles.hoverImage} src={movie.poster} alt="" />
        <span className={styles.badge}>{movie.badge}</span>
        <div className={styles.actions}>
          <Play size={28} />
          <Plus size={28} />
          <ThumbsUp size={26} />
        </div>
        <div className={styles.meta}>
          <span>{movie.rating}</span>
          <span>{movie.quality}</span>
        </div>
        <p className={styles.genres}>{movie.genres.join(" • ")}</p>
        <h3>{movie.title}</h3>
      </div>
    </article>
  );
}
