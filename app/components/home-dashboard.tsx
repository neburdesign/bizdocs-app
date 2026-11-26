
"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type DocumentStatus = "Pendente" | "Carregado";

type CaptureDocument = {
  id: string;
  date: string;
  dateTime: string;
  status: DocumentStatus;
};

type PageId = "captures" | "inbox" | "favorites" | "approvals";

type DashboardPage = {
  id: PageId;
  title: string;
  metrics: {
    value: string;
    label: string;
  }[];
};

const pages: DashboardPage[] = [
  {
    id: "captures",
    title: "As minhas capturas",
    metrics: [
      { value: "03", label: "Pendentes" },
      { value: "07", label: "Carregados" },
    ],
  },
  {
    id: "inbox",
    title: "Documentos na Inbox",
    metrics: [{ value: "04", label: "Total carregados" }],
  },
  {
    id: "favorites",
    title: "Documentos favoritos",
    metrics: [{ value: "12", label: "Total favoritos" }],
  },
  {
    id: "approvals",
    title: "Pedidos de aprovação",
    metrics: [
      { value: "09", label: "Em aprovação" },
      { value: "06", label: "Rejeitados" },
    ],
  },
];

const documents: CaptureDocument[] = [
  { id: "01", date: "2024-12-05 09:15:33", dateTime: "2024-12-05T09:15:33", status: "Pendente" },
  { id: "02", date: "2024-11-23 10:22:00", dateTime: "2024-11-23T10:22:00", status: "Pendente" },
  { id: "03", date: "2024-11-16 10:22:00", dateTime: "2024-11-16T10:22:00", status: "Pendente" },
  { id: "04", date: "2023-12-09 08:40:23", dateTime: "2023-12-09T08:40:23", status: "Carregado" },
  { id: "05", date: "2023-11-16 03:11:13", dateTime: "2023-11-16T03:11:13", status: "Carregado" },
  { id: "06", date: "2023-11-10 11:32:18", dateTime: "2023-11-10T11:32:18", status: "Carregado" },
  { id: "07", date: "2023-10-28 14:05:42", dateTime: "2023-10-28T14:05:42", status: "Carregado" },
  { id: "08", date: "2023-10-19 09:18:06", dateTime: "2023-10-19T09:18:06", status: "Carregado" },
  { id: "09", date: "2023-10-12 16:42:51", dateTime: "2023-10-12T16:42:51", status: "Carregado" },
  { id: "10", date: "2023-10-03 08:27:14", dateTime: "2023-10-03T08:27:14", status: "Carregado" },
];

function DocumentPlaceholder() {
  return (
    <svg viewBox="0 0 36 36" aria-hidden="true">
      <path d="m8 8 20 20M28 8 8 28" />
    </svg>
  );
}

function Header() {
  return (
    <header className="app-header">
      <button className="icon-button menu-button" type="button" aria-label="Menu">
        <Image src="/assets/icons/menu.svg" alt="" width={24} height={24} />
      </button>

      <div className="brand-logo">
        <Image src="/assets/icons/logo.svg" alt="Bizdocs" width={120} height={30} />
      </div>

      <button className="profile-button" type="button" aria-label="Perfil do utilizador">
        <Image src="/assets/icons/profile.svg" alt="" width={38} height={38} />
      </button>
    </header>
  );
}

function WelcomeMessage() {
  return (
    <section className="welcome-block" aria-label="Boas-vindas">
      <time className="welcome-date" dateTime="2025-01-24">
        24 de Janeiro de 2025
      </time>

      <p className="welcome-message">
        Bem-vindo Guilherme, está a interagir com{" "}
        <span>DummyCorp</span>
      </p>
    </section>
  );
}

function PageCard({ page }: { page: DashboardPage }) {
  return (
    <section className="capture-summary" aria-label={`Resumo: ${page.title}`}>
      {page.id === "captures" ? (
        <Image
          src="/assets/icons/capture.svg"
          alt=""
          width={80}
          height={70}
          className="summary-camera"
        />
      ) : (
        <div className="summary-symbol" aria-hidden="true">
          {page.metrics[0].value}
        </div>
      )}

      <div className="summary-details">
        <p>{page.title}</p>

        <div className="summary-counts">
          {page.metrics.map((metric, index) => (
            <div key={metric.label}>
              {index > 0 && (
                <span className="summary-separator" aria-hidden="true" />
              )}
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </div>
          ))}
        </div>
      </div>
      
    </section>
  );
}

function PageCardCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [offset, setOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const startX = useRef(0);
  const stageWidth = useRef(0);
  const pendingPage = useRef<number | null>(null);

  const activePage = pages[activeIndex];
  const direction = offset < 0 ? 1 : -1;
  const adjacentIndex = activeIndex + direction;
  const adjacentPage = pages[adjacentIndex];

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (pendingPage.current !== null || !event.isPrimary) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;

    startX.current = event.clientX;
    stageWidth.current = stageRef.current?.offsetWidth ?? 0;

    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!isDragging || pendingPage.current !== null) return;

    const distance = event.clientX - startX.current;
    const direction = distance < 0 ? 1 : -1;
    const targetIndex = activeIndex + direction;

    // Nas extremidades, o movimento tem resistência.
    const resistedDistance =
      targetIndex < 0 || targetIndex >= pages.length
        ? distance * 0.2
        : distance;

    setOffset(
      Math.max(
        -stageWidth.current,
        Math.min(stageWidth.current, resistedDistance)
      )
    );
  }

  function handlePointerUp() {
    if (!isDragging) return;

    setIsDragging(false);

    const threshold = Math.min(stageWidth.current * 0.22, 90);

    if (Math.abs(offset) >= threshold) {
      const targetIndex = activeIndex + (offset < 0 ? 1 : -1);

      if (targetIndex >= 0 && targetIndex < pages.length) {
        pendingPage.current = targetIndex;
        setOffset(offset < 0 ? -stageWidth.current : stageWidth.current);
        return;
      }
    }

    setOffset(0);
  }

  function handleTransitionEnd(event: React.TransitionEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;
    if (pendingPage.current === null) return;

    setActiveIndex(pendingPage.current);
    pendingPage.current = null;
    setOffset(0);
  }

  const progress = Math.min(Math.abs(offset) / (stageWidth.current || 1), 1);
  const adjacentOffset = offset + direction * (stageWidth.current || 0);

  return (
    <div
      ref={stageRef}
      className={`summary-carousel-stage ${isDragging ? "is-dragging" : ""}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      {adjacentPage && (
        <div
          className="summary-carousel-card adjacent-card"
          style={{
            transform: `translate3d(${adjacentOffset}px, 0, 0) scale(${0.92 + progress * 0.08})`,
          }}
        >
          <PageCard page={adjacentPage} />
        </div>
      )}

      <div
        className="summary-carousel-card active-card"
        style={{
          transform: `translate3d(${offset}px, 0, 0)`,
        }}
        onTransitionEnd={handleTransitionEnd}
      >
        <PageCard page={activePage} />
      </div>
    </div>
  );
}

function DocumentRow({ document }: { document: CaptureDocument }) {
  return (
    <li className="document-row">
      <span className="document-thumbnail" aria-hidden="true">
        <DocumentPlaceholder />
      </span>

      <span className="document-details">
        <span className="document-name">
          My Document Bizdocs {document.id}
        </span>

        <time className="document-date" dateTime={document.dateTime}>
          {document.date}
        </time>

        <span className={`document-status ${document.status.toLowerCase()}`}>
          {document.status}
        </span>
      </span>

      <span className="document-actions" aria-hidden="true">
        <Image
          src="/assets/icons/ellipsis-horizontal.svg"
          alt=""
          width={18}
          height={18}
        />
        <span className="document-checkbox" />
      </span>
    </li>
  );
}

function CaptureList() {
  return (
    <section className="capture-list" aria-labelledby="capture-list-title">
      <div className="capture-list-heading">
        <h1 id="capture-list-title">
          As minhas capturas
          <Image src="/assets/icons/more.svg" alt="" width={12} height={12} />
        </h1>
      </div>

      <ul className="document-list">
        {documents.map((document) => (
          <DocumentRow key={document.id} document={document} />
        ))}
      </ul>
    </section>
  );
}

function BottomNavigation() {
  return (
    <nav className="bottom-navigation" aria-label="Navegação principal">
      <button type="button">
        <Image src="/assets/icons/home.svg" alt="" width={18} height={20} />
        <span>Início</span>
      </button>

      <button type="button">
        <Image src="/assets/icons/companies.svg" alt="" width={22} height={20} />
        <span>Empresas</span>
      </button>

      <button className="capture-action" type="button" aria-label="Capturar documento">
        <Image src="/assets/icons/camera.svg" alt="" width={74} height={62} />
      </button>

      <button type="button">
        <Image src="/assets/icons/notifications.svg" alt="" width={19} height={21} />
        <span>Notificações</span>
      </button>

      <button type="button">
        <Image src="/assets/icons/search.svg" alt="" width={21} height={21} />
        <span>Pesquisar</span>
      </button>
    </nav>
  );
}

export default function HomeDashboard() {
  return (
    <main className="bizdocs-screen font-sans antialiased">
      <Header />

      <div className="screen-content">
        <WelcomeMessage />
        <PageCardCarousel />
        <CaptureList />
      </div>

      <BottomNavigation />
    </main>
  );
}
