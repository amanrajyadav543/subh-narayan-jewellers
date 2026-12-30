import { FiPhone } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa";
import thali from "../assets/bartan-thali.jpg";
import brass from "../assets/bartan-brass.jpg";
import kitchen from "../assets/bartan-kitchen.jpg";
import deg from "../assets/bartan-deg.jpg";
import { useLang } from "../lang";
import { bartan, owner } from "../data";

export default function Bartan() {
  const { t } = useLang();
  const range = [
    { img: kitchen, en: "Everyday kitchen", hi: "रोज़ की रसोई", dEn: "Steel utensils and household tools", dHi: "स्टील के बर्तन और घरेलू सामान" },
    { img: brass, en: "Brass", hi: "पीतल", dEn: "Traditional pital for home and occasions", dHi: "घर और ख़ास मौकों के लिए पीतल" },
    { img: deg, en: "Aluminium", hi: "एल्युमिनियम", dEn: "Utensils for home cooking", dHi: "घर की रसोई के बर्तन" },
    { img: thali, en: "Wedding & gifting", hi: "शादी-विवाह व उपहार", dEn: "Sets for a new home or a gift", dHi: "नए घर या उपहार के लिए सेट" },
  ];
  return (
    <section id="bartan" className="bg-copper-deep py-16 text-white sm:py-24" aria-labelledby="bartan-title">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <p className="font-display text-[88px] leading-none text-[#e8a874] sm:text-[140px]">1944</p>
            <h2 id="bartan-title" className="mt-3 text-[32px] leading-[1.2] sm:text-[42px]">{t("Late Ram Narayan Prasad Bartan Shop", "स्व. राम नारायण प्रसाद बर्तन शॉप")}</h2>
          </div>
          <div className="text-[18px] text-white/90">
            <p>{t("Chauri Chaura has bought its utensils here for more than 80 years, for the kitchen, the household and the wedding. Today Mukul Jaiswal runs both the Bartan Shop and Subh Narayan Jewellers.", "चौरी-चौरा की 80 से ज़्यादा साल पुरानी विश्वसनीय बर्तन की दुकान, रसोई, घर और शादी-विवाह के लिए। आज बर्तन शॉप और शुभ नारायण ज्वेलर्स, दोनों का संचालन मुकुल जायसवाल के हाथ में है।")}</p>
            <p className="mt-3">{t("Wholesale and retail, at one fixed price.", "थोक एवं फुटकर, एक दाम पर।")}</p>
          </div>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {range.map((r) => (
            <li key={r.en}>
              <img src={r.img} alt="" loading="lazy" className="aspect-[4/5] w-full rounded-2xl object-cover" />
              <h3 className="mt-3 text-[21px] leading-snug">{t(r.en, r.hi)}</h3>
              <p className="text-[16px] text-white/80">{t(r.dEn, r.dHi)}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 text-[17px] font-semibold">
          <a href={`tel:${bartan.tel}`} className="flex items-center gap-2 rounded-full bg-[#f0c9a4] px-7 py-3 text-copper-deep hover:bg-white"><FiPhone /> {t("Call the Bartan Shop", "बर्तन शॉप पर कॉल करें")} {bartan.phone}</a>
          <a href={bartan.instagram} target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-2 underline underline-offset-4"><FaInstagram /> ramnarayanbartanshop</a>
          <a href={owner.instagram} target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-2 underline underline-offset-4"><FaInstagram /> {t(owner.name.en, owner.name.hi)}</a>
        </div>
      </div>
    </section>
  );
}
