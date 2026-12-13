// Datele firmei, folosite pe toată pagina. Schimbi aici, se schimbă peste tot.

export const PHONE_DISPLAY = "0771 718 931";
export const PHONE_LINK = "tel:+40771718931";

export const ADDRESS_SHORT = "Bulevardul Republicii 2, Reșița";

// Pagina firmei pe Google Maps (butonul „Arată-mi drumul”, adresa, recenziile)
export const MAPS_URL =
  "https://www.google.com/maps/place/Geamuri+Resita-Geamgiu+Costel+Brisan/@45.3187373,21.8799736,17z/data=!4m6!3m5!1s0x474fd70743a06e8b:0x8b571224fdcbeb72!8m2!3d45.3187373!4d21.8799736!16s%2Fg%2F11vlyxv5f1?hl=ro";

// Harta încorporată, cu pinul firmei
export const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1400!2d21.8799736!3d45.3187373!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x474fd70743a06e8b%3A0x8b571224fdcbeb72!2sGeamuri%20Resita-Geamgiu%20Costel%20Brisan!5e0!3m2!1sro!2sro!4v1765620000000!5m2!1sro!2sro";

export const SCHEDULE = [
  { days: "Luni – Vineri", hours: "9 – 16" },
  { days: "Sâmbătă", hours: "10 – 12" },
  { days: "Duminică", hours: "– închis" },
];

// Pozele de pe profilul Google Business (secțiunea „De la proprietar”).
// La final de URL se pune dimensiunea dorită, de ex. "=w900".
const G = "https://lh3.googleusercontent.com/gps-cs-s/";
export const PHOTOS = {
  usaGeamMat: G + "ANWiy9SKfW8eBZP-msF9p4EWhCVkArV11gOsVQWCbGG9ujHCGjHIBwXpSF2e_-XXxhoL6hTv-PJLJqUl7Op99Idnh4i1yE9yDXM50zNSkUSL2qEeuSxBX2z_Mw3Y871YTFVjR9rZG43n1U3riEE",
  tablouRamaSculptata: G + "ANWiy9TnAsWzPWQVtGD5xxlbM3X2PNQRH72mom7VIYn_l0OTek0fWwV4jifP86fFsCfEI2HHFMZrDQ_ubzQUNgp8HRAIJjxLtxbEjn1BrN-ibbhO0vefyNMfPNFOn2Xg4HHKu_2hnyCK3ldDfTg7",
  usaPatruOchiuri: G + "ANWiy9Rfz5Z0vdCT767Y1cUEebQTnmA_HQ577WFbqWE9F2L5SGK_8iCWiNcZXRuE2vZce-jDFmiredgcnsjqGY--urtQvjsgLTe-F2N-8OhWjD6Po9QSNkWgBuVUUPdnECO3nzYJZGnjVC1HYt8O",
  usaSaseOchiuri: G + "ANWiy9RdLt3zuYero0ha037wIuLwuupA1qFunvWa48d4USTv_JGOnmDrTfMmVUtCYC829G6iBbDceWtK25IAx1Nbt06MwUcbaXIrUrPGx3TVuRgD8OGhe5NoiqT4Hq2Wzy_JM-a5hyxzeskfJpHb",
  rameOvale: G + "ANWiy9QlmEk0e_5eVlBv9s20zczE0a48nDpMtrma2iJfQnilohWLvaVqMk5TbeOhfOlqA_SXFvzQav8MFZxxSD2a9bsP8RpBnAKKmtjyp2hhbTCL0bgbMFXDEdOG2pdoW4GzqYEWQQqilKuyWvk",
  ramaOvala: G + "ANWiy9Q1BN-5IMlG17qc0t8b2TbAYWx8UkhtQKWWSo9CEbZGGAKpc72nCeY0PoKGJk3pFOthRE-gMJO28H-sFoT6sCgiU_lNcncMLQsGAybrncSTlOhkK0w8F6Azc9dKYExQFoTykbQNUR424fOC",
  usaGeamMat2: G + "ANWiy9QXTtb0K0LCOcU2EHNrTC_VDpOlyqU9TmZF-wcv6a52k1zAsubHHyTpWLHMzpT0RUPUxt1BV18ZM3F1-aGU9APVN3mfHhDyj4pjnyaB2V87AE0Irh2Kx2aVEY_2p9vO6ruwuxE00cU68cz1",
};

export const PRODUCTS = [
  {
    title: "Uși din lemn de brad",
    text: "Uși de interior din lemn masiv, cu sau fără geam.",
    photo: PHOTOS.usaGeamMat,
    alt: "Ușă de interior din lemn de brad, cu geam",
  },
  {
    title: "Rame",
    text: "Rame pentru tablouri, icoane și oglinzi, făcute pe dimensiunea ta.",
    photo: PHOTOS.tablouRamaSculptata,
    alt: "Tablou înrămat într-o ramă aurie sculptată",
  },
  {
    title: "Geamuri și oglinzi",
    text: "Geam simplu sau mat și oglinzi, tăiate pe măsură.",
    photo: PHOTOS.usaPatruOchiuri,
    alt: "Ușă din lemn de brad cu ochiuri de geam",
    top: true,
  },
];

// wide: poza ocupă două coloane (pentru pozele late)
export const GALLERY = [
  { photo: PHOTOS.usaSaseOchiuri, alt: "Ușă din lemn de brad cu șase ochiuri de geam" },
  { photo: PHOTOS.rameOvale, alt: "Rame ovale aurii cu tablouri cu flori", wide: true },
  { photo: PHOTOS.ramaOvala, alt: "Ramă ovală aurie cu tablou cu flori" },
  { photo: PHOTOS.usaGeamMat2, alt: "Ușă din lemn de brad cu geam mat" },
  { photo: PHOTOS.tablouRamaSculptata, alt: "Tablou într-o ramă aurie sculptată" },
  { photo: PHOTOS.usaGeamMat, alt: "Ușă de interior din lemn de brad în atelier" },
  { photo: PHOTOS.usaPatruOchiuri, alt: "Ușă din brad cu patru ochiuri de geam" },
];
