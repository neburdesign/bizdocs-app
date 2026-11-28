
"use client";

import styles from "../../styles/dashboard-layout.module.css";
import Header from "../layout/header";
import WelcomeMessage from "../layout/welcome-message";
import BottomNavigation from "../layout/bottom-navigation";
import CaptureList from "./capture-list";
import PageCardCarousel from "../navigation/page-card-carousel";
import type { DashboardPage } from "./dashboard-summary";
import type { CaptureDocument } from "./document-row";

type DashboardLayoutProps = {
  pages: DashboardPage[];
  documents: CaptureDocument[];
};

export default function DashboardLayout({
  pages,
  documents,
}: DashboardLayoutProps) {
  return (
    <main className={`${styles.bizdocsScreen} font-sans antialiased`}>
      <Header />

      <div className={styles.screenContent}>
        <WelcomeMessage />
        <PageCardCarousel pages={pages} />
        <CaptureList documents={documents} />
      </div>

      <BottomNavigation />
    </main>
  );
}
