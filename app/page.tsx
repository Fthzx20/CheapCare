"use client";

import Image from "next/image";
import { useRef, type CSSProperties, useEffect, useState } from 'react';

type CardMedia = {
  type: "svg" | "img";
  src: string;
  alt?: string;
  fit?: "cover" | "contain";
};

type ServiceCard = {
  name: string;
  type: string;
  style?: CSSProperties;
  media?: CardMedia;
};

export default function Page() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  
const modalRef = useRef<HTMLDialogElement>(null);

  const openModal = () => modalRef.current?.showModal();
  const closeModal = () => modalRef.current?.close();

  const patternCards: ServiceCard[] = [
    {
      name: "Ganti Thermal Paste (Pakai Pasta Sendiri)",
      type: "20K",
      media: {
        type: "img",
        src: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1000&q=80",
        alt: "Laptop maintenance tools",
        fit: "cover",
      },
      style: {
        backgroundColor: "#f8fafc",
        backgroundImage:
          "linear-gradient(to right, #d4d4d8 1px, transparent 1px), linear-gradient(to bottom, #d4d4d8 1px, transparent 1px)",
        backgroundSize: "20px 20px",
      },
    },
    {
      name: "Ganti Thermal Paste (Pakai Pasta Kita)",
      type: "40K",
      media: {
        type: "img",
        src: "https://images.pexels.com/photos/10558600/pexels-photo-10558600.jpeg",
        alt: "Chip icon illustration",
        fit: "cover",
      },
      style: {
        background:
          "radial-gradient(circle at 20% 20%, #a7f3d0 0%, transparent 35%), radial-gradient(circle at 80% 10%, #bfdbfe 0%, transparent 35%), #f8fafc",
      },
    },
    {
      name: "Install Ulang OS/Install OS (Windows/Linux)",
      type: "35K",
       media: {
        type: "img",
        src: "https://images.pexels.com/photos/249541/pexels-photo-249541.jpeg",
        alt: "",
        fit: "cover",
      },
      style: {
        backgroundColor: "#fafaf9",
        backgroundImage: "radial-gradient(#a8a29e 1px, transparent 1px)",
        backgroundSize: "14px 14px",
      },
    },
    {
      name: "Jasa Rakit Personal Computer (Part Bawa Sendiri)",
      type: "50K",
       media: {
        type: "img",
        src: "https://images.pexels.com/photos/2582930/pexels-photo-2582930.jpeg",
        alt: "",
        fit: "cover",
      },
      style: {
        background:
          "repeating-radial-gradient(circle at center, #cbd5e1 0px, #cbd5e1 2px, transparent 2px, transparent 14px)",
      },
    },
    {
      name: "Ganti Part RAM, SSD, HDD (Bawa Part Sendiri)",
      type: "20K",
       media: {
        type: "img",
        src: "https://images.pexels.com/photos/9242899/pexels-photo-9242899.jpeg",
        alt: "",
        fit: "cover",
      },
      style: {
        backgroundColor: "#eff6ff",
        backgroundImage:
          "linear-gradient(to right, #bfdbfe 1px, transparent 1px), linear-gradient(to bottom, #bfdbfe 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      },
    },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-stone-50 text-slate-900">
      <div className="pointer-events-none absolute inset-0">
        {/* Global Dashed Grid */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `
        linear-gradient(to right, #e7e5e4 1px, transparent 1px),
        linear-gradient(to bottom, #e7e5e4 1px, transparent 1px)
      `,
            backgroundSize: "20px 20px",
            backgroundPosition: "0 0, 0 0",
            maskImage: `
        repeating-linear-gradient(
              to right,
              black 0px,
              black 3px,
              transparent 3px,
              transparent 8px
            ),
            repeating-linear-gradient(
              to bottom,
              black 0px,
              black 3px,
              transparent 3px,
              transparent 8px
            ),
            radial-gradient(ellipse 90% 70% at 50% 18%, #000 58%, transparent 100%)
      `,
            WebkitMaskImage: `
 repeating-linear-gradient(
              to right,
              black 0px,
              black 3px,
              transparent 3px,
              transparent 8px
            ),
            repeating-linear-gradient(
              to bottom,
              black 0px,
              black 3px,
              transparent 3px,
              transparent 8px
            ),
            radial-gradient(ellipse 90% 70% at 50% 18%, #000 58%, transparent 100%)
      `,
            maskComposite: "intersect",
            WebkitMaskComposite: "source-in",
          }}
        />

        {/* Connector lines that tie hero, library, and footer cards */}
      </div>
      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <section className="grid gap-7 lg:items-center lg:text-center" id="hero">
          <div className="text-center">
            <span className="inline-flex rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 mt-5">
              99.9% Murah Meriah 😂
            </span>
            <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:mx-auto">
              Solusi Maintenance Profesional untuk <span className="bg-clip-text text-transparent bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500">Perangkat Lebih Awet</span>
            </h1>
            <p className="mt-4 max-w-xl text-base text-slate-600 sm:text-lg mx-auto">
              Layanan cleaning dan maintenance hardware terpercaya. Kami membersihkan hingga ke sela terkecil dan memastikan sirkulasi udara perangkat Anda berjalan optimal dengan <br /><span className="bg-linear-to-r from-lime-600 to-teal-500 bg-clip-text text-transparent font-bold">Harga Super Murah</span>😍
            </p>
            <div className="mt-5 inline-flex items-center gap-2">
            <button onClick={() => window.open('https://github.com/Fthzx20', '_blank')} className="">
              <img src="https://www.svgrepo.com/show/394174/github.svg" alt="GitHub" className="h-6 w-6" />
            </button>
            <button onClick={() => window.open('https://www.facebook.com/fatih.nurramadhan.3/', '_blank')} className="">
              <img src="https://www.svgrepo.com/show/394147/facebook.svg" alt="Facebook" className="h-6 w-6" />
            </button>
            </div>
            
            <div className="mt-7 flex flex-wrap items-center gap-3 justify-center">
              <a
                href="#layanan"
                className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-700"
              >
                Cek Harga Layanan
              </a>
              <a
                 onClick={openModal}
                className="rounded-xl border border-stone-300 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-stone-400 hover:bg-stone-100"
              >
                Hubungi Teknisi
              </a>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-3 sm:max-w-lg sm:grid-cols-2 lg:grid-cols-3 mx-auto">
              <div className="rounded-xl border border-stone-200 bg-white p-3">
                <p className="text-xl font-semibold">Cepat</p>
                <p className="text-xs text-slate-500">30 Menit Selesai</p>
              </div>
              <div className="rounded-xl border border-stone-200 bg-white p-3">
                <p className="text-xl font-semibold">Kepercayaan</p>
                <p className="text-xs text-slate-500">Kami sudah berpengalaman</p>
              </div>
              <div className="rounded-xl border border-stone-200 bg-white p-3">
                <p className="text-xl font-semibold">Garansi</p>
                <p className="text-xs text-slate-500">Bersih Maksimal</p>
              </div>
            </div>
          </div>
        </section>

        <section id="layanan" className="mt-14">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                Layanan Harga
              </p>
              <h2 className="mt-1 text-3xl font-semibold tracking-tight bg-linear-to-br from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                Silakan pilih layanan yang Anda butuhkan
              </h2>
            </div>
            <p className="text-sm text-slate-500">
              Tap cards to see the detailed pricing and service information. Each card represents a specific maintenance service we offer, complete with a brief description and the associated cost. Whether you need a quick clean or a comprehensive maintenance package, our cards will guide you to the right choice for your devices care.
            </p>
          </div>

          <div className="mb-6 flex flex-wrap gap-2 text-sm">
            <button className="rounded-full bg-linear-to-r from-blue-800 to-indigo-900 px-4 py-2 text-white">
              All Services
            </button>
            <button className="rounded-full border border-stone-300 bg-white px-4 py-2 text-slate-700">
              Professional
            </button>
            <button className="rounded-full border border-stone-300 bg-white px-4 py-2 text-slate-700">
              Cheap
            </button>
            <button className="rounded-full border border-stone-300 bg-white px-4 py-2 text-slate-700">
              Trusted
            </button>
            <button className="rounded-full border border-stone-300 bg-white px-4 py-2 text-slate-700">
              Fast
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {patternCards.map((card) => (
              <article
                key={card.name}
                className="group overflow-hidden rounded-2xl border border-stone-200 bg-white"
              >
                <div
                  className="relative h-36 overflow-hidden border-b border-stone-200"
                  style={card.style}
                >
                  {card.media && (
                    <Image
                      src={card.media.src}
                      alt={card.media.alt ?? `${card.name} image`}
                      fill
                      unoptimized
                      sizes="(max-width: 1024px) 50vw, 33vw"
                      className={card.media.fit === "contain" ? "object-contain p-5" : "object-cover"}
                    />
                  )}
                </div>
                <div className="p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="text-base font-medium text-slate-900">
                      {card.name}
                    </h3>
                    <span className="rounded-md bg-stone-100 px-2 py-1 text-xs text-slate-600">
                      {card.type}
                    </span>
                  </div>
                  <button className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm text-slate-700 transition group-hover:border-slate-900 group-hover:text-slate-900" onClick={openModal}>
                    Cek Layanan
                  </button>
                </div>
          <dialog
            ref={modalRef}
            className="mx-auto w-[92%] max-w-md rounded-2xl border border-stone-200 p-0 text-slate-900 shadow-xl backdrop:bg-slate-900/45 backdrop:backdrop-blur-[1px] mt-55"
          >
            <div className="bg-white p-6">
              <div className="mb-3 flex items-center justify-end">
                <button
                  onClick={closeModal}
                  aria-label="Close modal"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white text-slate-600 transition hover:border-slate-400 hover:text-slate-900"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.3 5.71 12 12l6.3 6.29-1.42 1.42L10.59 13.4 4.29 19.7 2.88 18.3 9.18 12l-6.3-6.29L4.3 4.29l6.29 6.3 6.3-6.3z" />
                  </svg>
                </button>
              </div>

              <h3 className="text-xl font-semibold tracking-tight text-slate-900">
                Silakan Hubungi Kami Lewat WhatsApp
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Anda bisa menghubungi kami lewat WhatsApp untuk mendapatkan informasi lebih lanjut. Klik tombol di bawah ini untuk lanjut.
              </p>

              <button className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-700" onClick={() => window.open('https://wa.me/6281918892285', '_blank')}>
                Klik untuk Hubungi
                <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M7 9h10v2H7zm0 4h7v2H7z" />
                  <path d="M12 2C6.49 2 2 6.49 2 12c0 2.12.68 4.19 1.93 5.9l-1.75 2.53c-.21.31-.24.7-.06 1.03.17.33.51.54.89.54h9c5.51 0 10-4.49 10-10S17.51 2 12 2m0 18H4.91L6 18.43c.26-.37.23-.88-.06-1.22A7.98 7.98 0 0 1 4.01 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8Z" />
                </svg>
              </button>
            </div>
          </dialog>
              </article>
            ))}
          </div>
        </section>

        <section
          id="about"
          className="mt-14 rounded-3xl border border-stone-200 bg-white p-6 sm:p-8"
        >
          <h2 className="text-2xl font-semibold tracking-tight">
            Built by <span className="bg-linear-to-br from-yellow-400 to-rose-600 bg-clip-text text-transparent">Fthzx20</span>
          </h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            Saya adalah programmer yang percaya bahwa baris kode terbaik adalah yang tidak perlu ditulis ulang. Spesialis solusi efisien yang lebih suka mengoptimalkan sistem daripada ngetik seharian. Selain berkutat dengan web, saya juga melayani jasa maintenance desktop & laptop agar perangkatmu tetap ngebut. Dibangun dengan presisi menggunakan Next.js, desain elegan dari Creative Tim, pola dari Pattern Craft, dan otak tambahan dari Gemini.
          </p>
        </section>
      </div>
    </main>
  );
}
