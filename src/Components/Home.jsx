import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import BusinessInfo from "./Schema";
import RetryImage from "./RetryImage";
import {
  PHONE_DISPLAY,
  PHONE_LINK,
  ADDRESS_SHORT,
  MAPS_URL,
  MAP_EMBED_URL,
  SCHEDULE,
  PRODUCTS,
  GALLERY,
} from "../siteData";

const PhoneIcon = () => (
  <svg className="i" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z" />
  </svg>
);

const PinIcon = () => (
  <svg className="i" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
  </svg>
);

const Schedule = () =>
  SCHEDULE.map((row) => (
    <p key={row.days}>
      <b>{row.days}</b> {row.hours}
    </p>
  ));

const Home = () => {
  const { hash } = useLocation();

  // Adresele vechi (/services, /contact) trimit aici cu #produse / #contact
  useEffect(() => {
    if (!hash) return;
    const t = setTimeout(() => {
      const el = document.getElementById(hash.slice(1));
      if (el) el.scrollIntoView();
    }, 50);
    return () => clearTimeout(t);
  }, [hash]);

  return (
    <>
      <BusinessInfo />

      <header className="hero" id="acasa">
        <div className="mapbox">
          <iframe
            title="Harta: Geamuri Reșița, Bulevardul Republicii 2"
            src={MAP_EMBED_URL}
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="card">
          <h1>
            <span className="kick">Geamgiu în Reșița, zona Intim</span>
            <span className="name">Costel Brișan</span>
            <span className="what">Rame, geamuri și uși de lemn</span>
          </h1>
          <a className="tel" href={PHONE_LINK}>
            <PhoneIcon />
            {PHONE_DISPLAY}
          </a>
          <a className="route" href={MAPS_URL} target="_blank" rel="noreferrer">
            <PinIcon />
            Arată-mi drumul
          </a>
          <address className="adr">{ADDRESS_SHORT}</address>
          <div className="prog">
            <h2>Program</h2>
            <Schedule />
          </div>
        </div>
      </header>

      <main>
        <section id="produse">
          <div className="w">
            <h2 className="t">Ce găsești la noi</h2>
            <p className="sub">
              Uși din lemn de brad, rame pentru tablouri și oglinzi, geamuri
              tăiate pe măsură.
            </p>
            <div className="prod">
              {PRODUCTS.map((p) => (
                <article key={p.title}>
                  <RetryImage
                    className={p.top ? "top" : undefined}
                    photo={p.photo}
                    width={900}
                    alt={p.alt}
                  />
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </article>
              ))}
            </div>
            <div className="trust">
              <p>
                <b>Peste 40 de ani</b> de meserie
              </p>
              <p>
                <b>4,8</b> pe Google, din{" "}
                <a href={MAPS_URL} target="_blank" rel="noreferrer">
                  22 de recenzii
                </a>
              </p>
            </div>
          </div>
        </section>

        <section id="galerie">
          <div className="w">
            <h2 className="t">Din atelier</h2>
            <p className="sub">Apasă pe o poză ca s-o vezi mare.</p>
            <div className="gal">
              {GALLERY.map((g) => (
                <a
                  key={g.alt}
                  className={g.wide ? "wide" : undefined}
                  href={`${g.photo}=w1600`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <RetryImage photo={g.photo} width={g.wide ? 900 : 800} alt={g.alt} />
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <div className="contact" id="contact">
        <div className="w">
          <div>
            <h2>Sună-ne</h2>
            <a className="big" href={PHONE_LINK}>
              {PHONE_DISPLAY}
            </a>
          </div>
          <div>
            <h2>Adresa</h2>
            <address>
              <a href={MAPS_URL} target="_blank" rel="noreferrer">
                {ADDRESS_SHORT}
              </a>
              <br />
              zona Intim, Caraș-Severin
            </address>
          </div>
          <div>
            <h2>Program</h2>
            <Schedule />
          </div>
        </div>
      </div>

      <footer className="foot">
        <div className="w">
          Costel Brișan, rame, geamuri și uși de lemn. Geamgiu în Reșița.
        </div>
      </footer>
    </>
  );
};

export default Home;
