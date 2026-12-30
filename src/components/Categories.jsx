import { useLang } from "../lang";
import necklace from "../assets/cat-necklace.jpg";
import choker from "../assets/cat-choker.jpg";
import haar from "../assets/cat-haar.jpg";
import mangalsutra from "../assets/cat-mangalsutra.jpg";
import earrings from "../assets/cat-jhumka.jpg";
import bangles from "../assets/cat-bangles.jpg";
import rings from "../assets/cat-ring.jpg";
import chains from "../assets/cat-men.jpg";
import bridal from "../assets/col-bridal.jpg";
import temple from "../assets/col-temple.jpg";
import kundan from "../assets/col-kundan.jpg";
import { kinds } from "../data";

const photo = { necklace, choker, haar, mangalsutra, earrings, bangles, rings, chains };
const focus = { choker: "35% 50%", rings: "78% 50%", bangles: "38% 60%", haar: "50% 60%", mangalsutra: "50% 75%", chains: "50% 40%" };

export default function Categories({ show }) {
  const { t } = useLang();

  const collections = [
    { img: bridal, pos: "60% 40%", title: t("Bridal & semi-bridal", "ब्राइडल व सेमी-ब्राइडल"), text: t("Layered sets with maang tikka", "मांग टीका के साथ लेयर्ड सेट"), go: { occasion: "wedding" }, cls: "md:col-span-2 md:row-span-2" },
    { img: temple, pos: "50% 38%", title: t("Temple & antique", "टेंपल व एंटीक"), text: t("Rani haar, elephant and peacock work", "रानी हार, हाथी और मोर का काम"), go: { kind: "haar" }, cls: "" },
    { img: kundan, pos: "50% 28%", title: t("Kundan", "कुंदन"), text: t("White, pastel and emerald stone", "सफ़ेद, पेस्टल और हरे स्टोन"), go: { query: "kundan" }, cls: "" },
  ];

  return (
    <>
      <section className="mx-auto max-w-[1320px] px-4 pt-14 sm:px-8 sm:pt-20" aria-labelledby="shop-by">
        <h2 id="shop-by" className="text-center text-[32px] leading-tight text-peacock sm:text-[42px]">{t("What are you looking for?", "आप क्या ढूँढ रहे हैं?")}</h2>
        <ul className="mt-9 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-4 sm:gap-x-6">
          {kinds.map((k) => (
            <li key={k.key}>
              <button onClick={() => show({ kind: k.key })} className="group block w-full cursor-pointer text-center">
                <span className="block aspect-square overflow-hidden rounded-2xl bg-sand">
                  <img src={photo[k.key]} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" style={{ objectPosition: focus[k.key] }} />
                </span>
                <span className="mt-3 block text-[18px] font-semibold text-peacock group-hover:text-rani">{t(k.en, k.hi)}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-[1320px] px-4 pt-16 sm:px-8 sm:pt-24" aria-labelledby="collections">
        <h2 id="collections" className="text-[32px] leading-tight text-peacock sm:text-[42px]">{t("Collections in the showroom", "शोरूम की कलेक्शन")}</h2>
        <div className="mt-7 grid gap-4 md:h-[640px] md:grid-cols-3 md:grid-rows-2 md:gap-5">
          {collections.map((c) => (
            <button key={c.title} onClick={() => show(c.go)} className={`group relative h-[340px] cursor-pointer overflow-hidden rounded-2xl text-left md:h-auto ${c.cls}`}>
              <img src={c.img} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" style={{ objectPosition: c.pos }} />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-6 pb-5 pt-20 text-white">
                <span className="block font-display text-[27px] leading-tight sm:text-[30px]">{c.title}</span>
                <span className="block text-[17px] text-white/90">{c.text}</span>
              </span>
            </button>
          ))}
        </div>
      </section>
    </>
  );
}
