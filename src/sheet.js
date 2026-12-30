import { useEffect, useState } from "react";
import { designs as builtIn, kinds, reelUrl, sheetLink } from "./data";

// Reads the owner's Google Sheet (shared as "Anyone with the link: Viewer").
// Columns are found by heading, so they can be reordered. Only Name is required.

const CACHE = "sn-sheet";
const colours = {
  red: "#b3123f", maroon: "#6d1230", pink: "#e4739b", green: "#0f7a57", mint: "#8fcdb4", blue: "#24569b",
  purple: "#6b3a86", orange: "#e07b2c", yellow: "#f0b429", gold: "#d9a93f", white: "#ffffff", pearl: "#f7efe0", black: "#22201f",
};
const drawings = ["necklace", "layers", "choker", "haar", "mangalsutra", "jhumka", "studs", "bangle", "ring", "kalira", "mala", "chain", "bracelet", "watch"];
const occasionWords = { wedding: "wedding", haldi: "haldi", festive: "festiv", daily: "daily" };

export function parseCsv(text) {
  const rows = [];
  let row = [], cell = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; }
    else if (c !== "\r") cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

const httpsOnly = (url) => (/^https:\/\/\S+$/.test(url) ? url : "");

// A Google Drive share link opens a viewer page, so turn it into an image address.
const photoUrl = (url) => {
  const drive = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?.*id=)([\w-]+)/);
  return drive ? `https://drive.google.com/thumbnail?id=${drive[1]}&sz=w800` : httpsOnly(url);
};

const priceText = (raw) => {
  const plain = raw.replace(/rs\.?|₹|,|\/-|\s/gi, "");
  return /^\d+(\.\d+)?$/.test(plain) ? `₹${Number(plain).toLocaleString("en-IN")}` : raw;
};

// Returns null when the text is not our sheet (for example a Google sign-in page).
export function designsFromCsv(text) {
  const [head = [], ...rows] = parseCsv(text);
  const headings = head.map((h) => h.trim().toLowerCase());
  if (!headings.includes("name") || !headings.includes("category")) return null;

  const all = rows
    .map((r) => (heading) => (r[headings.indexOf(heading)] ?? "").trim())
    .filter((get) => get("name"));
  if (!all.length) return null;

  return all
    .filter((get) => !/^(no|n|false|sold|out|नहीं)/i.test(get("in stock")))
    .map((get) => {
      const kind = kinds.find((k) => k.en.toLowerCase() === get("category").toLowerCase());
      const words = get("colours").toLowerCase().split(/[,\s]+/);
      const stones = words.map((w) => colours[w]).filter(Boolean);
      const drawing = get("drawing").toLowerCase();
      const good = get("good for").toLowerCase();
      const video = httpsOnly(get("video link"));
      const en = get("name"), dEn = get("description");
      return {
        id: `${en}|${video}`,
        kind: kind?.key,
        motif: drawings.includes(drawing) ? drawing : kind?.motif ?? "necklace",
        stones: stones.length ? [stones[0], stones[1] ?? stones[0]] : kind?.stones ?? [colours.red, colours.pearl],
        silver: words.includes("silver"),
        for: Object.keys(occasionWords).filter((o) => good.includes(occasionWords[o])),
        price: get("price") && priceText(get("price")),
        code: get("code"),
        photo: photoUrl(get("photo link")),
        video, en, dEn,
        hi: get("hindi name") || en,
        dHi: get("hindi description") || dEn,
      };
    })
    .reverse(); // the newest row is at the bottom of the sheet and should show first
}

const fallback = builtIn.map((d) => ({ ...d, id: d.reel, video: reelUrl(d.reel) }));

const cached = () => {
  try { return designsFromCsv(localStorage.getItem(CACHE) ?? ""); } catch { return null; }
};

export function useDesigns() {
  const [designs, setDesigns] = useState(() => (sheetLink && cached()) || fallback);

  useEffect(() => {
    const id = sheetLink.match(/\/d\/([\w-]+)/)?.[1];
    if (!id) return;
    fetch(`https://docs.google.com/spreadsheets/d/${id}/export?format=csv`, { cache: "no-store" })
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(`Sheet returned ${r.status}`))))
      .then((text) => {
        const next = designsFromCsv(text);
        if (!next) throw new Error("Sheet has no Name and Category columns, or no rows");
        setDesigns(next);
        try { localStorage.setItem(CACHE, text); } catch { /* private mode */ }
      })
      .catch((e) => console.warn("Showing the last known designs:", e.message));
  }, []);

  return designs;
}
