import Image from "next/image";
import styles from "./strategic-finance.module.css";

function Arrow() { return <span aria-hidden="true">&#8599;</span>; }
function GrowthArrow() {
  return (
    <svg className={styles.growthArrow} viewBox="0 0 160 190" aria-hidden="true">
      <path fill="#ed8010" d="M13 78 81 17l70 74-2 34-57-59-5 107-35-2 5-107-46 47Z" />
      <path fill="#ffb526" d="m11 78 69-62 63 71-2 33-47-54-5 100-33-2 5-100-52 48Z" />
    </svg>
  );
}
function Photo({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return <div className={`${styles.photo} ${className}`}><Image src={src} alt={alt} fill sizes="(max-width: 700px) 45vw, 20vw" className={styles.image} /></div>;
}

export default function StrategicFinance({ id = "strategic-finance", headingId = "strategic-finance-heading" }: { id?: string; headingId?: string }) {
  return (
    <section id={id} className={styles.strategy} aria-labelledby={headingId}>
      <div className={styles.container}>
        <h2 id={headingId}>Innovation That<br />Drives Growth</h2>
        <div className={styles.strategyLayout}>
          <aside className={styles.strategyNotes}>
            <div><strong>Innovative</strong><p>Smart ideas and modern technology for better business solutions.</p></div>
            <div><strong>Trusted</strong><p>Building trust through quality, transparency, and commitment.</p></div>
            <div>
              <div className={styles.avatars}>
                {[2, 4].map(n => <Image key={n} src={`/images/client-${n}.jpg`} alt="" width={44} height={44} />)}
              </div>
              <p>Trusted<br /><strong>Reliable</strong></p>
            </div>
          </aside>
          <div className={styles.strategyArt}>
            <div className={styles.collageColumn}>
              <div className={styles.equityDisc}><span>INNOVATIVE</span><span>TRUSTED</span><span>RELIABLE</span></div>
              <span className={styles.yearBottom}>26</span>
            </div>
            <div className={styles.collageColumn}>
              <span className={styles.yearTop}>20</span>
              <Photo src="/images/seo/banking-friends.webp" alt="Friends sharing an idea and looking ahead together" className={styles.strategyPortrait} />
            </div>
            <div className={styles.collageColumn}><div className={styles.growthDisc}><GrowthArrow /></div></div>
            <div className={styles.collageColumn}>
              <Photo src="/images/seo/business-card.webp" alt="A professional considering the next step for his business" className={styles.strategyLastPhoto} />
            </div>
          </div>
          <aside className={styles.strategySide}>
            <div><p>INNOVATION</p><strong>Reliable</strong><span>Delivering dependable solutions with consistent results.</span></div>
            <span className={styles.purpleSeal}>INNOVATION THAT<Arrow />DRIVES GROWTH</span>
          </aside>
        </div>
      </div>
    </section>
  );
}
