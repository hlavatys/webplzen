# Web Plzen, návod k úpravám

Vzhled, barvy, texty a obrázky jsou stejné jako v původním souboru Web_Plzen.html. Jen jsou rozdělené do přehledných souborů, aby se daly snadno upravovat a doplňovat.

## Co je ve složce

| Soubor | K čemu slouží |
|---|---|
| `index.html` | Všechny texty webu. Sekce jsou označené komentáři `<!-- ===== CENÍK ===== -->` atd. |
| `css/style.css` | Původní vzhled. Barvy jsou nahoře v `:root` (např. `--violet:#5b3ad5`). |
| `css/doplnky.css` | Vzhled cookie lišty, ukáže se jen když zapnete měření s cookies. |
| `js/config.js` | **Jediné místo pro nastavení**: odesílání formuláře a měření návštěvnosti. |
| `js/main.js` | Menu v mobilu, modelové ukázky, odeslání poptávky. |
| `js/analytics.js` | Měření a cookie lišta. Bez nastavení nic nedělá. |
| `CNAME` | Adresa webu pro GitHub Pages (webplzen.cz). Nemazat. |
| `robots.txt`, `sitemap.xml` | Pro vyhledávače Google a Seznam. Při přidání další stránky ji doplňte do `sitemap.xml`. |
| `img/` | Fotky ukázek a ikona webu. Novou fotku sem nahrajte a v `index.html` změňte název. |
| `fonts/` | Písmo DM Sans a jeho licence (OFL, volné použití). |

## Formulář

V `js/config.js` je nastaveno `zpusob: "formsubmit"`. Poptávky chodí na shlavaty@seznam.cz.

1. Nahrajte web na hosting.
2. Pošlete z webu zkušební poptávku.
3. Přijde e-mail od FormSubmit, klikněte na aktivační odkaz.
4. Od té doby chodí každá poptávka do pošty jako přehledná tabulka.

Web běží na GitHub Pages, které neumí PHP. Proto zůstává způsob „formsubmit“.

Ve formuláři je skryté pole proti robotům. Návštěvník ho nevidí.

## Měření návštěvnosti

V `js/config.js` vyplňte jen to, co používáte:

- **Bez cookies, bez lišty** (nejjednodušší): GoatCounter (zapnutý, účet `webplzen`), Plausible nebo Umami. Statistiky: https://webplzen.goatcounter.com
- **S cookies**: Google Analytics, Meta Pixel (Facebook, Instagram), Sklik retargeting. Cookie lišta se pak zobrazí sama a nástroje se spustí až po souhlasu. V patičce se objeví odkaz „Nastavení cookies“.

Po odeslání poptávky se do měření pošle událost `poptavka_odeslana` (v Google Analytics jako `generate_lead`, ve Facebooku jako `Lead`). Můžete tak měřit, kolik poptávek přinesla reklama.

Když zapnete nástroje s cookies, doplňte i text o cookies do sekce GDPR v patičce.

## Nahrání na GitHub

Na GitHubu v repozitáři `webplzen` dejte Add file, Upload files a přetáhněte **obsah** této složky (ne složku samotnou). Soubor `index.html` musí být hned na první úrovni. Změna je na webu do pár minut.
