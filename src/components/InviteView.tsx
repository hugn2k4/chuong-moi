/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import { brush, torn } from "@/lib/shapes";
import { CHAPTERS, IMAGES, SITE } from "@/lib/content";
import { calendarUrl, formatPhone, rankOf } from "@/lib/personalize";
import type { EventSettings, TemplateKey } from "@/lib/types";
import { Arrow, Seal, Sparkle } from "./Doodles";
import RsvpForm from "./RsvpForm";
import Reveal from "./Reveal";
import Countdown, { CountdownClock } from "./Countdown";
import CalendarButton from "./CalendarButton";
import QuickBar from "./QuickBar";
import MusicToggle from "./MusicToggle";
import Guestbook, { type PublicWish } from "./Guestbook";

type Letter = {
  group: string;
  voice: { self: string; recipient: string; displayName: string };
  headline: string;
  invitation: string;
  thanks: string;
  salutation: string;
  message: string;
};

type Props = { slug: string | null; letter: Letter; event: EventSettings; partySize: number; wishes: PublicWish[]; guestName?: string };

function Print({ seed, src, alt, className = "", pos = "50% 50%", pad = 14, sizes = "(min-width: 1024px) 460px, 92vw", eager = false }: { seed: number; src: string; alt: string; className?: string; pos?: string; pad?: number; sizes?: string; eager?: boolean }) {
  return (
    <div className={`bong-giay ${className}`}>
      <div className="h-full w-full bg-xanh" style={{ clipPath: brush(seed), padding: pad }}>
        <div className="relative h-full w-full">
          <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" style={{ objectPosition: pos }} {...(eager ? { preload: true, loading: "eager" as const, fetchPriority: "high" as const } : {})} />
        </div>
      </div>
    </div>
  );
}

function Paper({ seed, children, className = "" }: { seed: number; children: React.ReactNode; className?: string }) {
  return (
    <div className="bong-giay">
      <div className={`bg-trang ${className}`} style={{ clipPath: torn(seed) }}>
        {children}
      </div>
    </div>
  );
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export default function InviteView({ slug, letter, event, partySize, wishes, guestName = "" }: Props) {
  const { voice } = letter;
  const isFriend = letter.group === "ban-be" || letter.group === "em";
  const cal = calendarUrl(event);

  return (
    <main className="van-giay relative isolate">
      {/* Nền ảnh trường mờ, nhạt dần vào giấy */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[900px] overflow-hidden">
        <img src={IMAGES.background} alt="" className="absolute max-w-none object-cover" style={{ left: -32, top: -32, width: "calc(100% + 64px)", height: "calc(100% + 64px)", objectPosition: "35% 50%" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(247,244,236,.45) 0%, rgba(247,244,236,.7) 55%, #F7F4EC 100%)" }} />
      </div>

      <header className={`mx-auto flex h-16 max-w-6xl items-center justify-between px-5 ${event.music ? "pr-16 lg:pr-20" : ""}`}>
        <span className="font-serif text-[26px] italic">{SITE.title}</span>
        <a href="#buoi-le" className="flex h-10 items-center rounded-full bg-xanh px-4 text-[13px] font-medium text-giay">
          Buổi lễ
        </a>
      </header>

      {/* Mở đầu */}
      <section className="mx-auto grid max-w-6xl gap-8 px-5 pb-12 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-14 lg:pt-6">
        <div className="relative mx-auto w-full max-w-[460px]">
          <div className="flex -rotate-[4deg] items-end gap-1 text-xanh">
            <span className="font-tay text-2xl">tốt nghiệp rồi nè!</span>
            <Arrow />
          </div>
          <div className="relative mt-2 aspect-[4/5]">
            <Print seed={11} src={IMAGES.heroPrint} alt="Giếng trời giảng đường HCMUTE" className="absolute inset-0" pad={16} eager />
            {IMAGES.cutout && (
              <img src={IMAGES.cutout} alt={SITE.name} className="absolute inset-x-[8%] bottom-[2%] h-[112%] w-[84%] object-contain object-bottom" style={{ filter: "grayscale(1) sepia(1) hue-rotate(178deg) saturate(2.4) brightness(.85) contrast(1.15)" }} />
            )}
            <Sparkle className="absolute right-6 top-8" stroke="#F7F4EC" size={26} />
            <span className="absolute -right-1 bottom-2 rotate-[5deg] bg-giay px-3 py-1.5 font-mono text-xs text-xanh shadow-md">✓ build passed</span>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="text-center lg:text-left">
            <h1 className="font-serif text-[40px] leading-tight lg:text-6xl">{SITE.name}</h1>
            <p className="mt-1 text-[13px] text-muc-nhat">
              {SITE.major} · {SITE.cohort} · {SITE.schoolShort}
            </p>
            <p className="mt-2 font-tay text-[21px] text-xanh">khép bốn năm, mở một chương ✦</p>
          </div>

          <Paper seed={1} className="relative flex flex-col gap-3.5 px-6 pb-7 pt-8">
            <Seal size={44} id="seal-card" className="absolute right-5 top-4" />
            <p className="pr-12 font-tay text-[19px] text-xanh">{letter.salutation.toLowerCase()} {voice.displayName} ✦</p>
            <h2 className="font-serif text-[28px] leading-snug">{letter.headline}</h2>
            <p className="text-[15px] leading-relaxed text-muc/90">{letter.invitation}</p>
            {letter.message && <p className="bg-xanh-mo/70 px-4 py-3 font-tay text-[19px] leading-snug">{letter.message}</p>}
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="rounded-2xl bg-xanh px-3 py-1.5 text-[13px] font-medium text-giay">{event.timeText}</span>
              <span className="rounded-2xl border border-dashed border-xanh px-3 py-1.5 text-[13px] font-medium">{event.dateText}</span>
              <Countdown start={event.calendarStart} className="self-center font-tay text-[17px] text-xanh" />
              <span className="rounded-2xl bg-xanh-mo px-3 py-1.5 text-[13px] font-medium">{event.venue}</span>
            </div>
          </Paper>
        </div>
      </section>

      <div className="mx-auto max-w-[640px] px-5">
        {/* Bốn chương */}
        {CHAPTERS.length > 0 && (
          <section className="pb-12">
            <div className="mb-4 flex items-baseline justify-between">
              <h2 className="font-serif text-3xl">Bốn năm của {voice.self === "mình" ? "mình" : "em"}</h2>
              <span className="font-mono text-[11px] text-xanh">git log</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {CHAPTERS.map((c, i) => (
                <div key={c.version} className="flex flex-col gap-1.5">
                  {c.image ? <Print seed={21 + i} src={c.image} alt={c.title} className="aspect-square" pad={9} sizes="(min-width: 640px) 300px, 45vw" /> : <div className="aspect-square bg-xanh-mo" />}
                  <span className="font-mono text-[10px] text-muc-nhat">{c.version} · {c.year}</span>
                  <span className="font-tay text-[19px] leading-none">{c.title}</span>
                  <p className="text-[13px] leading-snug text-muc-nhat">{c.story}</p>
                </div>
              ))}
            </div>
          </section>
        )}

      </div>

      {/* Buổi lễ */}
      {event.calendarStart && (
        <section className="mx-auto max-w-[680px] px-5 pb-12">
          <Reveal>
            <CountdownClock start={event.calendarStart} end={event.calendarEnd} />
          </Reveal>
        </section>
      )}

      <section id="buoi-le" className="mx-auto max-w-[680px] scroll-mt-4 px-4 pb-12">
        <Reveal>
        <div className="bong-giay">
          <div className="flex flex-col gap-4 bg-xanh px-7 py-9 text-giay sm:px-10" style={{ clipPath: brush(3) }}>
            <p className="font-tay text-xl text-xanh-nhat">hẹn gặp ở đây nha ↓</p>
            <p className="font-serif text-[46px] leading-none">{event.timeText}</p>
            <div className="flex flex-wrap items-center gap-3">
              <p className="border border-dashed border-xanh-nhat px-3 py-1.5 text-sm font-medium">{event.dateText}</p>
              <Countdown start={event.calendarStart} className="font-tay text-lg text-xanh-nhat" />
            </div>
            <div className="pt-1">
              <p className="font-serif text-[25px]">{event.venue}</p>
              <p className="text-sm leading-relaxed text-xanh-mo">
                {event.school}
                <br />
                {event.address}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <a href={event.mapsUrl} target="_blank" rel="noreferrer" className="flex h-12 items-center justify-center rounded-full bg-giay text-sm font-semibold text-xanh">
                Chỉ đường
              </a>
              {cal ? (
                <CalendarButton google={cal} className="flex h-12 items-center justify-center rounded-full border border-giay text-sm font-medium" />
              ) : (
                <span className="flex h-12 items-center justify-center rounded-full border border-giay/40 text-sm text-giay/60">Lịch: sắp có</span>
              )}
            </div>
            <a href={`tel:${event.phone}`} className="flex h-12 items-center justify-center gap-2 rounded-full border border-giay text-sm">
              Gọi Hùng · <span className="font-mono">{formatPhone(event.phone)}</span>
            </a>
          </div>
        </div>
        </Reveal>
      </section>

      <div className="mx-auto max-w-[640px] px-5">
        {/* Đường vào */}
        <Reveal>
        <section className="pb-12">
          <h2 className="font-serif text-3xl">Đường vào</h2>
          {event.mapImage && (
            <figure className="mt-4 flex flex-col gap-2">
              <a href={event.mapImage} target="_blank" rel="noreferrer" className="bong-giay block" aria-label="Mở sơ đồ trường cỡ lớn">
                <div className="bg-trang p-2.5" style={{ clipPath: torn(61) }}>
                  <img src={event.mapImage} alt="Sơ đồ trường" className="block h-auto w-full" />
                </div>
              </a>
              <figcaption className="text-center font-tay text-lg text-xanh">sơ đồ trường · chạm để xem lớn</figcaption>
            </figure>
          )}
          <ol className="mt-6 flex flex-col gap-6">
            {event.directions.map((d, i) => {
              const pics = [
                d.image && { src: d.image, label: "sơ đồ" },
                d.photo && { src: d.photo, label: "thực tế" },
              ].filter(Boolean) as { src: string; label: string }[];
              return (
                <li key={i} className="flex flex-col gap-3">
                  <div className="flex items-baseline gap-3 text-[15px]">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-[1.5px] border-xanh font-tay text-lg text-xanh">{i + 1}</span>
                    {d.title}
                  </div>
                  {pics.length > 0 && (
                    <div className={`grid gap-4 ${pics.length === 2 ? "sm:grid-cols-2" : ""}`}>
                      {pics.map((p, j) => (
                        <figure key={p.src} className="flex flex-col gap-1.5">
                          <a href={p.src} target="_blank" rel="noreferrer" className="bong-giay block" aria-label={`Xem ảnh ${p.label} lớn: ${d.title}`}>
                            <div className={p.label === "sơ đồ" ? "bg-trang p-2" : "bg-xanh"} style={{ clipPath: p.label === "sơ đồ" ? torn(71 + i * 2 + j) : brush(41 + i * 2 + j), padding: p.label === "sơ đồ" ? 8 : 10 }}>
                              <img src={p.src} alt={`${d.title} (${p.label})`} className="block h-auto w-full" />
                            </div>
                          </a>
                          {pics.length === 2 && <figcaption className="text-center font-tay text-base text-xanh">{p.label}</figcaption>}
                        </figure>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
        </Reveal>

        {/* Xác nhận */}
        <Reveal>
        <section className="scroll-mt-6 pb-12" id="xac-nhan">
          <Paper seed={5} className="flex flex-col gap-4 px-6 py-8">
            <h2 className="font-serif text-[28px]">{cap(voice.recipient)} sẽ đến chứ{rankOf(letter.group as TemplateKey) === "tren" ? " ạ?" : "?"}</h2>
            <RsvpForm slug={slug} recipient={voice.recipient} self={voice.self} askName={!slug} defaultPeople={partySize} />
          </Paper>
        </section>
        </Reveal>

        {/* Lưu bút */}
        <Reveal>
        <section className="scroll-mt-6 pb-12" id="luu-but">
          <div className="mb-5 flex flex-col gap-1">
            <p className="font-tay text-xl text-xanh">lưu bút</p>
            <h2 className="font-serif text-[30px] leading-tight">Để lại đôi dòng cho {voice.self}</h2>
            <p className="text-sm text-muc-nhat">Không đến được cũng không sao, một lời chúc là đủ vui rồi.</p>
          </div>
          <Guestbook slug={slug} initial={wishes} defaultName={guestName} />
        </section>
        </Reveal>

        {/* Kết thư */}
        <section className="flex flex-col items-center gap-2 pb-12 text-center">
          <Sparkle fill="#B9C9E2" size={26} />
          <p className="text-sm text-muc-nhat">{letter.thanks}</p>
          <p className="font-serif text-[42px] italic leading-tight">{SITE.shortName}</p>
          {isFriend && (
            <div className="mt-7 w-full bg-xanh px-4 py-3.5 text-left font-mono text-[11.5px] leading-relaxed">
              <p className="text-[#9FB2D2]">{"// cảnh sau danh đề · chỉ bạn bè thấy"}</p>
              <p className="text-giay">$ git merge tot-nghiep</p>
              <p className="text-xanh-nhat">Merge made by the &apos;graduation&apos; strategy.</p>
            </div>
          )}
        </section>
      </div>

      {event.music && <MusicToggle src={event.music} />}
      <QuickBar mapsUrl={event.mapsUrl} />
      <footer className="pb-24 text-center font-mono text-[10px] text-muc-nhat lg:pb-8">
        grad.hungle.me · {SITE.photoCredit}
      </footer>
    </main>
  );
}
