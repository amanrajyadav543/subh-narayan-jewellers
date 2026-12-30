import { FiPhone, FiNavigation } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { useLang } from "../lang";
import { askOnWhatsApp, shop } from "../data";

export default function Visit() {
  const { t } = useLang();
  return (
    <section id="visit" className="mx-auto max-w-[1320px] px-4 py-16 sm:px-8 sm:py-24" aria-labelledby="visit-title">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <h2 id="visit-title" className="text-[32px] leading-tight text-peacock sm:text-[42px]">{t("Come and try it on", "आइए, पहनकर देखिए")}</h2>
          <address className="mt-5 text-[19px] not-italic leading-relaxed">
            <strong className="font-semibold">{t("Subh Narayan Jewellers", "शुभ नारायण ज्वेलर्स")}</strong><br />
            {t("Sarafa Market, near Ganesh Mandir", "सर्राफा मार्केट, गणेश मंदिर के निकट")}<br />
            {t("Ward No. 14, Divya Nagar, Mundera Bazar", "वार्ड नं. 14, दिव्या नगर, मुंडेरा बाज़ार")}<br />
            {t("Chauri Chaura, Gorakhpur, UP 273201", "चौरी-चौरा, गोरखपुर, उ.प्र. 273201")}
          </address>
          <p className="mt-3 text-[18px] text-soft">{t("Open until 7:30 PM. Call before you travel far.", "शाम 7:30 बजे तक खुला। दूर से आ रहे हों तो पहले कॉल कर लें।")}</p>
          <div className="mt-6 flex flex-wrap gap-3 text-[17px] font-semibold">
            <a href={shop.maps} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-peacock px-6 py-3 text-white hover:bg-peacock-deep"><FiNavigation /> {t("Get directions", "रास्ता देखें")}</a>
            <a href={`tel:${shop.tel}`} className="flex items-center gap-2 rounded-full border border-peacock px-6 py-3 text-peacock hover:bg-sand"><FiPhone /> {shop.phone}</a>
            <a href={askOnWhatsApp("Namaste Subh Narayan Jewellers!")} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-peacock px-6 py-3 text-peacock hover:bg-sand"><FaWhatsapp /> WhatsApp</a>
          </div>

          <div className="mt-10 border-t border-line pt-6">
            <blockquote className="font-display text-[22px] leading-snug text-peacock">“Beautiful artificial jewellery collection with elegant designs and reasonable prices. Great quality, friendly service.”</blockquote>
            <p className="mt-2 text-soft">{t("Pawan Kumar Verma, on Google", "पवन कुमार वर्मा, गूगल पर")}</p>
            <a href={shop.maps} target="_blank" rel="noreferrer" className="mt-3 inline-block font-semibold text-rani underline underline-offset-4">{t("Rated 5.0 on Google from 3 reviews. Add yours", "गूगल पर 3 रिव्यू से 5.0 रेटिंग। अपना रिव्यू दें")}</a>
          </div>
        </div>
        <iframe title={t("Map to Subh Narayan Jewellers", "शुभ नारायण ज्वेलर्स का नक्शा")} src={shop.mapEmbed} loading="lazy" allowFullScreen className="h-[380px] w-full rounded-2xl border border-line lg:h-full lg:min-h-[520px]" />
      </div>
    </section>
  );
}
