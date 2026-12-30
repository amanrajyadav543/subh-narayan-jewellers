import { useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import bride from "../assets/hero-bride.jpg";
import emerald from "../assets/hero-emerald.jpg";
import brass from "../assets/hero-bartan.jpg";
import { useLang } from "../lang";

export default function Hero({ show }) {
  const { t } = useLang();
  const track = useRef(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const slides = [
    {
      img: bride, pos: "50% 18%", tone: "bg-peacock text-white", btn: "bg-gold-soft text-peacock-deep hover:bg-white",
      title: t("The full bridal look, in one gram gold plating", "पूरा दुल्हन श्रृंगार, वन ग्राम गोल्ड प्लेटेड में"),
      text: t("Necklace, earrings and maang tikka sets in kundan, antique and pearl, gold plated for a budget that still has a wedding to pay for.", "कुंदन, एंटीक और मोती में हार, इयररिंग्स और मांग टीका के सेट। गोल्ड प्लेटेड, आपके बजट में।"),
      cta: t("See wedding sets", "शादी के सेट देखें"), go: () => show({ occasion: "wedding" }),
    },
    {
      img: emerald, pos: "50% 30%", tone: "bg-[#5a0f2c] text-white", btn: "bg-gold-soft text-[#41091f] hover:bg-white",
      title: t("Six months later, it is still worth half", "छह महीने बाद भी आधी कीमत वापस"),
      text: t("Bring one gram gold plated jewellery back within 6 months of buying it and get 50% of its price in exchange.", "वन ग्राम गोल्ड प्लेटेड ज्वेलरी खरीदने के 6 महीने तक 50% एक्सचेंज की सुविधा।"),
      cta: t("How the exchange works", "एक्सचेंज के बारे में"), href: "#good-to-know",
    },
    {
      img: brass, pos: "50% 50%", tone: "bg-copper-deep text-white", btn: "bg-[#f0c9a4] text-copper-deep hover:bg-white",
      title: t("Before the jewellery, there was the brass", "गहनों से पहले, बर्तनों का भरोसा"),
      text: t("Ram Narayan Prasad Bartan Shop has filled Chauri Chaura's kitchens since 1944. Steel, brass and aluminium, wholesale and retail.", "स्व. राम नारायण प्रसाद बर्तन शॉप, 1944 से चौरी-चौरा की रसोई का साथी। स्टील, पीतल और एल्युमिनियम, थोक एवं फुटकर।"),
      cta: t("Visit the Bartan Shop", "बर्तन शॉप देखें"), href: "#bartan",
    },
  ];

  const goTo = (i) => {
    const el = track.current;
    const slide = el.children[(i + slides.length) % slides.length];
    el.scrollTo({ left: slide.offsetLeft - (el.clientWidth - slide.clientWidth) / 2, behavior: "smooth" });
  };

  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => goTo(active + 1), 7000);
    return () => clearTimeout(id);
  });

  const onScroll = () => {
    const el = track.current;
    const mid = el.scrollLeft + el.clientWidth / 2;
    const i = [...el.children].findIndex((c) => mid < c.offsetLeft + c.clientWidth);
    if (i >= 0 && i !== active) setActive(i);
  };

  return (
    <section id="top" aria-label={t("Highlights", "मुख्य आकर्षण")} className="pt-4 sm:pt-6" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="relative">
        <div ref={track} onScroll={onScroll} className="no-bar relative flex snap-x snap-mandatory gap-3 overflow-x-auto px-[4vw] sm:gap-5 lg:px-[7vw]">
          {slides.map((s, i) => (
            <div key={i} className={`grid w-[92vw] shrink-0 snap-center overflow-hidden rounded-2xl md:h-[min(540px,calc(100vh-260px))] md:min-h-[440px] md:grid-cols-2 md:grid-rows-[minmax(0,1fr)] lg:w-[86vw] ${s.tone}`}>
              <div className="order-2 flex flex-col items-start justify-center px-6 py-8 md:order-1 md:px-10 lg:px-16">
                {i === 0
                  ? <h1 className="max-w-[15ch] text-[34px] leading-[1.15] sm:text-[40px] xl:text-[52px]">{s.title}</h1>
                  : <h2 className="max-w-[15ch] text-[34px] leading-[1.15] sm:text-[40px] xl:text-[52px]">{s.title}</h2>}
                <p className="mt-4 max-w-[44ch] text-[17px] text-white/85 lg:text-[19px]">{s.text}</p>
                {s.go
                  ? <button onClick={s.go} className={`mt-7 cursor-pointer rounded-full px-7 py-3 text-[17px] font-semibold transition-colors ${s.btn}`}>{s.cta}</button>
                  : <a href={s.href} className={`mt-7 rounded-full px-7 py-3 text-[17px] font-semibold transition-colors ${s.btn}`}>{s.cta}</a>}
              </div>
              <img src={s.img} alt="" className="order-1 h-[300px] w-full object-cover sm:h-[380px] md:order-2 md:h-full" style={{ objectPosition: s.pos }} />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 flex items-center justify-center gap-4 text-peacock">
        <button onClick={() => goTo(active - 1)} aria-label={t("Previous", "पिछला")} className="grid h-10 w-10 cursor-pointer place-items-center rounded-full hover:bg-sand"><FiChevronLeft size={22} /></button>
        {slides.map((s, i) => (
          <button key={i} onClick={() => goTo(i)} aria-label={`${i + 1} / ${slides.length}`} aria-current={active === i} className="grid h-8 w-6 cursor-pointer place-items-center">
            <span className={`h-2.5 w-2.5 rotate-45 ${active === i ? "bg-rani" : "bg-line"}`} />
          </button>
        ))}
        <button onClick={() => goTo(active + 1)} aria-label={t("Next", "अगला")} className="grid h-10 w-10 cursor-pointer place-items-center rounded-full hover:bg-sand"><FiChevronRight size={22} /></button>
      </div>
    </section>
  );
}
