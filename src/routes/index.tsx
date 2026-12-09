import { createFileRoute } from "@tanstack/react-router";
import { Crown, MapPin, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import bg from "@/assets/background.webp";
import f1 from "@/assets/flower1-decoration.webp";
import f2 from "@/assets/flower2-decoration.webp";
import f3 from "@/assets/flower3-decoration.webp";
import f4 from "@/assets/flower4-bottom.webp";
import line from "@/assets/golden-line.webp";
import leaf from "@/assets/leaf-decoration.webp";
import music from "@/assets/wedding-music.mp3";

export const Route = createFileRoute("/")({
head: () => ({
  meta: [
    { title: "Jaseel & Rinsha — January 10, 2027" },
    {
      name: "description",
      content: "You are cordially invited to celebrate the wedding of Mohamed Jaseel & Fathima Rinsha on January 10, 2027, at JAZEEEA Convention Centre.",
    },
    { property: "og:title", content: "Jaseel & Rinsha — January 10, 2027" },
    {
      property: "og:description",
      content: "Join us in celebrating the wedding of Mohamed Jaseel & Fathima Rinsha on January 10, 2027.",
    },
    { property: "og:type", content: "website" },
    {
      property: "og:image",
      content: "https://jaseel-rinsha-wedding.vercel.app/wedding-preview.webp",
    },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: "Jaseel & Rinsha Wedding Invitation" },
    { name: "twitter:card", content: "summary_large_image" },
    {
      name: "twitter:image",
      content: "https://jaseel-rinsha-wedding.vercel.app/wedding-preview.webp",
    },
  ],
}),
component: Index,
});

const WEDDING = new Date("2027-01-10T11:30:00+05:30").getTime();
const VENUE = "JAZEEEA Convention Centre";
const MAP_LINK = "https://maps.app.goo.gl/n47DdMNrsf1gHvk67";
function Stars() {
  const [stars, setStars] = useState<{ l: number; d: number; s: number; dl: number }[]>([]);

  useEffect(() => {
    setStars(
      Array.from({ length: 34 }, () => ({
        l: Math.random() * 100,
        d: 7 + Math.random() * 7,
        s: 7 + Math.random() * 15,
        dl: Math.random() * 5,
      })),
    );
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden>
      {stars.map((star, index) => (
        <svg
          key={index}
          viewBox="0 0 24 24"
          className="star-fall absolute top-0 fill-star"
          style={{
            left: `${star.l}%`,
            width: star.s,
            height: star.s,
            animationDuration: `${star.d}s`,
            animationDelay: `${star.dl}s`,
            opacity: 0,
          }}
        >
          <path d="M12 0 C13 9 15 11 24 12 C15 13 13 15 12 24 C11 15 9 13 0 12 C9 11 11 9 12 0Z" />
        </svg>
      ))}
    </div>
  );
}

function StarPoppers() {
  const [particles, setParticles] = useState<
    { size: number; x: number; y: number; midX: number; midY: number; rotation: number; delay: number }[]
  >([]);

  useEffect(() => {
    setParticles(
      Array.from({ length: 52 }, (_, index) => {
        const angle = (Math.PI * 2 * index) / 52 + (Math.random() - 0.5) * 0.24;
        const distance = 130 + Math.random() * Math.min(window.innerWidth * 0.42, 360);
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;
        return {
          size: 6 + Math.random() * 12,
          x,
          y: y + 150,
          midX: x * 0.64,
          midY: y * 0.64 - 45,
          rotation: (Math.random() - 0.5) * 720,
          delay: Math.random() * 0.16,
        };
      }),
    );
  }, []);

  return (
    <div className="star-poppers pointer-events-none fixed inset-0 z-[70] overflow-hidden" aria-hidden>
      {particles.map((particle, index) => (
        <svg
          key={index}
          viewBox="0 0 24 24"
          className="popper-star absolute left-1/2 top-[45%] fill-star"
          style={{
            width: particle.size,
            height: particle.size,
            "--burst-x": `${particle.x}px`,
            "--burst-y": `${particle.y}px`,
            "--burst-mid-x": `${particle.midX}px`,
            "--burst-mid-y": `${particle.midY}px`,
            "--burst-mid-rotation": `${particle.rotation * 0.55}deg`,
            "--burst-rotation": `${particle.rotation}deg`,
            animationDelay: `${particle.delay}s`,
          } as CSSProperties}
        >
          <path d="M12 0 C13 9 15 11 24 12 C15 13 13 15 12 24 C11 15 9 13 0 12 C9 11 11 9 12 0Z" />
        </svg>
      ))}
    </div>
  );
}

function Line({ light = false }: { light?: boolean }) {
  return (
    <img
      src={line}
      alt=""
      loading="lazy"
      className={`mx-auto my-5 w-44 sm:w-60 ${light ? "line-pearl" : ""}`}
    />
  );
}

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          element.classList.add("is-visible");
          observer.unobserve(element);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`} style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}

function Frame({ children, deco, className = "" }: { children: ReactNode; deco: ReactNode; className?: string }) {
  return (
    <section className={`relative mx-auto w-[min(88%,680px)] ${className}`}>
      <div className="luxury-frame relative rounded-[2rem] border border-gold/70">
        <div className="relative px-6 py-16 text-center sm:px-14 sm:py-20">{children}</div>
      </div>
      {deco}
    </section>
  );
}

function Countdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const diff = Math.max(0, WEDDING - (now ?? WEDDING));
  const parts = [
    [Math.floor(diff / 864e5), "days"],
    [Math.floor(diff / 36e5) % 24, "hours"],
    [Math.floor(diff / 6e4) % 60, "min"],
    [Math.floor(diff / 1e3) % 60, "sec"],
  ] as const;

  return (
    <div className="royal-countdown relative mx-auto mt-6 overflow-hidden rounded-[1.75rem] border border-gold/60 px-3 py-8 sm:px-6" aria-label="Countdown to the wedding">
      <div className="royal-countdown-halo pointer-events-none absolute inset-0" />
      <div className="relative">
        <Crown className="mx-auto text-gold" size={25} strokeWidth={1.2} aria-hidden />
        <p className="mt-3 text-[10px] uppercase tracking-[0.35em] text-ivory/65">Until we say “I do”</p>
        <div className="mt-6 grid grid-cols-4">
          {parts.map(([value, label], index) => (
            <div key={label} className={`countdown-unit px-1 py-2 ${index > 0 ? "border-l border-gold/25" : ""}`}>
              <div className="countdown-number font-serif text-4xl leading-none text-ivory sm:text-5xl">{now === null ? "–" : value}</div>
              <div className="mt-3 text-[9px] uppercase tracking-[0.2em] text-ivory/65 sm:text-[10px]">{label}</div>
            </div>
          ))}
        </div>
        <div className="mt-7 flex items-center justify-center gap-3" aria-hidden>
          <span className="h-px w-12 bg-gold/45" />
          <span className="text-xs text-gold">✦</span>
          <span className="h-px w-12 bg-gold/45" />
        </div>
      </div>
    </div>
  );
}

function Calendar() {
const first = new Date(2027, 0, 1).getDay();
  const cells: (number | null)[] = [...Array(first).fill(null), ...Array.from({ length: 31 }, (_, index) => index + 1)];

  return (
    <div className="calendar-card mx-auto mt-10 max-w-sm rounded-[1.5rem] border border-gold/60 bg-calendar p-5 text-calendar-foreground shadow-xl sm:p-7">
      <div className="mb-4 flex items-center justify-between border-b border-wine/20 pb-3">
        <span className="font-serif text-xl tracking-[0.16em]">January</span>
        <span className="font-serif text-xl tracking-[0.16em]">2027</span>
      </div>
      <div className="grid grid-cols-7 gap-1 text-sm">
        {["S", "M", "T", "W", "T", "F", "S"].map((day, index) => (
          <div key={index} className="pb-2 text-m font-semibold text-calendar-foreground/60">
            {day}
          </div>
        ))}
        {cells.map((day, index) => (
          <div
            key={index}
            className={`relative flex aspect-square items-center justify-center rounded-full ${
              day === 10 ? "bg-wine font-semibold text-ivory shadow-md" : ""
            }`}
            aria-label={day === 10 ? "January 10, wedding day" : undefined}
          >
            {day === 10 ? <span className="font-script text-2xl">10</span> : day}
          </div>
        ))}
      </div>
      <p className="mt-4 text-m uppercase tracking-[0.24em] text-calendar-foreground/70">Sunday · The tenth</p>
    </div>
  );
}

function InvitationCover({ leaving, onOpen }: { leaving: boolean; onOpen: () => void }) {
  return (
    <div className={`fixed inset-0 z-40 flex items-center justify-center overflow-hidden bg-wine p-5 ${leaving ? "cover-leaving" : ""}`}>
      <div className="absolute inset-0 opacity-60" style={{ backgroundImage: `url(${bg})`, backgroundSize: "100% auto" }} />
<div className="cover-card relative mt-6 flex h-[min(78svh,760px)] min-h-[520px] w-[min(86vw,420px)] flex-col justify-center overflow-visible rounded-[2rem] bg-wine text-center shadow-2xl sm:mt-0">        <div className="relative flex flex-1 flex-col items-center justify-center px-7 py-14 sm:px-10">
          <img src={f1} alt="" fetchPriority="high" className="floral-shadow pointer-events-none absolute -left-12 -top-20 w-64 sm:-left-24 sm:-top-24 sm:w-80" />
          <img src={f2} alt="" fetchPriority="high" className="floral-shadow pointer-events-none absolute -bottom-20 -right-12 w-64 sm:-bottom-24 sm:-right-24 sm:w-80" />
          <h1 className="relative mt-8 font-script text-6xl leading-tight text-ivory sm:text-7xl">Jaseel <span className="text-4xl">&amp;</span> Rinsha</h1>
          <div className="relative mx-auto my-8 h-px w-20 bg-gold/55" />
        <p className="relative mt-3 font-serif text-xl italic text-ivory/80">Cordially Invites</p>
          <button
            onClick={onOpen}
            className="invite-button relative mt-12 inline-flex items-center gap-3 rounded-full border border-gold/65 bg-wine px-8 py-3.5 text-[11px] uppercase tracking-[0.25em] text-ivory transition duration-500 hover:bg-ivory hover:text-wine focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ivory"
          >
            Open invitation </button>
        </div>
      </div>
    </div>
  );
}

function Index() {
  const [stage, setStage] = useState<"cover" | "leaving" | "open">("cover");
  const [musicOn, setMusicOn] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    document.body.style.overflow = stage === "open" ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [stage]);
  useEffect(() => {
  if (stage !== "open") return;

  let animationFrame = 0;
  let startTimer: number;
  let stopped = false;
  let lastTime = 0;

  const stopScroll = () => {
    stopped = true;
    cancelAnimationFrame(animationFrame);
    window.clearTimeout(startTimer);
  };

  const autoScroll = (time: number) => {
    if (stopped) return;

    if (!lastTime) lastTime = time;

    const delta = time - lastTime;
    lastTime = time;

    window.scrollBy(0, (delta / 1000) * 25);

    const atBottom =
      window.scrollY + window.innerHeight >=
      document.documentElement.scrollHeight - 2;

    if (atBottom) {
      stopScroll();
      return;
    }

    animationFrame = requestAnimationFrame(autoScroll);
  };

  window.addEventListener("wheel", stopScroll, { passive: true });
  window.addEventListener("touchstart", stopScroll, { passive: true });
  window.addEventListener("pointerdown", stopScroll);
  window.addEventListener("keydown", stopScroll);

  startTimer = window.setTimeout(() => {
    if (!stopped) {
      animationFrame = requestAnimationFrame(autoScroll);
    }
  }, 1500);

  return () => {
    stopScroll();
    window.removeEventListener("wheel", stopScroll);
    window.removeEventListener("touchstart", stopScroll);
    window.removeEventListener("pointerdown", stopScroll);
    window.removeEventListener("keydown", stopScroll);
  };
}, [stage]);

  const openInvitation = () => {
    setStage("leaving");
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCelebrating(true);
      window.setTimeout(() => setCelebrating(false), 2800);
    }
    const audio = audioRef.current;
    if (audio) {
      audio.volume = 0.42;
      void audio.play().then(() => setMusicOn(true)).catch(() => setMusicOn(false));
    }
    window.setTimeout(() => {
      setStage("open");
    }, 900);
  };

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        await audio.play();
        setMusicOn(true);
      } catch {
        setMusicOn(false);
      }
    } else {
      audio.pause();
      setMusicOn(false);
    }
  };

  return (
    <main
      className="relative min-h-screen overflow-x-clip bg-wine font-serif text-ivory"
      style={{ backgroundImage: `url(${bg})`, backgroundSize: "100% auto", backgroundRepeat: "repeat-y" }}
    >
      <audio ref={audioRef} src={music} loop preload="auto" aria-label="Romantic wedding instrumental" />
      {stage !== "open" && <InvitationCover leaving={stage === "leaving"} onOpen={openInvitation} />}
      {stage !== "open" && <Stars />}
      {celebrating && <StarPoppers />}

      {stage === "open" && (
        <>
          <div className="fixed bottom-4 right-4 z-30 sm:bottom-6 sm:right-6">
            <button
              onClick={() => void toggleMusic()}
              className="control-pill music-control"
              aria-label={musicOn ? "Pause music" : "Play music"}
              title={musicOn ? "Pause music" : "Play music"}
            >
              {musicOn ? <Volume2 size={19} /> : <VolumeX size={19} />}
            </button>
          </div>
<Reveal className="pt-16 sm:pt-24">
     <Frame
                deco={
                  <>
<img src={f1} alt="" className="floral-shadow pointer-events-none absolute -left-10 -top-12 z-10 w-56 sm:-left-14 sm:-top-16 sm:w-72" />

<img src={f2} alt="" className="floral-shadow pointer-events-none absolute -bottom-12 -right-10 z-10 w-56 sm:-bottom-16 sm:-right-14 sm:w-72"/> 
                  </>
                }
              >
                <Line light />
                <h1 className="font-script text-7xl leading-tight text-ivory sm:text-8xl">Jaseel</h1>
                <p className="my-1 font-script text-5xl text-ivory/85">&amp;</p>
                <h1 className="font-script text-7xl leading-tight text-ivory sm:text-8xl">Rinsha</h1>
                <Line light />
<p className="mt-7 text-base uppercase tracking-[0.4em] text-ivory/65 sm:text-lg">
  10 · 01 · 2027
</p>
</Frame>
            </Reveal>

<div className="flex flex-col items-center gap-2 pt-6 pb-2 text-gold/80">
  <span className="text-[10px] uppercase tracking-[0.8em]">
    Scroll to explore
  </span>
  <span className="animate-bounce text-xl">↓</span>
</div>

<Reveal className="mt-20 sm:mt-28">
  <Frame
    deco={
      <>
        <img src={f2} alt="" loading="lazy" className="floral-shadow pointer-events-none absolute -bottom-16 -right-12 z-10 w-44 sm:-left-16 sm:w-56" />
        <img src={leaf} alt="" loading="lazy" className="floral-shadow pointer-events-none absolute -left-12 top-1/2 z-10 w-28 -translate-y-1/2 sm:-right-16 sm:w-36" />
      </>
    }
  >
    <p className="mb-3 text-[10px] uppercase tracking-[0.4em] text-ivory/55">
      Together with their families
    </p>

    <h2 className="font-script text-5xl text-ivory sm:text-6xl">
      Ceremony Info
    </h2>

    <Line light />

    {/* Quranic Verse */}
    <div className="mx-auto mt-8 max-w-lg px-2">
      <p className="font-serif text-2xl leading-[2] text-gold sm:text-3xl" dir="rtl">
        وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ
        أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا
      </p>
      <p className="mt-5 text-sm italic leading-relaxed text-ivory/80 sm:text-base">
        “And among His signs is that He created for you spouses from among yourselves so that you may find comfort in them.”
      </p>
    </div>

    <Line light />

    <p className="mt-7 font-script text-3xl leading-snug text-ivory sm:text-4xl">
      With hearts full of happiness,
      <br />
      we announce our wedding
    </p>

    {/* Bride */}
    <h3 className="mt-10 font-script text-5xl text-ivory sm:text-6xl">
Mohamed Jaseel
    </h3>
    <p className="mt-4 text-l uppercase tracking-[0.25em] text-gold">Son of</p>
    <p className="mt-2 text-base text-ivory/90">Jashimudheen MT  &amp; Sajeena Mol Pt</p>
    <p className="mt-2 text-sm leading-relaxed text-ivory/70">
      Manayam Thodi (H), Vengara,
      <br />
    PO Vengara, Malappuram
    </p>

    <p className="my-7 font-script text-5xl text-gold">&amp;</p>

    {/* Groom */}
    <h3 className="font-script text-5xl text-ivory sm:text-6xl">
Fathima Rinsha    </h3>
    <p className="mt-4 text-l uppercase tracking-[0.25em] text-gold"> Daughter of</p>
    <p className="mt-2 text-base text-ivory/90">
      Rasheed &amp; Zeenath
    </p>
    <p className="mt-2 text-sm leading-relaxed text-ivory/70">
      Cholakkal House, Irumbuchola,
      <br />
     PO, AR Nagar
    </p>

    <Line light />

    {/* Venue and date */}
    <p className="mt-6 text-m font-semibold tracking-[0.35em] text-gold sm:text-sm">
      WEDDING CEREMONY
    </p>

<div className="relative mt-7 flex flex-col items-center text-center">
  <p className="font-serif text-m font-semibold uppercase tracking-[0.4em] text-gold">
    Sunday
  </p>

<div className="mt-0 flex h-24 w-32 items-center justify-center">
    <span className="font-serif text-7xl font-bold leading-none text-gold sm:text-8xl">
      10
    </span>
  </div>
</div>

  <p className="mt-4 font-serif text-lg font-semibold uppercase tracking-[0.3em] text-ivory">
    January 2027
  </p>
    <Line light />
  </Frame>
</Reveal>

<Reveal className="pt-8 sm:pt-10">
                <img src={f3} alt="" loading="lazy" className="floral-shadow mx-auto w-[min(82%,540px)]" />
            </Reveal>

            <Reveal>
              <Frame
                deco={
                  <>
                    <img src={leaf} alt="" loading="lazy" className="floral-shadow pointer-events-none absolute -left-12 top-1/3 z-10 w-28 -scale-x-100 sm:-left-16 sm:w-36" />
                    <img src={f1} alt="" loading="lazy" className="floral-shadow pointer-events-none absolute -bottom-16 -right-12 z-10 w-44 sm:-right-16 sm:w-60" />
                  </>
                }
              >
                <h2 className="text-2xl tracking-[0.3em] text-ivory">RECEPTION INFO</h2>
                <Line light />
                <p className="italic text-ivory/80">The reception will take place at:</p>
<div className="mt-8 text-center">
  <p className="font-serif text-5xl font-semibold tracking-wider text-gold">
    11:30 AM
  </p>

  <div className="mt-7 flex items-center justify-center gap-5">
    <span className="text-m font-semibold uppercase tracking-[0.3em] text-ivory/75">
      Sunday
    </span>

    <span className="font-serif text-5xl font-bold text-gold">
      10
    </span>

    <span className="text-m font-semibold uppercase tracking-[0.2em] text-ivory/75">
      January
    </span>
  </div>

  <p className="mt-4 font-serif text-lg tracking-[0.35em] text-ivory/75">
    2027
  </p>
</div>      
                <h3 className="mt-12 font-script text-5xl text-ivory">Countdown</h3>
                <Countdown />
                <Calendar />
              </Frame>
            </Reveal>

            
<Reveal className="mt-24 sm:mt-32">
  <section className="luxury-frame relative mx-auto w-[min(88%,620px)] rounded-2xl border border-gold/60 bg-wine-deep/45 px-5 py-10 text-center shadow-xl sm:px-10 sm:py-12">

    <p className="text-[10px] uppercase tracking-[0.4em] text-gold/80">
      Find us here
    </p>

    <h2 className="mt-3 font-serif text-2xl tracking-[0.12em] text-ivory sm:text-3xl">
      Wedding Venue
    </h2>

    <div className="mt-5">
      <p className="font-serif text-3xl font-semibold tracking-[0.1em] text-gold sm:text-4xl">
        JAZEEEA
      </p>
      <p className="mt-2 text-m uppercase tracking-[0.25em] text-ivory/70">
        Convention Centre
      </p>
    </div>

<div className="mx-auto mt-7 flex h-36 w-full max-w-lg flex-col items-center justify-center rounded-xl border border-gold/40 bg-wine-deep/50">
  <MapPin size={32} className="text-gold" strokeWidth={1.2} />
  <p className="mt-3 text-xs uppercase tracking-[0.3em] text-ivory/70">
    JAZEEEA Convention Centre
  </p>
</div>

    <a
      href={MAP_LINK}
      target="_blank"
      rel="noreferrer"
      className="invite-button mt-6 inline-flex items-center gap-2 rounded-full border border-gold/70 px-7 py-3 text-[10px] uppercase tracking-[0.22em] text-ivory transition duration-500 hover:bg-ivory hover:text-wine"
    >
      <MapPin size={15} />
      Get directions
    </a>

  </section>
</Reveal>

<Reveal className="mt-24 sm:mt-32">
  <Frame
    deco={
      <>
        <img
          src={f1}
          alt=""
          loading="lazy"
          className="floral-shadow pointer-events-none absolute -left-12 -top-12 z-10 w-40 sm:-left-16 sm:w-52"
        />
        <img
          src={f2}
          alt=""
          loading="lazy"
          className="floral-shadow pointer-events-none absolute -bottom-12 -right-12 z-10 w-40 sm:-right-16 sm:w-52"
        />
      </>
    }
  >
    <p className="font-serif text-2xl leading-[2] text-gold sm:text-3xl" dir="rtl">
      وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً
    </p>

    <Line light />

    <p className="text-base italic leading-relaxed text-ivory/85 sm:text-lg">
      “And among His signs is that He created for you spouses from among yourselves, that you may find comfort in them, and He placed between you affection and mercy.”
    </p>
  </Frame>
</Reveal>
       
<Reveal className="relative mt-24 text-center">
  <div className="relative z-10 -mb-2 pb-8">
    <div className="mx-auto h-px w-48 bg-gold/60 sm:w-72" />

    <div className="mt-8 flex flex-col items-center px-5">
      <span className="font-serif text-m font-bold uppercase tracking-[0.28em] text-gold sm:text-sm">
        Crafted by
      </span>

      <span
        className="mt-3 font-script text-5xl leading-[1.15] text-gold sm:text-6xl"
        style={{ animation: "gold-sheen 9s ease-in-out infinite" }}
      >
        Aurelle Vows
      </span>

      <span className="mt-3 font-serif text-s font-semibold uppercase tracking-[0.2em] text-ivory/80 sm:text-sm">
        Bespoke Wedding Invitations
      </span>
    </div>
  </div>

  <img
    src={f4}
    alt=""
    loading="lazy"
    className="floral-shadow mx-auto w-[min(90%,660px)]"
  />
</Reveal>

        </>
      )}
    </main>
  );
}
