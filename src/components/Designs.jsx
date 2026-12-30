import { useState } from "react";
import { FiHeart, FiPlay } from "react-icons/fi";
import { FaHeart, FaWhatsapp } from "react-icons/fa";
import { useLang } from "../lang";
import { askOnWhatsApp, kinds, occasions, shop } from "../data";
import Motif from "./Motif";

const PAGE = 8;

const matches = (d, { kind, occasion, query }) => {
  if (kind !== "all" && d.kind !== kind) return false;
  if (occasion !== "all" && !d.for.includes(occasion)) return false;
  const k = kinds.find((x) => x.key === d.kind);
  const text = [d.en, d.hi, d.dEn, d.dHi, d.code, k?.en, k?.hi].join(" ").toLowerCase();
  return query.toLowerCase().split(/\s+/).every((w) => text.includes(w));
};

function Picture({ design: d }) {
  const [broken, setBroken] = useState(false);
  if (d.photo && !broken) return <img src={d.photo} alt="" loading="lazy" onError={() => setBroken(true)} className="h-64 w-full object-cover" />;
  return <Motif kind={d.motif} stones={d.stones} silver={d.silver} className="mx-auto h-64 w-56 py-3" />;
}

export default function Designs({ designs, filter, setFilter, saved, toggleSaved }) {
  const { t } = useLang();
  const [expanded, setExpanded] = useState(false);
  const found = designs.filter((d) => matches(d, filter));
  const visible = expanded ? found : found.slice(0, PAGE);

  const chip = (on) => `cursor-pointer whitespace-nowrap rounded-full border px-4 py-1.5 text-[16px] transition-colors ${on ? "border-peacock bg-peacock text-white" : "border-line bg-white hover:border-gold"}`;

  return (
    <section id="designs" className="mt-16 bg-sand py-14 sm:mt-24 sm:py-20" aria-labelledby="designs-title">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        <h2 id="designs-title" className="text-[32px] leading-tight text-peacock sm:text-[42px]">{t("Designs you can ask for by name", "नाम से माँगिए अपना डिज़ाइन")}</h2>
        <p className="mt-2 max-w-[62ch] text-soft">
          {t("The drawings show each piece's style and stone colours. Tap Watch video to see the real one on the shop's Instagram.", "चित्र में हर डिज़ाइन का स्टाइल और स्टोन का रंग दिखाया है। असली पीस दुकान के इंस्टाग्राम वीडियो में देखें।")}
        </p>

        <div className="no-bar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
          <button className={chip(filter.kind === "all")} aria-pressed={filter.kind === "all"} onClick={() => setFilter({ ...filter, kind: "all" })}>{t("All designs", "सभी डिज़ाइन")}</button>
          {kinds.map((k) => (
            <button key={k.key} className={chip(filter.kind === k.key)} aria-pressed={filter.kind === k.key} onClick={() => setFilter({ ...filter, kind: k.key })}>{t(k.en, k.hi)}</button>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[16px]">
          <label className="flex items-center gap-2">
            <span>{t("Occasion", "अवसर")}</span>
            <select value={filter.occasion} onChange={(e) => setFilter({ ...filter, occasion: e.target.value })} className="h-10 cursor-pointer rounded-lg border border-line bg-white px-3">
              <option value="all">{t("Any", "कोई भी")}</option>
              {occasions.map((o) => <option key={o.key} value={o.key}>{t(o.en, o.hi)}</option>)}
            </select>
          </label>
          <span aria-live="polite" className="text-soft">{t(`${found.length} ${found.length === 1 ? "design" : "designs"}`, `${found.length} डिज़ाइन`)}{filter.query && ` · “${filter.query}”`}</span>
          {(filter.query || filter.kind !== "all" || filter.occasion !== "all") && (
            <button onClick={() => setFilter({ kind: "all", occasion: "all", query: "" })} className="cursor-pointer font-semibold text-rani underline underline-offset-4">{t("Clear", "हटाएँ")}</button>
          )}
        </div>

        {found.length === 0 ? (
          <div className="mt-8 rounded-2xl bg-white p-8">
            <p>{t("Nothing listed under that yet. Ask the shop, as not every design is on this page.", "यह अभी सूची में नहीं है। दुकान से पूछें, हर डिज़ाइन इस पेज पर नहीं है।")}</p>
            <a className="mt-3 inline-block font-semibold text-rani underline underline-offset-4" target="_blank" rel="noreferrer" href={askOnWhatsApp(`Namaste Subh Narayan Jewellers! Do you have: ${filter.query}?`)}>{t("Ask on WhatsApp", "व्हाट्सऐप पर पूछें")}</a>
          </div>
        ) : (
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:gap-5">
            {visible.map((d) => {
              const on = saved.includes(d.id);
              return (
                <li key={d.id} className="flex flex-col overflow-hidden rounded-2xl bg-white">
                  <div className="relative" style={{ background: `color-mix(in srgb, ${d.stones[0]} 9%, #fffcf6)` }}>
                    <Picture key={d.photo} design={d} />
                    <button onClick={() => toggleSaved(d.id)} aria-pressed={on} aria-label={t(`Save ${d.en}`, `${d.hi} पसंद करें`)} className="absolute right-2 top-2 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-white/85 text-rani">
                      {on ? <FaHeart size={18} /> : <FiHeart size={19} />}
                    </button>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-[21px] leading-snug text-peacock">{t(d.en, d.hi)}</h3>
                    <p className="mt-1.5 flex-1 text-[16px] leading-normal text-soft">{t(d.dEn, d.dHi)}</p>
                    {d.price && <p className="mt-2 font-semibold">{d.price}</p>}
                    {d.code && <p className="text-[16px] text-soft">{t(`Code ${d.code}`, `कोड ${d.code}`)}</p>}
                    <div className="mt-4 flex items-center justify-between gap-2 text-[16px] font-semibold">
                      {d.video && <a href={d.video} target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-1.5 text-peacock hover:text-rani"><FiPlay size={16} /> {t("Watch video", "वीडियो देखें")}</a>}
                      <a href={askOnWhatsApp(`Namaste Subh Narayan Jewellers! Price and availability please: ${d.en}${d.code ? ` (code ${d.code})` : ""}\n${d.video}`)} target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-1.5 ml-auto rounded-full bg-rani px-4 text-white hover:bg-[#820e3a]"><FaWhatsapp size={17} /> {t("Ask price", "दाम पूछें")}</a>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          {found.length > PAGE && (
            <button onClick={() => setExpanded(!expanded)} className="cursor-pointer rounded-full border border-peacock px-6 py-2.5 font-semibold text-peacock hover:bg-peacock hover:text-white">
              {expanded ? t("Show fewer", "कम दिखाएँ") : t(`Show all ${found.length} designs`, `सभी ${found.length} डिज़ाइन देखें`)}
            </button>
          )}
          <a href={shop.channel} target="_blank" rel="noreferrer" className="font-semibold text-peacock underline underline-offset-4 hover:text-rani">{t("See new designs on our WhatsApp channel", "नए डिज़ाइन देखें हमारे व्हाट्सऐप चैनल पर")}</a>
        </div>
      </div>
    </section>
  );
}
