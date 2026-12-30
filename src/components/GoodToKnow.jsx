import { useLang } from "../lang";

export default function GoodToKnow() {
  const { t } = useLang();
  const points = [
    [t("One price for everyone", "सबके लिए एक दाम"), t("The tag is the price. No bargaining, so nobody pays more than the next customer.", "जो दाम लिखा है, वही दाम है। मोलभाव नहीं, इसलिए सबके लिए बराबर।")],
    [t("50% exchange for 6 months", "6 महीने तक 50% एक्सचेंज"), t("Bring one gram gold plated pieces back within 6 months of purchase and exchange them at 50%. Please keep your bill and confirm the terms at the counter.", "वन ग्राम गोल्ड प्लेटेड ज्वेलरी पर खरीदारी की तारीख से 6 महीने तक 50% एक्सचेंज। कृपया बिल सँभालकर रखें और नियम काउंटर पर पूछ लें।")],
    [t("What one gram gold means", "वन ग्राम गोल्ड का मतलब"), t("A thin layer of gold over another metal. It looks like gold and costs far less, but it is not solid or hallmarked gold and has no gold resale value.", "दूसरी धातु पर सोने की पतली परत। दिखने में सोने जैसी और दाम में बहुत कम, लेकिन यह ठोस या हॉलमार्क सोना नहीं है और सोने के भाव वापस नहीं बिकती।")],
    [t("Making the shine last", "चमक बनाए रखने के लिए"), t("Put it on after perfume and cream. Keep it away from water and sweat, wipe it with a soft dry cloth, and store each piece in its own pouch.", "परफ्यूम और क्रीम के बाद पहनें। पानी और पसीने से बचाएँ, मुलायम सूखे कपड़े से पोंछें और हर पीस अलग पाउच में रखें।")],
  ];
  return (
    <section id="good-to-know" className="mx-auto max-w-[1320px] px-4 py-16 sm:px-8 sm:py-24" aria-labelledby="gtk">
      <h2 id="gtk" className="text-[32px] leading-tight text-peacock sm:text-[42px]">{t("Good to know before you buy", "खरीदने से पहले जान लें")}</h2>
      <dl className="mt-8 grid gap-x-14 gap-y-8 md:grid-cols-2">
        {points.map(([h, p]) => (
          <div key={h} className="border-t border-gold-soft pt-5">
            <dt className="font-display text-[23px] leading-snug text-peacock">{h}</dt>
            <dd className="mt-2 max-w-[60ch] text-[18px] text-soft">{p}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
