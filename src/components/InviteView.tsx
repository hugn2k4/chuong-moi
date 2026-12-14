/* eslint-disable @next/next/no-img-element */
import { brush, torn } from "@/lib/shapes";
import { CHAPTERS, GRATITUDE, IMAGES, SITE, THANKS } from "@/lib/content";
import { calendarUrl, formatPhone } from "@/lib/personalize";
import type { EventSettings } from "@/lib/types";
import { Arrow, Seal, Sparkle } from "./Doodles";
import RsvpForm from "./RsvpForm";

type Letter = {
  group: string;
  voice: { self: string; recipient: string; displayName: string };
  headline: string;
  invitation: string;
  thanks: string;
  message: string;
};

type Props = { slug: string | null; letter: Letter; event: EventSettings; partySize: number };

function Print({ seed, src, alt, className = "", pos = "50% 50%", pad = 14 }: { seed: number; src: string; alt: string; className?: string; pos?: string; pad?: number }) {
  return (
    <div className={`bong-giay ${className}`}>
      <div className="h-full w-full bg-xanh" style={{ clipPath: brush(seed), padding: pad }}>
        <img src={src} alt={alt} className="block h-full w-full object-cover" style={{ objectPosition: pos }} />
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

export default function InviteView({ slug, letter, event, partySize }: Props) {
  const { voice } = letter;
  const isFriend = letter.group === "ban-be";
  const cal = calendarUrl(event);

  return (
    <main className="van-giay relative isolate">
      {/* Nền ảnh trường mờ, nhạt dần vào giấy */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[900px] overflow-hidden">
        <img src={IMAGES.background} alt="" className="absolute max-w-none object-cover" style={{ left: -32, top: -32, width: "calc(100% + 64px)", height: "calc(100% + 64px)", objectPosition: "35% 50%" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(247,244,236,.45) 0%, rgba(247,244,236,.7) 55%, #F7F4EC 100%)" }} />
      </div>

      <header className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <div className="flex items-baseline gap-2">
          <span className="font-serif text-[26px] italic">{SITE.title}</span>
          <span className="font-mono text-[10px] text-xanh">v4.0</span>
        </div>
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
            <Print seed={11} src={IMAGES.heroPrint} alt="Giếng trời giảng đường HCMUTE" className="absolute inset-0" pad={16} />
            {IMAGES.cutout && (
              <img src={IMAGES.cutout} alt={SITE.name} className="absolute inset-x-[8%] bottom-[2%] h-[112%] w-[84%] object-contain object-bottom" style={{ filter: "grayscale(1) sepia(1) hue-rotate(178deg) saturate(2.4) brightness(.85) contrast(1.15)" }} />
            )}
            <Sparkle className="absolute right-6 top-8" stroke="#F7F4EC" size={26} />
            <span className="absolute -right-1 bottom-2 rotate-[5deg] bg-giay px-3 py-1.5 font-mono text-xs text-xanh shadow-md">v4.0 ✓ build ok</span>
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
            <p className="pr-12 font-tay text-[19px] text-xanh">gửi riêng {voice.displayName} ✦</p>
            <h2 className="font-serif text-[28px] leading-snug">{letter.headline}</h2>
            <p className="text-[15px] leading-relaxed text-muc/90">{letter.invitation}</p>
            {letter.message && <p className="bg-xanh-mo/70 px-4 py-3 font-tay text-[19px] leading-snug">{letter.message}</p>}
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="rounded-2xl bg-xanh px-3 py-1.5 text-[13px] font-medium text-giay">{event.timeText}</span>
              <span className="rounded-2xl border border-dashed border-xanh px-3 py-1.5 text-[13px] font-medium">{event.dateText}</span>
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
                  {c.image ? <Print seed={21 + i} src={c.image} alt={c.title} className="aspect-square" pad={9} /> : <div className="aspect-square bg-xanh-mo" />}
                  <span className="font-mono text-[10px] text-muc-nhat">{c.version} · {c.year}</span>
                  <span className="font-tay text-[19px] leading-none">{c.title}</span>
                  <p className="text-[13px] leading-snug text-muc-nhat">{c.story}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Bảng điểm biết ơn */}
        <section className="pb-12">
          <Paper seed={2} className="flex flex-col gap-4 px-5 pb-7 pt-8">
            <div className="text-center">
              <p className="font-tay text-[19px] text-xanh">tặng Bố Mẹ ♡</p>
              <p className="text-[11px] tracking-[0.14em] text-muc-nhat">BẢNG ĐIỂM BIẾT ƠN · {SITE.years.replace(/\s/g, "")}</p>
              <h2 className="font-serif text-[27px]">Hai môn học lớn nhất</h2>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-[1.5px] border-xanh text-left text-[11px] tracking-[0.12em] text-muc-nhat">
                  <th scope="col" className="py-2 font-medium">HỌC PHẦN</th>
                  <th scope="col" className="py-2 text-right font-medium">TÍN CHỈ</th>
                  <th scope="col" className="py-2 text-right font-medium">ĐIỂM</th>
                </tr>
              </thead>
              <tbody>
                {GRATITUDE.map((g) => (
                  <tr key={g.subject} className="border-b border-dashed border-xanh-nhat last:border-0">
                    <th scope="row" className="py-3 text-left font-medium">
                      {g.subject}
                      {g.note && <span className="block font-tay text-base font-normal text-muc-nhat">{g.note}</span>}
                    </th>
                    <td className="py-3 text-right font-mono">{g.credits}</td>
                    <td className="py-3 text-right font-serif text-[22px] text-xanh">{g.grade}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Paper>
        </section>

        {/* Cảm ơn */}
        <section className="pb-12">
          <h2 className="font-serif text-3xl">Cảm ơn nhiều lắm</h2>
          <ul className="mt-3 flex flex-col gap-2.5 text-[15px]">
            {THANKS.map((t) => (
              <li key={t.who} className="flex items-baseline gap-3">
                <span className="text-xanh">✦</span>
                <span>
                  <b className="font-semibold">{t.who}</b>
                  {t.line && <> — {t.line}</>}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Buổi lễ */}
      <section id="buoi-le" className="mx-auto max-w-[680px] scroll-mt-4 px-4 pb-12">
        <div className="bong-giay">
          <div className="flex flex-col gap-4 bg-xanh px-7 py-9 text-giay sm:px-10" style={{ clipPath: brush(3) }}>
            <p className="font-tay text-xl text-xanh-nhat">hẹn gặp ở đây nha ↓</p>
            <p className="font-serif text-[46px] leading-none">{event.timeText}</p>
            <p className="self-start border border-dashed border-xanh-nhat px-3 py-1.5 text-sm font-medium">{event.dateText}</p>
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
                <a href={cal} target="_blank" rel="noreferrer" className="flex h-12 items-center justify-center rounded-full border border-giay text-sm font-medium">
                  Thêm vào lịch
                </a>
              ) : (
                <span className="flex h-12 items-center justify-center rounded-full border border-giay/40 text-sm text-giay/60">Lịch: sắp có</span>
              )}
            </div>
            <a href={`tel:${event.phone}`} className="flex h-12 items-center justify-center gap-2 rounded-full border border-giay text-sm">
              Gọi Hùng · <span className="font-mono">{formatPhone(event.phone)}</span>
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[640px] px-5">
        {/* Đường vào */}
        <section className="pb-12">
          <h2 className="font-serif text-3xl">Đường vào</h2>
          <ol className="mt-4 flex flex-col gap-5">
            {event.directions.map((d, i) => (
              <li key={i} className="flex flex-col gap-2">
                {d.image && (
                  <div className="relative">
                    <Print seed={41 + i} src={d.image} alt={d.title} className="aspect-video" pad={10} />
                  </div>
                )}
                <div className="flex items-baseline gap-3 text-[15px]">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-[1.5px] border-xanh font-tay text-lg text-xanh">{i + 1}</span>
                  {d.title}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Xác nhận */}
        <section className="pb-12" id="xac-nhan">
          <Paper seed={5} className="flex flex-col gap-4 px-6 py-8">
            <h2 className="font-serif text-[28px]">{cap(voice.recipient)} sẽ đến chứ{letter.group === "ban-be" ? "?" : " ạ?"}</h2>
            <RsvpForm slug={slug} recipient={voice.recipient} self={voice.self} askName={!slug} defaultPeople={partySize} />
          </Paper>
        </section>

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

      <footer className="pb-8 text-center font-mono text-[10px] text-muc-nhat">
        grad.hungle.me · {SITE.photoCredit}
      </footer>
    </main>
  );
}
