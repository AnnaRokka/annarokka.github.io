# annarokka.fi – light-version

Enkel hemsida utan byggsteg: bara HTML, en CSS-fil, en liten JavaScript-fil och bilder.

## Filer
- `index.html` – startsidan (bakgrundsbild + verklistan, TEXT-flik till höger)
- `<verk>.html` – en sida per verk, en bild per verk
- `cv.html` – CV
- `style.css` – all design
- `site.js` – öppnar/stänger fälten och gör bilden färg vid klick
- `images/` – bilderna. Byt en bild genom att ersätta filen med en ny med **samma namn**.
  - `images/start.jpg` är startsidans bakgrund.
- `CNAME` – innehåller domänen `www.annarokka.fi`. Ta inte bort den.

## Lägga upp på GitHub Pages
1. Skapa ett konto på github.com och ett nytt **publikt** repository, t.ex. `annarokka.fi`.
2. Klicka **Add file → Upload files** och dra in *innehållet* i den här mappen
   (alla filer och mappen `images`). Klicka **Commit changes**.
3. Gå till **Settings → Pages**. Under *Build and deployment* välj
   *Deploy from a branch*, branch **main**, mapp **/ (root)**, och spara.
4. Under *Custom domain*, skriv `www.annarokka.fi` och spara.
5. Hos företaget där domänen annarokka.fi är registrerad, lägg in DNS-poster:
   - `CNAME`  `www`  →  `DITT-ANVÄNDARNAMN.github.io`
   - fyra `A`-poster för `@` (annarokka.fi utan www):
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
6. Vänta (upp till ett dygn). Kryssa sedan i **Enforce HTTPS** under Settings → Pages.

## Ändra text
Öppna rätt `.html`-fil på GitHub, klicka på pennan, ändra texten mellan `<p>` och `</p>`, och klicka **Commit changes**.
