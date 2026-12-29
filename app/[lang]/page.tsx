import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "./dictionaries";
import { StackMap } from "./diagrams";
import { Contact, EMAIL, Footer, Header, href, pillBtn, textLink } from "./site";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);

  return (
    <>
      <Header lang={lang} t={t} path="" />

      <main className="flex-1">
        <section className="mx-auto w-full max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-24">
          <h1 className="text-[clamp(2.25rem,6vw,5rem)] font-extrabold leading-[1] tracking-[-0.035em] [word-spacing:0.06em]">
            <span className="rise block" style={{ "--i": 0 } as React.CSSProperties}>
              {t.hero.lines[0]} {t.hero.accent}
            </span>
            <span className="rise block" style={{ "--i": 1 } as React.CSSProperties}>
              {t.hero.lines[1]}
            </span>
            <span className="rise block" style={{ "--i": 2 } as React.CSSProperties}>
              {t.hero.lines[2]}
            </span>
          </h1>
          <div className="rise mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between" style={{ "--i": 3 } as React.CSSProperties}>
            <div>
              <p className="max-w-[42ch] text-lg text-mute">
                {t.hero.sub} {t.hero.pill}.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={`mailto:${EMAIL}`} className={`${pillBtn} min-h-12 px-6 text-base`}>
                {t.nav.email}
              </a>
              <Link href={href(lang, "/products")} className={`${textLink} inline-flex min-h-11 items-center`}>
                {t.hard.cta}
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <ul className="grid grid-cols-3 divide-x divide-line border-t-2 border-ink">
            {t.proof.map((x) => (
              <li key={x.value} className="px-3 py-6 first:pl-0 last:pr-0 sm:px-8 sm:py-8">
                <p className="text-4xl font-extrabold tracking-[-0.05em] sm:text-7xl">{x.value}</p>
                <p className="mt-3 max-w-[28ch] text-sm text-mute sm:text-base">{x.label}</p>
              </li>
            ))}
          </ul>
          <figure className="border-y border-line py-8">
            <StackMap label={t.hero.schematic} />
            <figcaption className="mt-4 text-sm text-mute">{t.hero.schematic}</figcaption>
          </figure>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 pt-24 sm:px-6 sm:pt-32">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <h2 className="max-w-[18ch] text-3xl font-extrabold leading-[1.05] tracking-[-0.035em] text-balance sm:text-5xl">
              {t.about.title}
            </h2>
            <div>
              <Link href={href(lang, "/profile")} className={`${textLink} inline-flex min-h-11 items-center`}>
                {t.about.link}
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 pt-24 sm:px-6 sm:pt-32">
          <h2 className="text-3xl font-extrabold leading-[1.05] tracking-[-0.035em] text-balance sm:text-5xl">{t.hard.title}</h2>
          <p className="mt-4 text-lg text-mute">{t.hard.text}</p>
          <dl className="draw-rules mt-12 border-b border-line">
            {t.hard.domains.map((d, i) => (
              <Link
                key={d.name}
                href={href(lang, `/products#p${[0, 2, 1][i]}`)}
                className="group grid gap-2 py-8 transition-colors hover:bg-wash lg:grid-cols-[1fr_2fr] lg:gap-16"
              >
                <dt className="text-xl font-bold tracking-[-0.02em]">
                  {d.name}
                  <span className="mt-1 block text-sm font-normal text-mute">{d.project}</span>
                </dt>
                <dd className="text-xl text-balance sm:text-2xl">{d.question}</dd>
              </Link>
            ))}
          </dl>
        </section>

        <Contact t={t} />
      </main>

      <Footer t={t} />
    </>
  );
}
