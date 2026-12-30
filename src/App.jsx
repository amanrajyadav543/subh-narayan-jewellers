import { useState } from "react";
import { LangProvider } from "./lang";
import { useDesigns } from "./sheet";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import Designs from "./components/Designs";
import Occasions from "./components/Occasions";
import GoodToKnow from "./components/GoodToKnow";
import Bartan from "./components/Bartan";
import Visit from "./components/Visit";
import Footer from "./components/Footer";

const noFilter = { kind: "all", occasion: "all", query: "" };

export default function App() {
  const [filter, setFilter] = useState(noFilter);
  const designs = useDesigns();
  const [saved, setSaved] = useState([]);

  const show = (next) => {
    setFilter({ ...noFilter, ...next });
    document.getElementById("designs").scrollIntoView();
  };
  const toggleSaved = (id) =>
    setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <LangProvider>
      <Header show={show} saved={designs.filter((d) => saved.includes(d.id))} />
      <main>
        <Hero show={show} />
        <Categories show={show} />
        <Designs designs={designs} filter={filter} setFilter={setFilter} saved={saved} toggleSaved={toggleSaved} />
        <Occasions show={show} />
        <GoodToKnow />
        <Bartan />
        <Visit />
      </main>
      <Footer />
    </LangProvider>
  );
}
