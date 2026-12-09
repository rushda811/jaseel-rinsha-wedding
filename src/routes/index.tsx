import { createFileRoute } from "@tanstack/react-router";
import { Crown, MapPin, Music2, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import bg from "@/assets/background.webp.asset.json";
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
      { name: "description", content: "You are invited to the wedding of Jaseel & Rinsha in Mallorca." },
      { property: "og:title", content: "Jaseel & Rinsha — January 10, 2027" },
      { property: "og:description", content: "You are invited to the wedding of Jaseel & Rinsha in Mallorca." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const WEDDING = new Date("2027-01-10T18:30:00+01:00").getTime();const VENUE = "Castell Son Claret, Mallorca, Spain";
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(VENUE)}`;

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
      className={`mx-auto my-5 w-56 sm:w-72 ${light ? "line-pearl" : ""}`}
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
          <div key={index} className="pb-2 text-xs font-semibold text-calendar-foreground/60">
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
      <p className="mt-4 text-xs uppercase tracking-[0.24em] text-calendar-foreground/70">Saturday · The tenth</p>
    </div>
  );
}

function InvitationCover({ leaving, onOpen }: { leaving: boolean; onOpen: () => void }) {
  return (
    <div className={`fixed inset-0 z-40 flex items-center justify-center overflow-hidden bg-wine p-5 ${leaving ? "cover-leaving" : ""}`}>
      <div className="absolute inset-0 opacity-60" style={{ backgroundImage: `url(${bg})`, backgroundSize: "100% auto" }} />
      <div className="cover-card relative flex h-[min(78svh,760px)] min-h-[520px] w-[min(86vw,420px)] flex-col justify-center overflow-visible rounded-[2rem] bg-wine text-center shadow-2xl">
        <div className="relative flex flex-1 flex-col items-center justify-center px-7 py-14 sm:px-10">
          <img src={f1} alt="" fetchPriority="high" className="floral-shadow pointer-events-none absolute -left-14 -top-14 w-44 sm:-left-16 sm:-top-20 sm:w-60" />
          <img src={f2} alt="" fetchPriority="high" className="floral-shadow pointer-events-none absolute -bottom-14 -right-14 w-44 sm:-bottom-20 sm:-right-16 sm:w-60" />
          <p className="relative text-[10px] uppercase tracking-[0.42em] text-ivory/75">The wedding of</p>
          <h1 className="relative mt-8 font-script text-6xl leading-tight text-ivory sm:text-7xl">Jaseel <span className="text-4xl">&amp;</span> Rinsha</h1>
          <div className="relative mx-auto my-8 h-px w-20 bg-gold/55" />
          <p className="relative font-serif text-lg uppercase tracking-[0.28em] text-ivory">January 10, 2027</p>
          <p className="relative mt-3 font-serif text-xl italic text-ivory/80">Cordially Invites</p>
          <button
            onClick={onOpen}
            className="invite-button relative mt-12 inline-flex items-center gap-3 rounded-full border border-gold/65 bg-wine px-8 py-3.5 text-[11px] uppercase tracking-[0.25em] text-ivory transition duration-500 hover:bg-ivory hover:text-wine focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ivory"
          >
            Open invitation
            <span aria-hidden>✦</span>
          </button>
        </div>
      </div>
      <p className="absolute bottom-5 text-[9px] uppercase tracking-[0.35em] text-ivory/50 sm:bottom-7">Mallorca · Spain</p>
    </div>
  );
}

function Index() {
  const [stage, setStage] = useState<"cover" | "leaving" | "open">("cover");
  const [musicOn, setMusicOn] = useState(false);
  const [autoScroll, setAutoScroll] = useState(false);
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
    const stopTour = () => setAutoScroll(false);
    window.addEventListener("wheel", stopTour, { passive: true });
    window.addEventListener("touchmove", stopTour, { passive: true });
    window.addEventListener("keydown", stopTour);
    return () => {
      window.removeEventListener("wheel", stopTour);
      window.removeEventListener("touchmove", stopTour);
      window.removeEventListener("keydown", stopTour);
    };
  }, [stage]);

  useEffect(() => {
    if (stage !== "open" || !autoScroll) return;
    let animationFrame = 0;
    let previous = performance.now();
    const startTimer = window.setTimeout(() => {
      const glide = (time: number) => {
        const elapsed = Math.min(time - previous, 40);
        previous = time;
        window.scrollBy(0, elapsed * 0.022);
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) {
          setAutoScroll(false);
          return;
        }
        animationFrame = requestAnimationFrame(glide);
      };
      animationFrame = requestAnimationFrame(glide);
    }, 1800);
    return () => {
      window.clearTimeout(startTimer);
      cancelAnimationFrame(animationFrame);
    };
  }, [stage, autoScroll]);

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
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAutoScroll(true);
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
          <div className="fixed bottom-4 left-4 z-30 sm:bottom-6 sm:left-6">
            <button onClick={() => setAutoScroll((value) => !value)} className="control-pill px-4" aria-label={autoScroll ? "Pause automatic scrolling" : "Resume automatic scrolling"}>
              {autoScroll ? <Pause size={15} /> : <Play size={15} />}
              <span className="text-[10px] uppercase tracking-[0.18em]">{autoScroll ? "Pause tour" : "Auto tour"}</span>
            </button>
          </div>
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

          <div className="invitation-arrival pb-0 pt-20 text-lg sm:pt-24">
            <Reveal>
              <div className="mb-16 text-center">
                <Music2 className="mx-auto mb-4 text-gold" size={20} strokeWidth={1} />
                <p className="text-[10px] uppercase tracking-[0.5em] text-ivory/65">Together with their families</p>
              </div>
            </Reveal>

            <Reveal>
              <Frame
                deco={
                  <>
                    <img src={f1} alt="" className="floral-shadow pointer-events-none absolute -left-12 -top-16 z-10 w-44 sm:-left-16 sm:-top-20 sm:w-60" />
                    <img src={f2} alt="" className="floral-shadow pointer-events-none absolute -bottom-16 -right-12 z-10 w-44 sm:-bottom-20 sm:-right-16 sm:w-60" />
                  </>
                }
              >
                <p className="text-xl italic text-ivory/85">You are invited to the wedding of</p>
                <Line light />
                <h1 className="font-script text-7xl leading-tight text-ivory sm:text-8xl">Jaseel</h1>
                <p className="my-1 font-script text-5xl text-ivory/85">&amp;</p>
                <h1 className="font-script text-7xl leading-tight text-ivory sm:text-8xl">Rinsha</h1>
                <Line light />
<p className="mt-7 text-[11px] uppercase tracking-[0.4em] text-ivory/65">10 · 01 · 2027</p>              </Frame>
            </Reveal>

           
<Reveal className="mt-36 sm:mt-44">
  <Frame
    deco={
      <>
        <img src={f2} alt="" loading="lazy" className="floral-shadow pointer-events-none absolute -bottom-16 -left-12 z-10 w-44 sm:-left-16 sm:w-56" />
        <img src={leaf} alt="" loading="lazy" className="floral-shadow pointer-events-none absolute -right-12 top-1/2 z-10 w-28 -translate-y-1/2 sm:-right-16 sm:w-36" />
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
      <p className="mt-3 text-xs tracking-widest text-gold">
        SURAH AR-RUM · 30:21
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
      Fathima Rinsha
    </h3>
    <p className="mt-4 text-xs uppercase tracking-[0.25em] text-gold">Daughter of</p>
    <p className="mt-2 text-base text-ivory/90">Rasheed &amp; Zeenath</p>
    <p className="mt-2 text-sm leading-relaxed text-ivory/70">
      Cholakkal House, Irumbuchola,
      <br />
      PO AR Nagar
    </p>

    <p className="my-7 font-script text-5xl text-gold">&amp;</p>

    {/* Groom */}
    <h3 className="font-script text-5xl text-ivory sm:text-6xl">
      Mohamed Jaseel
    </h3>
    <p className="mt-4 text-xs uppercase tracking-[0.25em] text-gold">Son of</p>
    <p className="mt-2 text-base text-ivory/90">
      Jashimudheen MT &amp; Sajeena Mol Pt
    </p>
    <p className="mt-2 text-sm leading-relaxed text-ivory/70">
      Manayam Thodi (H), Vengara,
      <br />
      PO Vengara, Malappuram
    </p>

    <Line light />

    {/* Venue and date */}
    <p className="mt-6 text-xs font-semibold tracking-[0.35em] text-gold sm:text-sm">
      WEDDING CEREMONY
    </p>
    <div className="mx-auto my-4 h-px w-20 bg-gold/60" />

    <p className="font-serif text-2xl font-semibold tracking-wide text-ivory sm:text-4xl">
      JAZEEEA
    </p>
    <p className="mt-2 text-lg tracking-[0.15em] text-ivory/85 sm:text-xl">
      CONVENTION CENTRE
    </p>

    <div className="mt-7 flex items-center justify-center gap-4 text-ivory">
      <span className="text-sm tracking-[0.15em]">SUNDAY</span>
      <span className="border-x border-gold/60 px-5 text-5xl">10</span>
      <span className="text-sm tracking-[0.15em]">JANUARY</span>
    </div>
    <p className="mt-3 tracking-[0.35em] text-ivory/75">2027</p>

    <Line light />
  </Frame>
</Reveal>

            <Reveal className="my-24 sm:my-32">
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
                <p className="mb-3 text-[10px] uppercase tracking-[0.4em] text-ivory/55">Dinner, dancing &amp; celebration</p>
                <h2 className="text-2xl tracking-[0.3em] text-ivory">RECEPTION INFO</h2>
                <Line light />
                <p className="italic text-ivory/80">The reception will take place at:</p>
                <p className="mt-5 text-4xl text-ivory">18:30</p>
                <div className="mt-5 flex items-center justify-center gap-4 tracking-[0.16em] text-ivory">
                  <span>SATURDAY</span><span className="border-x border-gold/60 px-5 text-5xl">10</span><span>January</span>
                </div>
                <p className="mt-2 tracking-[0.35em] text-ivory/75">2027</p>
                <div className="mx-auto mt-10 grid max-w-xs grid-cols-2 gap-4">
                  <div><p className="text-sm uppercase tracking-[0.2em] text-ivory/65">Welcome</p><p className="mt-1 text-3xl text-ivory">17:30</p></div>
                  <div><p className="text-sm uppercase tracking-[0.2em] text-ivory/65">Reception</p><p className="mt-1 text-3xl text-ivory">20:00</p></div>
                </div>
                <h3 className="mt-12 font-script text-5xl text-ivory">Countdown</h3>
                <Countdown />
                <Calendar />
              </Frame>
            </Reveal>

            <Reveal className="mt-36 sm:mt-44">
              <section className="luxury-frame relative mx-auto w-[min(92%,720px)] rounded-[2rem] border border-gold/70 bg-wine-deep/45 text-center shadow-2xl">
                <div className="p-6 sm:p-10">
                  <p className="text-[10px] uppercase tracking-[0.4em] text-ivory/55">Continue the celebration</p>
                  <h2 className="mt-4 text-2xl uppercase tracking-[0.18em] text-ivory">Wedding Reception Venue</h2>
                  <p className="mt-6 font-script text-5xl text-ivory sm:text-6xl">Castell Son Claret</p>
                  <p className="mt-2 uppercase tracking-[0.25em] text-ivory/70">Mallorca, Spain</p>
                  <div className="mt-8 overflow-hidden rounded-[1.25rem] border border-gold/40">
                    <iframe title="Castell Son Claret venue map" loading="lazy" className="map-filter h-72 w-full" src={`https://maps.google.com/maps?q=${encodeURIComponent(VENUE)}&output=embed`} />
                  </div>
                  <a href={MAP_LINK} target="_blank" rel="noreferrer" className="invite-button mt-7 inline-flex items-center gap-3 rounded-full border border-gold/70 px-8 py-3.5 text-xs uppercase tracking-[0.22em] text-ivory transition duration-500 hover:bg-ivory hover:text-wine">
                    <MapPin size={16} /> Open location
                  </a>
                </div>
              </section>
            </Reveal>

            <Reveal className="relative mt-24 text-center">
              <img src={f4} alt="" loading="lazy" className="floral-shadow mx-auto w-[min(90%,660px)]" />
              <div className="relative -mt-8 pb-24 sm:-mt-12">
                <p className="font-script text-5xl text-ivory sm:text-6xl">Jaseel &amp; Rinsha</p>
                <p className="mt-4 text-[10px] uppercase tracking-[0.45em] text-ivory/60">Forever begins here</p>
                <div className="mx-auto mt-7 h-px w-24 bg-gold/60" />
              </div>
            </Reveal>
          </div>
        </>
      )}
    </main>
  );
}
