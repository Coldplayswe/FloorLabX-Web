import "./blogg.css";

const title = "Blogg og innebandynyheter | FloorLabX";
const description = "Praktiske trenertips og et utvalg saker fra norsk og svensk innebandy.";
export const metadata = { title, description, openGraph: {title, description, url: "/blogg"} };

const news = [
  {
    source: "Svenska Innebandyförbundet", date: "7. oktober 2026",
    title: "Sverige vil knytte elitetrenerne tettere til landslagene",
    text: "Forbundet satser på faglig utvikling for elitetrenerne og mer kontakt mellom klubbtrenere og landslagsmiljøet.",
    url: "https://www.innebandy.se/nyheter/stor-satsning-pa-elittranare-ska-starka-svensk-innebandy"
  },
  {
    source: "Norges Bandyforbund", date: "9. september 2026",
    title: "David Gillek tok over Norges herrelandslag",
    text: "Patric Löfborg ga seg på grunn av den samlede arbeidsbelastningen. I forbundets sak forteller begge trenerne om skiftet.",
    url: "https://bandyforbundet.no/innebandy/?msswb-post=ny-landslagstrener-for-herrelandslaget-er-pa-plass"
  }
];

export default function Blogg() {
  return <main className="journal">
    <nav aria-label="Tilbake til hovedsiden">
      <a href="/"><img src="/full.png" width="155" alt="FloorLabX forside"/></a>
      <a href="/">← Til forsiden</a>
    </nav>
    <h1>FloorLabX <span>blogg</span></h1>
    <article className="lead">
      <small>Trenertips · 22. desember 2026</small>
      <h2>Hva skjedde før vi mistet ballen?</h2>
      <p>En pasning langs vantet blir brutt. Det er lett å se hvem som slo den. Spol fem sekunder tilbake i kampopptaket og se på de fire andre utespillerne. Hvem gjorde seg spillbar?</p>
      <details>
        <summary>Fra kampopptak til neste trening</summary>
        <p><strong>Stopp før pasningen.</strong> Se etter en ledig pasningslinje inn i midten. Når begynner nærmeste medspiller å bevege seg? Se sekvensen én gang til og følg bare den spilleren.</p>
        <p><strong>Finn et oppspill som lyktes.</strong> Sammenlign avstanden mellom spillerne i de to situasjonene. Be laget peke ut hva som åpnet rommet.</p>
        <p><strong>Gjenskap presset på halv bane.</strong> La tre spillere starte i hjørnet mot to som presser. Målet er å spille seg over midtlinjen med kontroll. Bytt roller etter tre forsøk og spør hva som gjorde det lettere å komme ut.</p>
        <p><strong>Se etter én endring i neste kamp.</strong> Får spilleren ved vantet et alternativ inn i banen før presset kommer?</p>
      </details>
    </article>
    <h2>Fra forbundene</h2>
    <div className="reports">{news.map(n => <article key={n.url}>
      <small>{n.source} · {n.date}</small>
      <h3>{n.title}</h3><p>{n.text}</p>
      <a href={n.url}>Les hos {n.source} ↗</a>
    </article>)}</div>
    <nav aria-label="Flere lenker"><a href="/#trenere">For trenere</a><a href="/#kontakt">Kontakt oss</a></nav>
  </main>
}
