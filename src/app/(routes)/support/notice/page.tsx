import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { notices } from "@/_config/notices";
import styles from "./page.module.scss";

export const dynamic = "force-static";
export const metadata = { alternates: { canonical: "/support/notice" } };

export default function Notice() {
  return (
    <section className={styles.container}>
      <header className={styles.heading}>
        <h1>연도별 공사실적</h1>
        <span>총 <strong>{notices.length}</strong>건</span>
      </header>
      <ol className={styles.list}>
        {notices.map((notice, index) => (
          <li key={notice.id}>
            <Link className={styles.row} href={`/support/notice/${notice.id}`}>
              <span className={styles.icon}><FileText size={22} aria-hidden /></span>
              <span className={styles.title}>
                {notice.title}
                {index === 0 && <span className={styles.latest}>최신</span>}
              </span>
              <span className={styles.author}>성문워터젯</span>
              <ArrowRight className={styles.arrow} size={21} aria-hidden />
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
