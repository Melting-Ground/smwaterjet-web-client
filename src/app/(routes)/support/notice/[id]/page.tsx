import Link from "next/link";
import { notFound } from "next/navigation";
import { notices } from "@/_config/notices";
import styles from "@/_layout/support/[id]/layout.module.scss";

export const dynamic = "force-static";
export const dynamicParams = false;

type Props = { params: { id: string } };

export function generateStaticParams() {
  return notices.map(({ id }) => ({ id }));
}

export function generateMetadata({ params }: Props) {
  return { alternates: { canonical: `/support/notice/${params.id}` } };
}

export default function NoticeDetail({ params }: Props) {
  const index = notices.findIndex(({ id }) => id === params.id);
  if (index < 0) notFound();

  const notice = notices[index];
  const newer = notices[index - 1];
  const older = notices[index + 1];

  return (
    <div className={`${styles.container} ${styles["notice-detail"]}`}>
      <article className={styles.article}>
        <header className={styles["head-title-block"]}>
          <h1 className={styles["notice-title"]}>{notice.title}</h1>
          <p className={styles["head-meta-item"]}>성문워터젯</p>
        </header>
        <div className={styles["head-divider"]} />
        <div className={styles["notice-content"]}>
          <a href={notice.image} target="_blank" rel="noopener noreferrer" title="원본 보기 (새 창)">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles["notice-image"]} src={notice.image} alt={notice.title} />
          </a>
        </div>
        <nav className={styles.nav} aria-label="공지사항 이동">
          {newer && (
            <Link className={styles["nav-item"]} href={`/support/notice/${newer.id}`}>
              <span>다음글</span><span>{newer.title}</span><span>↑</span>
            </Link>
          )}
          {older && (
            <Link className={styles["nav-item"]} href={`/support/notice/${older.id}`}>
              <span>이전글</span><span>{older.title}</span><span>↓</span>
            </Link>
          )}
        </nav>
      </article>
      <div className={styles["button-container"]}>
        <Link href="/support/notice">목록으로</Link>
      </div>
    </div>
  );
}
