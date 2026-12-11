/*
  WEB PLZEN, NASTAVENÍ
  Tady měníte vše, co se týká odesílání formuláře a měření návštěvnosti.
  Do ostatních souborů kvůli tomu nemusíte sahat.
*/
window.WEB_CONFIG = {

  /* ---------- POPTÁVKOVÝ FORMULÁŘ ----------
     zpusob:
       "formsubmit"  poptávka přijde na e-mail níže přes službu FormSubmit (zdarma, bez registrace).
                     Při první poptávce přijde aktivační e-mail, ten jednou potvrďte.
       "web3forms"   poptávka přijde přes Web3Forms (zdarma 250 měsíčně). Klíč získáte na web3forms.com
                     zadáním e-mailu, přijde vám do pošty. Vložte ho do web3formsKlic.
       "formspree"   poptávka přijde přes Formspree (zdarma 50 měsíčně, přehled poptávek v účtu).
                     Z adresy formuláře https://formspree.io/f/xxxxxxxx vložte xxxxxxxx do formspreeId.
       "php"         poptávku odešle soubor poptavka.php na hostingu s PHP.
                     Na GitHub Pages PHP nefunguje, proto tam používejte "formsubmit".
       "vypnuto"     formulář nic neodešle a ukáže telefon a e-mail.                      */
  formular: {
    zpusob: "formspree",
    email: "shlavaty@seznam.cz",
    web3formsKlic: "",
    formspreeId: "mjyryeky",
    phpAdresa: "poptavka.php",
    predmet: "Nová poptávka z webu Web Plzen"
  },

  /* ---------- MĚŘENÍ NÁVŠTĚVNOSTI ----------
     Prázdné uvozovky = vypnuto. Vyplňte jen to, co opravdu používáte.

     Bez cookies, bez souhlasu návštěvníka (doporučeno pro začátek):
       goatcounter: kód účtu z GoatCounteru, např. "webplzen" (= webplzen.goatcounter.com, zdarma)
       plausible:  doména webu, např. "webplzen.cz"            (plausible.io, placené)
       umami:      { skript: "https://cloud.umami.is/script.js", id: "..." }  (zdarma do limitu)

     S cookies, načtou se až po souhlasu v cookie liště (lišta se zobrazí sama):
       googleAnalytics: ID ve tvaru "G-XXXXXXXXXX"
       metaPixel:       číslo pixelu z Facebooku, např. "123456789012345"
       sklikRetargeting: ID retargetingu ze Skliku, např. "123456"              */
  mereni: {
    goatcounter: "webplzen",
    plausible: "",
    umami: { skript: "", id: "" },
    googleAnalytics: "",
    metaPixel: "",
    sklikRetargeting: ""
  }
};
