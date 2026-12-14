import Image from "next/image";
import Link from "next/link";
import styles from "./hero.module.css";

function PeopleIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="8" r="3" /><path d="M6 20v-3a6 6 0 0 1 12 0v3M4 9a2.5 2.5 0 0 0 0 5m16-5a2.5 2.5 0 0 1 0 5M2 19v-2m20 2v-2" /></svg>;
}

export default function PpcHero() {
  return <section id="ppc-hero" className={styles.hero} aria-labelledby="ppc-heading">
    <div className={styles.scene}>
      <svg width="0" height="0" className={styles.definitions} aria-hidden="true"><defs><clipPath id="ppc-photo-curve" clipPathUnits="objectBoundingBox"><path d="M0 0H1V.82C.96 .99 .85 1 .7 .88L.16 .60Q.04 .52 0 .66Z" /></clipPath></defs></svg>
      <div className={styles.photo}><Image unoptimized src="/ppc/ppc%20banner.png" alt="PPC advertising campaigns with Google Ads, conversion analytics and audience targeting" fill preload sizes="100vw" className={styles.image} /></div>
      <div className={styles.connectionCard}><span className={styles.peopleIcon}><PeopleIcon /></span><div><strong>Immediate Visibility</strong><p>Get to the top in mere hours.</p></div><span className={styles.plus} aria-hidden="true">+</span></div>
      <div className={styles.audienceCard}><div className={styles.avatars}>{[1, 2, 3, 4].map(n => <span key={n} aria-hidden="true" style={{display:"inline-block",width:36,height:36}} />)}</div><div><strong>Hyper-Niche Targeting</strong><p>Precise commercial keywords and intent.</p></div></div>
      <div className={styles.copy}><p className={styles.eyebrow}>Capyngen / Pay-Per-Click Advertising (PPC)</p><h1 id="ppc-heading">PPC Services: That Turn <br />Your Clicks Into <span>Conversions</span></h1><p>Didn&apos;t quite get the results you were hoping to achieve with your Google Ads and SEO campaigns? We can help you rank your website with targeted Google Ads campaigns (PPC).</p><div className={styles.actions}><Link href="/contact-us" className={styles.primary}>Get Started <span aria-hidden="true">&#8599;</span></Link><a href="#ppc-process" className={styles.secondary}>Our Process <span aria-hidden="true">&#8599;</span></a></div></div>
      <ul className={styles.highlights} aria-label="Benefits of PPC Services"><li><strong>01</strong><span>Better <br />CTR</span></li><li><strong>02</strong><span>Quick <br />Results</span></li><li><strong>03</strong><span>Brand <br />Awareness</span></li></ul>
    </div>
  </section>;
}
