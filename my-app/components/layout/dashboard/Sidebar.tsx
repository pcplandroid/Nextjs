"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Sidebar.module.css";

const menuItems = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Users", href: "/dashboard/users" },
  { label: "Reports", href: "/dashboard/reports" },
  { label: "Settings", href: "/dashboard/settings" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className={styles.sidebar}>
      {/* Brand */}
      <div className={styles.brand}>
        <span className={styles.logo}>⚡</span>
        <span className={styles.name}>MyApp</span>
      </div>

      {/* Menu */}
      <nav className={styles.menu}>
        {menuItems.map((item) => {
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.menuItem} ${
                active ? styles.active : ""
              }`}
            >
              <span className={styles.dot} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* User card */}
      <div className={styles.userCard}>
        <div className={styles.avatar}>A</div>
        <div>
          <div className={styles.username}>Admin</div>
          <div className={styles.role}>Administrator</div>
        </div>
      </div>
    </aside>
  );
}
