
import type { ReactNode } from "react";

type PhoneFrameProps = {
  children: ReactNode;
};

export default function PhoneFrame({ children }: PhoneFrameProps) {
  return (
    <div className="phone-stage">
      <div className="phone-frame">
        <div className="phone-speaker" />
        <div className="phone-camera" />

        <div className="phone-screen">
          {children}
        </div>
      </div>
    </div>
  );
}
// teste de gravação
