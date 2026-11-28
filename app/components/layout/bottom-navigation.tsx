
import Image from "next/image";
import styles from "../../styles/bottom-navigation.module.css";

export default function BottomNavigation() {
  return (
    <nav
      className={styles.bottomNavigation}
      aria-label="Navegação principal"
    >
      <button type="button">
        <Image
          src="/assets/icons/home.svg"
          alt=""
          width={18}
          height={20}
        />
        <span>Início</span>
      </button>

      <button type="button">
        <Image
          src="/assets/icons/companies.svg"
          alt=""
          width={22}
          height={20}
        />
        <span>Empresas</span>
      </button>

      <button
        className={styles.captureAction}
        type="button"
        aria-label="Capturar documento"
      >
        <Image
          src="/assets/icons/camera.svg"
          alt=""
          width={74}
          height={62}
        />
      </button>

      <button type="button">
        <Image
          src="/assets/icons/notifications.svg"
          alt=""
          width={19}
          height={21}
        />
        <span>Notificações</span>
      </button>

      <button type="button">
        <Image
          src="/assets/icons/search.svg"
          alt=""
          width={21}
          height={21}
        />
        <span>Pesquisar</span>
      </button>
    </nav>
  );
}
