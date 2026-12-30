# Glöd för Publii

Ett komplett statiskt bloggtema med röd accent i ljust läge och orange accent i mörkt läge. Installationen kräver bara Publii, inte Node.js eller en serverbaserad körmiljö.

## Installation

1. Använd **Publii 0.48.1 eller senare**. 0.48.1 är den lägsta version denna leverans stöder och har genererats med. Äldre versioner är inte verifierade. Pages infördes i 0.46, men det är inte ett löfte om stöd för 0.46.
2. Välj Install theme i Publiis temahantering och öppna `dist/glod-1.14.0.zip`. ZIP-filen innehåller exakt en rotkatalog, `glod/`.
3. Välj Glod för webbplatsen. Temats interna namn är Glod; det visuella namnet är Glöd.
4. Under Theme → Basic settings: välj logotyp, antal artiklar på respektive listning och utdragslängd.
5. Under Theme → Custom settings: välj listvy/kortvy, färgläge, accenter, eventuell mörk logotyp, logotypbredd, hero-bild, artikelinformation och sidfot.
6. Skapa menyer i Publiis menyhantering och tilldela positionerna Huvudmeny respektive Sidfotsmeny. Undermenyer stöds i tre nivåer. En överordnad länk finns inne i den öppnade undermenyn; rubriken öppnar/stänger den.
7. Förhandsgranska och publicera med Publii som vanligt.

Startsidan använder Publiis vanliga blogglistning. Behåll Site settings → Advanced → Posts listing order på skapandedatum, fallande, för nyast först. Välj inte en statisk startsida om du vill ha blogglistningen där. Statiska sidor skapas under **Pages**, använder `page.hbs` och tas inte med i bloggen. Inga alternativa sidmallar behöver registreras när endast standardmallen används.

## Nytt i 1.14.0 – engelska temainställningar

Alla temats etiketter, hjälptexter, gruppnamn, menypositioner, HTML-kodplatser och valalternativ i Publii är nu på engelska. Inställningarnas interna nycklar, typer, standardvärden och valvärden är oförändrade, så tidigare sparade värden kan användas efter uppdateringen. Egen text som du har skrivit i fälten ändras inte. Webbplatsens engelska/svenska språkfiler påverkas inte.

Aktuella flikar under **Theme → Custom settings**:

| Tidigare namn | Nuvarande namn |
|---|---|
| Utseende | Appearance |
| Innehåll | Content |
| Sidfot | Footer |
| Sociala medier | Social media |
| Gränssnittstexter | Interface text |
| Favicon | Favicon |

Exempel: hero-rubriken heter **Homepage hero title**, catchfrasen **Tagline below the hero title** och sidbredden **Maximum page width (px)**. Sidfotens rubrikfält heter **Contact section heading**, **Menu section heading** och **Social section heading** under Footer. Menypositionerna heter nu **Main menu** och **Footer menu**.

Äldre versionsanteckningar nedan använder de etiketter som gällde då. Dokumentationen är fortsatt på svenska.

Efter installation: **Site Settings → Update to v.1.14.0.0 → Save settings**.

## Nytt i 1.10 – mobilbild och hero-text

Artiklars och statiska sidors feature image visas nu i sin helhet på skärmar smalare än 768 px. Höjden följer bildens proportioner och bilden beskärs inte. Desktopvyn behåller sin tidigare hero-beskärning och höjd.

Under **Theme → Custom settings → Utseende** finns nu:

- **Rubrik på startsidans hero-bild:** stor, vänsterställd text, centrerad i bildens höjdled.
- **Catchfras under hero-rubriken:** en kort beskrivande text under rubriken.

Fälten kräver att en hero-bild är vald. Båda är tomma som standard; tomma fält visas inte. Texten skrivs som vanlig text, utan HTML. En mörk toning bakom texten gör den läsbar i både ljust och mörkt läge. Om texten är lång får hero-sektionen växa i höjd så att texten inte kapas. Det här är startsidans text; artikelrubriken ligger fortsatt under artikelns bild.

När hero-rubriken visas används den som sidans h1 och Senaste artiklarna blir h2, så det fortfarande finns en huvudrubrik. Utan hero-rubrik fungerar den tidigare rubriken som vanligt. Texten fungerar utan JavaScript. För att reproducera testet: generera `list-en-portrait`, `list-en-hero-copy` och `list-en-hero-long` med `scripts/render-fixture.cjs` utöver `list-en`, starta förhandsvisningsservern och kör `node tests/mobile-hero.cjs`.

Efter installation: **Site Settings → Update to v.1.10.0.0 → Save settings**.

## Nytt i 1.9 – hero efter menyn

Hero-bilden börjar nu direkt efter sidhuvudet utan överlappning när sidan öppnas. Sidhuvudet är då ogenomskinligt och utan bakgrundsoskärpa. När besökaren skrollar stannar menyn överst, får sin genomskinliga bakgrund och hero-bilden glider bakom den. Detta fungerar på startsidan, artiklar och statiska sidor.

På en statisk sida visas en vald feature image nu som fullbreddshero före sidrubriken, med samma placering som artikelns hero. Det befintliga valet Page options → Sidans feature image styr om den visas. Hero-bilderna förblir oberoende av sidans maxbredd. Funktionen fungerar även utan JavaScript. För att reproducera den riktade kontrollen: generera även `list-en-page-hero` med `scripts/render-fixture.cjs` och kör sedan `node tests/hero-position.cjs` med förhandsvisningsservern startad.

Efter installation: **Site Settings → Update to v.1.9.0.0 → Save settings**.

## Nytt i 1.8 – favicon

Under **Theme → Custom settings → Favicon** finns nu **Webbplatsens favicon**, ett uppladdningsfält för PNG, ICO eller SVG. En kvadratisk PNG på 32 × 32 eller 48 × 48 px passar bra. Det valfria fältet **Apple touch-ikon** tar en PNG på 180 × 180 px för genvägar på iPhone/iPad. Bildfilerna publiceras lokalt med webbplatsen; inget plugin krävs.

Temat lägger till motsvarande `rel="icon"` och `rel="apple-touch-icon"` i alla sidors head endast när respektive bild är vald. Filformatet behöver inte väljas separat. Om båda fälten är tomma lägger temat inte till några ikonlänkar. Resursadresserna använder Publiis bildinställningar och fungerar vid publicering i underkatalog. Relativa länkar omfattas av samma headless-begränsning som dokumenterats i testrapporten.

Stödet genererar inte automatiskt ICO, manifest eller PWA-ikoner från en större bild. För ett fullständigt genererat ikonpaket kan Favicon Studio användas. Temat behåller `publiiHead` och använder standardnyckeln `faviconUpload`; pluginets dokumentation beskriver att det undertrycker temats favicon och rensar dubbla ikon-taggar. Pluginet är inte installerat eller funktionstestat här.

Efter uppladdning: spara temainställningarna, generera/förhandsgranska och publicera. Favicons kan ligga kvar länge i webbläsarens cache; kontrollera i en ny privat flik om en tidigare ikon fortfarande syns.

Efter temainstallation: **Site Settings → Update to v.1.8.0.0 → Save settings**.

## Nytt i 1.7.1

Sidfotens rubriker, kontaktikoner, aktiva länkar, hover- och fokusmarkeringar använder orange accent i mörkt läge, inklusive systemstyrt mörkt läge. Den orange färgen följer inställningen Accent i mörkt läge. I ljust läge används den ljusröda sidfotsaccenten för läsbarhet mot den mörka sidfotsbakgrunden. Bakgrunden behåller sidfotens referensdesign.

Efter installation: **Site Settings → Update to v.1.7.1.0 → Save settings**.

## Nytt i 1.7 – rubriker och sociala medier

Under **Theme → Custom settings → Sidfot** finns nu tydligt namngivna **Rubrik: kontaktsektion**, **Rubrik: menysektion** och **Rubrik: sociala medier**. De styr Contact, Links och Follow us. Samma inställningsnycklar används som tidigare, så redan sparade rubriker följer med. Tomma värden använder språkfilens översättning. I 1.6 låg dessa under Gränssnittstexter.

Under **Theme → Custom settings → Sociala medier** finns separata profiladresser för Facebook, Instagram, X, LinkedIn, YouTube, TikTok, Bluesky, Mastodon och GitHub. Ange en fullständig HTTPS-adress. Endast ifyllda profilfält visas, med lokalt inbäddad SVG-ikon och plattformens namn. Två valfria länkar med egen etikett och URL finns kvar, med en generell länkikon. RSS finns i samma lista när flödet är aktiverat. Inga externa ikonpaket, anrop eller typsnitt krävs.

Efter installation: **Site Settings → Update to v.1.7.0.0 → Save settings**.

## Nytt i 1.6 – sidfot efter bildreferensen

Sidfoten har mörk bakgrund, ljus text, accentfärgade sektionsrubriker och vertikala skiljelinjer. På mobil staplas sektionerna med horisontella linjer. Inställningarna finns under **Theme → Custom settings → Sidfot**:

- **Visa logotyp i sidfoten:** av/på. **Separat logotyp för sidfoten** kan ersätta sidhuvudets logotyp. Om fältet är tomt används mörk logotyp, annars webbplatsens grundlogotyp. Logotypens maxbredd kan ställas separat.
- **Sidfotstext (formaterad HTML):** en WYSIWYG-redigerare för texten under logotypen. Stöd för rubriker, stycken, fetstil, länkar och HTML. Ingen automatisk webbplatstitel läggs till; skriv eventuell rubrik i detta fält.
- **Copyright längst ned till vänster:** eget textfält. Tomt fält ger ingen copyrighttext.
- **Visa kontaktsektion:** valfri kontaktperson/företagsnamn, telefon, e-post och adress. Telefon och e-post blir klickbara. Utan kontaktuppgifter döljs sektionen.
- **Visa Publiis sidfotsmeny:** av/på. Tilldela önskad meny till positionen Sidfotsmeny i Publiis menyhantering.
- **Visa sociala länkar och RSS-sektion:** av/på. Angivna sociala länkar och RSS visas i samma lista med ikoner. RSS visas bara när RSS-generering är aktiverad och renderaren tillhandahåller flödet.

En separat nedre rad har copyright till vänster och en översatt **Till toppen ↑**-länk till höger. Sektionsrubriker och länken kan ändras under Gränssnittstexter eller med språkfilen. Förhandsbild: `docs/preview-footer.png`.

Efter ZIP-installation: **Site Settings → Update to v.1.6.0.0 → Save settings**, så att webbplatsens temakopia också uppdateras.

## Nytt i 1.5

Webbplatsnamnet har tagits bort från sidfoten. Sidfotstexten är vänsterställd, sidfotsmenyn visar länkar som en vertikal lista, och angivna sociala länkar visas i en separat vertikal lista. RSS är en ikon längst till höger med översatt tillgängligt namn. På mobil ligger RSS uppe till höger, medan text, meny och sociala länkar följer varandra på vänster sida. RSS visas bara när ett flöde faktiskt genereras.

Uppdatera även webbplatsens kopia via **Site Settings → Update to v.1.5.0.0 → Save settings** efter installation i temabiblioteket.

## Nytt i 1.4

Kodblock, inklusive Markdown med tre backticks, får grå panelbakgrund i ljust läge och mörkgrå i mörkt läge. Inline-kod får en diskret grå markering. Långa kodrader rullar inne i blocket. Ingen syntaxmotor läggs till; ett eventuellt syntaxplugin ansvarar fortsatt för färgmarkering.

Logotypens proportioner bevaras så att webbplatsnamnet ligger 8 px från själva bilden (7 px på mobil), utan en osynlig bred bildyta. Logotypbredden är en maxbredd; maximal höjd är 100 px på dator och 64 px på mobil.

Sidfotstexten ligger i en vänsterställd identitetsdel ovanför webbplatsnamnet. Meny och sociala länkar ligger bredvid på dator och under på mobil. Sidindelningens föregående/nästa-länkar saknar knappram och får diskret understrykning vid hover.

Uppdatera även webbplatsens kopia via **Site Settings → Update to v.1.4.0.0 → Save settings** efter att ZIP installerats i temabiblioteket.

## Nytt i 1.3

Webbplatsnamnet bredvid logotypen har samma textstorlek som menyn, med 8 px mellanrum (7 px på mobil). Dölj namnet via Utseende → Visa webbplatsnamnet bredvid logotypen. Utan logotyp finns namnet kvar som reserv. Sidhuvudets färg följer valt ljust/mörkt/systemläge även över hero-bilderna.

Artiklars feature image visas som fullbreddshero bakom sidhuvudet. Detta kan stängas av under Post options, globalt eller för en individuell artikel. Föregående/nästa-artiklar visar små feature image-miniatyrer när bilder finns. Tagglänkarna har inga ramar. Sidfoten använder en stabil layout med texten över meny och sociala länkar; längre text och radbrytningar stöds.

**Redigerbara standardval i Publii:**

- **Author options:** profilbild och beskrivning på författarsidan.
- **Post options:** hero, författare, datum, uppdateringsdatum, taggar, föregående/nästa, relaterade artiklar och kommentarer.
- **Page options:** sidrubrik och feature image. Statiska sidor får fortsatt ingen bloggmetadata.
- **Tag options:** beskrivning på taggsidan.
- **Gränssnittstexter:** egen text för alla fasta etiketter. Lämna tomt för att använda språkfilen. Dessa fält har företräde över språkfilen. Publiis egen **Translations**-flik visar hjälp; den innehåller ingen inbyggd redigerare. Språkfiler eller Language File Editor fungerar fortfarande.

Standardvalen kan överlagras för en enskild artikel, sida, författare eller tagg genom Publiis Other options. Artikelval som tidigare låg under Innehåll har flyttats till Post options; kontrollera dina val efter uppdateringen. Befintliga av/på-fälts fälttyp har rättats till Publiis dokumenterade `checkbox`.

**Uppdatera i två steg:** installera ZIP i temabiblioteket, öppna sedan webbplatsens Site Settings, välj Update to v.1.3.0.0 och spara. Att endast uppdatera biblioteket ändrar inte webbplatsens temakopia.

## Nytt i 1.2

Hero-bilden går över hela webbläsarens bredd och bakom det färglägesanpassade, genomskinliga sidhuvudet. Webbplatsnamnet visas alltid till höger om eventuell logotyp. Under Custom settings → Utseende finns **Sidans maximala bredd (px)**, med standard 1200 och intervallet 640–1800. Den styr sidhuvud och innehåll; hero-bilden påverkas inte. På smalare skärmar fyller innehållet skärmen med sidmarginaler.

Artiklar och statiska sidor använder hela innehållsbredden. Rubriken följs av en samlad rad med skribentbild, namn och publiceringsdatum. Taggar ligger efter artikeltexten och eventuellt uppdateringsdatum, före artikelnavigationen.

## Nytt i 1.1

Listvyn har öppna artikelrader med en tunn linje under varje artikel, utan kortram, bakgrundsplatta eller rundade hörn. Kortvyn finns kvar som separat val. Webbplatsnamnet är större medan rubrikhierarki och avstånd är mer återhållna; brödtextens läsbarhet behålls.

Hero-bild på startsidan är valfri under Custom settings → Utseende. Ange även bildens alternativtext där. Hero-bilden visas på startsidan och dess paginerade blogglistning, kant till kant och bakom sidhuvudet. Bilden beskärs efter skärmens proportioner. Den är separat från artiklarnas feature images.

Skribentbild och namn visas på varje artikel i list- och kortvy samt relaterade artiklar. Lägg till profilbild under Publiis Authors. Saknas bild visas en neutral personikon. På själva artikelsidan styr det befintliga valet Visa författare hela skribentraden. Statiska sidor behåller sitt metadatafria utseende.

## Språk och datum

Engelska är standard i `glod/glod.lang.json`. För svenska:

1. Välj svenska (`sv`) som webbplatsspråk i Site settings.
2. Kopiera `translations/sv/glod.lang.json` till `<Sites location>/<din webbplats>/input/languages/glod.lang.json`. Skapa `languages` om den saknas. Håll filnamnet exakt så; filen ska **inte** heta `sv.json`.
   I det installerade temat finns samma svenska innehåll i `glod.sv.reference.json`; även den filen måste kopieras och döpas till `glod.lang.json` i webbplatsens `input/languages/`.
3. Generera webbplatsen på nytt. Byt även egen menytext, sidfot, innehåll, Publiis SEO-titelmallar och eventuella plugintexter till svenska.

Publii väljer inte automatiskt språkfil utifrån HTML-språket. Den webbplatsspecifika språkfilen överlagrar temats engelska fil. Language File Editor kan redigera samma överlagring. Den ligger utanför temakatalogen och bevaras vid temauppdateringar; säkerhetskopiera ändå webbplatsens input-katalog före uppdateringar. För engelska igen: ta bort eller flytta överlagringen och ändra webbplatsspråk.

För ett tredje språk: kopiera engelska språkfilen, översätt värdena och behåll alla nycklar/nästningar. Installera den som samma `input/languages/glod.lang.json` på den aktuella webbplatsen och välj dess språk i Site settings. Detta gäller gränssnittet, inte automatisk innehållsöversättning eller parallella språkwebbplatser.

Datum använder Publiis `date`-helper och webbplatsspråk. Inställningen Datumformat har standardvärdet `LL` (lokaliserat fullständigt datum). Den kan ändras till ett Moment-format, exempelvis `YYYY-MM-DD`. Publiis grundinställningar återanvänds för logotyp, antal artiklar, utdrag och webbplatsspråk; ingen ytterligare språk- eller artikelantalsinställning införs.

## Utseende och tillgänglighet

Den runda ikonknappen växlar mellan system → ljust → mörkt → system. Ikonen och knappens tillgängliga namn visar aktuellt val. Besökarens val sparas i localStorage när det går. Systemläget följer systemändringar genom CSS. Ett litet lokalt skript före stilmallarna läser det sparade valet. Utan JavaScript gäller webbplatsens standard och menyn är synlig. Ingen modal meny används och ingen fokusfälla behövs. Escape stänger en öppen undermeny, därefter mobilmenyn, och återför fokus.

Grundlogotypen används som ljus variant och reserv i mörkt läge. Den mörka varianten används när en grundlogotyp också finns. Utan grundlogotyp visas webbplatsnamnet. Logotypens storlek begränsas med CSS. Grundbildens dimensioner kommer från Publii. Inställningen Logotypens bredd (px) styr båda varianterna, från 64 till 360 px, med anpassning till mobilskärmen. Sidhuvudet med logotyp och meny stannar överst vid skrollning och får en lätt genomskinlig, suddad bakgrund.

Standardfärgerna har kontrollerats numeriskt för textkontrast. Egna accentfärger måste ha minst 4,5:1 mot bakgrunden och kortytan. Fokus är en tydlig accentfärgad kontur. Temat följer reduced-motion och har inga externa fontanrop. Artikeltexten följer den valbara sidbredden. Tabeller och kodblock rullar lokalt även utan JavaScript. Gör en innehållsbaserad WCAG-granskning före publicering; tematest är inte en certifiering av allt innehåll eller plugins.

## Plugins

Se `docs/KOMPATIBILITET.md` för versioner, testnivåer och begränsningar.

- **Static Search:** aktivera pluginet. Temat skriver endast ut `@customSearchInput` när Publii levererar innehåll. Det finns ingen fristående falsk sökknapp. Pluginets modal visar resultaten; ingen `search.hbs` behövs för denna integration. `createSearchPage` är false, `createContentStructure`, `customSearch` och `searchPage` är true enligt pluginets dokumentation. Googles separata söksidemall ingår inte.
- **Reading Time:** ange innehållsselektor `.g-prose`, målselektor `.g-article-heading`, placering append, endast artiklar. Temat räknar inte lästid självt.
- **Collapsible TOC:** rikta innehålls-/placeringsselektorer mot `.g-prose` enligt pluginets alternativ. Kontrollera rubriknivåer och placering i förhandsvisningen.
- **Syntax Highlighter:** välj språk och färgtema i pluginet. Temat formger kodblockets behållare men sätter inga tokenfärger och laddar ingen egen syntaxmotor. Pluginets färgtema kan behöva väljas för läsbarhet i båda lägena.
- **Core/Simple Lightbox Gallery:** använd Publiis galleri. Temat laddar ingen egen lightbox. Pluginets etiketter översätts i plugininställningarna.
- **Kommentarer:** kompatibla plugins injicerar `@commentsCustomCode`. Temats Visa plugin-kommentarer gäller artiklar; Pages har ingen kommentarsplats. Disqus kräver egen shortname för nätverkstjänsten.
- **Analys och Advanced Head Tag Manager:** ordinarie Publii head/footer och egna kodplatser bevaras. Inga analysanrop ingår. Undvik att lägga till canonical eller JSON-LD som duplicerar Publiis befintliga metadata.

RSS visas bara om temats RSS-val och Publiis RSS-generering är aktiverade och renderaren erbjuder flödeslänkar. Publiis relativa URL-läge genererar inga flöden. Sitemap och robots styrs av Publii. Servern måste konfigureras att använda den genererade `404.html` för okända adresser.

## Källkod, utveckling och paketering

`glod/` är den installerbara temakällan. `translations/` innehåller den svenska överlagringen. `scripts/` och `tests/` är utvecklingsverktyg, `docs/` innehåller rapport och förhandsbilder. Inga byggsteg krävs för installation.

Bootstrap **5.3.8** används lokalt genom den officiella distributionens `bootstrap-grid.min.css`. Bara Bootstrap-rutnätet ingår: inga komponentstilar, Reboot, Bootstrap-JavaScript eller Popper. Inga konkreta Publii-kompatibilitetsproblem påträffades för denna användning. Bootstraps MIT-licens finns intill filen. Temats egen CSS och JS levereras direkt som källkod och färdiga resurser. `main.css` är Publiis ingång; Publii skapar `style.css`, som HTML-mallarna länkar till och som även innehåller dess CSS-överlagringar.

Efter ändringar:

```sh
python3 scripts/package.py
```

Det verifierar JSON, språknycklar, obligatoriska filer och miniatyrens 400×300-dimensioner, och bygger ZIP samt SHA-256. ZIP innehåller varken testdatabas, plugininstallationer, testbilder eller utvecklingsberoenden. Det finns även ett separat källkodspaket med dokumentation och språk.

### Reproducera renderings- och webbläsartester

Testverktygen är avsedda för utvecklare. De skriver enbart till `tests/generated/`, med syntetiskt innehåll, och ändrar inga befintliga Publii-webbplatser. De anropar renderaren från den installerade appen, inte en egen imitation. Kör från projektroten på macOS:

```sh
ELECTRON_RUN_AS_NODE=1 /Applications/Publii.app/Contents/MacOS/Publii scripts/render-fixture.cjs list-en
ELECTRON_RUN_AS_NODE=1 /Applications/Publii.app/Contents/MacOS/Publii scripts/render-fixture.cjs grid-sv-dark
ELECTRON_RUN_AS_NODE=1 /Applications/Publii.app/Contents/MacOS/Publii scripts/render-fixture.cjs grid-en-relative-index
ELECTRON_RUN_AS_NODE=1 /Applications/Publii.app/Contents/MacOS/Publii scripts/render-fixture.cjs list-en-empty
ELECTRON_RUN_AS_NODE=1 /Applications/Publii.app/Contents/MacOS/Publii scripts/render-fixture.cjs list-en-plugins
ELECTRON_RUN_AS_NODE=1 /Applications/Publii.app/Contents/MacOS/Publii scripts/render-fixture.cjs list-en-settings
ELECTRON_RUN_AS_NODE=1 /Applications/Publii.app/Contents/MacOS/Publii scripts/render-fixture.cjs list-en-footer
ELECTRON_RUN_AS_NODE=1 /Applications/Publii.app/Contents/MacOS/Publii scripts/render-fixture.cjs list-en-footer-off
ELECTRON_RUN_AS_NODE=1 /Applications/Publii.app/Contents/MacOS/Publii scripts/render-fixture.cjs list-en-social-only
ELECTRON_RUN_AS_NODE=1 /Applications/Publii.app/Contents/MacOS/Publii scripts/render-fixture.cjs list-en-logo
node scripts/serve-preview.cjs
```

Pluginvarianten kräver de lokalt installerade plugins som anges i rapporten. Variabeln `PUBLII_PLUGINS` kan ange en annan pluginmapp. `PUBLII_ASAR` kan ange annan app.asar. Testbildernas responsiva rastervarianter skapas med appens Sharp; renderaren producerar därefter riktiga srcset/sizes. Publiis redigerares bildimport/resizing testas inte av denna fixture.

I en annan terminal: installera Playwright i en separat utvecklingsmiljö (`npm install --no-save playwright` och `npx playwright install chromium`) och kör `node tests/browser.cjs`. Alternativt kan `NODE_DEPENDENCIES` ange befintlig node_modules och `CHROMIUM_PATH` ange webbläsarbinären. Testet använder port 4173 och skriver `tests/browser-results.json` och förhandsbilder till `docs/`.

## Dokumentationsunderlag

Kontrollerat 28 oktober 2026, tillsammans med den installerade Publii 0.48.1-källan för verkliga kontextobjekt och generering:

- [Utvecklardokumentation](https://getpublii.com/dev/), [temastruktur](https://getpublii.com/dev/theme-structure/), [config.json](https://getpublii.com/dev/theme-configjson-file/), [inställnings-API](https://getpublii.com/dev/theme-settings-api/).
- [Theme settings](https://getpublii.com/docs/theme-settings.html), [språköverlagringar](https://getpublii.com/docs/translate-publii-theme-to-another-language.html), [Pages](https://getpublii.com/dev/how-to-add-pages-support-to-your-theme/).
- [Officiella plugins](https://marketplace.getpublii.com/plugins/), [Static Search integration](https://getpublii.com/docs/static-search.html), [Bootstrap 5.3.8](https://getbootstrap.com/docs/5.3/getting-started/download/), [aktuell Publii-version](https://getpublii.com/download/).

Hero-bild utan skuggning: välj **Theme → Custom settings → Appearance → Show hero image without dark overlay**. Av som standard.

**Tagline below the hero title** är en visuell texteditor med stöd för formatering och länkar.

Artikelrubrik på bild: **Appearance → Show article title on the featured image**. Skuggning styrs separat med **Darken featured image behind article title**. Utan bild visas rubriken på sin vanliga plats.

Alla utseendeval finns under **Appearance**, sorterade i ordningen allmänt, logotyp, startsidans hero, artiklar och Pages. Pages har separata val för rubrik på bild och skuggning. Sidans egna val att dölja titel eller feature-bild gäller fortfarande.

Tidningsvy: **Appearance → Large latest article in grid view**. Välj Grid och minst **4 posts per page** för en stor artikel ovanför tre mindre på stora skärmar. Gäller första bloggsidan, inte arkiv eller senare listningssidor. Publiis sorteringsordning avgör första artikeln.

**Large featured articles in grid view** visar alla artiklar markerade **Mark as featured** stort ovanför första bloggsidan, även äldre artiklar. De upprepas inte i den vanliga listan. Med båda storleksvalen på prioriteras utvalda artiklar; utan utvalda används senaste artikeln. Stäng av featured-valet för att återgå till vanlig datumordning.

Från 1.14.0 visas alla synliga **Mark as featured**-artiklar automatiskt stort överst på första bloggsidan i både Grid och List. Det tidigare featured-valet behövs inte. **Large latest article** förstorar dessutom den första vanliga artikeln under dem. Utvalda artiklar upprepas inte bland vanliga artiklar. **Theme → Post options → Show updated date below the article title** visar uppdateringsdatum bredvid Published när artikeln har ändrats. Inställningen kan ändras per artikel.

## Återanvändbara layoutmallar från 1.14.0

Efter temauppdateringen väljs mall i artikelns/sidans inställningspanel under **Other options → Post template / Page template**. Default behåller tidigare layout. Mallarna sparas i temat och följer med kommande versioner. De styr layouten; innehållet skrivs fortfarande i Publiis editor.

Posts:
- **Reading — narrow text**: läsbredd upp till 760 px, hero behåller full bredd.
- **Full width**: innehållet använder webbläsarens bredd med sidmarginaler.
- **Article with sidebar**: relaterade artiklar i en sidospalt, med föregående/nästa som reserv när relaterade saknas. Respekterar visningsvalen för relaterat och navigation. På mobil hamnar spalten under artikeln.

Pages:
- **Reading — narrow text** och **Full width** motsvarar artikelmallarnas bredder.
- **Landing page**: större inledande stycke och tydligare sektioner; använder sidans feature-bild och titelval. Kan väljas som statisk startsida i Site Settings.
- **Contact page**: sidans innehåll plus kontaktuppgifterna från temats Footer-fält. Om inga kontaktuppgifter fyllts i visas endast sidans innehåll. Mallen inkluderar inget kontaktformulär.

## Kontaktformulär med PHP från 1.22.2

1. Välj **Contact form (PHP)** under sidans **Other options → Page template**.
2. Ange mottagaradressen i **Theme → Custom settings → Content → Contact form recipient email**.
3. Om webbhotellet kräver en viss avsändaradress, ange den i **Contact form sender email**. Använd en adress på en domän som webbhotellet tillåter.
4. Synkronisera webbplatsen till PHP-webbhotellet. Publii exporterar assets/php/contact.php och genererar assets/dynamic/contact-settings.php från temainställningarna.
5. Skicka ett provmeddelande på den publicerade sidan och kontrollera inkorg och skräppost.

Formuläret fungerar på webbhotellet där PHP och mail() är aktiverade. Publiis lokala statiska förhandsvisning visar layouten men kör inte PHP. Framgångsmeddelandet betyder att webbhotellets mejlsystem har accepterat meddelandet. Inskick begränsas till ett per minut och IP-adress.

## Newspaper layout from 1.22.2

Select **Appearance → Post listing layout → Newspaper**. Consecutive articles with the same Publii main tag share a panel headed by that tag. Untagged articles remain separate. Publication order is preserved, and groups are formed within each listing page. Featured articles and the optional large latest article remain standalone. This layout also applies to tag and author archives.

Newspaper uses **Grid card format** for the articles inside each group. On large screens, panels are packed independently so the next group follows the shorter panel. The standalone latest article keeps its large layout and follows the chosen format's content visibility. JavaScript updates panel placement after images, fonts and screen sizes change.

Newspaper compact formats align grouped and standalone panels to shared height modules on larger screens. A group containing two articles matches the height of two separate modules plus their gap. Asymmetric alternates wide panels with tall narrow panels. Mobile uses content-height cards in one column.

## Latest article hero from 1.22.2

Enable **Appearance → Use latest article as homepage hero** to override the manual hero fields. On the first blog page, the newest visible article available in the regular and featured lists supplies the featured image, linked title and excerpt. It replaces the large latest card and is removed from that page's other lists. Without a featured image, it becomes a text-only hero. Later listing pages show no automatic hero.
