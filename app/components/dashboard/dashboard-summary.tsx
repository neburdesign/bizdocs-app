
import Image from "next/image";
import { Fragment } from "react";
import type { ReactNode } from "react";
import styles from "../../styles/dashboard-summary.module.css";

export type DashboardPage = {
  id: "captures" | "inbox" | "favorites" | "approvals";
  title: ReactNode;
  metrics: {
    value?: string;
    image?: string;
    label: string;
  }[];
};

type DashboardSummaryProps = {
  page: DashboardPage;
};

export default function DashboardSummary({ page }: DashboardSummaryProps) {
  return (
    <section
      className={styles.captureSummary}
      aria-label={`Resumo: ${page.title}`}
    >
      {page.metrics[0].image ? (
        <Image
          src={page.metrics[0].image}
          alt=""
          width={80}
          height={70}
          className={styles.summaryCamera}
        />
      ) : (
        <div className={styles.summarySymbol} aria-hidden="true">
          {page.metrics[0].value}
        </div>
      )}

      <div className={styles.summaryDetails}>
        <p>{page.title}</p>

        <div className={styles.summaryCounts}>
          {page.metrics.map((metric, index) => (
            <Fragment key={metric.label}>
              {index > 0 && (
                <span
                  className={styles.summarySeparator}
                  aria-hidden="true"
                />
              )}

              <div>
                {metric.value && <strong>{metric.value}</strong>}
                <span>{metric.label}</span>
              </div>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
