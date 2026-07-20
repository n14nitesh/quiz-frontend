import Navbar from "../navbar/Navbar";
import styles from "./header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.headerInner}>
          <h2 className={styles.logo}>
            Quiz App
          </h2>
          <Navbar />
        </div>
      </div>
    </header>
  );
}