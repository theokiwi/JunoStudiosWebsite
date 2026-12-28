import { useEffect, useState } from "react";
import { content } from "./content.js";
import hero from "./assets/hero.webp";
import casca from "./assets/game-casca.webp";
import farol from "./assets/game-farol.webp";
import quintal from "./assets/game-quintal.webp";
import camp from "./assets/camp.webp";

const EMAIL = "mailto:theodinizv@gmail.com?subject=Juno%20Studios";
const DEVLOG = "https://www.youtube.com/watch?v=-Bs6EO_Co7Q";
const art = [
  { src: casca, w: 1200, h: 1185, theme: "casca" },
  { src: farol, w: 1200, h: 1430, theme: "farol" },
  { src: quintal, w: 1200, h: 1181, theme: "quintal" },
];
const anchors = ["#games", "#studio", "#devlog"];

export default function App() {
  const [locale, setLocale] = useState(() =>
    navigator.language?.toLowerCase().startsWith("pt") ? "pt" : "en"
  );
  const t = content[locale];

  useEffect(() => {
    document.documentElement.lang = t.lang;
    document.title = t.title;
  }, [t]);

  return (
    <>
      <a className="skip" href="#main">{t.skip}</a>
      <header className="bar">
        <a className="brand" href="#top">Juno Studios</a>
        <nav aria-label="Menu">
          {t.menu.map((label, i) => (
            <a key={label} href={anchors[i]}>{label}</a>
          ))}
        </nav>
        <button
          className="lang"
          type="button"
          onClick={() => setLocale(locale === "pt" ? "en" : "pt")}
          aria-label={locale === "pt" ? "Switch to English" : "Mudar para português"}>
          {locale === "pt" ? "EN" : "PT"}
        </button>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-copy">
            <h1>{t.heroTitle}</h1>
            <p>{t.heroText}</p>
            <div className="actions">
              <a className="btn" href="#games">{t.heroCta}</a>
              <a className="link" href={EMAIL}>{t.talk}</a>
            </div>
          </div>
          <img src={hero} width="1400" height="1422" alt={t.heroAlt} fetchPriority="high" />
        </section>

        <section className="games" id="games">
          <div className="intro">
            <h2>{t.gamesTitle}</h2>
            <p>{t.gamesText}</p>
          </div>
          {t.games.map((game, i) => (
            <article className={`game ${art[i].theme}`} key={art[i].theme}>
              <img src={art[i].src} width={art[i].w} height={art[i].h} alt={game.alt} loading="lazy" />
              <div>
                <h3>{game.name}</h3>
                <p className="line">{game.line}</p>
                <p>{game.text}</p>
                <ul>
                  <li className="badge">{t.badge}</li>
                  {game.facts.map((fact) => <li key={fact}>{fact}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </section>

        <section className="studio" id="studio">
          <div>
            <h2>{t.studioTitle}</h2>
            <p>{t.studioText}</p>
          </div>
          <dl>
            {t.values.map(([name, text]) => (
              <div key={name}><dt>{name}</dt><dd>{text}</dd></div>
            ))}
          </dl>
        </section>

        <section className="devlog" id="devlog">
          <img src={camp} width="900" height="774" alt={t.logAlt} loading="lazy" />
          <div>
            <h2>{t.logTitle}</h2>
            <p>{t.logText}</p>
            <a className="btn" href={DEVLOG} target="_blank" rel="noopener noreferrer">{t.logCta}</a>
          </div>
        </section>

        <section className="end">
          <h2>{t.endTitle}</h2>
          <p>{t.endText}</p>
          <a className="btn dark" href={EMAIL}>{t.talk}</a>
        </section>
      </main>

      <footer>
        <span>© {new Date().getFullYear()} Juno Studios</span>
        <span>{t.foot}</span>
      </footer>
    </>
  );
}
