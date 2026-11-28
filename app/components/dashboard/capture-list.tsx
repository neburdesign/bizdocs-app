
import Image from "next/image";
import styles from "../../styles/capture-list.module.css";
import DocumentRow from "./document-row";
import type { CaptureDocument } from "./document-row";

type CaptureListProps = {
  documents: CaptureDocument[];
};

export default function CaptureList({ documents }: CaptureListProps) {
  return (
    <section
      className={styles.captureList}
      aria-labelledby="capture-list-title"
    >
      <div className={styles.captureListHeading}>
        <h1 id="capture-list-title">
          As minhas capturas
          <Image
            src="/assets/icons/more.svg"
            alt=""
            width={12}
            height={12}
          />
        </h1>
      </div>

      <ul className={styles.documentList}>
        {documents.map((document) => (
          <DocumentRow key={document.id} document={document} />
        ))}
      </ul>
    </section>
  );
}
