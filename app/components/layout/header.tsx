
import Image from "next/image";
import styles from "../../styles/header.module.css";

export default function Header() {
  return (
    <header className={styles.appHeader}>
      <button
        className={`${styles.iconButton} ${styles.menuButton}`}
        type="button"
        aria-label="Menu"
      >
        <Image
          src="/assets/icons/menu.svg"
          alt=""
          width={24}
          height={24}
        />
      </button>

      <div className={styles.brandLogo}>
        <Image
          src="/assets/icons/logo.svg"
          alt="Bizdocs"
          width={120}
          height={30}
        />
      </div>

      <button
        className={styles.profileButton}
        type="button"
        aria-label="Perfil do utilizador"
      >
        <Image
          src="/assets/icons/profile.svg"
          alt=""
          width={38}
          height={38}
        />
      </button>
    </header>
  );
}
