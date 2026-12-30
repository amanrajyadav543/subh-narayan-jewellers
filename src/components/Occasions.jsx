import wedding from "../assets/occ-wedding.jpg";
import haldi from "../assets/occ-haldi.jpg";
import festive from "../assets/occ-festive.jpg";
import daily from "../assets/occ-daily.jpg";
import silver from "../assets/cat-silver.jpg";
import { useLang } from "../lang";
import { askOnWhatsApp, occasions } from "../data";

const photo = { wedding, haldi, festive, daily };

export default function Occasions({ show }) {
  const { t } = useLang();
  return (
    <section className="mx-auto max-w-[1320px] px-4 pt-16 sm:px-8 sm:pt-24" aria-labelledby="occasion-title">
      <h2 id="occasion-title" className="text-center text-[32px] leading-tight text-peacock sm:text-[42px]">{t("Dress for the day", "जैसा मौका, वैसा श्रृंगार")}</h2>
      <ul className="no-bar -mx-4 mt-8 flex snap-x gap-4 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-4 sm:gap-5 sm:px-0">
        {occasions.map((o) => (
          <li key={o.key} className="w-[66vw] shrink-0 snap-start sm:w-auto">
            <button onClick={() => show({ occasion: o.key })} className="group block w-full cursor-pointer text-left">
              <span className="block aspect-[3/4] overflow-hidden rounded-t-full rounded-b-2xl bg-sand">
                <img src={photo[o.key]} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
              </span>
              <span className="mt-3 block text-center font-display text-[22px] text-peacock group-hover:text-rani">{t(o.en, o.hi)}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-16 grid overflow-hidden rounded-2xl bg-[#e4e7e6] sm:mt-24 md:grid-cols-2">
        <img src={silver} alt="" loading="lazy" className="h-64 w-full object-cover md:h-full md:max-h-[400px]" />
        <div className="flex flex-col items-start justify-center px-6 py-9 md:px-12">
          <h2 className="text-[32px] leading-tight text-peacock sm:text-[40px]">{t("Silver, too", "चाँदी के आभूषण भी")}</h2>
          <p className="mt-3 max-w-[46ch] text-[18px]">{t("Besides the gold plated range, the shop sells silver jewellery and ornaments. Tell us what you need and we will show you what is in stock.", "गोल्ड प्लेटेड कलेक्शन के साथ दुकान में चाँदी की ज्वेलरी और आभूषण भी मिलते हैं। बताइए क्या चाहिए, हम उपलब्ध डिज़ाइन दिखाएँगे।")}</p>
          <a href={askOnWhatsApp("Namaste Subh Narayan Jewellers! I'm looking for silver jewellery.")} target="_blank" rel="noreferrer" className="mt-6 rounded-full bg-peacock px-7 py-3 font-semibold text-white hover:bg-peacock-deep">{t("Ask about silver", "चाँदी के बारे में पूछें")}</a>
        </div>
      </div>
    </section>
  );
}
