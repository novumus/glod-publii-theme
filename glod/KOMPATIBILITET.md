# Test- och kompatibilitetsrapport

Datum: 29 oktober 2026. Tema: Glöd 1.14.0. Minsta stödda Publii: **0.48.1**, samma version som användes i testerna. Bootstrap: **5.3.8**, lokalt rutnät utan Bootstrap-JavaScript. Temat kräver ingen serverkod.

## Ändring i 1.14.0

Sidfotens sektionsrubriker är vita och ökade från 12 till 14 px. Hover, aktiva menylänkar och kontaktikoner använder webbplatsens inställda accent utan separat ljusröd ersättning. Riktad kontroll av färglägen, egna accenter och sociala länkar utförs med footer-colors.cjs.

## Genomförd verklig generering

Den installerade Publii-appens oförändrade renderare och helpers anropades med appens Electron i Node-läge. Arton isolerade testwebbplatser med syntetisk SQLite-data skapades i projektets testkatalog. Ingen av användarens befintliga webbplatser ändrades.

- Listvy på engelska, systemläge.
- Kortvy på svenska, mörkt grundläge och riktig språköverlagring.
- Kortvy med relativa URL:er, explicit index.html och publicering i underkatalog.
- Tom startsida och tom tagg.
- Listvy med tre faktiskt installerade plugins.
- Separat logotypfixture med 280 px grundbredd och olika ljus/mörk logotyp, kontrollerad vid alla fyra skärmbredder.

Genereringen omfattade feature image och bildlös artikel, lång rubrik, statisk Page, tagg- och författararkiv, andra pagineringssidan, 404, responsive srcset/sizes, RSS/JSON-feed, sitemap och robots. Den statiska sidan återfinns inte i blogglistningen. Responsiva rasterfiler till testbilden skapades av fixtureverktyget; själva bildimporten i Publiis redigerare ingick inte.

**Begränsning i testkörningen:** Publiis mallskrivningar är asynkrona. Den kortlivade headless-körningen behövde invänta dem och köra renderarens egen `relativizeUrls()` en andra gång för att slutbehandla alla relativa länkar. Detta görs uttryckligen i fixtureverktyget. Export med relativa länkar via den vanliga appens gränssnitt återstår att kontrollera; absoluta URL:er med underkatalog har genererats utan denna extra slutbehandling. Publii genererar inte RSS/sitemap i relativt URL-läge; detta är renderarens beteende.

## Ändringar och verifiering i 1.14.0

Endast adminetiketter, hjälptexter, gruppnamn, menypositionsnamn och HTML-kodplatsernas beskrivningar har översatts till engelska. Ingen ändring i besökartexter eller renderingskod.

`tests/admin-language.py` jämför mot det levererade 1.10.0-paketet och verifierar identiska interna inställningsnycklar, fälttyper, standardvärden, valvärden och övrig körkonfiguration. HTML-kodplatsernas nycklar är oförändrade. Mallar, CSS, JavaScript och både engelska/svenska språkresurser jämförs byte för byte och är oförändrade. `tests/check-config.py` kontrollerar fortsatt giltiga Publii-fälttyper. Tidigare webbläsartester har inte körts om för denna rena admintextändring.

## Ändringar och verifiering i 1.10

Mobilregler för artikel-/Page-bilder använder naturlig höjd och `object-fit: contain`. Desktop behåller `cover`. Startsidan har två valfria textfält, en vänsterställd vertikalt centrerad rubrik/catchfras och en mörk toning för läsbarhet. Lång text får öka hero-sektionens höjd. Endast en h1 används även när hero-rubriken är ifylld.

`tests/mobile-hero.cjs` verifierar 22 riktade kombinationer: liggande och stående artikelbilder vid 360, 414, 600, 767, 768, 1024 och 1440 px, samt normal/lång hero-text vid fyra skärmbredder. Bildens visade proportioner jämförs med den faktiskt laddade bildens proportioner. Desktopens cover-regel, inga horisontella överflöden, en h1, text inuti hero-bilden och textvisning utan JavaScript kontrolleras. Resultat: `tests/mobile-hero-results.json`. Förhandsbilder: `preview-hero-copy.png` och `preview-article-mobile.png`. Den bredare tidigare testsviten har inte körts om för denna ändring.

## Ändringar och verifiering i 1.9

Hero-bildens negativa toppmarginal är borttagen. Sidhuvudet börjar ogenomskinligt utan backdrop-filter och får sin genomskinlighet/oskärpa först efter skrollning. Statiska sidors feature image använder samma fullbreddshero, styrd av det befintliga Page-alternativet.

`tests/hero-position.cjs` kontrollerar 24 kombinationer av startsida/artikel/Page, ljust/mörkt och 360/768/1024/1440 px. Bildens överkant ska sammanfalla med sidhuvudets underkant vid start och hamna bakom det vid skrollning. Full bredd, fast sidhuvud, ingen initial oskärpa, avstängd Page-hero och grundplacering utan JavaScript ingår. Resultat: `tests/hero-position-results.json`. Det är en riktad kontroll av ändringen; den tidigare fullständiga layoutsviten har inte körts om för denna version.

## Ändringar och verifiering i 1.8

Dokumenterade smallupload-fält för favicon och valfri Apple touch-ikon. Standardnyckeln `faviconUpload` används och head-taggarna är villkorliga. Ingen standardikon eller manifestfil genereras av temat.

`tests/favicon.cjs` testar 28 kombinationer av sidtyp och ikonformat med Publii-genererade sidor. PNG, SVG och ICO laddas och avkodas i Chromium som 32 × 32-bilder; Apple touch-ikonens valfria länk kontrolleras. Startsida, artikel, Page, tagg, författare, paginering och 404 ingår, även relativ publicering i underkatalog och konfiguration utan ikon. Resultat: `tests/favicon-results.json`.

Favicon Studio har granskats mot [officiell dokumentation](https://getpublii.com/docs/favicon-studio.html) för `faviconUpload`, `publiiHead` och pluginets rensning av konkurrerande ikonlänkar. Pluginet är inte installerat eller testat. Web app-manifest/PWA och Safari pinned-tab stöds inte av temats grundfunktion. Den tidigare kompletta layoutsviten är körd för 1.7; färgpatchen för 1.7.1 och denna head-/inställningsändring har riktade tester.

## Ändringar och verifiering i 1.7.1

Riktad CSS-korrigering för sidfotens mörka och systemstyrda lägen. `tests/footer-colors.cjs` kontrollerar de faktiska färgerna på sektionsrubriker och kontaktikoner i system ljust/mörkt, manuellt ljust/mörkt och systemändring efter ett manuellt val. Systemstyrt mörkt läge kontrolleras också utan JavaScript. Den tidigare fullständiga testsviten gäller version 1.7.0; för denna färgpatch körs den riktade kontrollen och kontrastkontrollen.

## Ändringar och verifiering i 1.7

Nio fördefinierade profilfält med lokala SVG-ikoner, två bibehållna valfria länkar och RSS. Sektionsrubrikernas befintliga inställningsnycklar är oförändrade men har flyttats till Sidfot och fått tydliga etiketter.

Sidfotsfixturen verifierar nio plattformsikoner, två valfria länkar, RSS och tre egna sektionsrubriker vid fyra skärmbredder. En extra fixture verifierar att endast Instagram visas när enbart Instagram är ifyllt och RSS är avstängt. Den sociala sektionens av/på-val kontrolleras fortfarande. Inga externa profilkonton kontaktas i testerna; href-värden och lokal rendering kontrolleras.

## Ändringar och verifiering i 1.6

Referensbaserad, mörk sidfot med logotyp/HTML-text, kontakt, valfri meny, sociala länkar inklusive RSS och en nederkant med copyright och Till toppen. Varje relevant sektion har av/på-inställning. Separat sidfotslogotyp och maxbredd stöds. Inga externa ikoner eller typsnitt laddas.

Två nya riktiga Publii-fixturer prövar samtliga sektioner aktiverade respektive avstängda. Webbläsartester verifierar separat logotyp, renderad HTML/fetstil, tel/mailto-länkar, sociala länkar och RSS i samma lista, copyright och fungerande Till toppen vid fyra skärmbredder. Kontrollen omfattar också att sektionerna försvinner när deras reglage stängs av. Förhandsbilden `preview-footer.png` är visuellt granskad mot referensen. Mobil och surfplatta kontrolleras för överflöde; sektionerna staplas efter skärmbredd.

## Ändringar och verifiering i 1.5

Sidfoten saknar automatiskt webbplatsnamn. Sidfotsmenyn använder en egen rekursiv, synlig lista utan dropdown-paneler. Sociala länkar har en separat semantisk lista. RSS-ikonen ligger längst till höger och har ett översatt tillgängligt namn.

Tester verifierar två staplade menylänkar vid 360, 768, 1024 och 1440 px, två staplade sociala länkar i inställningsfixturen, borttaget webbplatsnamn, åtkomligt RSS-namn och ikonens högra placering. Även lång sidfotstext, inga sociala länkar och relativt URL-läge utan RSS ingår.

## Ändringar och verifiering i 1.4

Grå paneler för HTML-kodblock och Markdown-fences, bevarade logotypproportioner med 7–8 px avstånd till namnet, sidfotstext ovanför webbplatsnamnet i vänsterkolumn och ramfria sidindelningslänkar. Fixtureartikel 6 använder Publiis riktiga Markdown-renderare, med både språkmarkerat och omarkerat kodblock. Webbläsartestet kontrollerar bakgrundsfärg i båda lägena, två renderade kodblock, bildens faktiska bredd och avstånd till namnet, sidfotens vertikala ordning och avsaknad av ram på sidlänken.

## Ändringar och verifiering i 1.3

Redigerbara post/page/author/tag-configgrupper med dokumenterade select-fält och 0/1-standarder. Checkbox-typen för tidigare av/på-fält har rättats. `tests/check-config.py` validerar fälttyperna. Gränssnittstexter kan överlagras i separata textfält; Publiis Translations-flik är fortsatt en informationsflik.

Extra inställningsfixture verifierar dolt webbplatsnamn med logotyp, egen gränssnittstext, lång sidfotstext samt avstängd hero, författare, datum, taggar, navigation, relaterade artiklar, kommentarer, sidrubrik och arkivbeskrivningar. Standardfixturerna verifierar bildhero på artikel, miniatyr i artikelnavigation samt ljust sidhuvud i ljust läge. Samtliga tidigare funktionstester körs också.

## Ändringar och verifiering i 1.2

Hero ligger utanför innehållsbehållaren och under ett mörkt transparent sidhuvud. Webbplatsnamn visas tillsammans med logotyp. Inställningen `pageWidth` styr behållarnas maxbredd (640–1800 px), och artikeltexten har samma bredd. Metadata ligger under rubriken och artikelns taggar efter texten.

Webbläsartesterna kontrollerar hero-bildens bredd och överkant vid fyra skärmbredder, artikeltextens bredd mot artikelbehållaren, taggarnas placering samt synligt webbplatsnamn med logotyp.

## Ändringar och verifiering i 1.1

Hero-uppladdning och alternativtext, justerbar logotypbredd, större webbplatsnamn, listvy med endast avdelare, skribentbilder med ikonreserv, fast sidhuvud med skrollstyrd genomskinlighet samt en tillgänglig ikonknapp för färgläge. Skribentbilder använder dokumenterade `author.avatarImage`-data.

Testfixturen innehåller nu en uppladdad hero-bild och en lokal skribentbild på liststartsidan. De andra varianterna verifierar ikonreserven. Webbläsartesterna kontrollerar hero, skribentbilder, avsaknad av kortram i listvy, sidhuvudets position efter skrollning och ikonknappens sparade färgval vid samma fyra skärmbredder.

## Webbläsare och tillgänglighet

Automatiska tester använder Chromium via Playwright. Exakta resultat sparas i `tests/browser-results.json`. Testerna kontrollerar 360, 768, 1024 och 1440 pixlar, kolumnantal, horisontellt överflöde, relevanta sidor, synlig mobilmeny, undermeny via Enter, Escape/fokusåtergång, internt länkade adresser, färgval och återladdning, systemets mörka läge, nekat localStorage samt grundfunktion utan JavaScript. Skärmbilder finns i denna katalog. En separat kontroll av samtliga genererade HTML-filer verifierade **4 126** interna sid- och resursreferenser utan saknade mål eller saknade översättningar (`tests/check-output.py`).

Kontrast kontrolleras numeriskt med WCAG:s relativa luminansformel i `tests/contrast.py`. Alla tolv kombinationer av brödtext, metadata och accent mot sidbakgrund och kortyta överstiger 4,5:1. Resultat finns i `tests/contrast-results.json`. Även sidfotens tre textfärger kontrolleras mot dess mörka bakgrund, totalt 16 kombinationer inklusive mörkt läges sidfotsaccent. Egna färgval omfattas inte av standardfärgernas kontroll.

## Plugins: testnivåer

| Plugin | Nivå | Resultat och villkor |
|---|---|---|
| Reading Time 1.1.0 | Riktig Publii-generering | Lästid infogas en gång på artikel med innehåll `.g-prose`, mål `.g-article-heading`; avstängt för Page. Ingen lästid byggs in i temat. |
| Core Lightbox Gallery 1.2.0 | Riktig generering och lokal webbläsare | Pluginets lokala PhotoSwipe-resurser och galleriintegration används. Ingen separat temalightbox. Se webbläsarresultat för öppna/stäng-kontroll. |
| Disqus Comments 3.0.1 | Riktig generering, utan livekonto | Kommentarsplats och pluginets konfiguration/fallback renderas på artikel, inte Page. Tom shortname användes för att undvika externa anrop. Publicering, nätverksladdning och att skriva kommentarer är inte testade. |
| Static Search 1.5.0 | Dokumentationsgranskning | Dokumenterad `@customSearchInput` och renderer/support-flaggor. Pluginet finns inte i testmiljön. Sökning, modal och tangentbordsåtkomst måste testas efter installation. |
| Language File Editor 1.0.2 | Dokumentationsgranskning | Standardfil och språköverlagring följer dokumentationen. Svensk överlagring testad i renderaren; pluginets eget redigeringsgränssnitt inte testat. |
| Syntax Highlighter | Dokumentationsgranskning | Ingen egen syntaxmotor eller token-CSS. Pluginets kodspråk och färgteman måste kontrolleras i båda färglägena. |
| Collapsible TOC | Dokumentationsgranskning | Rubriker och innehåll behålls. Konfigurera selektorer för `.g-prose`; interaktionen är inte testad med pluginet. |
| Simple Lightbox Gallery | Dokumentationsgranskning | Publiis galleri-HTML bevaras, ingen egen lightbox. Inte installerat i testmiljön. |
| Advanced Head Tag Manager | Dokumentationsgranskning | `publiiHead`, `publiiFooter`, head/body/footer-kod och innehållsplatser bevaras. Kontrollera dubbla metadata vid egen konfiguration. |
| Plausible/övriga analysplugins | Dokumentationsgranskning | Head/footer-injektioner bevaras. Ingen extern analytics-tjänst eller inloggning testad. |
| Andra kommentarsplugins | Ej testade | `@commentsCustomCode` finns, men det är inget generellt kompatibilitetslöfte. |

Pluginernas egna etiketter och felmeddelanden översätts i respektive plugin; de ligger inte i temats språkfil. Pluginernas färgtema följer inte nödvändigtvis Glöds manuella lägesval. Bilder och plugininnehåll färginverteras aldrig.

## Kvar för manuell acceptans

- Importera ZIP via Publiis grafiska temainstallation; renderartestet använder samma temakatalog direkt.
- Exportera och provpublicera med den avsedda serverkonfigurationen, särskilt relativa länkar enligt begränsningen ovan och serverns 404-regel.
- Testa Safari, Firefox, riktiga telefoner, VoiceOver/NVDA, zoom 200–400 procent och innehåll med de egna logotyperna.
- Testa de plugins som endast granskats, livekommentarer och eventuell analysinsamling med egna konton.
- Kontrollera innehållets alternativtexter, rubrikhierarki, tabellrubriker, inbäddningar och valda accentfärger.

## Källor för pluginöversyn

- [Static Search](https://getpublii.com/docs/static-search.html)
- [Language File Editor](https://marketplace.getpublii.com/plugins/language-file-editor/)
- [Syntax Highlighter](https://marketplace.getpublii.com/plugins/syntax-highlighter/)
- [Collapsible TOC](https://marketplace.getpublii.com/plugins/collapsible-toc/)
- [Reading Time](https://marketplace.getpublii.com/plugins/reading-time/)
- [Core Lightbox](https://marketplace.getpublii.com/plugins/core-lightbox-gallery/), [Simple Lightbox](https://marketplace.getpublii.com/plugins/simple-lightbox-gallery/)
- [Disqus](https://marketplace.getpublii.com/plugins/disqus-comments/)
- [Advanced Head Tag Manager](https://marketplace.getpublii.com/plugins/advanced-head-tag-manager/), [Plausible](https://marketplace.getpublii.com/plugins/plausible-analytics/)

## Hero-overlay i 1.14.0

Ny checkbox med avstängt standardvärde behåller tidigare utseende. Påslaget val tar bort startsidans mörka overlay även på mobil. Verifierat med Publiis renderare och Chromium vid 390 och 1440 px, med och utan overlay.

## Formaterad tagline i 1.14.0

heroTagline använder Publiis wysiwyg-fält och renderas som HTML i en div. Tidigare ren text behåller radbrytningar. Riktad kontroll med verklig Publii-rendering samt webbläsarkontroll vid mobil- och desktopbredd.

## Artikelrubrik på feature-bild i 1.14.0

Två nya Appearance-checkboxar styr rubrikplacering respektive skuggning. Standardplaceringen behålls. Renderat med Publii 0.48.1; riktad Chromium-kontroll vid 390/1440 px verifierar en h1, rubrikplacering, skuggning av/på och fallback när bilden är dold. Artikelmetadata ligger kvar under bilden. Pages påverkas inte.

## Pages och grupper i 1.14.0

Separata checkboxar för sidrubrik på feature-bild och skuggning. Sidans showTitle och showFeatureImage respekteras. Appearance-valen sorterade i General, Branding, Homepage hero, Articles och Pages med oförändrade tidigare fältnamn. Fyra Pages-varianter renderade med Publii 0.48.1 och kontrollerade vid 390/1440 px i Chromium.

## Samlad Appearance i 1.14.0

Alla utseendeval använder samma Appearance-grupp. Ordningen från föregående version behålls: allmänt, logotyp, startsidans hero, artiklar och Pages. Endast gruppnamn och versionsmetadata har ändrats i temat.

## Tidningsvy i 1.14.0

Ny avstängd standardcheckbox för stor första artikel i kortvy på första bloggsidan. Följande artiklar använder befintliga tre kolumner på stor skärm, två på surfplatta och en på mobil. Arkiv och senare listningssidor behåller vanlig layout. Tre varianter genererade med Publii 0.48.1. Chromium-test magazine.cjs kontrollerar 27 kombinationer av val, sidtyp och bredd samt radplacering, kolumnbredder och frånvaro av horisontell overflow.

## Utvalda artiklar i 1.14.0

Ny avstängd standardcheckbox Large featured articles in grid view. Native featuredPosts och computed-options.js aktiverar separat utvald lista och utesluter dessa från vanlig blogglistning endast när valet och Grid är aktiverade. Alla utvalda visas stort på första bloggsidan. Båda val på prioriterar utvalda; tom utvald lista återgår till senaste-artikel-vyn. Sju verkliga Publii-genereringar verifierade i Chromium: äldre artikel, avstängt val, listvy, ingen utvald, flera utvalda, enbart featured-val samt alla artiklar utvalda. Testet kontrollerar att alla sex testartiklar visas exakt en gång över pagineringen, arkivens separata beteende och layout vid 390/768/1440 px.

## Post-markeringar i 1.14.0

Utvalda artiklar filtreras även mot isExcludedOnHomepage och isHidden innan de visas. Fallback räknar bara synliga utvalda artiklar. Verklig Publii-rendering plus Chromium verifierar att Hide post döljer från startsida, tagg- och författarlistor men behåller direktadressen; Exclude from homepage döljer från startsidan inklusive utvald sektion men behåller tagg/författarlistor och direktadress.

## Automatisk featured-trave och uppdateringsdatum i 1.14.0

Featured-checkboxen borttagen ur admin. Alla synliga utvalda artiklar visas stort överst på första bloggsidan i Grid och List, därefter den senaste vanliga artikeln som ytterligare stor artikel om magazineLead är på. Inga dubbletter mellan featured och vanlig paginering. Befintlig showUpdated i Post options behåller värde och per-post-överstyrning men visar datum bredvid Published under rubriken, endast när modifiedAt > createdAt. Sex isolerade Publii-genereringar testade i Chromium vid 390/768/1440 px: två vyer, senaste-val av/på, utvalda med/utan bild, äldre utvald, Hide/Exclude, paginering, arkiv, ändrad/oförändrad artikel och avstängd uppdateringsdatum-visning.

## Layoutmallar i 1.14.0

Tre postTemplates och fyra pageTemplates registrerade i config.json och renderade med Publii 0.48.1. Gemensamma post-layout/page-layout-partials används av standardmallar och alternativa mallar för att behålla metadata, hero-val, taggar, plugin-hookar och navigation. Chromium-test templates.cjs verifierar samtliga sju mallar plus standardlayout vid 390/768/1440 px: en h1, innehåll, metadata/navigation, fullbredd, läsbredd, sidospaltens placering, kontaktlänkar, tomma kontaktfält och ingen horisontell sidscroll. Sidospalten har reservlänkar till föregående/nästa om relaterade artiklar saknas; utan tillgängliga länkar används vanlig innehållsbredd. Väljaren i Publiis grafiska editor är inte manuellt klicktestad.

## PHP-kontaktformulär i 1.22.2

Kontaktmallen och båda PHP-filerna verifierade via Publiis riktiga export, inklusive mottagarinställningen som genereras av dynamic-assets-mapping.js. PHP-syntax validerad lokalt. HTTP-test mot lokal PHP-server med simulerad sendmail verifierar mottagare, Reply-To, avsändare, validering, CRLF-avvisning, cross-origin-avvisning, honeypot, frekvensgräns, framgång och sändningsfel. Inga riktiga mejl skickade. Visuell layout på användarens enheter och faktisk leverans från webbhotellet återstår.

## Newspaper i 1.22.2

Tre Publii-genereringar kontrollerade med/utan stor senaste artikel samt paginering. Huvudtagg och artikelordning verifierade i genererad HTML. tests/newspaper.cjs kontrollerar intilliggande huvudtaggar, fristående stor artikel, ingen mutering av indata, arkiv, senare listsidor, otaggade artiklar och tom lista. CSS har två kolumner från 992 px, en kolumn på mindre skärmar. Visuell webbläsarkontroll återstår.

## Newspaper i 1.22.2

Grid card format används även i grupperna. Tvåkolumnslayouten får oberoende radhöjder med ResizeObserver för att fylla tomrummen under kortare grupper. Testat i installerad Brave via Playwright med verklig Publii-export i Tall, Square, Rectangle och Asymmetric vid 1440 och 390 px. Kontrollerar att nästa grupp börjar 28 px under den kortare gruppen, att mobilen staplar grupperna och att ingen horisontell sidscroll eller JavaScript-fel uppstår.

## Newspaper-höjder i 1.22.2

Gemensam höjdmodul mäts från kortinnehållet inklusive huvudtaggens rubrik. Grupper får heltalsmultipler inklusive mellanrum och fördelar innehållsytan jämnt mellan artiklarna. Asymmetric använder breda grupper i mönstrets första och tredje position, höga smala grupper bredvid samt fullbred femte grupp. tests/newspaper-alignment.cjs verifierar gemensamma nederkanter i Rectangle/Square, två breda mot ett högt kort i Asymmetric, inga överlapp, mobilåterställning och inga JavaScript-fel i Brave.

## Artikelhero i 1.22.2

Fem isolerade Publii-genereringar verifierar aktiverad/avaktiverad funktion, bildlös artikel, Newspaper och tom blogg. Första artikeln används en gång, manuella hero-fält ignoreras när valet är på och senare listsidor visar ingen automatisk hero. Brave kontrollerar Grid, Newspaper och bildlös variant vid 390/1440 px med en h1, fungerande bild och artikellänk samt ingen horisontell scroll. Kandidater väljs från första listsidans vanliga och utvalda artiklar efter skapandedatum.

## Snabbförhandsvisning i 1.22.2

Artikel- och sidmallarna använder @config.post.showHero respektive @config.page.showFeatureImage. Den enskilda redigerarförhandsvisningen skapar inga postViewConfig/pageViewConfig på innehållsobjekten. tests/single-preview.cjs anropar Publiis render(true, 'post') och render(true, 'page') och verifierar feature-bild, titel på bilden och en h1 med bildvisning av/på. Vanlig generering verifierad med samma mallar.
