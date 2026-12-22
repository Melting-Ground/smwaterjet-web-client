import Link from "next/link";
import { notices } from "@/_config/notices";
import styles from "@/_layout/support/list/layout.module.scss";

export const dynamic = "force-static";
export const metadata = { alternates: { canonical: "/support/notice" } };

export default function Notice() {
  return (
    <div className={styles.container}>
      <div className={styles["table-container"]}>
        <table className={styles.table} aria-label="공지사항">
          <colgroup>
            <col width={80} />
            <col />
            <col width={160} />
          </colgroup>
          <thead>
            <tr>
              <th scope="col">No</th>
              <th scope="col">제목</th>
              <th scope="col">글쓴이</th>
            </tr>
          </thead>
          <tbody>
            {notices.map((notice, index) => (
              <tr key={notice.id}>
                <td>{notices.length - index}</td>
                <td className={styles.title}>
                  <Link className={styles["title-link"]} href={`/support/notice/${notice.id}`}>
                    {notice.title}
                  </Link>
                </td>
                <td>성문워터젯</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
