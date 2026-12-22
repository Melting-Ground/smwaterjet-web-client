import Link from "next/link";
import styles from "../../page.module.scss";
import { notices } from "@/_config/notices";
import AsyncState from "../AsyncState/AsyncState";

export default function HomeNoticeList() {
  if (notices.length === 0) {
    return <AsyncState status="empty" message="등록된 공지사항이 없습니다." compact />;
  }

  return (
    <ol className={styles["notice-list"]}>
      {notices.slice(0, 4).map((notice) => (
        <li key={notice.id} className={styles["notice-item"]}>
          <Link href={`/support/notice/${notice.id}`}>
            <div className={styles["notice-item-left"]}>
              <p className={styles["notice-item-title"]}>{notice.title}</p>
            </div>
          </Link>
        </li>
      ))}
    </ol>
  );
}
