
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Layers3,
  PlayCircle,
  ShieldCheck,
  Swords,
  Target,
  Users,
  Zap,
} from "lucide-react";

const APP_URL = "https://app.floorlabx.com";
const LOGO_URL = "/full.png";
const form = process.env.NEXT_PUBLIC_INTEREST_FORM_URL?.trim();
const useForm = form && /^https:\/\/docs\.google\.com\/forms\/d\/(?:e\/)?[\w-]+\/viewform(?:\?.*)?$/.test(form);
const interest = useForm ? form : "mailto:info@floorlabx.com?subject=Interesse%20for%20FloorLabX";

const features = [
  {
    id: "trening",
    icon: ClipboardList,
    title: "Trening",
    description:
      "Øvelsesbank, treningsplaner og taktikk – samlet på ett sted.",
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
  return (
    <main>
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#hjem" aria-label="FloorLabX forside">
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

          <nav className="desktop-nav" aria-label="Hovedmeny">
            <a href="#hjem">Forside</a>
            <a href="#trening">Trening</a>
            <a href="#kamp">Kamp</a>
            <a href="#trenere">For trenere</a>
            <a href="#klubber">For klubber</a>
            <a href="#funksjoner">Funksjoner</a>
            <a href="#om">Oppstart</a>
          </nav>

          <div className="header-actions">
            <a className="button button-outline login-button" href={APP_URL}>
              Logg inn
            </a>
            <a className="button button-primary" href="#om">
              Meld interesse
            </a>
          </div>
        </div>
      </header>

      <style>{`
        .hero .flx-compact-heading {
          font-size: clamp(2.15rem, 3.15vw, 3.35rem) !important;
          line-height: 1.12 !important;
          letter-spacing: -0.035em;
          margin-bottom: 18px !important;
        }
        .hero .flx-heading-white { color: #f5f8fc !important; }
        .hero .flx-compact-description {
          font-size: clamp(0.98rem, 1.12vw, 1.13rem) !important;
          line-height: 1.5 !important;
          margin-bottom: 22px !important;
        }
        /* La motivet gli inn i hero-bakgrunnen, uten synlig bilderamme. */
        .hero .flx-photo-art {
          overflow: hidden !important;
          border: 0 !important;
          border-radius: 0 !important;
          box-shadow: none !important;
          background: transparent !important;
          pointer-events: none;
          -webkit-mask-image: linear-gradient(to right, transparent 0%, rgba(0,0,0,.4) 14%, black 36%), linear-gradient(to bottom, transparent 0%, black 13%, black 83%, transparent 100%);
          -webkit-mask-composite: source-in;
          mask-image: linear-gradient(to right, transparent 0%, rgba(0,0,0,.4) 14%, black 36%), linear-gradient(to bottom, transparent 0%, black 13%, black 83%, transparent 100%);
          mask-composite: intersect;
        }
        .hero .flx-photo-art::before,
        .hero .flx-photo-art::after { display: none !important; }
        .hero .flx-photo-art img { max-width: none; border-radius: 0 !important; }
        .hero .hero-copy { position: relative; z-index: 2; }
        .hero .flx-compact-heading { max-width: 760px; }
        @media (min-width: 901px) {
          .hero .hero-content { position: relative; }
          .hero .flx-photo-art {
            position: absolute !important;
            top: -12px;
            right: -90px;
            width: 66%;
            height: 490px;
            z-index: 0;
            align-self: auto;
          }
          .hero .flx-photo-art img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: 54% center;
          }
          .hero .hero-copy { position: relative; z-index: 2; }
          .hero .feature-grid { position: relative; z-index: 2; }
        }
        @media (max-width: 900px) {
          .hero .flx-compact-heading { font-size: clamp(2rem, 5.5vw, 3rem) !important; }
          .hero .flx-photo-art { border-radius: 0 !important; }
        }
        @media (max-width: 600px) {
          .hero .flx-compact-heading { font-size: clamp(1.75rem, 6.1vw, 2.35rem) !important; }
          .hero .flx-compact-description br { display: none; }
        }
      `}</style>

      <section id="hjem" className="hero">
        <div className="hero-glow" />

        <div className="container hero-content">
          <div className="hero-copy">
            <p className="eyebrow">UTVIKLET FOR INNEBANDY</p>

            <h1 className="flx-compact-heading">
              Én plattform.
              <br />
              <span className="flx-heading-white">Hele innebandyhverdagen.</span>
              <br />
              <span>På ett sted.</span>
            </h1>

            <p className="hero-description flx-compact-description">
              Planlegg treninger, organiser kamper og utvikle spillerne.
              <br />
              Alt samlet i FloorLabX – fra den enkelte trener til hele klubben.
            </p>

            <div className="hero-actions">
              <a className="button button-primary button-large mobile-interest" href="#om">
                Meld interesse <ArrowRight size={19} />
              </a>
              <a
                className="button button-primary button-large"
                href="#funksjoner"
              >
                Utforsk FloorLabX <ArrowRight size={19} />
              </a>

              <a
                className="button button-outline button-large"
                href="#film"
              >
                <PlayCircle size={20} /> Se filmen · 45 sek
              </a>
            </div>
          </div>

          <div className="hero-art flx-photo-art" aria-hidden="true">
            <img
              src="/floorlabx-hero-motiv.png"
              alt=""
              style={{
                display: "block",
                width: "100%",
                height: "100%",
                minHeight: 340,
                objectFit: "cover",
                objectPosition: "center",
                borderRadius: 0,
              }}
            />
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
                  <Icon
                    className="feature-icon"
                    size={52}
                    strokeWidth={1.6}
                  />

                  <div>
                    <h2>{feature.title}</h2>
                    <p>{feature.description}</p>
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
            <CalendarDays /> Planlegg og strukturer
          </div>
          <div>
            <Target /> Utvikle spillere og lag
          </div>
          <div>
            <Users /> Del kunnskap i klubben
          </div>
          <div>
            <Zap /> Bygget for innebandy
          </div>
        </div>
      </section>

      <section id="film" className="content-section section-dark">
        <div className="container two-column">
          <div>
            <p className="eyebrow">FLOORLABX PÅ 45 SEKUNDER</p>
            <h2>Skap. Tren. Utvikle.</h2>
            <p className="section-lead">Fra den første øvelsen på taktikktavla til rekkene på kampdag. Se hvordan du kan planlegge uka for laget ditt.</p>
          </div>
          <video controls playsInline preload="metadata" width="1280" height="720"
            aria-label="Presentasjon av FloorLabX med musikk, uten tale"
            style={{ width: "100%", height: "auto", borderRadius: 16 }}>
            <source src="/floorlabx.mp4" type="video/mp4" />
            <a href="/floorlabx.mp4">Åpne filmen</a>
          </video>
        </div>
      </section>

      <section id="trenere" className="content-section section-dark">
        <div className="container two-column">
          <div>
            <p className="eyebrow">FOR TRENERE</p>
            <h2>Mer tid til det som betyr noe.</h2>

            <p className="section-lead">
              FloorLabX skal gjøre det enklere å planlegge gode treninger,
              forberede kamper og utvikle laget gjennom hele sesongen.
            </p>

            <ul className="check-list">
              <li>
                <CheckCircle2 /> Finn og organiser øvelser
              </li>
              <li>
                <CheckCircle2 /> Bygg treningsøkter
              </li>
              <li>
                <CheckCircle2 /> Forbered lagoppstillinger og rekker
              </li>
              <li>
                <CheckCircle2 /> Visualiser taktiske ideer
              </li>
            </ul>
          </div>

          <div className="showcase-card">
            <div className="showcase-top">
              <BookOpen /> TRENERENS VERKTØYKASSE
            </div>

            <div className="showcase-title">
              Fra idé til gjennomført trening
            </div>

            <div className="showcase-steps">
              <div>
                <span>01</span> Velg øvelser
              </div>
              <div>
                <span>02</span> Planlegg økten
              </div>
              <div>
                <span>03</span> Del med trenerteamet
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="klubber" className="content-section section-light">
        <div className="container two-column">
          <div className="club-visual">
            <div className="club-center">
              <Layers3 size={44} /> FLOORLABX
            </div>

            <div className="club-tags">
              <span>Senior</span>
              <span>Ungdom</span>
              <span>Bredde</span>
            </div>
          </div>

          <div>
            <p className="eyebrow">FOR KLUBBER</p>
            <h2>Én klubb. Felles struktur.</h2>

            <p className="section-lead">
              Samle trenere, lag og ressurser på ett sted.
              Bygg en felles treningskultur og gjør kunnskap tilgjengelig
              på tvers av klubbens lag.
            </p>

            <ul className="check-list">
              <li>
                <CheckCircle2 /> Struktur for flere lag
              </li>
              <li>
                <CheckCircle2 /> Del øvelser og treningsressurser
              </li>
              <li>
                <CheckCircle2 /> Roller og tilgangsstyring
              </li>
              <li>
                <CheckCircle2 /> Mindre dobbeltarbeid
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="content-section section-dark">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">PLATTFORMEN</p>
            <h2>Bygget rundt trenerens hverdag</h2>
            <p>
              Én sammenhengende løsning – fra treningsfeltet til kampdagen.
            </p>
          </div>

          <div className="capability-grid">
            <div>
              <BookOpen />
              <h3>Øvelsesbank</h3>
              <p>Samle, søk og organiser øvelser.</p>
            </div>

            <div>
              <CalendarDays />
              <h3>Treningsplanlegging</h3>
              <p>Bygg opp økter og sesongplaner.</p>
            </div>

            <div>
              <Swords />
              <h3>Kampadministrasjon</h3>
              <p>Rekker, spillere og kampforberedelser.</p>
            </div>

            <div>
              <Target />
              <h3>Taktikktavle</h3>
              <p>Vis ideer og bevegelsesmønstre.</p>
            </div>

            <div>
              <ShieldCheck />
              <h3>Klubbtilgang</h3>
              <p>Riktige roller og tilganger.</p>
            </div>

            <div>
              <Zap />
              <h3>Videreutvikling</h3>
              <p>Flere funksjoner er under utvikling.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="om" className="content-section about-section">
        <div className="container section-heading">
          <p className="eyebrow">FOR TRENERE</p>
          <h2>Vil du prøve FloorLabX med laget ditt?</h2>
          <p>
            Vi inviterer noen få trenere om gangen. I seks måneder bruker du
            FloorLabX med laget ditt, melder fra om feil og svarer på korte
            evalueringer. Vi justerer funksjonene underveis ut fra det dere
            forteller oss.
          </p>
          <a className="button button-primary button-large" href={interest}>
            {useForm ? "Meld interesse" : "Meld interesse på e-post"} <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <img src={LOGO_URL} alt="FloorLabX" width={156} style={{ maxWidth: "100%", height: "auto", mixBlendMode: "screen" }} />

          <p>
            Utviklet for innebandy · © {new Date().getFullYear()} FloorLabX
          </p>

          <a href="mailto:info@floorlabx.com">info@floorlabx.com</a>
          <a href="mailto:support@floorlabx.com">support@floorlabx.com</a>
          <a href={APP_URL}>Logg inn</a>
        </div>
      </footer>
    </main>
  );
}
