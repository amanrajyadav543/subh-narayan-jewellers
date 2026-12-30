import { useState } from "react";
import { FiSearch, FiHeart, FiMapPin } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { useLang } from "../lang";
import { askOnWhatsApp, designs, kinds, shop } from "../data";
import Motif from "./Motif";

export default function Header({ show, saved }) {
  const { lang, setLang, t } = useLang();
  const [query, setQuery] = useState("");

  const search = (e) => {
    e.preventDefault();
    show({ query: query.trim() });
  };

  const savedNames = designs.filter((d) => saved.includes(d.reel)).map((d) => `- ${d.en}: https://www.instagram.com/subhnarayanjewellers/reel/${d.reel}/`);
  const savedHref = saved.length
    ? askOnWhatsApp(`Namaste Subh Narayan Jewellers! I'd like the price and availability of:\n${savedNames.join("\n")}`)
    : "#designs";

  return (
    <header className="sticky -top-[100px] z-40 lg:top-0 bg-ivory shadow-[0_1px_0_var(--color-line)]">
      <div className="bg-peacock text-[14px] text-white">
        <div className="mx-auto flex h-9 max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-8">
          <nav aria-label={t("Our shops", "हमारी दुकानें")} className="flex items-center gap-4 whitespace-nowrap">
            <a href="#top" className="font-semibold text-gold-soft">{t("Jewellers", "ज्वेलर्स")}</a>
            <a href="#bartan" className="text-white/85 hover:text-white">{t("Bartan Shop, since 1944", "बर्तन शॉप, 1944 से")}</a>
          </nav>
          <span className="hidden md:block">{t("One fixed price for everyone", "एक दाम की दुकान")}</span>
          <div className="flex shrink-0 items-center gap-1" role="group" aria-label="Language">
            {[["en", "EN"], ["hi", "हिन्दी"]].map(([k, label]) => (
              <button key={k} onClick={() => setLang(k)} aria-pressed={lang === k} className={`cursor-pointer rounded px-2 py-1 leading-none ${lang === k ? "bg-white/15 font-semibold" : "text-white/75 hover:text-white"}`}>
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1320px] flex-wrap items-center gap-x-2 gap-y-3 px-4 py-3 lg:gap-x-6 sm:px-8 lg:flex-nowrap">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-peacock font-display text-[20px] text-gold-soft ring-1 ring-gold-soft ring-offset-2 ring-offset-ivory">SN</span>
          <span className="leading-tight">
            <span className="block whitespace-nowrap font-display text-[21px] text-peacock sm:text-[24px]">{t("Subh Narayan", "शुभ नारायण")}</span>
            <span className="block text-[14px] text-gold">{t("Jewellers, Chauri Chaura", "ज्वेलर्स, चौरी-चौरा")}</span>
          </span>
        </a>

        <form onSubmit={search} role="search" className="order-last flex w-full items-center rounded-full border border-line bg-white pl-4 focus-within:border-gold lg:order-none lg:mx-auto lg:max-w-[520px]">
          <FiSearch className="shrink-0 text-gold" size={18} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label={t("Search designs", "डिज़ाइन खोजें")}
            placeholder={t("Search jhumka, rani haar, kundan…", "झुमका, रानी हार, कुंदन खोजें…")}
            className="h-11 w-full bg-transparent px-3 text-[16px] outline-none placeholder:text-soft"
          />
          <button className="mr-1 h-9 cursor-pointer rounded-full bg-peacock px-5 text-[15px] font-semibold text-white hover:bg-peacock-deep">{t("Search", "खोजें")}</button>
        </form>

        <div className="ml-auto flex items-center gap-1 text-peacock lg:ml-0">
          <a href="#visit" aria-label={t("Visit the store", "दुकान पर आएँ")} className="grid h-11 w-11 place-items-center rounded-full hover:bg-sand"><FiMapPin size={21} /></a>
          <a href={savedHref} target={saved.length ? "_blank" : undefined} rel="noreferrer" aria-label={t(`Saved designs: ${saved.length}`, `पसंद किए डिज़ाइन: ${saved.length}`)} className="relative grid h-11 w-11 place-items-center rounded-full hover:bg-sand">
            <FiHeart size={21} />
            {saved.length > 0 && <span className="absolute right-0.5 top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-rani px-1 text-[12px] font-semibold leading-none text-white">{saved.length}</span>}
          </a>
          <a href={askOnWhatsApp("Namaste Subh Narayan Jewellers!")} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${shop.phone}`} className="hidden h-11 w-11 place-items-center rounded-full hover:bg-sand sm:grid"><FaWhatsapp size={22} /></a>
        </div>
      </div>

      <nav aria-label={t("Categories", "श्रेणियाँ")} className="border-t border-line">
        <ul className="no-bar mx-auto flex max-w-[1320px] gap-1 overflow-x-auto px-2 sm:px-6 xl:justify-between">
          {kinds.map((k) => (
            <li key={k.key} className="shrink-0">
              <button onClick={() => show({ kind: k.key })} className="flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-[15px] hover:bg-sand hover:text-peacock">
                <Motif kind={k.motif} stones={k.stones} className="h-7 w-7" />
                {t(k.en, k.hi)}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
