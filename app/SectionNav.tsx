"use client";
import {useLanguage} from "./Language";

import { useEffect, useRef, useState } from "react";

const sections = [
  ["hjem", "Forside"],
  ["funksjoner", "Trening og kamp"],
  ["trenere", "For trenere"],
  ["klubber", "For klubber"],
  ["verktoy", "Verktøy"],
  ["om", "Oppstart"],
  ["kontakt", "Kontakt"],
];

export default function SectionNav() {
  const {tr}=useLanguage();
  const nav = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState("hjem");

  useEffect(() => {
    const targets = sections.map(([id]) => document.getElementById(id)!);
    const header = nav.current!.closest("header")!;
    function update() {
      const edge = header.getBoundingClientRect().bottom + 20;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const last = targets.filter(el => el.getBoundingClientRect().top <= edge).pop();
      // The last two sections can share a viewport on larger screens.
      const hash = location.hash.slice(1);
      const selected = targets.find(el => el.id === hash);
      const stillVisible = selected && selected.getBoundingClientRect().top >= edge - 24 && selected.getBoundingClientRect().top < innerHeight;
      setCurrent(atEnd ? (stillVisible ? hash : "kontakt") : last?.id ?? "hjem");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, []);

  useEffect(() => {
    const row = nav.current!;
    const tab = row.querySelector<HTMLElement>('[aria-current]')!;
    row.scrollLeft = tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2;
  }, [current]);

  return (
    <nav className="section-nav" aria-label={tr("Hovedmeny")} ref={nav}>
      {sections.map(([id, title]) => (
        <a key={id} href={`#${id}`} aria-current={current === id ? "location" : undefined}>
          {tr(title)}
        </a>
      ))}
    </nav>
  );
}
