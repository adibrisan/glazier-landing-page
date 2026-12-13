import React, { useEffect, useRef, useState } from "react";

// Cât așteptăm înainte de fiecare reîncercare (ms). 5 reîncercări, ~25 s în total.
const RETRY_DELAYS = [800, 1600, 3200, 6400, 12800];

// Poză de pe Google (lh3.googleusercontent.com) care se reîncarcă singură dacă nu merge.
// La fiecare reîncercare cere o lățime cu 1px mai mare (=w901, =w902...), adică o adresă nouă,
// ca browserul să nu refolosească încercarea eșuată. Diferența de 1px nu se vede.
// Dacă nici după toate reîncercările nu merge, arată textul din `alt`.
// Când telefonul/laptopul își revine la internet, mai încearcă o dată.
const RetryImage = ({ photo, width, alt, className, loading = "lazy" }) => {
  const [attempt, setAttempt] = useState(0);
  const [failed, setFailed] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (!failed) return undefined;
    const retryWhenOnline = () => {
      setFailed(false);
      setAttempt((a) => a + 1);
    };
    window.addEventListener("online", retryWhenOnline);
    return () => window.removeEventListener("online", retryWhenOnline);
  }, [failed]);

  const handleError = () => {
    const retriesDone = attempt % (RETRY_DELAYS.length + 1);
    if (retriesDone < RETRY_DELAYS.length) {
      timer.current = setTimeout(
        () => setAttempt((a) => a + 1),
        RETRY_DELAYS[retriesDone]
      );
    } else {
      setFailed(true);
    }
  };

  if (failed) {
    return (
      <span
        className={["img-fallback", className].filter(Boolean).join(" ")}
        role="img"
        aria-label={alt}
      >
        {alt}
      </span>
    );
  }

  return (
    <img
      key={attempt}
      className={className}
      src={`${photo}=w${width + attempt}`}
      alt={alt}
      loading={loading}
      onError={handleError}
    />
  );
};

export default RetryImage;
