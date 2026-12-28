"use client";
import {Languages,useLanguage} from "./Language";
import SectionNav from "./SectionNav";
import Film from "./Film";

import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  ShieldCheck,
  Swords,
  Target,
  Users,
  Zap,
} from "lucide-react";

const APP_URL = "/login";
const LOGO_URL = "/full.png";
const interest = "https://docs.google.com/forms/d/e/1FAIpQLSctSuJdVNrjKSZZ4ZjDXYh663REL9lewh_xi-WnJSVd4xdPAQ/viewform";

const features = [
  {
    id: "trening",
    icon: ClipboardList,
    title: "Trening",
    description: "Øvelsesbank, treningsplaner og taktikk – samlet på ett sted.",
  },
  {
    id: "kamp",
    icon: Swords,
    title: "Kamp",
    description:
      "Lagoppstillinger, rekker, powerplay, boxplay og kampforberedelser.",
  },
  {
    id: "klubb",
    icon: Users,
    title: "Klubb",
    description:
      "Samle lag, trenere og ressurser i en felles løsning for hele klubben.",
  },
];

export default function HomePage() {
  const {tr}=useLanguage();
  return (
    <main>
      <script dangerouslySetInnerHTML={{__html:`(function(){var f=new URLSearchParams(location.hash.slice(1));if(f.has("club-invitation")||f.has("access_token")||f.has("error_code")||new URLSearchParams(location.search).has("code"))location.replace("/login"+location.search+location.hash)})();`}} />
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#hjem" aria-label={tr("FloorLabX forside")}>
            <img
              src={LOGO_URL}
              alt="FloorLabX"
              style={{
                display: "block",
                width: 220,
                maxWidth: "100%",
                height: "auto",
                objectFit: "contain",
                mixBlendMode: "lighten",
              }}
            />
          </a>

          <SectionNav />

          <div className="header-actions"><Languages/>
            <a className="button button-outline login-button" href={APP_URL}>
              {tr("Logg inn")}
            </a>
            <a className="button button-primary" href={interest}>
              {tr("Meld interesse")}
            </a>
          </div>
        </div>
      </header>

      <section id="hjem">
        <div className="container">
          <div className="intro">
            <div>
              <p className="eyebrow">{tr("FOR INNEBANDYTRENERE")}</p>
              <h1>
                {tr("Mer tid til laget.")}
                <br />
                <span>
                  {tr("Mindre tid på")}
                  <br />
                  {tr("planlegging.")}
                </span>
              </h1>
              <p className="pitch">
                {tr("Finn øvelser, planlegg treninger og sett opp rekker. Samle hele trenerteamet i FloorLabX.")}
              </p>
              <div className="acts">
                <a className="button button-primary" href={interest}>
                  {tr("Meld interesse")}　→
                </a>
                <a href="#funksjoner">{tr("Utforsk funksjonene ↓")}</a>
              </div>
            </div>
            <Film />
          </div>
          <div className="feature-grid" id="funksjoner">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  id={feature.id}
                  className="feature-card"
                  key={feature.id}
                >
                  <Icon className="feature-icon" size={52} strokeWidth={1.6} />

                  <div>
                    <h2>{tr(feature.title)}</h2>
                    <p>{tr(feature.description)}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="benefit-strip">
        <div className="container benefit-inner">
          <div>
            <CalendarDays /> {tr("Planlegg og strukturer")}
          </div>
          <div>
            <Target /> {tr("Utvikle spillere og lag")}
          </div>
          <div>
            <Users /> {tr("Del kunnskap i klubben")}
          </div>
          <div>
            <Zap /> {tr("Bygget for innebandy")}
          </div>
        </div>
      </section>

      <section id="trenere" className="content-section section-dark">
        <div className="container two-column">
          <div>
            <p className="eyebrow">{tr("FOR TRENERE")}</p>
            <h2>{tr("Mer tid til det som betyr noe.")}</h2>

            <p className="section-lead">
              {tr("FloorLabX skal gjøre det enklere å planlegge gode treninger, forberede kamper og utvikle laget gjennom hele sesongen.")}
            </p>

            <ul className="check-list">
              <li>
                <CheckCircle2 /> {tr("Finn og organiser øvelser")}
              </li>
              <li>
                <CheckCircle2 /> {tr("Bygg treningsøkter")}
              </li>
              <li>
                <CheckCircle2 /> {tr("Forbered lagoppstillinger og rekker")}
              </li>
              <li>
                <CheckCircle2 /> {tr("Visualiser taktiske ideer")}
              </li>
            </ul>
          </div>

          <div className="screen">
            <img
              alt={tr("Halvbane fra kortside til midtlinje. Spiller 1 passer til spiller 2 som løper inn og avslutter.")}
              src="/halvbane.svg"
            />
          </div>
        </div>
      </section>

      <section id="klubber" className="content-section section-light">
        <div className="container two-column">
          <div className="club-visual">
            <div className="club-center">
              <img src={LOGO_URL} alt="FloorLabX" />
            </div>

            <div className="club-tags">
              <span>{tr("Senior")}</span>
              <span>{tr("Ungdom")}</span>
              <span>{tr("Bredde")}</span>
              <span>{tr("Utvikling")}</span>
            </div>
          </div>

          <div>
            <p className="eyebrow">{tr("FOR KLUBBER")}</p>
            <h2>{tr("Én klubb. Felles struktur.")}</h2>

            <p className="section-lead">
              {tr("Samle trenere, lag og ressurser på ett sted. Bygg en felles treningskultur og gjør kunnskap tilgjengelig på tvers av klubbens lag.")}
            </p>

            <ul className="check-list">
              <li>
                <CheckCircle2 /> {tr("Struktur for flere lag")}
              </li>
              <li>
                <CheckCircle2 /> {tr("Del øvelser og treningsressurser")}
              </li>
              <li>
                <CheckCircle2 /> {tr("Roller og tilgangsstyring")}
              </li>
              <li>
                <CheckCircle2 /> {tr("Mindre dobbeltarbeid")}
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="verktoy" className="content-section section-dark">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">{tr("PLATTFORMEN")}</p>
            <h2>{tr("Bygget rundt trenerens hverdag")}</h2>
            <p>{tr("Én sammenhengende løsning – fra treningsfeltet til kampdagen.")}</p>
          </div>

          <div className="capability-grid">
            <div>
              <BookOpen />
              <h3>{tr("Øvelsesbank")}</h3>
              <p>{tr("Samle, søk og organiser øvelser.")}</p>
            </div>

            <div>
              <CalendarDays />
              <h3>{tr("Treningsplanlegging")}</h3>
              <p>{tr("Bygg opp økter og sesongplaner.")}</p>
            </div>

            <div>
              <Swords />
              <h3>{tr("Kampadministrasjon")}</h3>
              <p>{tr("Rekker, spillere og kampforberedelser.")}</p>
            </div>

            <div>
              <Target />
              <h3>{tr("Taktikktavle")}</h3>
              <p>{tr("Vis ideer og bevegelsesmønstre.")}</p>
            </div>

            <div>
              <ShieldCheck />
              <h3>{tr("Klubbtilgang")}</h3>
              <p>{tr("Riktige roller og tilganger.")}</p>
            </div>

            <div>
              <Zap />
              <h3>{tr("Videreutvikling")}</h3>
              <p>{tr("Flere funksjoner er under utvikling.")}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="safety" aria-labelledby="safety-title">
        <div className="container safety-row">
          <ShieldCheck size={62} aria-hidden="true" />
          <div>
            <h2 id="safety-title">{tr("Trygg spillerutvikling")}</h2>
            <p>{tr("Alle trenere må godta retningslinjene før de får tilgang.")}<br />
              {tr("Vurderinger skal være saklige og handle om det sportslige.")}</p>
          </div>
          <a className="button" href="/retningslinjer">{tr("Les retningslinjene")} <ArrowRight size={18} aria-hidden="true" /></a>
        </div>
      </section>

      <section id="om" className="content-section about-section">
        <div className="container section-heading">
          <p className="eyebrow">{tr("FOR TRENERE")}</p>
          <h2>{tr("Vil du prøve FloorLabX med laget ditt?")}</h2>
          <p>
            {tr("Vi inviterer noen få trenere om gangen. I seks måneder bruker du FloorLabX med laget ditt, melder fra om feil og svarer på korte evalueringer. Vi justerer funksjonene underveis ut fra det dere forteller oss.")}
          </p>
          <a className="button button-primary button-large" href={interest}>
            {tr("Meld interesse")}{" "}
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <footer id="kontakt" className="site-footer">
        <div className="container footer-inner">
          <img
            src={LOGO_URL}
            alt="FloorLabX"
            width={156}
            style={{ maxWidth: "100%", height: "auto", mixBlendMode: "screen" }}
          />

          <p>{tr("Utviklet for innebandy · ©")} {new Date().getFullYear()} FloorLabX</p>

          <a href="mailto:info@floorlabx.com">info@floorlabx.com</a>
          <a href="mailto:support@floorlabx.com">support@floorlabx.com</a>
          <a href={APP_URL}>{tr("Logg inn")}</a>
        </div>
        <nav className="container policy-links" aria-label={tr("Vilkår og retningslinjer")}>
          <a href="mailto:info@floorlabx.com?subject=Personvernerkl%C3%A6ring">{tr("Be om personvernerklæring på e-post")}</a>
          <a href="mailto:info@floorlabx.com?subject=Brukervilk%C3%A5r">{tr("Be om brukervilkår på e-post")}</a>
          <a href="/retningslinjer">{tr("Retningslinjer for trenere")}</a>
        </nav>
      </footer>
    </main>
  );
}
