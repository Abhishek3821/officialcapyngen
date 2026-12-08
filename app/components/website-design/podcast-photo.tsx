import Image from "next/image";
import styles from "./sections.module.css";

export default function PodcastPhoto({ index = 0, src, className = "", alt, sizes = "(max-width: 600px) 100vw, 35vw" }: { index?: number; src?: string; className?: string; alt: string; sizes?: string }) {
  return <div className={`${styles.photo} ${className}`}><Image src={src ?? ["/Website%20Design/5.jpg", "/Website%20Design/6.jpg", "/Website%20Design/7.jpg"][index]} alt={alt} fill unoptimized sizes={sizes} className={styles.image} style={{ objectFit: src && Number(src.split("/").pop()?.split(".")[0]) >= 11 ? "contain" : "cover", backgroundColor: "#fff" }} /></div>;
}
