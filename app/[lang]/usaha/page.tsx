import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "../dictionaries";
import { Logo } from "../logo";
import { Footer, pillBtn, textLink } from "../site";
import { LivestockScreen, ProjectScreen, ShopScreen } from "./screens";

// Indonesian only, for small businesses. Copy lives here because there is no English version to keep in step.
const PATH = "/id/usaha";
const TITLE = "Sistem pencatatan untuk usaha kecil | Adittya Pratama";
const DESCRIPTION =
  "Catatan di buku, chat, dan Excel jadi satu sistem yang sesuai cara kerja usaha Anda. Mulai dari ngobrol 30 menit, gratis.";

const WHATSAPP = `https://wa.me/6281337754708?text=${encodeURIComponent(
  "Halo Adittya, saya ingin ngobrol 30 menit soal alur pencatatan usaha saya. Jenis usaha saya: ",
)}`;

const PROBLEMS = [
  { title: "Catatan tercecer.", text: "Sebagian di buku, sebagian di chat, sebagian di Excel. Mencari satu angka berarti membuka semuanya." },
  { title: "Stok tidak cocok.", text: "Angka di catatan berbeda dengan barang di gudang, dan tidak jelas selisihnya mulai dari mana." },
  { title: "Biaya terlambat ketahuan.", text: "Untung atau rugi baru terlihat setelah pekerjaan selesai, saat sudah tidak bisa diperbaiki." },
  { title: "Rekap menyita waktu.", text: "Setiap akhir bulan, angka yang sama disalin ulang dengan tangan untuk membuat laporan." },
];

const EXAMPLES = [
  {
    name: "Penjualan dan stok toko",
    problem: "Penjualan dicatat di buku, pesanan masuk lewat chat, dan stok baru dihitung saat barang sudah habis.",
    solution: "Setiap penjualan langsung mengurangi stok. Omzet hari ini, barang terlaris, dan barang yang perlu dibeli lagi terlihat di satu layar.",
    Screen: ShopScreen,
  },
  {
    name: "Pencatatan ternak",
    problem: "Bobot, pakan, dan kesehatan ternak dicatat di buku yang berbeda. Perkembangan satu ekor sulit dilihat.",
    solution: "Setiap ternak punya satu catatan. Daftar ternak, riwayat timbang, dan laporan diambil dari data yang sama.",
    Screen: LivestockScreen,
  },
  {
    name: "Stok dan biaya proyek",
    problem: "Kontraktor dan bengkel sering baru tahu bahan yang terpakai dan sisa anggaran setelah pekerjaan selesai.",
    solution: "Bahan yang keluar dicatat per proyek. Stok, pemakaian, dan sisa anggaran terlihat selama pekerjaan berjalan.",
    Screen: ProjectScreen,
  },
];

const STEPS = [
  { title: "Ngobrol dulu.", text: "Anda cerita cara mencatat yang sekarang dan bagian mana yang paling merepotkan. 30 menit, gratis." },
  { title: "Sepakati yang dibuat.", text: "Saya tuliskan alur kerja, isi sistem, biaya, dan perkiraan waktunya. Pengerjaan mulai setelah Anda setuju." },
  { title: "Coba sambil dibangun.", text: "Bagian yang paling dibutuhkan dibuat lebih dulu. Anda mencobanya, lalu saya sesuaikan." },
  { title: "Mulai dipakai.", text: "Saya dampingi Anda dan tim saat sistem mulai dipakai untuk pekerjaan sehari-hari." },
];

const FAQ = [
  {
    title: "Berapa biayanya?",
    text: "Tergantung isi sistemnya. Setelah ngobrol, saya tuliskan rincian biayanya, dan pengerjaan baru mulai setelah Anda setuju.",
  },
  {
    title: "Data usaha saya milik siapa?",
    text: "Milik Anda. Anda bisa meminta salinannya kapan saja, dan saya tidak membagikannya ke pihak lain.",
  },
  {
    title: "Bagaimana kalau ada error?",
    text: "Kabari saya lewat WhatsApp, lalu saya cek dan perbaiki. Masa perbaikan dan biaya perawatannya ditulis di kesepakatan sebelum pengerjaan mulai.",
  },
];

const h2 = "text-3xl font-extrabold leading-[1.05] tracking-[-0.035em] text-balance sm:text-5xl";
const section = "mx-auto w-full max-w-6xl px-4 pt-24 sm:px-6 sm:pt-32";

export async function generateMetadata({ params }: PageProps<"/[lang]/usaha">): Promise<Metadata> {
  if ((await params).lang !== "id") return {};
  return {
    title: TITLE,
    description: DESCRIPTION,
    openGraph: { type: "website", siteName: "Adittya Pratama", title: TITLE, description: DESCRIPTION, url: PATH, locale: "id_ID" },
    twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
    alternates: { canonical: PATH },
  };
}

export default async function Usaha({ params }: PageProps<"/[lang]/usaha">) {
  if ((await params).lang !== "id") notFound();
  const t = await getDictionary("id");

  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line bg-paper">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-4 py-4 sm:px-6">
          <Link href="/id" aria-label="Adittya Pratama" className="flex min-h-11 items-center text-[15px] font-extrabold tracking-tight sm:text-base">
            <Logo className="h-7 w-auto shrink-0" />
            <span className="brand-name ml-2 overflow-hidden whitespace-nowrap max-[359px]:hidden">Adittya Pratama</span>
          </Link>
          <nav aria-label="Utama">
            <Link href="/id/profile" className="flex min-h-11 items-center px-1.5 text-sm text-mute transition-colors hover:text-ink sm:px-3">
              {t.nav.profile}
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="mx-auto w-full max-w-6xl px-4 pt-14 sm:px-6 sm:pt-24">
          <h1 className="max-w-[16ch] text-[clamp(2.25rem,6vw,5rem)] font-extrabold leading-[1] tracking-[-0.035em] text-balance">
            Catatan usaha Anda, rapi di satu tempat.
          </h1>
          <p className="mt-8 max-w-[52ch] text-lg text-mute">
            Saya Adittya, 7 tahun membuat sistem. Saya bantu usaha kecil yang masih mengandalkan buku, chat, dan Excel.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={WHATSAPP} className={`${pillBtn} min-h-12 px-6 text-base`} rel="noopener noreferrer">
              Chat lewat WhatsApp
            </a>
            <a href="#contoh" className={`${textLink} inline-flex min-h-11 items-center`}>
              Lihat contoh
            </a>
          </div>
        </section>

        <section className={section}>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <h2 className={h2}>Masalah yang bisa saya bantu.</h2>
            <ul className="draw-rules border-b border-line">
              {PROBLEMS.map((x) => (
                <li key={x.title} className="py-6">
                  <h3 className="text-xl font-bold tracking-[-0.02em]">{x.title}</h3>
                  <p className="mt-1 text-lg text-mute">{x.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contoh" className={`${section} scroll-mt-0`}>
          <h2 className={h2}>Tiga contoh sistem.</h2>
          <p className="mt-4 max-w-[60ch] text-lg text-mute">
            Tampilan di bawah adalah gambaran dengan data fiktif. Sistem untuk usaha Anda mengikuti cara kerja Anda sendiri.
          </p>
          {EXAMPLES.map(({ name, problem, solution, Screen }) => (
            <article key={name} className="mt-14 grid gap-8 border-t-2 border-ink pt-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
              <div>
                <h3 className="text-2xl font-extrabold leading-[1.15] tracking-[-0.03em] text-balance sm:text-4xl">{name}</h3>
                <h4 className="mt-8 font-semibold">Masalah</h4>
                <p className="mt-1 text-lg text-mute">{problem}</p>
                <h4 className="mt-6 font-semibold">Solusi</h4>
                <p className="mt-1 text-lg text-mute">{solution}</p>
              </div>
              <Screen />
            </article>
          ))}
        </section>

        <section className={section}>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <h2 className={h2}>Dari obrolan sampai sistem dipakai.</h2>
            <ol className="draw-rules border-b border-line">
              {STEPS.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[2.5rem_1fr] gap-x-4 py-6">
                  <span className="pt-1 text-sm font-medium tabular-nums text-mute">{i + 1}</span>
                  <div>
                    <h3 className="text-xl font-bold tracking-[-0.02em]">{s.title}</h3>
                    <p className="mt-1 text-lg text-mute">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={section}>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <h2 className={h2}>Yang sering ditanyakan.</h2>
            <ul className="draw-rules border-b border-line">
              {FAQ.map((x) => (
                <li key={x.title} className="py-6">
                  <h3 className="text-xl font-bold tracking-[-0.02em]">{x.title}</h3>
                  <p className="mt-1 text-lg text-mute">{x.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
          <div className="grid gap-8 border-t-2 border-ink pt-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <h2 className={h2}>Ngobrol 30 menit, gratis.</h2>
            <div>
              <p className="max-w-[48ch] text-lg text-mute">
                Kita lihat bersama alur pencatatan usaha Anda dan bagian mana yang sebaiknya dirapikan lebih dulu.
              </p>
              <a href={WHATSAPP} className={`${pillBtn} mt-8 min-h-12 px-6 text-base`} rel="noopener noreferrer">
                Chat lewat WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer t={t} />
    </>
  );
}
