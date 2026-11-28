
import Image from "next/image";
import styles from "../../styles/document-row.module.css";
type DocumentStatus = "Pendente" | "Carregado";

export type CaptureDocument = {
  id: string;
  date: string;
  dateTime: string;
  status: DocumentStatus;
};

function DocumentPlaceholder() {
  return (
    <svg viewBox="0 0 36 36" aria-hidden="true">
      <path d="m8 8 20 20M28 8 8 28" />
    </svg>
  );
}

export default function DocumentRow({
  document,
}: {
  document: CaptureDocument;
}) {
  return (
    <li className={styles.documentRow}>
      <span className={styles.documentThumbnail} aria-hidden="true">
        <DocumentPlaceholder />
      </span>

      <span className={styles.documentDetails}>
        <span className={styles.documentName}>
          My Document Bizdocs {document.id}
        </span>

        <time
          className={styles.documentDate}
          dateTime={document.dateTime}
        >
          {document.date}
        </time>

        <span
          className={`${styles.documentStatus} ${
            document.status === "Pendente"
              ? styles.pendente
              : styles.carregado
          }`}
        >
          {document.status}
        </span>
      </span>

      <span className={styles.documentActions} aria-hidden="true">
        <Image
          src="/assets/icons/ellipsis-horizontal.svg"
          alt=""
          width={18}
          height={18}
        />
        <span className={styles.documentCheckbox} />
      </span>
    </li>
  );
}
