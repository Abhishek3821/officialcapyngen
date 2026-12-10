import Image from "next/image";
import Link from "next/link";
import styles from "./experience-collage.module.css";

function Photo({ tile, label, className = "" }: { tile: number; label: string; className?: string }) {
  return <div role="img" aria-label={label} className={`${styles.photo} ${className}`} style={{ backgroundImage: tile ? `url(/Banking/${tile}.png)` : "none", backgroundSize:"cover", backgroundPosition:"center" }} />;
}

const techStack = "Banking systems cannot afford downtime, delays, or weak security. Every layer of the stack — from the database to the mobile app — has to work reliably at scale. We build resilient, cloud-ready, and high-security technologies that are proven in mission-critical banking operations. Our teams work across legacy integration and modern microservices, so your platform stays stable today while remaining ready for whatever comes next.";

const products = [
  { image: "/Banking/0e6918bce7436c3e7c99eaa82e9a0a9b.jpg", label: "Banking reports and financial analysis" },
  { image: "/Banking/024e247df76bac9ac224237f48af446b.jpg", label: "Bank account balances and transaction records" },
  { image: "/Banking/851d49c1d06214a7812aba37fee893fc.jpg", label: "Connected digital banking and financial services" },
  { image: "/Banking/06134a158328e04c54c5f89407edff8f.jpg", label: "Financial planning and banking calculations" },
  { image: "/Banking/9327b51e51bfef1253b3ef528e034f6b.jpg", label: "Market performance and trading analytics" },
  { image: "/Banking/77902a41fbfc3c13fc0f253d458d8aa1.jpg", label: "Financial statements and accounting" },
  { image: "/Banking/af2e9ff518f47e80768467ee758ba609.jpg", label: "Banking consultation and financial operations" },
  { image: "/Banking/bdfc6129551e7e5646b722397c26fc8f.jpg", label: "Financial market data and exchange rates" },
  { image: "/Banking/dc31b1ccd2cea8d980ee97895f2504bc.jpg", label: "Bank cards and digital payments" },
];

export default function BankingExperienceCollage() {
  return <section className={styles.section} aria-labelledby="banking-experience-title">
    <div className={styles.editorial}>
      <div className={styles.gallery}>
        <Photo tile={2} label="Account opening" />
        <Photo tile={3} label="Payments" />
        <Photo tile={4} label="Lending" />
      </div>
      <div className={styles.middle}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Banking Software Solutions</p>
          <h2 id="banking-experience-title">Banking Software Solutions <br /><em>That People Actually Want to Use</em></h2>
          <p>Great banking technology is invisible. It works quietly in the background, removing friction instead of adding it. We build Banking Software Solutions that feel intuitive to customers and dependable to operations teams.</p>
          <Link href="#banking-solutions" className={styles.textLink}>Our solutions <span aria-hidden="true">↗</span></Link>
          <div className={styles.pills}><span>Intuitive to customers</span><span>Dependable to operations</span></div>
        </div>
        <Photo tile={5} label="Banking software solutions" className={styles.sofa} />
      </div>
      <div className={styles.bottom}>
        <div className={styles.darkFeature}>
          <div className={styles.featureImages}><Photo tile={6} label="Removing friction" /><Photo tile={6} label="Dependable operations" /></div>
          <Link href="/contact-us" className={styles.smallButton}>Contact Us <span aria-hidden="true">↗</span></Link>
        </div>
        <div className={styles.detailFeature}>
          <div><p className={styles.eyebrow}>Removing friction</p><h3>Great banking technology <br />is invisible.</h3><Link href="/contact-us" className={styles.textLink}>Contact Us ↗</Link></div>
          <Photo tile={7} label="Great banking technology" />
        </div>
      </div>
    </div>
    <aside className={styles.sidebar} aria-label="Modern tech stack for banking excellence">
      <div className={styles.sidebarCopy}><p className={styles.eyebrow}>Every layer of the stack</p><h3>Modern Tech Stack <br /><em>for Banking Excellence</em></h3><p>{techStack}</p><div className={styles.pills}>{["Programming Languages", "Databases & Storage", "Frameworks & Libraries", "Cloud Platforms", "Security Technologies", "AI & Analytics"].map(item => <span key={item}>{item}</span>)}</div></div>
      <div className={styles.board}>
        <p className={styles.boardLabel}>Cloud-ready / High-security</p>
        <div className={styles.productGrid}>{products.map(product => <div key={product.image} className={styles.product}><div className={styles.photo} style={{ position: "relative", overflow: "hidden" }}><Image src={product.image} alt={product.label} fill unoptimized sizes="(max-width: 640px) 100px, (max-width: 1699px) 90px, 112px" className="object-cover" /></div></div>)}</div>
        <div className={styles.boardFooter}><span>Stable today. Ready for what comes next.</span><span>01 / 09</span></div>
      </div>
      <Link href="/contact-us" className={styles.button}>Contact Us <span aria-hidden="true">↗</span></Link>
    </aside>
  </section>;
}
