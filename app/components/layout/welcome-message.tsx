
import styles from "../../styles/welcome-message.module.css";

export default function WelcomeMessage() {
  return (
    <section className={styles.welcomeBlock} aria-label="Boas-vindas">
      <time className={styles.welcomeDate} dateTime="2025-01-24">
        24 de Janeiro de 2025
      </time>

      <p className={styles.welcomeMessage}>
        Bem-vindo Guilherme, está a interagir com{" "}
        <span>DummyCorp</span>
      </p>
    </section>
  );
}
