import ScrollText from "@/components/motion/ScrollText";
import Parallax from "@/components/motion/Parallax";
import LazyVideo from "@/components/motion/LazyVideo";
import Reveal from "@/components/ui/Reveal";
import { Kicker } from "@/components/ui/SectionHeader";
import { videos } from "@/data/media";
import styles from "./Statement.module.css";

export default function Statement({ index }) {
  return (
    <section className={styles.section} id="statement" aria-label="About Illuvision">
      <div className="container">
        <Reveal className={styles.label}>
          <Kicker index={index}>What we do</Kicker>
        </Reveal>
        <ScrollText
          className={styles.text}
          tokens={[
            "Illuvision supplies the screens that turn walls,",
            { video: videos.chipCity },
            "windows and shop floors into stages. From a wall mount display to",
            { video: videos.chipShowroom },
            "a full-glass standee, choose your screen, and put it to work on our advertising network",
            { video: videos.chipStreetAd },
            "if you want it to earn.",
          ]}
        />
      </div>

      <Parallax className={`${styles.float} ${styles.f1}`} speed={-0.25}>
        <LazyVideo src={videos.chipStreetAd.src} poster={videos.chipStreetAd.poster} className={styles.video} />
      </Parallax>
      <Parallax className={`${styles.float} ${styles.f2}`} speed={0.3}>
        <LazyVideo src={videos.chipCity.src} poster={videos.chipCity.poster} className={styles.video} />
      </Parallax>
    </section>
  );
}
