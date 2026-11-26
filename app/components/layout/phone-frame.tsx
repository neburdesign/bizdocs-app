
import type { ReactNode } from "react";
import styles from "../../styles/phone-frame.module.css";

type PhoneFrameProps = {
  children: ReactNode;
};

export default function PhoneFrame({ children }: PhoneFrameProps) {
  console.log("PHONE FRAME STYLES:", styles);

  return (
    <div className={styles.phoneStage}>
      <div className={styles.phoneFrame}>
        <div className={styles.phoneSpeaker} />
        <div className={styles.phoneCamera} />
        <div className={styles.phoneScreen}>
          {children}
        </div>
      </div>
    </div>
  );
}
