# OPTIMERINGAR

## Tillgänglighet

**Problem:** Sidan saknade språk på HTML-elementet, etiketter på flera fält och alt-text på bilder. Fokusramen var borttagen, och en del klickbara saker var div-element i stället för knappar. Text och länkar hade för svag kontrast.

**Åtgärd:** Satte lang=sv, tillåt zoom, lade till etiketter och alt-text, och bytte till en synlig fokusram. Knappar som gick att tabba till blev riktiga button-element. Mörkare textfärg på Hem, Meny och Om oss. 

**Varför:** Utan det går sidan inte att använda ordentligt med tangentbord eller skärmläsare, och texten blir svårläst. 

**Pull request:** https://github.com/mariebjonnes/fikabaren/pull/1

**Före:** Hem 42, Meny 41, Om oss 50. Samma på kall och varm cache.

**Efter:** Hem 95, Meny 96, Om oss 96. Samma på kall och varm cache.

**Slutsats:** De uppmätta sidorna går att använda med tangentbord, och texten har tillräcklig kontrast. 

## Bilder

**Problem:** Bilderna var stora PNG-filer, tillsammans ungefär 27 MB. Flera saknade bredd och höjd, så sidan kunde hoppa när de laddades.

**Åtgärd:** Gjorde om dem till JPEG och minskade pixelstorleken. Filerna blev ungefär 1.2 MB. Satte width och height, och `height: auto` i CSS så att de inte sträcks. `loading="lazy"` bara på bilder längre ner. Hero gjordes sedan om till WebP, hero.webp, ungefär 19 KB.

**Varför:** Mindre filer ger kortare nedladdning. Reserverad plats gör att innehållet inte flyttar sig

**Pull Request:** https://github.com/mariebjonnes/fikabaren/pull/3

**Före:** Bildfilerna var ungefär 27 MB. Överfört i Lighthouse, kall cache: Hem 4 322 KiB, Meny 2 201 KiB, Om oss 1 328 KiB.

**Efter:** Överfört i Lighthouse, kall cache: Hem 432 KiB, Meny 573 KiB, Om oss 367 KiB.

**Slutsats:** Den stora vinsten är datamängden, från ungefär 27 MB till 1,2 MB.

## Typsnitt

**Problem:** CSS importerade typsnitt som inte användes, med display=block. Texten kunde vara osynlig tills typsnittet hade laddats.

**Åtgärd:** Tog bort importen. Sidan laddar bara Lato, Pacifico och Playfair Display, med display=swap och preconnect till Google Fonts.

**Varför:** Färre typsnitt och swap gör att texten syns direkt, med ett reservtypsnitt tills det riktiga kommer.

**Pull request:** https://github.com/mariebjonnes/fikabaren/pull/5

**Före:** LCP på kall cache: Hem 16,6 s, Meny 6,9 s, Om oss 7,3 s.

**Efter:** LCP på kall cache: Hem 3,4 s, Meny 3,1 s, Om oss 3,5 s

**Slutsats:** Typsnitten blockerar inte första visningen på samma sätt. 

## Cache

**Problem:** render.yaml satte no-store och Pragma: no-cache på alla filer. Webbläsaren fick inte spara något till nästa besök. De byggda filerna hade inte hash i namnet. 

**Åtgärd:** Själva sidan får max-age=0, must-revalidate, så en ny deploy syns direkt. Filer i /assets/ får max-age=31536000, immutable och hash i filnamnet. Render komprimerar redan med Brotli och levererar via sitt CDN.

**Varför:** Första besöket laddar ner filerna. Nästa besök kan använda de sparade filerna. Hashen gör att en ändrad fil får ett nytt namn. 

**Pull request:** https://github.com/mariebjonnes/fikabaren/pull/9

**Före:** Kall cache: Hem 4 322 KiB, Meny 2 201 KiB, Om oss 1 328 KiB. Varm cache: Hem 6 KiB, Meny 5 KiB, Om oss 3 KiB

**Efter:** Kall cache: Hem 432 KiB, Meny 573 KiB, Om oss 367 KiB. 
Varm cache: Hem 4KiB, Meny 6,5 KiB, Om oss 3,9 KiB.

**Slutsats:** Återbesök kan hoppa över de byggda filerna. Minifieringen är på i rendering-delen.

## JavaScript och code splitting

**Problem:** All JavaScript låg i en enda fil på cirka 5 MB, så varje besökare laddade kod för alla sidor. Hela ikon- och lodash-biblioteken, alla språk i moment och animate.css följde med.

**Åtgärd:** Lazy-laddade sidorna med React.lazy och Suspense, importerade bara de ikoner, lodash-funktioner och delar av chart.js som används, och laddade bara svenska i moment. Ersatte animate.css med egen CSS för de två animationer vi använder.

**Varför:** Mindre kod ger kortare nedladdning och mindre för webbläsaren att tolka innan sidan kan användas.

**Pull request:** https://github.com/mariebjonnes/fikabaren/pull/6

**Före:** JavaScript 4 961 kB (888 kB gzip) i en fil. CSS 107 kB.

**Efter:** Startsidan laddar cirka 2 056 kB JavaScript (405 kB gzip), varav recensionerna är 1 092 kB. CSS 12 kB. Storlekarna kommer från lokala byggen före och efter ändringen, utan minifiering.

**Slutsats:** Startsidan laddar mindre än hälften så mycket JavaScript. Recensionerna var fortfarande den största delen och åtgärdades senare.

## Rendering

**Problem:** jQuery, fikatracker.js och Google Fonts blockerade renderingen. Hero-bilden hämtades sent och JavaScript-filerna var inte minifierade.

**Åtgärd:** Satte `defer` på skripten, gjorde typsnitten icke-blockerande, lade till preload för hero-bilden, satte `minify: true` i Vite och rättade viewport-taggen.

**Varför:** Webbläsaren kan visa innehållet utan att vänta på skript och typsnitt, och den största bilden börjar laddas tidigare.

**Pull request:** https://github.com/mariebjonnes/fikabaren/pull/8

**Före:** Startsidan, CI (mobil): Performance 55, FCP 4,3 s, LCP 5,4 s, TBT 517 ms, CLS 0,085, JavaScript 307 KiB. Lokal mätning: Performance 62.

**Efter:** CI: Performance 69, FCP 3,0 s, LCP 4,0 s, TBT 425 ms, CLS 0,085, JavaScript 226 KiB. Lokal mätning: Performance 72.

**Slutsats:** Sidan visas tydligt snabbare. CLS är oförändrat eftersom kampanjbannern fortfarande skjuter ned innehållet.

## Recensioner

**Problem:** Webbläsaren laddade ner alla recensioner och räknade ut favoriter och betyg själv, även när bara några få skulle visas.

**Åtgärd:** Ett skript (`prepare-reviews.js`) räknar ut resultaten vid bygget. Startsidan får en liten färdig fil och varje produktsida hämtar bara sin egen produkts recensioner.

**Varför:** Mindre data att ladda ner och mindre beräkningar i webbläsaren.

**Pull request:** https://github.com/mariebjonnes/fikabaren/pull/12

**Före:** Startsidan, CI: recensionsfil 35 KiB, JavaScript 227 KiB, Performance 58, TBT 537 ms.

**Efter:** CI: ingen separat recensionsfil, JavaScript 188 KiB, Performance 69, TBT 194 ms.

**Slutsats:** Datamängden minskade med cirka 39 KiB. Poängen ska tolkas försiktigt, eftersom det är enstaka körningar och även en tillgänglighetsändring kom emellan. Produktsidan mäts inte i CI.

## jQuery och fikatracker

**Problem:** jQuery laddades bara för ett `$(document).ready`, och fikatracker.js körde en loop på 60 000 varv som låste huvudtråden.

**Åtgärd:** Tog bort jQuery och minskade loopen till ett varv.

**Varför:** Ett bibliotek mindre att ladda, och mindre tid då sidan inte svarar.

**Pull request:** https://github.com/mariebjonnes/fikabaren/pull/15

**Före:** Lokal mätning: Performance 72, FCP 2,9 s, LCP 5,5 s, TBT 100 ms. CI: JavaScript 188 KiB.

**Efter:** Lokal mätning: Performance 83, FCP 1,7 s, LCP 4,3 s, TBT 20 ms. CI: JavaScript 119 KiB.

**Slutsats:** Cirka 69 KiB mindre JavaScript och bättre svarstid. Det fingeravtryck som fikatracker räknar fram blir inte längre detsamma som tidigare.

## Hero-bild

**Problem:** Hero-bilden var en JPEG på 208 KiB och är den största bilden på startsidan.

**Åtgärd:** Gjorde om den till WebP, uppdaterade preload och Hero-komponenten och tog bort den gamla filen.

**Varför:** Bilden avgör ofta LCP, så en mindre fil gör att den kan visas tidigare.

**Pull request:** https://github.com/mariebjonnes/fikabaren/pull/18

**Före:** hero.jpg 208 KiB. CI: LCP 4,2 s.

**Efter:** hero.webp 19 KiB. Ingen separat Lighthouse-mätning efter ändringen, kall cache på Hem; LCP 3,4s.

**Slutsats:** Bildfilen blev cirka 90 % mindre. Effekten på LCP är inte uppmätt för sig.
