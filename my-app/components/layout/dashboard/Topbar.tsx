"use client";

import { useRouter } from "next/navigation";
import styles from "./Topbar.module.css";

export default function Topbar() {
  const router = useRouter();

  return (
    <header className={styles.topbar}>
      <h1 className={styles.title}>Dashboard</h1>

      <div className={styles.actions}>
        <span className={styles.user}>Admin</span>
        <button
          className={styles.logout}
          onClick={() => router.push("/auth/login")}
        >
          Logout
        </button>
      </div>
    </header>
  );
}
