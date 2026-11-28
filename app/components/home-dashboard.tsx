
"use client";

import DashboardLayout from "./dashboard/dashboard-layout";
import type { DashboardPage } from "./dashboard/dashboard-summary";
import type { CaptureDocument } from "./dashboard/document-row";

const pages: DashboardPage[] = [
  {
    id: "captures",
    title: <>As minhas <strong>capturas</strong></>,
    metrics: [
      {
        value: "03",
        image: "/assets/icons/capture.svg",
        label: "Pendentes",
      },
      { value: "07", label: "Carregados" },
    ],
  },
  {
    id: "inbox",
    title: <>Documentos na <strong>inbox</strong></>,
    metrics: [
      {
        value: "04",
        image: "/assets/icons/cloud.svg",
        label: "Total carregados",
      },
    ],
  },
  {
    id: "favorites",
    title: <>Documentos <strong>favoritos</strong></>,
    metrics: [
      {
        value: "12",
        image: "/assets/icons/favorite.svg",
        label: "Total favoritos",
      },
    ],
  },
  {
    id: "approvals",
    title: <>Pedidos de <strong>aprovação</strong></>,
    metrics: [
      {
        value: "09",
        image: "/assets/icons/approval.svg",
        label: "Em aprovação",
      },
      { value: "06", label: "Rejeitados" },
    ],
  },
];

const documents: CaptureDocument[] = [
  {
    id: "01",
    date: "2024-12-05 09:15:33",
    dateTime: "2024-12-05T09:15:33",
    status: "Pendente",
  },
  {
    id: "02",
    date: "2024-11-23 10:22:00",
    dateTime: "2024-11-23T10:22:00",
    status: "Pendente",
  },
  {
    id: "03",
    date: "2024-11-16 10:22:00",
    dateTime: "2024-11-16T10:22:00",
    status: "Pendente",
  },
  {
    id: "04",
    date: "2023-12-09 08:40:23",
    dateTime: "2023-12-09T08:40:23",
    status: "Carregado",
  },
  {
    id: "05",
    date: "2023-11-16 03:11:13",
    dateTime: "2023-11-16T03:11:13",
    status: "Carregado",
  },
  {
    id: "06",
    date: "2023-11-10 11:32:18",
    dateTime: "2023-11-10T11:32:18",
    status: "Carregado",
  },
  {
    id: "07",
    date: "2023-10-28 14:05:42",
    dateTime: "2023-10-28T14:05:42",
    status: "Carregado",
  },
  {
    id: "08",
    date: "2023-10-19 09:18:06",
    dateTime: "2023-10-19T09:18:06",
    status: "Carregado",
  },
  {
    id: "09",
    date: "2023-10-12 16:42:51",
    dateTime: "2023-10-12T16:42:51",
    status: "Carregado",
  },
  {
    id: "10",
    date: "2023-10-03 08:27:14",
    dateTime: "2023-10-03T08:27:14",
    status: "Carregado",
  },
];

export default function HomeDashboard() {
  return (
    <DashboardLayout
      pages={pages}
      documents={documents}
    />
  );
}
