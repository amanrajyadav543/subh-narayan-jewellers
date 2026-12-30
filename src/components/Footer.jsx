import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { useLang } from "../lang";
import { askOnWhatsApp, bartan, shop } from "../data";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="bg-peacock-deep text-white">
      <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-8">
        <p className="max-w-[20ch] font-display text-[34px] leading-tight text-gold-soft sm:text-[46px]" lang="hi">परंपरा की चमक, फैशन का नया अंदाज़</p>
        <div className="mt-10 grid gap-8 text-[17px] sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="font-semibold">{t("Subh Narayan Jewellers", "शुभ नारायण ज्वेलर्स")}</p>
            <p className="mt-1 text-white/80">{t("One gram gold plated, imitation and silver jewellery", "वन ग्राम गोल्ड प्लेटेड, इमिटेशन और सिल्वर ज्वेलरी")}</p>
            <a href={`tel:${shop.tel}`} className="mt-1 inline-block underline underline-offset-4">{shop.phone}</a>
          </div>
          <div>
            <p className="font-semibold">{t("Late Ram Narayan Prasad Bartan Shop", "स्व. राम नारायण प्रसाद बर्तन शॉप")}</p>
            <p className="mt-1 text-white/80">{t("Steel, brass and aluminium utensils since 1944", "स्टील, पीतल और एल्युमिनियम के बर्तन, 1944 से")}</p>
            <a href={`tel:${bartan.tel}`} className="mt-1 inline-block underline underline-offset-4">{bartan.phone}</a>
          </div>
          <div className="flex flex-col items-start gap-2">
            <a href={shop.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-2 underline underline-offset-4"><FaInstagram /> subhnarayanjewellers</a>
            <a href={shop.channel} target="_blank" rel="noreferrer" className="flex items-center gap-2 underline underline-offset-4"><FaWhatsapp /> {t("WhatsApp channel", "व्हाट्सऐप चैनल")}</a>
          </div>
        </div>
        <p className="mt-10 border-t border-white/15 pt-6 text-[15px] text-white/75">{t("Photographs on this page are for style reference. See the shop's videos or visit the showroom for actual pieces.", "इस पेज की तस्वीरें केवल स्टाइल दिखाने के लिए हैं। असली पीस के लिए दुकान के वीडियो देखें या शोरूम आएँ।")}<br />© {new Date().getFullYear()} {t("Subh Narayan Jewellers, Chauri Chaura", "शुभ नारायण ज्वेलर्स, चौरी-चौरा")}</p>
      </div>
      <a href={askOnWhatsApp("Namaste Subh Narayan Jewellers!")} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="fixed bottom-5 right-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-[#128c4a] text-white shadow-lg sm:hidden"><FaWhatsapp size={28} /></a>
    </footer>
  );
}
