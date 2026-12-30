import { useState } from "react";
import { LangProvider } from "./lang";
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
  const [saved, setSaved] = useState([]);

  const show = (next) => {
    setFilter({ ...noFilter, ...next });
    document.getElementById("designs").scrollIntoView();
  };
  const toggleSaved = (reel) =>
    setSaved((s) => (s.includes(reel) ? s.filter((r) => r !== reel) : [...s, reel]));

  return (
    <LangProvider>
      <Header show={show} saved={saved} />
      <main>
        <Hero show={show} />
        <Categories show={show} />
        <Designs filter={filter} setFilter={setFilter} saved={saved} toggleSaved={toggleSaved} />
        <Occasions show={show} />
        <GoodToKnow />
        <Bartan />
        <Visit />
      </main>
      <Footer />
    </LangProvider>
  );
}
