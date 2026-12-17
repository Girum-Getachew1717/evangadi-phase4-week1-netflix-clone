import { Info, Play } from "lucide-react";
import bannerImage from "../../assets/image/banner.jpeg";
import styles from "./Banner.module.css";

export default function Banner() {
  return (
    <section
      className={styles.banner}
      style={{ backgroundImage: `url(${bannerImage})` }}
    >
      <div className={styles.contents}>
        <p className={styles.kicker}>N SERIES</p>
        <h1 className={styles.title}>Bridgerton</h1>
        <p className={styles.description}>
          Wealth, lust, and betrayal set against the backdrop of Regency-era
          England, seen through the eyes of the powerful Bridgerton family.
        </p>
        <div className={styles.buttons}>
          <button type="button" className={styles.play}>
            <Play size={22} fill="black" /> Play
          </button>
          <button type="button" className={styles.info}>
            <Info size={22} /> More Info
          </button>
        </div>
      </div>
      <div className={styles.fade} />
    </section>
  );
}
