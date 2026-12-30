export const shop = {
  phone: "63870 55710",
  tel: "+916387055710",
  wa: "https://wa.me/916387055710",
  instagram: "https://www.instagram.com/subhnarayanjewellers/",
  channel: "https://whatsapp.com/channel/0029VbDqwoM6xCSH46RgyF0E",
  maps: "https://www.google.com/maps/place/Subh+Narayan+Jewellers/@26.6531348,83.5832962,770m/data=!3m2!1e3!4b1!4m6!3m5!1s0x39915fed6d07ab45:0xbc92582a4e461d52!8m2!3d26.6531348!4d83.5858711!16s%2Fg%2F11_08034t_",
  mapEmbed: "https://www.google.com/maps?cid=13588019964455296338&output=embed",
};

// Paste the Google Sheet share link here to manage designs from the sheet.
// While it is empty, the site shows the built-in list below.
export const sheetLink = "";

export const bartan = {
  phone: "94504 40078",
  tel: "+919450440078",
  instagram: "https://www.instagram.com/ramnarayanbartanshop/",
};

export const owner = {
  name: { en: "Mukul Jaiswal", hi: "मुकुल जायसवाल" },
  instagram: "https://www.instagram.com/mukul_jaiswal10/",
};

export const askOnWhatsApp = (text) => `${shop.wa}?text=${encodeURIComponent(text)}`;
export const reelUrl = (id) => `https://www.instagram.com/subhnarayanjewellers/reel/${id}/`;

const ruby = "#b3123f", emerald = "#0f7a57", pearl = "#f7efe0", pink = "#e4739b", mint = "#8fcdb4", maroon = "#6d1230", white = "#ffffff", black = "#22201f", gold = "#d9a93f", yellow = "#f0b429";

export const kinds = [
  { key: "necklace", motif: "necklace", stones: [ruby, pearl], en: "Necklace sets", hi: "नेकलेस सेट" },
  { key: "choker", motif: "choker", stones: [emerald, pearl], en: "Chokers", hi: "चोकर" },
  { key: "haar", motif: "haar", stones: [ruby, gold], en: "Rani haar & mala", hi: "रानी हार व माला" },
  { key: "mangalsutra", motif: "mangalsutra", stones: [black, gold], en: "Mangalsutra", hi: "मंगलसूत्र" },
  { key: "earrings", motif: "jhumka", stones: [ruby, pearl], en: "Jhumka & earrings", hi: "झुमका व इयररिंग्स" },
  { key: "bangles", motif: "bangle", stones: [emerald, gold], en: "Bangles & kada", hi: "चूड़ी व कड़ा" },
  { key: "rings", motif: "ring", stones: [ruby, white], en: "Rings", hi: "अंगूठी" },
  { key: "chains", motif: "chain", stones: [gold, gold], en: "Chains & men's", hi: "चेन व मेन्स" },
];

export const occasions = [
  { key: "wedding", en: "Wedding", hi: "शादी-विवाह" },
  { key: "haldi", en: "Haldi & mehendi", hi: "हल्दी व मेहंदी" },
  { key: "festive", en: "Festivals & teej", hi: "त्योहार व तीज" },
  { key: "daily", en: "Every day", hi: "रोज़ाना" },
];

export const designs = [
  { reel: "DgR8ryoS7fW", kind: "necklace", motif: "necklace", stones: [maroon, white], for: ["wedding"], price: "₹4,225", code: "25", en: "Royal antique bridal set", hi: "रॉयल एंटीक ब्राइडल सेट", dEn: "Multi-layer necklace in maroon and white stone, with heavy earrings and pearl drops.", dHi: "मैरून व सफ़ेद स्टोन का मल्टी-लेयर हार, हैवी इयररिंग्स और पर्ल ड्रॉप के साथ।" },
  { reel: "DgKSG3LywOD", kind: "necklace", motif: "necklace", stones: [pink, mint], for: ["wedding", "haldi"], en: "Pastel kundan bridal set", hi: "पेस्टल कुंदन ब्राइडल सेट", dEn: "Pink and mint kundan work. Necklace, earrings and maang tikka together.", dHi: "पिंक और मिंट कुंदन वर्क। हार, इयररिंग्स और मांग टीका एक साथ।" },
  { reel: "DgKUYwDSzJD", kind: "necklace", motif: "necklace", stones: [emerald, white], for: ["wedding", "festive"], en: "Emerald antique set", hi: "एमराल्ड एंटीक सेट", dEn: "Green stones on an antique gold finish, with earrings and maang tikka.", dHi: "एंटीक गोल्ड फिनिश पर हरे स्टोन, इयररिंग्स और मांग टीका के साथ।" },
  { reel: "DgNY6mhSiQO", kind: "haar", motif: "haar", stones: [pearl, ruby], for: ["wedding", "festive"], en: "Elephant temple set", hi: "एलिफेंट टेंपल सेट", dEn: "South Indian temple style: elephant pendant on layers of cream beads.", dHi: "साउथ इंडियन टेंपल डिज़ाइन: क्रीम बीड्स की लेयर पर हाथी पेंडेंट।" },
  { reel: "DgPIMYsyoAr", kind: "haar", motif: "haar", stones: [ruby, white], for: ["wedding", "festive"], en: "Royal rani haar", hi: "रॉयल रानी हार", dEn: "One gram gold plated floral haar with red and white stones and matching earrings.", dHi: "वन ग्राम गोल्ड प्लेटेड फ्लोरल हार, लाल-सफ़ेद स्टोन और मैचिंग इयररिंग्स।" },
  { reel: "Dfmzs7CpX-6", kind: "necklace", motif: "layers", stones: [white, pearl], for: ["wedding", "haldi"], en: "Triple-layer kundan set", hi: "ट्रिपल लेयर कुंदन सेट", dEn: "Semi-bridal set in white kundan, AD stone and pearl, with maang tikka.", dHi: "सफ़ेद कुंदन, एडी स्टोन और मोती का सेमी-ब्राइडल सेट, मांग टीका के साथ।" },
  { reel: "DfpEjdMyZSw", kind: "necklace", motif: "layers", stones: [ruby, white], for: ["wedding", "haldi"], en: "Ruby peacock set", hi: "रूबी पीकॉक सेट", dEn: "A peacock pendant in ruby-red stone on multi-strand chains.", dHi: "मल्टी-स्ट्रैंड चेन पर रूबी रेड स्टोन का मोर पेंडेंट।" },
  { reel: "DfKxXp_SCxr", kind: "necklace", motif: "necklace", stones: [ruby, gold], for: ["wedding", "festive"], en: "Kemp stone set", hi: "केम्प स्टोन सेट", dEn: "Temple-inspired round motifs in ruby-red kemp stone with drop earrings.", dHi: "रूबी रेड केम्प स्टोन के गोल मोटिफ, ड्रॉप इयररिंग्स के साथ।" },
  { reel: "Dfm3BGbpScS", kind: "necklace", motif: "layers", stones: [pink, pearl], for: ["haldi", "festive"], en: "Chik patti beaded set", hi: "चिक पट्टी बीडेड सेट", dEn: "Layered white beads and pink-centred kundan flowers, with jhumka.", dHi: "सफ़ेद बीड्स की लेयर, पिंक सेंटर कुंदन फूल और झुमके।" },
  { reel: "DfOgCAKI34O", kind: "necklace", motif: "necklace", stones: [emerald, emerald], for: ["festive"], en: "Emerald leaf necklace", hi: "एमराल्ड लीफ नेकलेस", dEn: "A leafy vine in emerald-green stone. Light, elegant party wear.", dHi: "हरे स्टोन की पत्तीदार बेल। हल्का और एलिगेंट पार्टी वियर।" },
  { reel: "DhF4z4-SAlz", kind: "choker", motif: "choker", stones: [gold, ruby], for: ["wedding", "festive"], en: "Gold plated choker sets", hi: "गोल्ड प्लेटेड चोकर सेट", dEn: "One gram gold plated chokers in several designs, with the 6-month exchange.", dHi: "कई डिज़ाइनों में वन ग्राम गोल्ड प्लेटेड चोकर, 6 महीने की एक्सचेंज सुविधा के साथ।" },
  { reel: "DfMTmxapM6K", kind: "mangalsutra", motif: "mangalsutra", stones: [black, ruby], for: ["wedding", "festive"], en: "Victorian antique mangalsutra", hi: "विक्टोरियन एंटीक मंगलसूत्र", dEn: "Black bead strands, peacock motifs and ruby stones. Made for Karwa Chauth and Teej.", dHi: "काले मोतियों की लड़ियाँ, मोर मोटिफ और रूबी स्टोन। करवा चौथ और तीज के लिए।" },
  { reel: "DfKjHE1yhRc", kind: "mangalsutra", motif: "mangalsutra", stones: [black, pink], for: ["festive"], en: "Meenakari pendant on black beads", hi: "काले मोती पर मीनाकारी पेंडेंट", dEn: "Antique-look pendant in pink and green with matching earrings.", dHi: "पिंक और ग्रीन एंटीक-लुक पेंडेंट, मैचिंग इयररिंग्स के साथ।" },
  { reel: "DfKgmo8y-22", kind: "earrings", motif: "jhumka", stones: [emerald, pearl], for: ["wedding", "festive"], en: "Green kundan jhumka", hi: "ग्रीन कुंदन झुमका", dEn: "Green stone, kundan and pearl on a golden finish.", dHi: "गोल्डन फिनिश पर हरे स्टोन, कुंदन और मोती।" },
  { reel: "DfuwA1VSBqR", kind: "earrings", motif: "jhumka", stones: [white, pearl], for: ["wedding", "haldi", "festive"], en: "Kundan pearl-drop jhumka", hi: "कुंदन पर्ल ड्रॉप झुमका", dEn: "Dome jhumki with floral kundan, fine chains and pearl drops.", dHi: "फ्लोरल कुंदन की डोम झुमकी, बारीक चेन और पर्ल ड्रॉप।" },
  { reel: "DfzkS9AycRw", kind: "earrings", motif: "jhumka", stones: [pink, mint], for: ["wedding", "haldi"], en: "Multicolour jhumka with sahara", hi: "सहारे वाला मल्टीकलर झुमका", dEn: "Pink and mint beads, with a designer ear support for the weight.", dHi: "पिंक और मिंट बीड्स, वज़न के लिए डिज़ाइनर सहारे के साथ।" },
  { reel: "DfxJhJXS8q0", kind: "earrings", motif: "jhumka", stones: [ruby, pearl], for: ["wedding", "festive"], en: "Red stone pearl-drop earrings", hi: "रेड स्टोन पर्ल ड्रॉप इयररिंग्स", dEn: "Red teardrop stones on antique gold. Good with a saree or anarkali.", dHi: "एंटीक गोल्ड पर लाल टियरड्रॉप स्टोन। साड़ी या अनारकली के साथ।" },
  { reel: "DfcSTeEJcS5", kind: "earrings", motif: "jhumka", stones: [gold, gold], for: ["wedding", "festive"], en: "Layered golden jhumka", hi: "लेयर्ड गोल्डन झुमका", dEn: "Traditional gold plated jhumki in tiers, no stones.", dHi: "कई परतों वाली पारंपरिक गोल्ड प्लेटेड झुमकी, बिना स्टोन।" },
  { reel: "DhLOfkYSbSx", kind: "earrings", motif: "studs", stones: [gold, pearl], for: ["daily"], en: "Tops & studs", hi: "टॉप्स व स्टड्स", dEn: "Small one gram gold plated tops for daily wear.", dHi: "रोज़ पहनने के लिए छोटे वन ग्राम गोल्ड प्लेटेड टॉप्स।" },
  { reel: "DhfzuMyphM9", kind: "bangles", motif: "bangle", stones: [gold, gold], for: ["wedding", "daily"], en: "Gold plated bangles & kangan", hi: "गोल्ड प्लेटेड चूड़ी व कंगन", dEn: "One gram gold plated, from plain daily bangles to bridal kangan.", dHi: "वन ग्राम गोल्ड प्लेटेड, रोज़ की चूड़ी से ब्राइडल कंगन तक।" },
  { reel: "DfXbjaDpDf4", kind: "bangles", motif: "bangle", silver: true, stones: [emerald, white], for: ["wedding", "festive"], en: "Floral AD kada", hi: "फ्लोरल एडी कड़ा", dEn: "Silver-tone kada with emerald-green and white American Diamond.", dHi: "सिल्वर-टोन कड़ा, हरे और सफ़ेद अमेरिकन डायमंड के साथ।" },
  { reel: "DfXdW3kpWB4", kind: "bangles", motif: "bangle", stones: [pearl, gold], for: ["haldi"], en: "Pearl & cowrie latkan bangles", hi: "मोती-कौड़ी लटकन चूड़ी", dEn: "White pearl beads with hanging cowrie shells. Made for mehendi.", dHi: "सफ़ेद मोती और कौड़ी की लटकन। मेहंदी के लिए ख़ास।" },
  { reel: "DfXfPFFpwMz", kind: "bangles", motif: "kalira", stones: [ruby, yellow], for: ["haldi", "wedding"], en: "Haldi carnival kalira", hi: "हल्दी कार्निवल कलीरा", dEn: "Red and yellow layers with pearl work, for the haldi morning.", dHi: "लाल-पीली लेयर और मोती का काम, हल्दी की रस्म के लिए।" },
  { reel: "DfSPVltpzfk", kind: "rings", motif: "ring", stones: [ruby, white], for: ["festive"], en: "Ruby & AD statement ring", hi: "रूबी व एडी स्टोन रिंग", dEn: "A red centre stone in a sunburst of American Diamond.", dHi: "अमेरिकन डायमंड के घेरे में लाल सेंटर स्टोन।" },
  { reel: "Dhanx2SStq6", kind: "haar", motif: "mala", stones: [gold, gold], for: ["wedding", "festive"], en: "Three-layer matar mala", hi: "तीन लेयर मटर माला", dEn: "Three strands of golden beads, one gram gold plated.", dHi: "सुनहरे दानों की तीन लड़ियाँ, वन ग्राम गोल्ड प्लेटेड।" },
  { reel: "DhYEbH8SOfK", kind: "haar", motif: "haar", stones: [gold, gold], for: ["wedding", "daily"], en: "Patla patta rani haar & matte mala", hi: "पतला पत्ता रानी हार व मैट माला", dEn: "Slim-leaf rani haar, chain pendants and matte finish mala.", dHi: "पतले पत्ते का रानी हार, चेन पेंडेंट और मैट फिनिश माला।" },
  { reel: "Dg4fOOwSVpX", kind: "necklace", motif: "layers", stones: [gold, gold], for: ["wedding", "festive"], en: "Double-layer floral set", hi: "डबल लेयर फ्लोरल सेट", dEn: "Fine flower work with golden bead drops, one gram gold plated.", dHi: "बारीक फूलों का काम और गोल्डन बीड्स, वन ग्राम गोल्ड प्लेटेड।" },
  { reel: "DhIooPaSjpg", kind: "chains", motif: "chain", stones: [gold, gold], for: ["daily"], en: "Nawabi & biscuit chains", hi: "नवाबी व बिस्किट चेन", dEn: "One gram gold polish chains for daily wear and functions.", dHi: "रोज़ाना और फंक्शन के लिए वन ग्राम गोल्ड पॉलिश चेन।" },
  { reel: "Dg93JV9SgZi", kind: "chains", motif: "bracelet", stones: [gold, black], for: ["daily"], en: "Men's bracelets", hi: "मेन्स ब्रेसलेट", dEn: "Current designs for office, casual or gifting.", dHi: "ऑफिस, कैज़ुअल या गिफ्ट के लिए नए डिज़ाइन।" },
  { reel: "DfMPeYSJvoL", kind: "bangles", motif: "watch", stones: [pearl, ruby], for: ["festive", "wedding"], en: "Rajwadi jewellery watches", hi: "रजवाड़ी ज्वेलरी घड़ी", dEn: "Bracelet watches in antique floral, kundan-style and pearl.", dHi: "एंटीक फ्लोरल, कुंदन-स्टाइल और मोती वाली ब्रेसलेट घड़ियाँ।" },
];
