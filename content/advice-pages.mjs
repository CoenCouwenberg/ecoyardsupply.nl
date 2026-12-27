import { newsPages } from "./news-pages.mjs";
import { clusterAdvicePages } from "./cluster-advice-pages.mjs";

export const advicePages = [
  ...newsPages,
  {
    slug: "gazon-bemesten-schema",
    title: "Gazon bemesten met een jaarschema",
    seoTitle: "Gazon bemesten | Schema per maand en dosering",
    description: "Plan je gazonbemesting per seizoen. Bekijk de Dungking-dosering voor 30, 60 en 100 m² en houd bij wanneer en hoeveel je hebt gestrooid.",
    datePublished: "2026-12-27",
    eyebrow: "Jaarkalender",
    intro: "Plan een eerste controle in het voorjaar, een tweede in juni of juli en een laatste in het najaar. Strooi alleen als het gras groeit, de bodem voldoende vochtig is en de gekozen mest bij dat moment past.",
    summary: "Voor 60 m² reken je met 4 kg Dungking Gazonmest per onderhoudsbeurt of 6 kg Border- en Najaarsmest bij een najaarsbeurt. Noteer de werkelijke gift onderaan het schema.",
    photo: {"product": "startersmest", "label": "Overzicht", "caption": "Dungking Startersmest voor de vroege voorjaarsstart."},
    body: `
<h2>Welke gazonmest gebruik je in welke maand?</h2>
<p>Lees elke rij als een moment om je gazon te beoordelen. De twee voorjaarsperioden overlappen. Kies de toepassing die bij je grasmat past en noteer meteen wat je doet.</p><div class="table-wrap"><table class="advice-table"><thead><tr><th scope="col">Periode</th><th scope="col">Wat controleer je?</th><th scope="col">Product en dosering per beurt</th></tr></thead>
<tbody><tr><td>Januari</td><td>Bekijk wat je vorig najaar hebt gebruikt.</td><td>Geen gift opgenomen in dit schema.</td></tr>
<tr><td>Februari – mei</td><td>Is een vroege start nodig en is de grond geschikt?</td><td>Dungking Startersmest · 1 kg per 15 m²</td></tr>
<tr><td>Maart – april</td><td>Groeit het gras en is onderhoud nodig? Controleer eerst de vorige gift.</td><td>Dungking Gazonmest · 1 kg per 15 m²</td></tr>
<tr><td>Juni – juli</td><td>Is aanvullende voeding nodig? Bij droogtestress wacht je.</td><td>Dungking Gazonmest · 1 kg per 15 m²</td></tr>
<tr><td>Augustus</td><td>Hoe herstelt de grasmat na de zomer?</td><td>Geen vaste gift met Dungking Gazonmest.</td></tr>
<tr><td>September – november</td><td>Is de grond vochtig en vrij van afgevallen blad?</td><td>Dungking Border- en Najaarsmest · 1 kg per 10 m² gazon</td></tr>
<tr><td>December</td><td>Controleer of je de laatste beurt hebt genoteerd.</td><td>Geen gazongift opgenomen.</td></tr></tbody></table></div>
<p>Bekijk ook het productblad van <a href="/producten/gazonmest">Dungking Gazonmest</a>. Bekijk bij twijfel <a href="/advies/gazon-bemesten">wanneer je gras kunt bemesten</a> of controleer <a href="/advies/gazon-bemesten-bij-droogte">wat je doet bij aanhoudende droogte</a>.</p>
<h2>Hoeveel weeg je af voor jouw gazon?</h2><div class="table-wrap"><table class="advice-table"><thead><tr><th scope="col">Gazon</th><th scope="col">Gazonmest per onderhoudsbeurt</th><th scope="col">Border- en Najaarsmest per najaarsbeurt</th></tr></thead>
<tbody><tr><td>30 m²</td><td>2 kg</td><td>3 kg</td></tr>
<tr><td>60 m²</td><td>4 kg</td><td>6 kg</td></tr>
<tr><td>100 m²</td><td>Circa 6,67 kg</td><td>10 kg</td></tr></tbody></table></div><aside class="note-card"><b>Gazon van 60 m²</b> · Kies je in juni voor Gazonmest, dan weeg je 4 kg af. De 6 kg in de laatste kolom hoort bij een andere meststof en een andere periode. Zet alleen de uitgevoerde beurt in je overzicht.</aside>
<p>Heeft je grasmat een andere maat? Gebruik de <a href="/advies/hoeveel-gazonmest-per-m2">rekentabel voor gazonmest per m²</a>. Controleer altijd de actuele verpakking.</p>
<h2>Wat heb je dit jaar al gestrooid?</h2>
<p>Print dit overzicht of neem het over in je telefoon. Stel je een beurt uit, schrijf dan de reden op en laat de hoeveelheid leeg. Zo zie je later of je alleen hebt gekeken of ook hebt gestrooid.</p><div class="table-wrap"><table class="advice-table"><thead><tr><th scope="col">Controle</th><th scope="col">Datum</th><th scope="col">Product en hoeveelheid</th><th scope="col">Groei en bodem</th></tr></thead>
<tbody><tr><td>Voorjaar</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>Zomer</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>Najaar</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr></tbody></table></div>
    `,
    faq: [["Wat doe ik als mijn gazon uit losse stukken bestaat?", "Meet elk deel apart. Weeg de hoeveelheid per deel af, zodat je bij het laatste stuk niet hoeft te schatten hoeveel er nog in de emmer zit."], ["Moet ik twee beurten noteren als ik kruislings strooi?", "Nee. Je verdeelt dezelfde afgewogen hoeveelheid over twee richtingen. Noteer één beurt met de totale hoeveelheid."], ["Geldt dit schema ook voor net gelegde graszoden?", "Dit overzicht gaat over onderhoud van bestaand gras. Kijk bij nieuwe zoden eerst naar de bodemvoorbereiding en de voeding die bij de aanleg al is gegeven."], ["Kan ik het schema gebruiken voor een ander merk?", "Neem de controlemomenten als geheugensteun. Vul de perioden en hoeveelheden in aan de hand van de verpakking van je eigen product."]],
    related: ["gazon-bemesten", "gazon-bemesten-voorjaar", "gazon-bemesten-najaar"],
    sourceNote: "<p>De perioden en hoeveelheden komen uit de productbladen van <a href=\"/public/assets/pdfs/dungking-startersmest.pdf\">Startersmest</a> en <a href=\"/public/assets/pdfs/dungking-gazonmest.pdf\">Gazonmest</a>.</p>",
    product: {"href": "/producten/startersmest", "label": "Bekijk Dungking Startersmest", "note": "Dungking Startersmest voor de vroege voorjaarsstart."},
  },
  {
    slug: "onderhoudsschema-tuin",
    title: "Onderhoudsschema voor gazon, hagen en borders",
    seoTitle: "Onderhoudsschema voor gazon, hagen en borders",
    description: "Plan het onderhoud van je tuin. Bekijk per seizoen wat je controleert bij gras, hagen en borders en hoe je de juiste hoeveelheid mest bepaalt.",
    datePublished: "2026-12-27",
    eyebrow: "Tuinonderhoud",
    intro: "Plan voor je tuin een onderhoudsronde in het voorjaar, in de zomer en in het najaar. Loop bij elke ronde eerst over het gazon, controleer daarna de grond onder de haag en kijk tot slot welke planten in de border goed groeien en welke achterblijven.",
    summary: "Meet een gazon en een border in vierkante meters. Noteer voor een nieuwe haag ook de lengte in strekkende meters. Zo houd je de doseringen uit elkaar.",
    photo: {"product": "bordermest", "label": "Overzicht", "caption": "Dungking Border- en Najaarsmest heeft voor borders en gazons verschillende toepassingsperioden."},
    body: `
<h2>Wat controleer je bij elke onderhoudsronde?</h2><div class="table-wrap"><table class="advice-table"><thead><tr><th scope="col">Wanneer?</th><th scope="col">Gazon</th><th scope="col">Haag</th><th scope="col">Border</th></tr></thead>
<tbody><tr><td>Voorjaar</td><td>Kijk of het gras alweer groeit en waar water blijft staan.</td><td>Controleer de plantstrook. Maak onderscheid tussen een pas geplante en een gevestigde haag.</td><td>Markeer nieuwe aanplant en meet de bestaande border apart.</td></tr>
<tr><td>Juni en juli</td><td>Vergelijk de groei op zonnige en beschaduwde plekken. Kijk terug naar de voorjaarsgift.</td><td>Voel onder het blad of regen de grond heeft bereikt.</td><td>Controleer de bodem tussen de planten voordat je bijmest.</td></tr>
<tr><td>Augustus</td><td>Bekijk welke plekken na droogte herstellen.</td><td>Controleer de grond langs de hele haag, ook bij de uiteinden.</td><td>Noteer welke planten slap blijven staan en controleer daar het vocht.</td></tr>
<tr><td>Najaar</td><td>Haal blad van de grasmat en beoordeel de bodem.</td><td>Controleer bij nieuwe planten het vocht rond de kluit.</td><td>Kijk per plantgroep of een najaarsgift past.</td></tr></tbody></table></div>
<h2>Waarom de grond onder de haag apart controleren?</h2>
<p>Een nat gazon vertelt je weinig over de grond direct onder de haag. Schuif het blad opzij en voel op verschillende plekken in de plantstrook. Is de grond daar droog terwijl het gras ernaast vochtig is? Beoordeel eerst de watervoorziening voordat je extra voeding geeft.</p>
<p>Bij een <a href="/advies/beukenhaag-bemesten">beukenhaag</a> maakt ook de leeftijd verschil. De richtlijn voor het planten van een haag kun je niet ieder voorjaar opnieuw gebruiken voor een bestaande haag.</p>
<h2>Hoe reken je voor gras, haag en border?</h2><aside class="note-card">Neem als rekenvoorbeeld 10 strekkende meter nieuwe haag en 30 m² bestaand gazon. Bij aanplant vermeldt Dungking Aanplantmest 5 kg voor die 10 meter. Voor een passende onderhoudsbeurt met Dungking Gazonmest kom je bij 30 m² op 2 kg. Houd de hoeveelheden apart, ook als je beide klussen op dezelfde dag doet.</aside>
<p>Meet voor een bestaande border alleen het te behandelen oppervlak. Het productblad van <a href="/producten/bordermest">Dungking Border- en Najaarsmest</a> noemt voor borders 1 kg per 15 m² in maart en april of juni en juli. Voor september tot en met december is dat 1 kg per 10 m². Controleer per keer of voeding nodig is. Lees ook <a href="/advies/borders-bemesten">hoe je een bestaande of nieuwe border bemest</a>.</p>
<h2>Hoe maak je van dit schema je eigen tuinplan?</h2>
<p>Teken de tuin met de grasmat, de haag en de borders. Schrijf bij elk deel de maat, de datum van de vorige gift en wat je opvalt. Markeer plekken waar na een bui water blijft staan. Zo kun je bij een volgende ronde precies daar beginnen. Bekijk voor de productkeuze het overzicht <a href="/advies/tuin-bemesten">tuin bemesten</a>.</p>
    `,
    faq: [["Kan ik in december nog dezelfde mest op het gazon strooien als in de border?", "Voor de border loopt de genoemde periode tot en met december. Voor het gazon eindigt de aangegeven najaarsperiode in november."], ["Hoe plan ik de snoei van een gemengde haag?", "Noteer eerst welke soorten erin staan. Met alleen de lengte van de haag en de bemestingskalender kun je geen betrouwbare snoeidatum kiezen."], ["Wat geef ik door als ik advies wil over een slecht groeiende plek?", "Stuur een overzichtsfoto en een detail van de plek. Vermeld om welke planten het gaat, hoe vochtig de bodem is en wat je de laatste keer hebt gebruikt."]],
    related: ["tuin-bemesten", "beukenhaag-bemesten", "borders-bemesten"],
    sourceNote: "<p>Voor het rekenvoorbeeld zijn de richtlijnen voor <a href=\"/producten/aanplantmest\">Aanplantmest</a> en <a href=\"/producten/gazonmest\">Gazonmest</a> gebruikt.</p>",
    product: {"href": "/producten/bordermest", "label": "Bekijk Dungking Border- en Najaarsmest", "note": "Dungking Border- en Najaarsmest heeft voor borders en gazons verschillende toepassingsperioden."},
  },
  {
    slug: "biologische-mest",
    title: "Biologische mest kiezen: wat vertelt het etiket?",
    seoTitle: "Biologische mest kiezen | Wat staat er op het etiket?",
    description: "Zoek je biologische mest? Lees welke informatie je op de verpakking controleert en wat insectenmest, NPK en de productnaam je vertellen.",
    datePublished: "2026-12-27",
    eyebrow: "Meststoffen vergelijken",
    intro: "Zoek je biologische mest, controleer dan welke biologische toepassing de fabrikant voor het exacte product kan onderbouwen. Alleen de vermelding ‘organisch’ of ‘met insectenmest’ op de zak geeft daarover geen uitsluitsel.",
    summary: "Vraag naar het actuele productblad van de exacte variant. Een grondstofpercentage vertelt iets anders dan een NPK-waarde. Geen van beide bewijst een biologische certificering.",
    photo: {"product": "aanplantmest", "label": "Emmer", "caption": "Controleer de volledige naam van de meststof voordat je het productblad erbij pakt."},
    body: `
<h2>Wat bedoel je met biologische mest?</h2>
<p>Wil je weten waar de grondstoffen vandaan komen? Kijk dan bij de samenstelling. Wil je dat een meststof aan een specifieke biologische eis voldoet? Schrijf die eis op en vraag de leverancier waar je de bevestiging voor precies deze meststof kunt vinden.</p>
<p>Dat onderscheid helpt ook als je voor iemand anders inkoopt. Een klant die vraagt om mest met organische grondstoffen kan een andere keuze maken dan een opdrachtgever die bewijs voor een bepaalde toepassing verlangt. Lees meer over de <a href="/advies/organische-mest">betekenis van organische mest</a>.</p>
<h2>Waar kijk je op de verpakking?</h2><div class="table-wrap"><table class="advice-table compact-table"><thead><tr><th scope="col">Gegeven</th><th scope="col">Wat kun je ermee?</th></tr></thead>
<tbody><tr><td>Productnaam en variant</td><td>Vergelijk de naam op de zak met die op het productblad. Binnen één merk kunnen de samenstellingen verschillen.</td></tr>
<tr><td>Grondstoffen</td><td>Kijk welke bestanddelen de fabrikant noemt en of een percentage op één bestanddeel slaat.</td></tr>
<tr><td>NPK</td><td>Vergelijk stikstof, fosfor en kalium. De cijfers zeggen op zichzelf niets over biologische certificering.</td></tr>
<tr><td>Onderbouwing</td><td>Controleer voor welk product en welke toepassing de verklaring geldt. Vraag bij twijfel om de actuele versie.</td></tr></tbody></table></div>
<h2>Is mest met insectenmest automatisch biologisch?</h2>
<p>Nee. Neem <a href="/producten/aanplantmest">Dungking Aanplantmest</a>. Het productblad vermeldt ten minste 80% insectenmest. Daarmee weet je iets over de samenstelling van deze bodemverbeteraar. Je kunt uit dat percentage niet afleiden dat de aanplantmest biologisch gecertificeerd is.</p>
<p>Kijk je vervolgens naar <a href="/producten/gazonmest">Dungking Gazonmest</a>, dan kom je de aanduiding NPK 9-3-6 + 4MgO tegen. Dat is informatie over de voedingsstoffen in de gazonmest. Het percentage insectenmest van de aanplantmest kun je niet overnemen voor dit product.</p>
<h2>Welke vraag stel je vóór aankoop?</h2><aside class="note-card">‘Ik wil deze meststof gebruiken voor mijn gazon. Op de verpakking staat dat er insectenmest in zit. Kun je me op het actuele productblad aanwijzen welke biologische toepassing voor deze exacte variant is bevestigd?’</aside>
<p>Stuur een foto van de voorkant én van de samenstelling op de achterkant mee. Als je weet dat het product past bij je doel, bereken je de gift aan de hand van de verpakking. Voor gras kun je de <a href="/advies/hoeveel-gazonmest-per-m2">hoeveelheid gazonmest per m²</a> narekenen.</p>
    `,
    faq: [["Geldt de informatie op een zak ook voor een emmer van hetzelfde merk?", "Vergelijk de volledige productnaam, samenstelling en gebruiksaanwijzing. Alleen de merknaam is onvoldoende om vast te stellen dat het om dezelfde meststof gaat."], ["Kan ik aan de kleur van de korrels zien of mest biologisch is?", "Nee. Een detailfoto laat de vorm en kleur zien. Voor de herkomst en onderbouwing heb je de productinformatie nodig."], ["Welke gegevens bewaar ik als de zak leeg is?", "Bewaar het originele etiket met de productnaam, partijgegevens en dosering. Houd het bijbehorende productblad erbij, zodat je de informatie later kunt terugvinden."]],
    related: ["organische-mest", "insectenmest", "organische-gazonmest-of-kunstmest"],
    sourceNote: "<p>Vergelijk de productbladen van <a href=\"/public/assets/pdfs/dungking-aanplantmest.pdf\">Aanplantmest</a> en <a href=\"/public/assets/pdfs/dungking-gazonmest.pdf\">Gazonmest</a> voor de samenstelling van beide producten.</p>",
    product: {"href": "/producten/aanplantmest", "label": "Bekijk Dungking Aanplantmest", "note": "Controleer de volledige naam van de meststof voordat je het productblad erbij pakt."},
  },
  ...clusterAdvicePages,
  {
    slug: "wanneer-graszaad-zaaien",
    title: "Wanneer graszaad zaaien? Temperatuur, seizoen en nazorg",
    seoTitle: "Wanneer graszaad zaaien? KingSeed-advies | Eco Yard Supply",
    description: "Wanneer kun je KingSeed graszaad zaaien? Lees over de zaaiperiode april tot en met oktober, minimaal 10 °C bodemtemperatuur en verzorging na het zaaien.",
    eyebrow: "Graszaad en zaaimoment",
    intro: "Het juiste zaaimoment hangt niet alleen van de maand af. Voor KingSeed Allround noemt het productblad april tot en met oktober én een minimale bodemtemperatuur van 10 °C. Kijk daarnaast of je de grond in de eerste weken vochtig kunt houden.",
    summary: "Zaai KingSeed Allround van april tot en met oktober bij een bodemtemperatuur van minimaal 10 °C, op goed losgemaakte grond. Houd de grond de eerste weken vochtig. Voor een nieuw gazon geldt 25 g/m²; voor doorzaaien 10 g/m².",
    dateModified: "2026-12-27",
    body: `
<h2 id="periode">Van april tot en met oktober: controleer ook de bodem</h2>
<p>De periode op het productblad is een startpunt. Een warme middag zegt nog niet dat de grond voldoende is opgewarmd. Controleer de bodemtemperatuur op de plek waar je wilt zaaien. Bij minder dan 10 °C voldoet de plantplaats niet aan de voor KingSeed genoemde gebruiksvoorwaarde.</p>
<p>Voorjaar en vroege herfst zijn vaak geschikte momenten om een gazon te zaaien, omdat warmte en vocht dan makkelijker samengaan. Bij langdurige droogte of aanhoudend natte grond is uitstellen verstandiger. Kijk dus naar je eigen tuin en de weersverwachting, niet alleen naar een vaste kalenderdatum.</p>
<h2 id="voorbereiden">Bereid je zaaimoment voor</h2>
<ol class="steps-list"><li><strong>Beoordeel de plek.</strong> KingSeed Allround is volgens het productblad bedoeld voor zon en halfschaduw. Ga bij diepe schaduw eerst na welk mengsel en welke aanpak passen.</li><li><strong>Bereid de grond voor.</strong> Verwijder onkruid en stenen, maak de grond los en werk naar een vlak zaaibed. Zorg dat regenwater kan wegzakken.</li><li><strong>Meet de oppervlakte.</strong> Kies daarna de hoeveelheid voor nieuwe aanleg of doorzaaien. Dat zijn verschillende doseringen.</li><li><strong>Plan de nazorg.</strong> Zaai op een moment waarop je de eerste weken het bodemvocht kunt blijven controleren.</li></ol>
<h2 id="zaaien">Nieuw gazon of bestaand gazon doorzaaien?</h2>
<p>Bij nieuwe aanleg is de KingSeed-richtlijn 25 gram per vierkante meter. Voor doorzaaien van een bestaande grasmat is dat 10 gram per vierkante meter. Weeg de benodigde hoeveelheid af en verdeel gelijkmatig. Bekijk de <a href="/advies/hoeveel-graszaad-per-m2">rekentabel voor graszaad per m²</a> voor jouw oppervlak.</p>
<p>Werk je aan een bestaande grasmat? Volg het <a href="/advies/gazon-doorzaaien">stappenplan voor gazon doorzaaien</a> en beoordeel eerst de oorzaak van dunne plekken. Doorzaaien neemt een probleem met afwatering of intensieve betreding niet vanzelf weg.</p>
<h2 id="nazorg">Vocht, opkomst en de eerste maaibeurt</h2>
<p>Houd de grond volgens het KingSeed-productblad de eerste weken vochtig. Geef voorzichtig water zodat het zaad niet wegspoelt. Beperk belopen zolang het jonge gras zich nog moet vestigen.</p>
<p>Het productblad noemt zichtbaar resultaat binnen één tot twee weken. Zie dit als een indicatie bij passende omstandigheden: bodemtemperatuur, vocht en voorbereiding beïnvloeden de opkomst. Het is geen belofte dat het gazon dan al volledig dicht of belastbaar is.</p>
<p>Maai volgens het productblad zodra het gras 8 cm hoog is. Controleer ook of de jonge planten voldoende vaststaan en maai voorzichtig. Bespreek eventuele bemesting afzonderlijk; de zaaihoeveelheid is geen mestadvies.</p>
<p>Zie je na het zaaien weinig ontwikkeling? Controleer <a href="/advies/graszaad-komt-niet-op">waarom graszaad niet opkomt</a> voordat je meer zaad of voeding toevoegt.</p>
<h2 id="product">KingSeed Allround voor jouw gazon</h2>
<p>Bekijk <a href="/producten/kingseed">KingSeed Allround graszaad</a> voor de samenstelling, het bereik per verpakking en het downloadbare productblad. Eco Yard Supply denkt mee met hoveniers en tuinliefhebbers in Noord-Brabant. Vermeld bij je vraag het oppervlak, de hoeveelheid zon en of je een nieuw gazon maakt of doorzaait.</p>
<p>Zaai je met een restant van vorig jaar? Lees <a href="/advies/graszaad-bewaren">hoe lang je graszaad kunt bewaren</a>.</p>
    `,
    faq: [["Wanneer mag je KingSeed Allround zaaien?", "Het productblad noemt april tot en met oktober, op goed losgemaakte grond bij minimaal 10 °C bodemtemperatuur. Houd de grond de eerste weken vochtig."], ["Hoe snel komt KingSeed graszaad op?", "Het productblad noemt zichtbaar resultaat binnen één tot twee weken. De werkelijke opkomst hangt af van temperatuur, vocht en de voorbereiding van het zaaibed."], ["Wanneer maai je het nieuwe gras voor het eerst?", "Het KingSeed-productblad noemt een grashoogte van 8 cm. Controleer dat het jonge gras voldoende vaststaat en maai voorzichtig."]],
    related: ["hoeveel-graszaad-per-m2", "gazon-herstellen", "gazon-bemesten"],
    sourceNote: "<p>Zaaihoeveelheden, samenstelling, toepassingsperiode en gebruiksvoorwaarden komen uit het <a href=\"/public/assets/pdfs/kingseed-allround.pdf\">aangeleverde KingSeed Allround-productblad (PDF)</a>. De actuele verpakking blijft leidend. Rekenvoorbeelden zijn berekend met de daarin vermelde doseringen.</p><p>Algemene voorbereiding en nazorg: <a href=\"https://www.rhs.org.uk/lawns/lawns-from-seed\">RHS: een gazon zaaien</a>. De productspecifieke KingSeed-richtlijnen hierboven komen uit het aangeleverde productblad.</p>",
    datePublished: "2026-10-01",
    dateModified: "2026-10-25",
    product: {"href": "/producten/kingseed", "label": "Bekijk KingSeed Allround", "note": "Graszaad voor nieuwe aanleg en doorzaai, met productspecifieke dosering en downloadbaar productblad."},
  },
  {
    slug: "hoeveel-graszaad-per-m2",
    title: "Hoeveel graszaad per m²? Nieuwe aanleg en doorzaaien",
    seoTitle: "Hoeveel graszaad per m²? KingSeed rekentabel",
    description: "Bereken hoeveel KingSeed Allround graszaad je nodig hebt: 25 g/m² voor een nieuw gazon en 10 g/m² voor doorzaaien. Met rekentabel en voorbeelden.",
    eyebrow: "Graszaad berekenen",
    intro: "Voor een nieuw gazon gebruik je een andere hoeveelheid graszaad dan voor het doorzaaien van een bestaande grasmat. Met de KingSeed Allround-richtlijnen en een gemeten oppervlak bereken je vooraf hoeveel gram of kilo je nodig hebt.",
    summary: "Reken voor KingSeed Allround met 25 g/m² voor nieuwe aanleg en 10 g/m² voor doorzaaien. Vermenigvuldig je oppervlak met de gekozen dosering. Deel door 1.000 voor kilo’s. Een verpakking van 7,5 kg is volgens deze richtlijnen goed voor 300 m² nieuwe aanleg of 750 m² doorzaaien.",
    body: `
<h2 id="dosering">Hoeveel gram graszaad per vierkante meter?</h2>
<p>Het <a href="/producten/kingseed">KingSeed Allround-productblad</a> maakt onderscheid tussen een nieuw gazon en doorzaai. Neem deze hoeveelheden niet automatisch over voor een ander mengsel. De actuele verpakking van het gekozen graszaad blijft leidend.</p>
<div class="table-wrap"><table class="advice-table compact-table"><thead><tr><th>Oppervlak</th><th>Nieuw gazon<br>25 g/m²</th><th>Doorzaaien<br>10 g/m²</th></tr></thead><tbody><tr><td>20 m²</td><td>500 g</td><td>200 g</td></tr><tr><td>50 m²</td><td>1,25 kg</td><td>500 g</td></tr><tr><td>100 m²</td><td>2,5 kg</td><td>1 kg</td></tr><tr><td>200 m²</td><td>5 kg</td><td>2 kg</td></tr><tr><td>300 m²</td><td>7,5 kg</td><td>3 kg</td></tr><tr><td>750 m²</td><td>18,75 kg</td><td>7,5 kg</td></tr></tbody></table></div>
<h2 id="oppervlak">Meet alleen het oppervlak dat je zaait</h2>
<p>Een rechthoekig gazon van 8 bij 5 meter is 40 m². Splits een onregelmatige tuin op in eenvoudige vlakken en tel die op. Trek borders, bestrating en andere stukken die je niet zaait af. Meet bij plaatselijk herstel de te behandelen plekken in plaats van de hele tuin.</p>
<aside class="direct-answer"><p><strong>Benodigde kilo’s = oppervlak in m² × gram per m² ÷ 1.000</strong></p><p>Voor 40 m² nieuwe aanleg: 40 × 25 ÷ 1.000 = 1 kg KingSeed Allround. Voor 40 m² doorzaaien: 40 × 10 ÷ 1.000 = 0,4 kg, dus 400 gram.</p></aside>
<h2 id="verpakking">Wat betekent het bereik van 300 of 750 m²?</h2>
<p>De twee oppervlakken op het productblad horen bij dezelfde verpakking van 7,5 kg. Bij 25 g/m² reken je 7.500 ÷ 25 = 300 m². Bij 10 g/m² is dat 7.500 ÷ 10 = 750 m². Het verschil komt dus door de toepassing, niet door een andere verpakkingsinhoud.</p>
<p>Heb je bijvoorbeeld 400 m² nieuw gazon, dan is de berekende hoeveelheid 10 kg. Als je verpakkingen van 7,5 kg gebruikt, zijn dat twee verpakkingen met samen 15 kg. Verdeel de benodigde 10 kg over het gazon en strooi het restant niet extra uit om de verpakking leeg te maken.</p>
<h2 id="verdelen">Afwegen, verdelen en bewaren</h2>
<p>Weeg de totale hoeveelheid af voordat je begint. Verdeel grotere oppervlakken in vakken en reserveer per vak de bijbehorende hoeveelheid. Zo kun je controleren of je voldoende hebt voor het laatste deel van het gazon.</p>
<p>Het productblad noemt een houdbaarheid van twee jaar ongeopend en één jaar na openen, mits donker en droog bewaard. Controleer de verpakking voor de actuele houdbaarheid en bewaar een restant goed afgesloten op een passende plek.</p>
<h2 id="moment">Een goede berekening is pas het begin</h2>
<p>Zaai op een goed voorbereid oppervlak en zorg dat de grond de eerste weken vochtig blijft. Lees <a href="/advies/wanneer-graszaad-zaaien">wanneer je KingSeed graszaad kunt zaaien</a> voor temperatuur en nazorg. Bij terugkerende kale plekken helpt het advies over <a href="/advies/gazon-herstellen">gazonherstel</a> om eerst de oorzaak te bepalen.</p>
<p>Houd je zaad over? Lees hoe je <a href="/advies/graszaad-bewaren">KingSeed graszaad bewaart</a> en noteer de openingsdatum. Bespreek bij een aanvraag of het om nieuwe aanleg, volledig doorzaaien of plaatselijk herstel gaat.</p>
`,
    faq: [["Hoeveel KingSeed graszaad heb ik nodig voor 100 m²?", "Voor een nieuw gazon is dat 2,5 kg bij 25 g/m². Voor doorzaaien is dat 1 kg bij 10 g/m²."], ["Hoeveel m² kan ik zaaien met 7,5 kg?", "Met KingSeed Allround is 7,5 kg volgens het productblad voldoende voor 300 m² nieuwe aanleg of 750 m² doorzaaien."], ["Geldt dezelfde dosering voor elk graszaad?", "Nee. Mengsels kunnen andere doseringen hebben. Gebruik de hoeveelheid op het productblad of de actuele verpakking van jouw graszaad."]],
    related: ["wanneer-graszaad-zaaien", "gazon-herstellen", "mest-voor-graszoden"],
    sourceNote: "<p>Zaaihoeveelheden, samenstelling, toepassingsperiode en gebruiksvoorwaarden komen uit het <a href=\"/public/assets/pdfs/kingseed-allround.pdf\">aangeleverde KingSeed Allround-productblad (PDF)</a>. De actuele verpakking blijft leidend. Rekenvoorbeelden zijn berekend met de daarin vermelde doseringen.</p>",
    datePublished: "2026-10-01",
    dateModified: "2026-10-25",
    product: {"href": "/producten/kingseed", "label": "Bekijk KingSeed Allround", "note": "Graszaad voor nieuwe aanleg en doorzaai, met productspecifieke dosering en downloadbaar productblad."},
  },
{
  "slug": "aanplantgrond-of-tuinaarde",
  "title": "Aanplantgrond of tuinaarde: wat kies je bij aanplanten?",
  "seoTitle": "Aanplantgrond of tuinaarde? Het verschil | Eco Yard Supply",
  "description": "Lees het verschil tussen aanplantgrond, tuinaarde en aanplantmest. Bepaal welke productinformatie je nodig hebt voor jouw nieuwe beplanting.",
  "eyebrow": "Grond voor nieuwe aanplant",
  "intro": "Een plantgat vullen, een border ophogen en planten voeding geven zijn verschillende klussen. Daarom zijn aanplantgrond, tuinaarde en aanplantmest niet zomaar uitwisselbaar. Begin bij de toepassing en kijk daarna naar de informatie op de zak.",
  "summary": "Aanplantgrond is bedoeld voor de plantplaats bij nieuwe aanplant. Tuinaarde wordt vaak gebruikt om op te hogen of te egaliseren. Aanplantmest is een afzonderlijk product voor de wortelomgeving en bemesting. De precieze toepassing en verwerking volgen altijd uit het productvoorschrift.",
  body: `
<h2 id="verschil">Wat is het verschil tussen aanplantgrond en tuinaarde?</h2>
<p>De naam op de zak geeft richting, maar controleer ook de gebruiksaanwijzing. Zo beschrijft Pokon zijn tuinaarde als een product voor ophogen en egaliseren, en zijn aanplantgrond voor gebruik bij het planten. Dat onderscheid helpt om gericht te kiezen; het betekent niet dat alle merken dezelfde samenstelling hebben.</p>
<div class="table-wrap"><table class="advice-table compact-table"><thead><tr><th>Productsoort</th><th>Vraag bij de keuze</th><th>Controleer vooraf</th></tr></thead><tbody>
<tr><td>Aanplantgrond</td><td>Welke grond past bij mijn nieuwe beplanting?</td><td>Geschikte planten, verwerking en eventuele mengverhouding</td></tr>
<tr><td>Tuinaarde</td><td>Wil ik vooral ophogen of egaliseren?</td><td>Of rechtstreeks aanplanten is toegestaan en hoe je de grond verwerkt</td></tr>
<tr><td>Aanplantmest</td><td>Is een gerichte toevoeging bij de aanplant nodig?</td><td>Dosering en de voeding die al in het grondmengsel zit</td></tr>
</tbody></table></div>
<h2 id="vitalmix">Waar past Vitalmix in dit overzicht?</h2>
<p><a href="/producten/vitalmix">Vitalmix is hoogwaardige aanplantgrond in zakken van 50 liter</a>. De samenstelling bevat Baltisch veen middel, Horticompost, Hortivezel, tuinturf middel en Biovin, met bemesting 4-7-7 en aanplantmest. Bespreek met Eco Yard Supply of Vitalmix past bij jouw beplanting en bestaande grond.</p>
<p>Verwar Vitalmix niet met de afzonderlijke <a href="/producten/aanplantmest">Dungking Aanplantmest</a>. Een hoeveelheid grond in liters kun je niet vervangen door dezelfde hoeveelheid mest. Ook hoef je niet automatisch extra aanplantmest toe te voegen aan een grondmengsel waarin al bemesting zit.</p>
<h2 id="keuze">Drie vragen voor je grond kiest</h2>
<ol class="steps-list"><li><strong>Wat ga je doen?</strong> Noteer of je gaat aanplanten, een niveauverschil wilt opvullen of bestaande planten wilt bemesten.</li><li><strong>Welke planten en grond heb je?</strong> Geef de plantnamen door en beschrijf de huidige bodem. Vermeld ook of het om volle grond of een plantenbak gaat.</li><li><strong>Wat zegt het productvoorschrift?</strong> Controleer de geschikte toepassing, mengverhouding en aanwezige voeding voordat je een hoeveelheid bestelt.</li></ol>
<h2 id="hoeveelheid">Hoeveel grond heb je nodig?</h2>
<p>Meet eerst de ruimte die gevuld moet worden en houd rekening met de kluit en de grond die je opnieuw gebruikt. In <a href="/advies/hoeveel-aanplantgrond-nodig">hoeveel aanplantgrond heb je nodig?</a> lees je hoe je liters omrekent naar zakken van 50 liter. Het rekenvoorbeeld bepaalt alleen de hoeveelheid, niet de juiste mengverhouding.</p>
<p>Wil je juist een plantenpot of bak vullen? Lees de <a href="/advies/aanplantgrond-of-potgrond">vergelijking van aanplantgrond en potgrond</a>. Stuur bij een productvraag de plantnamen, afmetingen en een foto van de plantplaats mee.</p>
`,
  "faq": [
    [
      "Is aanplantgrond hetzelfde als aanplantmest?",
      "Nee. Aanplantgrond is een grondmengsel; aanplantmest is een afzonderlijke toevoeging met een eigen toepassing en dosering. Controleer welke voeding al in de grond zit."
    ],
    [
      "Is Vitalmix tuinaarde?",
      "Eco Yard Supply biedt Vitalmix aan als hoogwaardige aanplantgrond, in zakken van 50 liter. Kies de toepassing op basis van het productvoorschrift en advies voor jouw beplanting."
    ],
    [
      "Kan ik elke aanplantgrond in een pot gebruiken?",
      "Ga daar niet van uit. Controleer of het gekozen product geschikt is voor jouw plant en voor gebruik in potten of bakken."
    ]
  ],
  "related": [
    "hoeveel-aanplantgrond-nodig",
    "mest-bij-aanplanten",
    "tuingrond-verbeteren"
  ],
  "sourceNote": "<p>Algemene productkeuze: <a href=\"https://www.pokon.nl/producten/item/aanplantgrond-tuinplanten-bomen-hagen-bio-30l/\">Pokon over aanplantgrond</a> en <a href=\"https://www.pokon.nl/producten/item/tuinaarde-25l/\">Pokon over tuinaarde</a>. Deze bronnen beschrijven hun eigen producten; hun mengverhoudingen en productwerking gelden niet als voorschrift voor Vitalmix. De Vitalmix-productgegevens zijn aangeleverd door Eco Yard Supply op 28 september 2026.</p>",
  "datePublished": "2026-09-30",
  "dateModified": "2026-10-25",
  "product": {
    "href": "/producten/vitalmix",
    "label": "Bekijk Vitalmix aanplantgrond",
    "note": "Hoogwaardige aanplantgrond in zakken van 50 liter. Bespreek de toepassing en hoeveelheid voor jouw project."
  }
},
{
  "slug": "hoeveel-aanplantgrond-nodig",
  "title": "Hoeveel aanplantgrond heb je nodig? Van liters naar zakken",
  "seoTitle": "Hoeveel aanplantgrond nodig? Liters en zakken berekenen",
  "description": "Bereken het benodigde volume voor je plantvak of plantsleuf en reken liters aanplantgrond om naar zakken van 50 liter. Met voorbeelden en aandachtspunten.",
  "eyebrow": "Hoeveelheden berekenen",
  "intro": "Een zakinhoud van 50 liter is duidelijk, maar hoeveel zakken zijn dat voor jouw project? Meet eerst de ruimte, bepaal hoeveel bestaande grond je hergebruikt en reken pas daarna het benodigde volume aanplantgrond om naar zakken.",
  "summary": "Voor een rechthoekige ruimte is het volume in liters: lengte × breedte × diepte in meters × 1.000. Trek het volume van kluiten en hergebruikte grond af om de resterende ruimte te bepalen. Deel het benodigde aantal liters aanplantgrond door 50 en rond naar boven af voor hele zakken Vitalmix.",
  body: `
<h2 id="formule">Van afmetingen naar liters</h2>
<p>Meet lengte, breedte en de werkelijk te vullen diepte. Gebruik in de formule overal meters: 30 centimeter is 0,30 meter. Eén kubieke meter is 1.000 liter. Voor een onregelmatig plantvak kun je meerdere rechthoeken apart berekenen en de volumes optellen.</p>
<aside class="direct-answer"><p><strong>Volume in liters = lengte (m) × breedte (m) × diepte (m) × 1.000</strong></p><p>Dit is het totale gemeten volume. Het is nog niet automatisch de hoeveelheid aanplantgrond die je moet kopen.</p></aside>
<h2 id="plantsleuf">Rekenvoorbeeld: een plantsleuf</h2>
<p>Een rechthoekige sleuf van 2 meter lang, 0,40 meter breed en 0,30 meter diep heeft een bruto volume van 240 liter: 2 × 0,40 × 0,30 × 1.000. Dit zijn gekozen rekenmaten, geen geadviseerde plantafmetingen. De juiste ruimte hangt af van de planten en hun kluiten.</p>
<p>Stel dat kluiten samen 40 liter innemen en je 100 liter bestaande grond terugplaatst. Er blijft dan rekenkundig 100 liter ruimte over. Alleen wanneer het productvoorschrift of toepassingsadvies bevestigt dat deze verdeling geschikt is, kun je die ruimte als benodigde aanplantgrond rekenen. Bij Vitalmix komt 100 liter overeen met twee zakken van 50 liter.</p>
<h2 id="zakken">Liters omrekenen naar zakken van 50 liter</h2>
<div class="table-wrap"><table class="advice-table compact-table"><thead><tr><th>Benodigde aanplantgrond</th><th>Berekening</th><th>Hele zakken van 50 liter</th></tr></thead><tbody><tr><td>50 liter</td><td>50 ÷ 50</td><td>1 zak</td></tr><tr><td>100 liter</td><td>100 ÷ 50</td><td>2 zakken</td></tr><tr><td>125 liter</td><td>125 ÷ 50</td><td>3 zakken (150 liter)</td></tr><tr><td>200 liter</td><td>200 ÷ 50</td><td>4 zakken</td></tr><tr><td>1.000 liter</td><td>1.000 ÷ 50</td><td>20 zakken</td></tr></tbody></table></div>
<p>Bij 125 liter rond je dus af naar drie hele zakken, met nominaal 25 liter over. De tabel rekent met de opgegeven zakinhoud; het volume na verwerking of aandrukken kan afwijken. Bespreek bij grotere projecten welke marge passend is.</p>
<h2 id="mengen">Houd hoeveelheid en mengverhouding uit elkaar</h2>
<p>Een volumeberekening vertelt hoeveel ruimte er is. Ze vertelt niet welke verhouding tussen aanplantgrond en bestaande grond geschikt is. Neem een verhouding van een ander merk daarom niet automatisch over voor <a href="/producten/vitalmix">Vitalmix aanplantgrond</a>. Vraag vooraf advies over je planten, bodem en verwerking.</p>
<p>Ook liters grond en kilo’s mest zijn verschillende eenheden. Voeg niet op basis van deze rekentabel extra mest toe. Lees het <a href="/advies/aanplantgrond-of-tuinaarde">verschil tussen aanplantgrond, tuinaarde en aanplantmest</a> en bespreek welke voeding al aanwezig is.</p>
<h2 id="aanvraag">Deze gegevens helpen bij een aanvraag</h2>
<ul><li>Afmetingen van plantvakken of plantsleuven, inclusief de diepte.</li><li>Aantal planten en afmetingen van de kluiten.</li><li>Hoeveel bestaande grond je wilt hergebruiken.</li><li>Plantnamen, bodemtype en eventuele eerdere bemesting.</li></ul>
<p>Met die gegevens kan Eco Yard Supply meedenken over productkeuze en hoeveelheden. Bekijk de <a href="/producten/vitalmix">productinformatie van Vitalmix, 50 liter per zak</a> of <a href="/#contact">neem contact op voor jouw project</a>.</p>
`,
  "faq": [
    [
      "Hoeveel zakken van 50 liter gaan er in een kubieke meter?",
      "Eén kubieke meter is 1.000 liter. Op basis van de opgegeven zakinhoud zijn dat twintig zakken van 50 liter."
    ],
    [
      "Hoeveel vierkante meter doe je met 50 liter?",
      "Dat hangt af van de laagdikte. Rekenkundig is 50 liter over 1 m² een laag van 5 cm. Dit is een volumevoorbeeld en geen advies om aanplantgrond als laag van 5 cm toe te passen."
    ],
    [
      "Moet het hele plantgat met aanplantgrond worden gevuld?",
      "Niet automatisch. Kluiten nemen ruimte in en bestaande grond kan worden hergebruikt als het toepassingsadvies dat toelaat. Volg de mengverhouding en verwerking voor het gekozen product."
    ]
  ],
  "related": [
    "aanplantgrond-of-tuinaarde",
    "mest-bij-aanplanten",
    "tuingrond-verbeteren"
  ],
  "sourceNote": "<p>De voorbeelden gebruiken de rekenkundige omzetting van kubieke meters naar liters en de door Eco Yard Supply opgegeven Vitalmix-zakinhoud van 50 liter (28 september 2026). Afmetingen en volumes zijn rekenvoorbeelden; ze zijn geen plantspecifiek voorschrift of mengadvies.</p>",
  "datePublished": "2026-09-30",
  "dateModified": "2026-09-30",
  "product": {
    "href": "/producten/vitalmix",
    "label": "Bekijk Vitalmix aanplantgrond",
    "note": "Hoogwaardige aanplantgrond in zakken van 50 liter. Bespreek de toepassing en hoeveelheid voor jouw project."
  }
},
  {
    slug: "gazon-bemesten",
    title: "Gazon bemesten: wanneer, hoe vaak en welke mest?",
    seoTitle: "Gazon bemesten van maart tot het najaar | Eco Yard Supply",
    description: "Wanneer kun je gras bemesten? Lees wat je in maart, april, juni, juli en augustus controleert en wanneer je beter wacht met strooien.",
    dateModified: "2026-12-27",
    eyebrow: "Gazonadvies",
    photo: { product: "gazonmest", label: "Korrels", caption: "Zo zien de korrels van Dungking Gazonmest eruit. Kies de toepassing en weeg de voorgeschreven hoeveelheid af." },
    intro: "Bemest je gazon wanneer het gras actief groeit en de bodem voldoende vochtig is. Begin in het voorjaar, beoordeel in juni of juli of er opnieuw voeding nodig is en kies in het najaar zo nodig een passende najaarsmest.",
    summary: "Maart en april vormen samen één onderhoudsperiode voor Dungking Gazonmest. Hetzelfde geldt voor juni en juli. Kijk dus eerst wanneer je voor het laatst hebt gestrooid.",
    body: `
<h2 id="wanneer">Kan ik mijn gras al bemesten in maart of april?</h2>
<p>Moet je het gras na de winter weer maaien omdat het groeit? Controleer dan ook de grond onder de grasmat. Is die nog bevroren, kletsnat of juist uitgedroogd, wacht dan met strooien.</p>
<p>Voor een vroege start noemt het productblad van Dungking Startersmest februari tot en met mei. Voor onderhoud met Dungking Gazonmest is de eerste periode maart en april. Heb je al Startersmest gegeven? Kijk dan eerst terug naar die gift voordat je in april weer een zak opent. Lees <a href="/advies/gazon-bemesten-voorjaar">hoe je de voorjaarsmest kiest</a>.</p>
<h2>Gras bemesten in juni of juli: welke maand kies je?</h2>
<p>Juni en juli vormen samen één onderhoudsperiode voor Dungking Gazonmest. Kijk wanneer je voor het laatst hebt gestrooid, hoeveel je toen hebt gebruikt en hoe het gras nu groeit. Heb je in juni al bemest, dan is de start van juli op zichzelf geen reden voor een volgende ronde.</p>
<p>Blijft het gras kort doordat de grond is uitgedroogd? Kijk na een bui of het vocht ook onder de grasmat is gekomen. Wacht tot de groei herstelt. Bekijk het <a href="/advies/gazon-bemesten-bij-droogte">advies over bemesten bij droogte en regen</a>.</p>
<h2>Kun je een gemiste zomerbeurt in augustus inhalen?</h2>
<p>Augustus valt buiten de perioden die het productblad van Dungking Gazonmest noemt. Heb je in juli vanwege de droogte niet gestrooid, schuif die hoeveelheid dan niet automatisch door. Controleer eerst of de grasmat weer groeit en welk middel voor die periode geschikt is. Tel de gemiste gift ook niet op bij de najaarsbemesting.</p>
<h2>Wat verandert er in het najaar?</h2>
<p>Voor het gazon noemt Dungking in september tot en met november Border- en Najaarsmest. De hoeveelheid per vierkante meter verschilt van de zomergift. Ruim afgevallen blad op zodat je de korrels gelijkmatig kunt verdelen. Lees <a href="/advies/gazon-bemesten-najaar">wanneer je gazon klaar is voor de najaarsbemesting</a>.</p>
<h2 id="hoe-vaak">Hoe vaak moet je een gazon bemesten?</h2>
<p>Voor veel gazons zijn twee tot drie momenten per jaar een bruikbaar uitgangspunt. Controleer bij een bleke plek eerst of de grond daar verdicht of droog is. Vergelijk die plek met een groen stuk van hetzelfde gazon. Beide stukken kregen misschien evenveel mest, maar niet evenveel water.</p>
<p>Gebruik het <a href="/advies/gazon-bemesten-schema">jaarschema voor gazonbemesting</a> om de datum en hoeveelheid per beurt te noteren.</p>
<h2 id="stappenplan">Gazon bemesten in 6 stappen</h2>
      <ol class="steps-list">
        <li><strong>Beoordeel het gazon.</strong> Zoek eerst uit of een tekort, droogte, verdichting, ziekte of verkeerd maaien het probleem veroorzaakt.</li>
        <li><strong>Kies het doel.</strong> Voorjaarsstart, onderhoud en najaarsbemesting vragen niet vanzelfsprekend om hetzelfde product.</li>
        <li><strong>Meet het oppervlak.</strong> Lengte maal breedte geeft het aantal vierkante meters en voorkomt gokken met de dosering.</li>
        <li><strong>Strooi gelijkmatig.</strong> Verdeel de benodigde hoeveelheid in twee delen en strooi kruislings voor een egale verdeling.</li>
        <li><strong>Voorkom droogtestress.</strong> Bemest niet op verschroeid gras en beregen wanneer regen uitblijft en het productblad dit adviseert.</li>
        <li><strong>Evalueer.</strong> Geef het gazon tijd en controleer na de aangegeven werkingsperiode voordat je opnieuw bemest.</li>
      </ol>
      <h2 id="dosering">Hoeveel gazonmest per m²?</h2>
      <p>Voor Dungking Gazonmest vermeldt het productblad 1 kg per 15 m² in maart-april en juni-juli. Voor de Border- en Najaarsmest staat in september-november 1 kg per 10 m². Dit zijn productspecifieke richtlijnen; gebruik ze niet automatisch voor een andere meststof.</p>
      <aside class="note-card">Voor 90 m² gazon heb je bij de richtlijn van 1 kg per 15 m² in totaal 6 kg <a href="/producten/gazonmest">Dungking Gazonmest</a> nodig. Verdeel die hoeveelheid in twee gelijke delen. Strooi de eerste helft in de lengte en de tweede helft in de breedte. Bekijk de <a href="/advies/hoeveel-gazonmest-per-m2">rekentabel voor gazonmest per m²</a>.</aside>
      <h2 id="keuze">Welke mest past bij jouw gazon?</h2>
      <p>Kies niet alleen op de term “beste gazonmest”. De beste keuze hangt af van seizoen, bodem en doel. Startersmest is gericht op het vroege voorjaar, Gazonmest op groei en onderhoud, en Border- en Najaarsmest op de latere seizoensfase. Bij een nieuw gazon of nieuwe graszoden is ook de voorbereiding van de bodem bepalend. Kies eerst de toepassing en volg daarna het bijbehorende productvoorschrift.</p>
<p>Ga je ook de border of de haag langs? Meet die apart en bekijk <a href="/advies/tuin-bemesten">welke mest bij elk deel van je tuin past</a>.</p>
    `,
    faq: [
      ["Kun je een gazon bemesten als het droog is?", "Stel bemesting bij langdurige droogte of felle zon liever uit. Beregen na het strooien wanneer het productblad dit voorschrijft en regen uitblijft."],
      ["Moet je eerst maaien of eerst bemesten?", "Maai bij voorkeur enkele dagen vóór het bemesten en laat voldoende blad staan. Strooi niet op pas extreem kort gemaaid of gestrest gras."],
      ["Welke gazonmest gebruik je in het najaar?", "Kies een product met een samenstelling voor afharding en winterweerbaarheid. Binnen het assortiment is dat de Dungking Border- en Najaarsmest."],
    ],
    related: ["gazon-bemesten-voorjaar", "gazon-bemesten-najaar", "organische-gazonmest-of-kunstmest"],
    product: { href: "/producten/gazonmest", label: "Bekijk Dungking Gazonmest", note: "Voor groei en onderhoud in maart-april en juni-juli." },
  },
  {
    slug: "tuin-bemesten",
    title: "Wanneer tuin bemesten? Een kalender per toepassing",
    seoTitle: "Wanneer tuin bemesten? Kalender voor gazon en planten",
    description: "Wanneer moet je de tuin bemesten? Bekijk een praktische kalender voor gazon, borders, rozen, hagen, bomen en nieuwe aanplant.",
    datePublished: "2026-08-27",
    dateModified: "2026-12-27",
    eyebrow: "Bemestingskalender",
    intro: "Een tuin bemest je niet in één keer volgens één vast schema. Gazon, borders, rozen, hagen, bomen en nieuwe aanplant hebben elk een ander doel en moment. Gebruik de kalender als startpunt en controleer altijd bodem, groei, weer en het actuele productvoorschrift.",
    summary: "Bemest vooral wanneer planten actief groeien en de bodem voldoende vochtig is. Begin in het voorjaar met een keuze per toepassing, beoordeel in juni of juli of een vervolggift nodig is en gebruik in het najaar alleen een passende samenstelling. Bij nieuwe aanplant volg je het voorschrift voor de plantplaats in plaats van een algemene seizoensgift.",
    body: `
      <h2 id="kalender">Bemestingskalender voor de tuin</h2>
      <p>De juiste timing hangt af van wat er in de tuin groeit. Een gazon vraagt ander onderhoud dan een border of pas geplante haag. Onderstaande kalender verwijst daarom door naar advies per toepassing.</p>
      <div class="table-wrap"><table class="advice-table">
        <thead><tr><th>Periode</th><th>Wat controleer je?</th><th>Passende route</th></tr></thead>
        <tbody>
          <tr><td>Februari - april</td><td>Komt de groei op gang en is de bodem niet bevroren of verzadigd?</td><td><a href="/advies/gazon-bemesten-voorjaar">Gazon in het voorjaar</a> of een gerichte start voor border en planten</td></tr>
          <tr><td>Maart - april</td><td>Welke toepassing en voedingsbehoefte staan centraal?</td><td><a href="/advies/gazon-bemesten">Gazon</a>, <a href="/advies/borders-bemesten">borders</a>, <a href="/advies/rozen-bemesten">rozen</a>, hagen of bomen afzonderlijk beoordelen</td></tr>
          <tr><td>Juni - juli</td><td>Is een vervolggift nodig op basis van groei, eerdere bemesting en bodem?</td><td>Gebruik alleen een product dat voor de toepassing en zomerperiode is bedoeld</td></tr>
          <tr><td>September - november</td><td>Groeit de plant nog en past de samenstelling bij de najaarsfase?</td><td><a href="/advies/gazon-bemesten-najaar">Najaarsadvies voor het gazon</a> of <a href="/advies/borders-bemesten">productspecifiek borderadvies</a></td></tr>
          <tr><td>Bij nieuwe aanplant</td><td>Hoe groot zijn plantvak, kluit, haaglengte of gazonoppervlak?</td><td><a href="/advies/mest-bij-aanplanten">Mest bij nieuwe aanplant</a> volgens de juiste rekeneenheid</td></tr>
        </tbody>
      </table></div>
      <h2 id="voorjaar">Tuin bemesten in het voorjaar</h2>
      <p>Start niet uitsluitend omdat de kalender maart aangeeft. Controleer of de bodem is opgewarmd, niet langdurig nat is en of er actieve groei zichtbaar is. Kies daarna een tuinmest op basis van toepassing: vroege gazonstart, onderhoud, border of nieuwe aanplant.</p>
      <p>Voor rozen, bomen en hagen is ook het verschil tussen een bestaande plant en nieuwe aanplant belangrijk. Een product voor de wortelomgeving bij aanplanten vervangt niet automatisch de onderhoudsbemesting van een volwassen plant.</p>
      <h2 id="zomer">Tuin bemesten in de zomer</h2>
      <p>In juni of juli kan een vervolggift passen wanneer groei, bodem en het productvoorschrift daar aanleiding toe geven. Bemest niet op uitgedroogde grond of planten met droogtestress. Extra voeding lost een tekort aan water, slechte drainage of verdichting niet op.</p>
      <h2 id="najaar">Tuin bemesten in het najaar</h2>
      <p>Een najaarsmest heeft een ander doel dan een voorjaarsproduct. Gebruik geen willekeurige restpartij tuinmest, maar controleer de samenstelling, toepassingsperiode en dosering. Voor het gazon geldt bovendien een specifiekere periode dan voor sommige border- en boomtoepassingen.</p>
      <h2 id="kiezen">Welke tuinmest past bij jouw tuin?</h2>
      <p>Eco Yard Supply voert Dungking Startersmest, Gazonmest, Border- en Najaarsmest en Aanplantmest. Vergelijk de producten op <a href="/producten/">toepassing, seizoen, NPK en dosering</a>. De productnaam alleen is niet genoeg: noteer oppervlak, bodemtype, groeifase en doel voordat je kiest.</p>
      <aside class="note-card"><strong>Voorkom dubbel bemesten:</strong> houd bij wat je wanneer hebt gestrooid. Producten en seizoensgiften mogen niet automatisch worden opgeteld.</aside>
<p>Plan je onderhoud per seizoen met het <a href="/advies/onderhoudsschema-tuin">schema voor gazon, hagen en borders</a>.</p>
    `,
    faq: [
      ["Wanneer moet je de tuin bemesten?", "Bemest wanneer planten actief groeien, de bodem voldoende vochtig is en een product aantoonbaar bij toepassing en seizoen past. Voor veel toepassingen zijn voorjaar en eventueel juni-juli belangrijke beoordelingsmomenten."],
      ["Kun je de hele tuin met dezelfde mest bemesten?", "Niet vanzelfsprekend. Gazon, borders, rozen en nieuwe aanplant kunnen een andere samenstelling, periode en dosering vragen."],
      ["Moet je tuinmest strooien voor of na regen?", "Strooi niet op verzadigde grond of vlak voor zware regen. Volg het actuele productvoorschrift en beregen alleen wanneer dat wordt geadviseerd en regen uitblijft."],
    ],
    related: ["gazon-bemesten", "borders-bemesten", "rozen-bemesten"],
    product: { href: "/producten/", label: "Vergelijk Dungking tuinmest", note: "Kies op toepassing, seizoen, NPK en productspecifieke dosering." },
  },
  {
    slug: "insectenmest",
    title: "Wat is insectenmest en hoe gebruikt Dungking het?",
    seoTitle: "Insectenmest van Dungking | Uitleg en toepassingen",
    description: "Lees wat insectenmest of frass is, hoe Dungking het in meststoffen gebruikt en welk product past bij gazon, border of nieuwe aanplant.",
    datePublished: "2026-08-27",
    dateModified: "2026-12-27",
    eyebrow: "Insectenmest",
    intro: "Insectenmest, ook wel insectenfrass genoemd, ontstaat bij de kweek van insecten en kan onder meer uit uitwerpselen, voerresten en vervellingsmateriaal bestaan. Dungking gebruikt insectenmest als organische basis of verrijking in verschillende meststoffen. De precieze samenstelling en functie verschillen per product.",
    summary: "Insectenmest is geen universeel eindproduct met één vaste dosering. Controleer altijd welk Dungking-product je gebruikt, voor welke toepassing het productblad het noemt en welke NPK, periode en hoeveelheid daarbij horen. Eco Yard Supply levert en adviseert over Dungking meststoffen vanuit Landhorst in Noord-Brabant.",
    body: `
      <h2 id="wat-is-insectenmest">Wat is insectenmest of frass?</h2>
      <p>Insectenmest is materiaal uit de insectenkweek. De term zegt iets over de herkomst, maar niet automatisch over een vaste voedingswaarde, certificering of werking. Grondstof, verwerking en eventuele toegevoegde voedingsstoffen bepalen wat een concreet mestproduct doet.</p>
      <p>Daarom gebruikt Eco Yard Supply de feitelijke omschrijving <strong>organische meststoffen op basis van insectenmest</strong>. De woorden biologisch, ecologisch, volledig natuurlijk of duurzaam zijn geen vrije synoniemen en worden alleen gebruikt wanneer daar passende onderbouwing voor is.</p>
      <h2 id="dungking">Hoe gebruikt Dungking insectenmest?</h2>
      <div class="table-wrap"><table class="advice-table">
        <thead><tr><th>Product</th><th>Rol</th><th>Belangrijk bij de keuze</th></tr></thead>
        <tbody>
          <tr><td><a href="/producten/startersmest">Startersmest</a></td><td>Mestkorrel voor een vroege start</td><td>NPK 12-3-6 + 4MgO en toepassingsperiode februari-mei</td></tr>
          <tr><td><a href="/producten/gazonmest">Gazonmest</a></td><td>Mestkorrel voor gericht gazononderhoud</td><td>NPK 9-3-6 + 4MgO en twee genoemde onderhoudsperioden</td></tr>
          <tr><td><a href="/producten/bordermest">Border- en Najaarsmest</a></td><td>Mestkorrel voor borders en de latere seizoensfase</td><td>NPK 6-3-12 + 3MgO; toepassing en dosering verschillen per periode</td></tr>
          <tr><td><a href="/producten/aanplantmest">Aanplantmest</a></td><td>Bodemverbeteraar voor nieuwe aanleg</td><td>Volgens het aangeleverde productblad ten minste 80% insectenmest en NPK 4-3-3</td></tr>
        </tbody>
      </table></div>
      <h2 id="toepassen">Waarvoor kun je insectenmest gebruiken?</h2>
      <p>De toepassing volgt uit het gekozen product, niet uit het woord insectenmest alleen. Binnen het Dungking-assortiment zijn er routes voor gazononderhoud, borders en bloeiende planten, najaarsbemesting en de wortelomgeving bij nieuwe gazons, bomen en hagen.</p>
      <ul class="check-list content-checks">
        <li><span class="list-icon" aria-hidden="true">✓</span><span><strong>Gazon:</strong> kies tussen vroege start, onderhoud of najaar op basis van seizoen en conditie.</span></li>
        <li><span class="list-icon" aria-hidden="true">✓</span><span><strong>Border en rozen:</strong> controleer periode, samenstelling en het werkelijk behandelde oppervlak.</span></li>
        <li><span class="list-icon" aria-hidden="true">✓</span><span><strong>Nieuwe aanplant:</strong> gebruik de richtlijn voor gazon, border, boom of haag; tel verschillende rekeneenheden niet op.</span></li>
      </ul>
      <h2 id="noord-brabant">Dungking-leverancier in Noord-Brabant</h2>
      <p>Eco Yard Supply levert Dungking meststoffen en geeft toepassingsadvies vanuit Landhorst. Voor hoveniers en groenprofessionals is er een aparte pagina over <a href="/voor-hoveniers">projectgegevens, productkeuze en beschikbaarheid in Noord-Brabant</a>. Bezoek en afhalen zijn alleen mogelijk op afspraak.</p>
      <h2 id="kiezen">Zo kies je een passend product</h2>
      <ol class="steps-list">
        <li><strong>Bepaal de toepassing.</strong> Gazon, border en nieuwe aanplant vragen niet automatisch hetzelfde product.</li>
        <li><strong>Controleer seizoen en conditie.</strong> Bemest niet alleen omdat een kalenderdatum is bereikt.</li>
        <li><strong>Lees productblad en verpakking.</strong> NPK, dosering en toepassingsperiode zijn productspecifiek.</li>
        <li><strong>Meet de toepassing.</strong> Gebruik vierkante meters, strekkende meters of liters zoals het voorschrift aangeeft.</li>
      </ol>
      <aside class="note-card"><strong>Claimgrens:</strong> insectenmest bewijst op zichzelf geen biologische certificering, gegarandeerd resultaat of geschiktheid voor iedere plant en bodem.</aside>
<p>Lees <a href="/advies/biologische-mest">wat je bij biologische mest moet controleren</a> voordat je een product kiest.</p>
    `,
    faq: [
      ["Is insectenmest hetzelfde als organische mest?", "Insectenmest is een organische grondstof. Een samengesteld mestproduct kan daarnaast andere voedingsstoffen bevatten; controleer daarom altijd het specifieke productblad."],
      ["Is insectenmest hetzelfde als biologische mest?", "Nee. Biologisch kan naar een gecontroleerde productiewijze of certificering verwijzen. Gebruik die claim alleen als het concrete product daarvoor aantoonbaar is gecertificeerd."],
      ["Waar kan ik Dungking insectenmest in Noord-Brabant krijgen?", "Eco Yard Supply levert en adviseert over Dungking meststoffen vanuit Landhorst. Neem vooraf contact op voor productkeuze, beschikbaarheid, levering of afhalen op afspraak."],
    ],
    related: ["organische-mest", "tuin-bemesten", "mest-bij-aanplanten"],
    product: { href: "/producten/", label: "Vergelijk Dungking-producten", note: "Bekijk toepassing, NPK, seizoen en dosering per product." },
  },
  {
    slug: "rozen-bemesten",
    title: "Wanneer rozen bemesten? Timing, bodem en productkeuze",
    seoTitle: "Rozen bemesten: wanneer en welke mest gebruiken?",
    description: "Wanneer moet je rozen bemesten? Lees over voorjaar, de periode na de eerste bloei, najaar, bodemconditie en dosering volgens productblad.",
    datePublished: "2026-08-27",
    dateModified: "2026-08-27",
    eyebrow: "Rozenadvies",
    intro: "Rozen bemest je gericht op groeifase, bodem en weer. Controleer in het voorjaar of de groei op gang komt, beoordeel na de eerste bloei of een vervolggift nodig is en gebruik richting het najaar alleen een samenstelling die voor die periode is bedoeld.",
    summary: "Voor Dungking Border- en Najaarsmest noemt het productblad rozen als toepassing. De genoemde perioden zijn maart-april, juni-juli en september-december, met 1 kg per 15 m² in voorjaar en zomer en 1 kg per 10 m² in het najaar. Meet het behandelde bodemoppervlak en volg de actuele verpakking.",
    body: `
      <h2 id="wanneer">Wanneer kun je rozen bemesten?</h2>
      <div class="table-wrap"><table class="advice-table">
        <thead><tr><th>Moment</th><th>Beoordeling</th><th>Richtlijn van het passende product</th></tr></thead>
        <tbody>
          <tr><td>Maart - april</td><td>Groei komt op gang en bodem is voldoende vochtig</td><td>Border- en Najaarsmest: 1 kg per 15 m² behandeld oppervlak</td></tr>
          <tr><td>Na de eerste bloei / juni - juli</td><td>Controleer groei, eerdere gift en vocht voordat je opnieuw bemest</td><td>Alleen wanneer nodig: 1 kg per 15 m² volgens productblad</td></tr>
          <tr><td>September - december</td><td>Alleen zolang plant en bodem geschikt zijn voor toepassing</td><td>Najaarsrichtlijn: 1 kg per 10 m² behandeld oppervlak</td></tr>
        </tbody>
      </table></div>
      <p>De kalender is geen automatische opdracht om drie keer te strooien. Houd eerdere bemesting bij en beoordeel groei, bodemconditie en weersverwachting vóór iedere gift.</p>
      <h2 id="bodem">Controleer eerst bodem en standplaats</h2>
      <p>Matige groei of geel blad kan ook samenhangen met droogte, wateroverlast, verdichting, een ongeschikte zuurgraad, wortelschade of ziekte. Los een structureel bodem- of vochtprobleem niet op met extra mest.</p>
      <p>Verdeel mest over het werkelijk behandelde bodemoppervlak rond de rozen en voorkom een geconcentreerde hoop tegen stengels of wortelhals. Werk alleen volgens het actuele productvoorschrift.</p>
      <h2 id="product">Welke mest past bij rozen?</h2>
      <p><a href="/producten/bordermest">Dungking Border- en Najaarsmest</a> noemt rozen, bloeiende planten, heesters en bomen als toepassingen. Het product heeft NPK 6-3-12 + 3MgO. Die productspecificatie onderbouwt de keuze beter dan een algemene claim dat één mest altijd de beste rozenmest is.</p>
      <h2 id="stappen">Rozen bemesten in vijf stappen</h2>
      <ol class="steps-list">
        <li><strong>Beoordeel de roos.</strong> Kijk naar groei, blad, bloei, vocht en zichtbare stress.</li>
        <li><strong>Controleer wat al is gegeven.</strong> Voorkom een dubbele gift na compost, bodemverbetering of eerdere bemesting.</li>
        <li><strong>Meet het behandelde oppervlak.</strong> Reken de producthoeveelheid per m² uit, niet als vaste handvol per plant.</li>
        <li><strong>Verdeel gelijkmatig.</strong> Strooi niet tegen de plantvoet en volg het etiket.</li>
        <li><strong>Evalueer later.</strong> Geef bodem en plant tijd voordat je een vervolggift overweegt.</li>
      </ol>
      <aside class="note-card"><strong>Nieuwe roos geplant?</strong> Maak onderscheid tussen voeding voor een bestaande roos en een product voor de wortelomgeving bij <a href="/advies/mest-bij-aanplanten">nieuwe aanplant</a>.</aside>
    `,
    faq: [
      ["Wanneer moet je rozen bemesten?", "Beoordeel rozen in maart-april, eventueel opnieuw na de eerste bloei in juni-juli en alleen productspecifiek in het najaar. Groei, bodem, vocht en eerdere bemesting blijven bepalend."],
      ["Welke mest gebruik je voor rozen?", "Dungking Border- en Najaarsmest noemt rozen als toepassing en heeft NPK 6-3-12 + 3MgO. Volg de periode en dosering op de actuele verpakking."],
      ["Hoeveel mest geef je per roos?", "Het productblad geeft een richtlijn per m² behandeld oppervlak, niet één vaste hoeveelheid per rozenstruik. Meet daarom het relevante bodemoppervlak."],
    ],
    related: ["borders-bemesten", "tuin-bemesten", "mest-bij-aanplanten"],
    product: { href: "/producten/bordermest", label: "Bekijk Border- en Najaarsmest", note: "Productblad noemt rozen als toepassing en geeft dosering per m² en periode." },
  },
  {
    slug: "borders-bemesten",
    title: "Borders bemesten: wanneer, hoeveel en welke mest?",
    seoTitle: "Borders bemesten: wanneer en welke mest gebruiken?",
    description: "Wanneer moet je borders bemesten? Bekijk de kalender, dosering en het verschil tussen een bestaande border en nieuwe aanplant.",
    datePublished: "2026-08-31",
    dateModified: "2026-12-27",
    eyebrow: "Borderadvies",
    intro: "Een border bemest je op basis van groeifase, bodem en beplanting. Maak eerst onderscheid tussen een bestaande border en een nieuw plantvak. Beoordeel daarna of een voorjaars-, zomer- of najaarsgift past en meet het werkelijk behandelde oppervlak.",
    summary: "Voor een bestaande border noemt Dungking Border- en Najaarsmest maart-april, juni-juli en september-december als toepassingsperioden. De richtlijn is 1 kg per 15 m² in voorjaar en zomer en 1 kg per 10 m² in het najaar. Voor een nieuwe border geldt een andere route met Aanplantmest: 1 kg per 10 m² volgens het productblad.",
    body: `
      <h2 id="nieuw-of-bestaand">Bestaande border of nieuwe aanplant?</h2>
      <p>De juiste aanpak begint bij de situatie. Een bestaande border heeft gevestigde wortels en krijgt alleen een onderhoudsgift wanneer groei, bodem en seizoen daar aanleiding toe geven. Bij een nieuwe border draait het eerst om een doorwortelbare plantplaats, goed bodemcontact en voldoende vocht.</p>
      <div class="table-wrap"><table class="advice-table">
        <thead><tr><th>Situatie</th><th>Hoofddoel</th><th>Passende route</th></tr></thead>
        <tbody>
          <tr><td>Bestaande border</td><td>Gericht voeden op basis van groei en seizoen</td><td><a href="/producten/bordermest">Border- en Najaarsmest</a> volgens periode en dosering</td></tr>
          <tr><td>Nieuwe border</td><td>Plantplaats en wortelomgeving voorbereiden</td><td><a href="/producten/aanplantmest">Aanplantmest</a> volgens de richtlijn voor aanleg</td></tr>
          <tr><td>Rozen in de border</td><td>Timing en behandelde bodemoppervlakte beoordelen</td><td>Bekijk het aparte advies over <a href="/advies/rozen-bemesten">rozen bemesten</a></td></tr>
        </tbody>
      </table></div>
      <h2 id="wanneer">Wanneer moet je een bestaande border bemesten?</h2>
      <p>Gebruik de kalender als controlepunt, niet als automatische opdracht om iedere periode te strooien. Noteer eerdere giften en kijk vóór elk moment naar groei, bodemvocht, weersverwachting en eventuele stress.</p>
      <div class="table-wrap"><table class="advice-table">
        <thead><tr><th>Periode productblad</th><th>Wat beoordeel je?</th><th>Richtlijn Border- en Najaarsmest</th></tr></thead>
        <tbody>
          <tr><td>Maart - april</td><td>Komt de groei op gang en is de bodem niet bevroren of verzadigd?</td><td>1 kg per 15 m² behandeld oppervlak</td></tr>
          <tr><td>Juni - juli</td><td>Is na de voorjaarsgift werkelijk een vervolggift nodig?</td><td>1 kg per 15 m², alleen wanneer omstandigheden passen</td></tr>
          <tr><td>September - december</td><td>Zijn planten en bodem nog geschikt voor een najaarstoepassing?</td><td>1 kg per 10 m² behandeld oppervlak</td></tr>
        </tbody>
      </table></div>
      <h2 id="bodem">Controleer bodem en planten vóór het strooien</h2>
      <p>Gele bladeren, weinig bloei of zwakke groei betekenen niet automatisch dat de border meer mest nodig heeft. Droogte, langdurig natte grond, verdichting, wortelschade, een ongeschikte standplaats of een afwijkende zuurgraad kunnen vergelijkbare signalen geven. Pak zulke oorzaken eerst aan.</p>
      <p>Een gemengde border bevat bovendien planten met verschillende behoeften. Strooi daarom niet blind over het volledige vak wanneer slechts één plant een probleem toont. Kijk naar het totaalbeeld en vraag bij gevoelige soorten of een afwijkende bodem gericht advies.</p>
      <h2 id="hoeveel">Hoeveel bordermest heb je nodig?</h2>
      <p>Meet alleen het plantvak dat je werkelijk behandelt. Bij 1 kg per 15 m² is voor een bestaande border van 45 m² in voorjaar of zomer 3 kg nodig. Bij de najaarsrichtlijn van 1 kg per 10 m² is voor hetzelfde oppervlak 4,5 kg nodig.</p>
      <aside class="note-card"><strong>Nieuwe border?</strong> Dungking Aanplantmest vermeldt voor de aanleg van een border 1 kg per 10 m². Tel deze aanplantgift niet automatisch op bij de onderhoudsdosering voor een bestaande border.</aside>
      <h2 id="stappen">Borders bemesten in zes stappen</h2>
      <ol class="steps-list">
        <li><strong>Bepaal de situatie.</strong> Maak onderscheid tussen nieuwe aanplant en een bestaande border.</li>
        <li><strong>Controleer bodem en groei.</strong> Stel bemesting uit bij vorst, verzadiging, uitdroging of duidelijke plantstress.</li>
        <li><strong>Noteer eerdere giften.</strong> Voorkom dat compost, aanplantmest en onderhoudsmest ongepland worden opgeteld.</li>
        <li><strong>Meet het plantvak.</strong> Trek paden, terras, vijver en andere onbeplante delen af.</li>
        <li><strong>Weeg en verdeel.</strong> Strooi gelijkmatig en voorkom hoopjes tegen stengels en wortelhalzen.</li>
        <li><strong>Volg het actuele voorschrift.</strong> Houd rekening met regen, beregening en de aanwijzingen op verpakking en productblad.</li>
      </ol>
<p>Stem het werk in je border af op de rest van de tuin met dit <a href="/advies/onderhoudsschema-tuin">onderhoudsschema per seizoen</a>.</p>
    `,
    faq: [
      ["Wanneer moet je borders bemesten?", "Beoordeel een bestaande border in maart-april, eventueel opnieuw in juni-juli en productspecifiek in het najaar. Bemest alleen wanneer groei, bodem en weer geschikt zijn."],
      ["Hoeveel mest gebruik je voor een border?", "Dungking Border- en Najaarsmest vermeldt 1 kg per 15 m² in voorjaar en zomer en 1 kg per 10 m² in het najaar. Meet het werkelijk behandelde plantvak."],
      ["Gebruik je dezelfde mest bij een nieuwe border?", "Niet automatisch. Voor aanleg vermeldt Dungking Aanplantmest 1 kg per 10 m². Houd aanplant en later onderhoud als afzonderlijke toepassingen bij."],
    ],
    related: ["tuin-bemesten", "rozen-bemesten", "mest-bij-aanplanten"],
    product: { href: "/producten/bordermest", label: "Bekijk Border- en Najaarsmest", note: "NPK, perioden en productspecifieke dosering voor bestaande borders." },
  },
  {
    slug: "gazon-herstellen",
    title: "Gazon herstellen: van geel of dun gras naar een sterkere grasmat",
    seoTitle: "Gazon herstellen en geel gras aanpakken | Eco Yard Supply",
    description: "Ontdek waarom gras geel, dun of kaal wordt en herstel je gazon stap voor stap met de juiste diagnose, bodemzorg en bemesting.",
    dateModified: "2026-10-25",
    eyebrow: "Probleemoplossing",
    intro: "Een geel of dun gazon heeft niet automatisch meer mest nodig. Controleer eerst vocht, maaigedrag, bodemverdichting, vilt en gebruiksschade. Bemesting helpt pas goed wanneer de oorzaak en het seizoen bij de gekozen aanpak passen.",
    summary: "Begin met de oorzaak: watertekort, een dichte bodem, te kort maaien, vilt of een voedingsvraag. Herstel daarna de groeiomstandigheden en bemest gericht. Een goed gevoede, dichter groeiende grasmat laat minder open ruimte over voor mos en onkruid, maar mest is geen bestrijdingsmiddel.",
    body: `
      <h2 id="diagnose">Waarom wordt een gazon geel of dun?</h2>
      <div class="table-wrap"><table class="advice-table">
        <thead><tr><th>Wat je ziet</th><th>Mogelijke oorzaak</th><th>Eerste controle</th></tr></thead>
        <tbody>
          <tr><td>Grote gele vlakken na droogte</td><td>Watertekort of hitthestress</td><td>Controleer vocht enkele centimeters diep</td></tr>
          <tr><td>Plassen en weinig groei</td><td>Verdichte of slecht drainerende bodem</td><td>Prik een profiel en bekijk worteldiepte en structuur</td></tr>
          <tr><td>Mos tussen dun gras</td><td>Schaduw, vocht, lage maaistand of zwakke grasgroei</td><td>Beoordeel licht, afwatering en maaihoogte</td></tr>
          <tr><td>Kale looplijnen</td><td>Betreding en bodemverdichting</td><td>Bekijk waar verkeer zich concentreert</td></tr>
          <tr><td>Gele strepen na strooien</td><td>Ongelijke of te ruime dosering</td><td>Vergelijk strooipatroon en gebruikte hoeveelheid</td></tr>
          <tr><td>Losse zoden of larven bij beschadigde wortels</td><td>Mogelijke vraat door bodeminsecten</td><td>Bekijk de larven en vergelijk de wortels met een minder beschadigde plek</td></tr>
        </tbody>
      </table></div>
      <h2 id="aanpak">Gazon herstellen in de juiste volgorde</h2>
      <ol class="steps-list">
        <li><strong>Los vochtproblemen op.</strong> Geef bij droogte liever minder vaak en grondiger water dan iedere dag een klein beetje. Bij plassen is eerst bodemstructuur of afwatering aan de beurt.</li>
        <li><strong>Maai passend.</strong> Verwijder per maaibeurt niet ineens een groot deel van het blad en maai hoger tijdens warme of droge perioden.</li>
        <li><strong>Maak ruimte voor lucht.</strong> Beluchten kan helpen bij verdichting. Verticuteren is alleen zinvol wanneer een storende viltlaag aanwezig is.</li>
        <li><strong>Herstel open plekken.</strong> Zaai door wanneer temperatuur en vocht geschikt zijn en bescherm jong gras tegen uitdroging en intensief gebruik.</li>
        <li><strong>Bemest gericht.</strong> Kies een meststof voor het seizoen en houd de aangegeven dosering aan.</li>
      </ol>
      <h2 id="bemesten">Wanneer helpt gazonmest bij herstel?</h2>
      <p>Bemesting kan groei, kleur, wortelontwikkeling en dichtheid ondersteunen wanneer voeding een beperkende factor is. Dungking Gazonmest is volgens het productblad bedoeld voor maart-april en juni-juli, met een richtlijn van 1 kg per 15 m². Combineer dit met voldoende bodemvocht en normaal onderhoud.</p>
      <p>Bij najaarsherstel draait het minder om snelle bladgroei en meer om sterk de winter in gaan. Gebruik dan een passende najaarsmest en bekijk de complete <a href="/advies/gazon-bemesten">bemestingskalender voor het gazon</a>.</p>
      <h2 id="mos">Mos en onkruid: formuleer het doel goed</h2>
      <p>Gazonmest bestrijdt geen mos of onkruid. Een dichtere, goed onderhouden grasmat kan wel minder open ruimte overlaten waarin ongewenste planten zich vestigen. Blijven mos of kale plekken terugkomen, onderzoek dan vooral schaduw, vocht, pH, bodemverdichting en maaigedrag.</p>
      <aside class="note-card"><strong>Twijfel over de oorzaak?</strong> Stuur Eco Yard Supply een paar overzichts- en detailfoto’s, plus informatie over bodem, beregening en onderhoud. Dat maakt productadvies veel gerichter.</aside>
      <h2 id="bodeminsecten">Larven onder het beschadigde gras?</h2>
      <p>Bekijk eerst het <a href="/advies/verschil-engerlingen-en-emelten">verschil tussen engerlingen en emelten</a>. Een gevonden larve is nog geen volledige diagnose. <a href="/producten/novaferm-viva">NovaFerm Viva</a> is een plantenhulpmiddel voor de bodem; bespreek of die toepassing past bij de beoordeelde oorzaak en volg de eigen gebruiksaanwijzing.</p>
      <h2 id="doorzaaien">Graszaad kiezen voor doorzaai</h2>
      <p><a href="/producten/kingseed">KingSeed Allround</a> is volgens het productblad geschikt voor nieuwe aanleg en doorzaaien in zon en halfschaduw. Voor doorzaaien geldt 10 g/m², van april tot en met oktober bij minimaal 10 °C bodemtemperatuur. Stem aanvullende bemesting apart af op bodem, seizoen en eerdere giften.</p>
    `,
    faq: [
      ["Hoe krijg je een geel gazon weer groen?", "Herstel eerst vocht, maaien en bodemconditie. Bemest alleen wanneer voeding en seizoen bij het probleem passen; meer mest is niet altijd de oplossing."],
      ["Moet je altijd verticuteren om een gazon te herstellen?", "Nee. Verticuteren is vooral zinvol bij een storende viltlaag. Zonder diagnose kan het extra stress en kale plekken veroorzaken."],
      ["Helpt gazonmest tegen mos?", "Gazonmest is geen mosbestrijder. Een gezonder en dichter gazon kan minder ruimte laten voor mos, maar de achterliggende omstandigheden moeten ook worden aangepakt."],
    ],
    sourceNote: "<p>Dungking-specificaties komen uit de aangeleverde meststofproductbladen. De aanvullende gegevens voor doorzaai komen uit het <a href=\"/public/assets/pdfs/kingseed-allround.pdf\">KingSeed Allround-productblad</a>. De NovaFerm-informatie is aangeleverd op 25 oktober 2026. Algemene herkenning: <a href=\"https://www.rhs.org.uk/biodiversity/chafer-grubs-in-lawns\">RHS over keverlarven</a> en <a href=\"https://www.rhs.org.uk/biodiversity/leatherjackets\">RHS over emelten</a>, geraadpleegd 25 oktober 2026. Volg per product de actuele verpakking; er is geen gezamenlijke werking of mengbaarheid geclaimd.</p>",
    related: ["gazon-doorzaaien", "verschil-engerlingen-en-emelten", "gazon-bemesten"],
    product: { href: "/producten/gazonmest", label: "Bekijk Gazonmest", note: "Productspecificaties, toepassing en dosering voor gericht gazononderhoud." },
  },
  {
    slug: "organische-mest",
    title: "Wat is organische mest? Betekenis, werking en juiste claims",
    seoTitle: "Wat is organische mest? Organisch vs. biologisch | Eco Yard Supply",
    description: "Heldere uitleg over organische mest, organische mestkorrels en het verschil met mineraal, biologisch, natuurlijk, duurzaam en ecologisch.",
    dateModified: "2026-12-27",
    eyebrow: "Bodemkennis",
    intro: "Organische mest levert voedingsstoffen via grondstoffen van plantaardige of dierlijke oorsprong. Dat zegt iets over herkomst en werking, maar het betekent niet automatisch dat een product biologisch gecertificeerd, volledig natuurlijk of voor elke toepassing hetzelfde is.",
    summary: "Organische mest bestaat geheel of gedeeltelijk uit organische grondstoffen. ‘Biologisch’ en ‘ecologisch’ zijn geen vrije synoniemen: gebruik zulke claims alleen met passende onderbouwing of certificering. Dungking gebruikt insectenmest als organische basis en combineert die bij verschillende producten met een toepassingsgerichte NPK-samenstelling.",
    body: `
      <h2 id="betekenis">Wat betekent organische mest?</h2>
      <p>Bij organische bemesting komen voedingsstoffen uit organisch materiaal. Bodemorganismen spelen een rol bij het beschikbaar maken van een deel van die voeding. De precieze snelheid hangt onder meer af van product, bodemtemperatuur, vocht en bodemleven.</p>
      <p>Een samengesteld product kan een organische basis combineren met toegevoegde minerale voedingsstoffen. Daarom beschrijven we ieder Dungking-product op basis van zijn eigen productblad en noemen we niet het hele assortiment één bodemverbeteraar.</p>
      <h2 id="begrippen">Organisch, biologisch, natuurlijk, duurzaam en ecologisch</h2>
      <div class="table-wrap"><table class="advice-table">
        <thead><tr><th>Term</th><th>Wat de term aangeeft</th><th>Voorzichtigheid</th></tr></thead>
        <tbody>
          <tr><td>Organisch</td><td>Herkomst of basis uit organisch materiaal</td><td>Kijk nog steeds naar de volledige samenstelling</td></tr>
          <tr><td>Biologisch</td><td>Kan verwijzen naar gecontroleerde biologische productie</td><td>Niet claimen zonder aantoonbare certificering</td></tr>
          <tr><td>Natuurlijk</td><td>Algemene herkomstclaim</td><td>Zegt niet dat niets is toegevoegd of bewerkt</td></tr>
          <tr><td>Duurzaam</td><td>Brede afweging van grondstoffen en impact</td><td>Maak concreet waarop de claim is gebaseerd</td></tr>
          <tr><td>Ecologisch</td><td>Suggereert rekening houden met ecosystemen</td><td>Gebruik niet als leeg synoniem voor duurzaam</td></tr>
        </tbody>
      </table></div>
      <h2 id="insectenmest">Wat is insectenmest?</h2>
      <p>Insectenmest is het materiaal dat overblijft bij de kweek van insecten, waaronder uitwerpselen, voerresten en vervellingsmateriaal. Dungking gebruikt insectenmest als basis of verrijking in zijn meststoffen. De precieze verhouding en NPK-samenstelling verschilt per product.</p>
      <p>De Aanplantmest wordt in het aangeleverde productblad beschreven als een bodemverbeteraar met ten minste 80% insectenmest. Gazonmest, Startersmest en Border- en Najaarsmest zijn samengestelde mestkorrels met een eigen NPK-verhouding en toepassingsperiode.</p>
      <h2 id="keuze">Wanneer kies je welke organische mestkorrel?</h2>
      <ul class="check-list content-checks">
        <li><span class="list-icon" aria-hidden="true">✓</span><span><strong>Vroeg voorjaar:</strong> een startersmest wanneer planten en gras een seizoensstart nodig hebben.</span></li>
        <li><span class="list-icon" aria-hidden="true">✓</span><span><strong>Gazononderhoud:</strong> een samenstelling voor groei, kleur en beworteling tijdens het groeiseizoen.</span></li>
        <li><span class="list-icon" aria-hidden="true">✓</span><span><strong>Border en najaar:</strong> een kaliumrijkere samenstelling voor bloei, afharding en winterweerbaarheid.</span></li>
        <li><span class="list-icon" aria-hidden="true">✓</span><span><strong>Nieuwe aanplant:</strong> een product dat bodem en wortelomgeving ondersteunt bij gazon, border, boom of haag.</span></li>
      </ul>
      <p>Wil je specifiek voor een grasmat productsoorten afwegen? Bekijk dan <a href="/advies/organische-gazonmest-of-kunstmest">de vergelijking tussen organische gazonmest en kunstmest</a>. Daarin staan samenstelling, toepassingsmoment en praktische besliscriteria centraal.</p>
      <aside class="note-card"><strong>Transparantie:</strong> Eco Yard Supply gebruikt ‘organische meststoffen op basis van insectenmest’ als feitelijke hoofdomschrijving. Absolute milieuclaims worden alleen gebruikt wanneer de leverancier daar actuele onderbouwing voor kan geven.</aside>
<p>Wil je <a href="/advies/biologische-mest">biologische mest kiezen</a>? Controleer deze gegevens op het etiket.</p>
    `,
    faq: [
      ["Is organische mest hetzelfde als biologische mest?", "Nee. Organisch zegt iets over de grondstoffen; biologisch kan een gecontroleerde productiewijze of certificering aanduiden."],
      ["Werkt organische mest direct?", "De werking verschilt per samenstelling en omstandigheden. Temperatuur, vocht en bodemleven beïnvloeden hoe voedingsstoffen beschikbaar komen."],
      ["Is alle Dungking-mest een bodemverbeteraar?", "Nee. De Aanplantmest wordt zo beschreven; de andere producten zijn toepassingsgerichte mestkorrels met een eigen NPK-samenstelling."],
    ],
    related: ["organische-gazonmest-of-kunstmest", "tuingrond-verbeteren", "insectenmest"],
    product: { href: "/#producten", label: "Vergelijk de Dungking-producten", note: "Kies op toepassing, seizoen en actuele productspecificatie." },
  },
  {
    slug: "organische-gazonmest-of-kunstmest",
    title: "Organische gazonmest of kunstmest: wat past bij jouw gazon?",
    seoTitle: "Organische gazonmest of kunstmest voor je gazon?",
    description: "Vergelijk organische gazonmest en kunstmest op samenstelling, werking, bodem, seizoen en dosering. Kies op productspecificatie, niet op een algemene claim.",
    datePublished: "2026-08-31",
    dateModified: "2026-08-31",
    eyebrow: "Gazonmest vergelijken",
    intro: "Organische gazonmest en kunstmest verschillen in grondstoffen en de manier waarop voedingsstoffen zijn samengesteld en beschikbaar komen. De productnaam alleen bepaalt niet wat het beste past: kijk naar NPK, toepassingsperiode, bodem, weer en het doel van de bemesting.",
    summary: "Kies gazonmest niet uitsluitend op het etiket ‘organisch’ of ‘kunstmest’. Vergelijk de volledige samenstelling, dosering, toepassingsperiode en conditie van het gazon. Dungking Gazonmest gebruikt insectenmest als organische basis of verrijking en bevat daarnaast een productspecifieke voedingssamenstelling. Volg daarom altijd het concrete productblad.",
    body: `
      <h2 id="verschil">Wat is het verschil tussen organische gazonmest en kunstmest?</h2>
      <p>Bij organische mest zijn organische grondstoffen onderdeel van de voedingsbron. Bodemorganismen, temperatuur en vocht beïnvloeden hoe een deel van die voeding beschikbaar komt. Met kunstmest wordt doorgaans een minerale meststof bedoeld waarvan voedingsstoffen in direct beschikbare minerale vormen zijn samengesteld.</p>
      <p>In de praktijk bestaan ook samengestelde producten die een organische basis combineren met toegevoegde minerale voedingsstoffen. De tegenstelling is dus niet altijd zwart-wit. Lees de volledige productspecificatie en gebruik termen als biologisch, natuurlijk of ecologisch niet automatisch als synoniem voor organisch.</p>
      <div class="table-wrap"><table class="advice-table">
        <thead><tr><th>Vergelijkingspunt</th><th>Organische basis</th><th>Minerale meststof / kunstmest</th></tr></thead>
        <tbody>
          <tr><td>Grondstoffen</td><td>Geheel of gedeeltelijk van organische oorsprong</td><td>Voedingsstoffen in minerale samenstelling</td></tr>
          <tr><td>Beschikbaarheid</td><td>Kan mede afhangen van bodemleven, vocht en temperatuur</td><td>Kan sneller beschikbaar zijn, afhankelijk van formulering en omstandigheden</td></tr>
          <tr><td>Beoordeling</td><td colspan="2">Vergelijk NPK, dosering, werkingsduur, toepassingsperiode en gebruiksvoorschrift per product</td></tr>
          <tr><td>Belangrijk risico</td><td colspan="2">Een verkeerde hoeveelheid of toepassing bij droogte, vorst of verzadigde grond kan ongewenst resultaat geven</td></tr>
        </tbody>
      </table></div>
      <h2 id="keuze">Welke gazonmest past bij jouw situatie?</h2>
      <p>Begin bij het gazon en niet bij een algemene voorkeur voor een productsoort. Een pas aangelegd gazon, een grasmat na de winter, onderhoud in juni en een najaarsbeurt hebben verschillende doelen. Ook bodemtype, vocht, gebruiksdruk en eerdere bemesting spelen mee.</p>
      <ol class="steps-list">
        <li><strong>Bepaal het moment.</strong> Kies een product waarvan de toepassingsperiode aansluit op het seizoen.</li>
        <li><strong>Beschrijf het doel.</strong> Gaat het om een vroege start, regulier onderhoud, herstel of voorbereiding op het najaar?</li>
        <li><strong>Controleer de samenstelling.</strong> Vergelijk NPK en eventuele aanvullende voedingsstoffen in plaats van alleen de voorkant van de verpakking.</li>
        <li><strong>Meet het gazon.</strong> Een juiste dosering begint met het werkelijke aantal vierkante meters.</li>
        <li><strong>Bekijk bodem en weer.</strong> Bemest niet automatisch bij droogtestress, vorst, plassen of wanneer groei stilstaat.</li>
        <li><strong>Houd eerdere giften bij.</strong> Combineer producten niet zonder te weten wat al is gegeven.</li>
      </ol>
      <h2 id="dungking">Hoe past Dungking Gazonmest in deze vergelijking?</h2>
      <p><a href="/producten/gazonmest">Dungking Gazonmest</a> is een mestkorrel op basis van insectenmest met NPK 9-3-6 + 4MgO. Het productblad noemt maart-april en juni-juli als toepassingsperioden en 1 kg per 15 m² als richtlijn. De organische grondstof zegt niet dat het product biologisch gecertificeerd is en vervangt de rest van de productspecificatie niet.</p>
      <p>Voor een vroege voorjaarsstart en voor de najaarsfase zijn binnen het assortiment andere samenstellingen beschikbaar. Bekijk daarom ook de <a href="/advies/gazon-bemesten">jaarkalender voor gazonbemesting</a> voordat je kiest.</p>
      <h2 id="misverstanden">Drie misverstanden bij het vergelijken</h2>
      <ul class="check-list content-checks">
        <li><span class="list-icon" aria-hidden="true">✓</span><span><strong>‘Organisch werkt altijd langzaam.’</strong> De werking hangt af van de volledige formulering en de omstandigheden.</span></li>
        <li><span class="list-icon" aria-hidden="true">✓</span><span><strong>‘Kunstmest is automatisch beter voor snel herstel.’</strong> Eerst moet duidelijk zijn waardoor het gazon achteruitgaat.</span></li>
        <li><span class="list-icon" aria-hidden="true">✓</span><span><strong>‘Meer voeding geeft sneller resultaat.’</strong> Overdosering en een verkeerd toepassingsmoment kunnen juist problemen veroorzaken.</span></li>
      </ul>
      <aside class="note-card"><strong>Objectieve keuze:</strong> Eco Yard Supply verkoopt Dungking meststoffen. Deze vergelijking is bedoeld om de keuzecriteria helder te maken, niet om ieder ander product zonder productspecificatie te beoordelen.</aside>
    `,
    faq: [
      ["Is organische gazonmest hetzelfde als biologische gazonmest?", "Nee. Organisch beschrijft de herkomst van grondstoffen; biologisch kan naar een gecontroleerde productiewijze of certificering verwijzen."],
      ["Werkt kunstmest sneller dan organische gazonmest?", "Minerale voedingsstoffen kunnen sneller beschikbaar zijn, maar het resultaat hangt ook af van formulering, dosering, bodem, vocht, temperatuur en de oorzaak van het gazonprobleem."],
      ["Welke mest kiest Eco Yard Supply voor gazononderhoud?", "Eco Yard Supply voert Dungking Gazonmest voor maart-april en juni-juli. Controleer eerst of seizoen, doel en gazonconditie bij dit product passen."],
    ],
    related: ["gazon-bemesten", "organische-mest", "insectenmest"],
    product: { href: "/producten/gazonmest", label: "Bekijk Dungking Gazonmest", note: "Productsamenstelling, periode en dosering voor gericht gazononderhoud." },
  },
  {
    slug: "tuingrond-verbeteren",
    title: "Tuingrond verbeteren: werk aan structuur, bodemleven en voeding",
    seoTitle: "Tuingrond en bodemleven verbeteren | Eco Yard Supply",
    description: "Praktisch stappenplan om arme of verdichte tuingrond te verbeteren. Leer het verschil tussen bodemverbeteraar en meststof.",
    dateModified: "2026-09-30",
    sourceNote: "<p>De Dungking-doseringen en productspecificaties zijn gebaseerd op de aangeleverde productbladen. De aanvullende Vitalmix-informatie komt van Eco Yard Supply (28 september 2026). De actuele verpakking en het productspecifieke toepassingsadvies blijven leidend; een Dungking-dosering geldt niet voor Vitalmix.</p>",
    eyebrow: "Bodemadvies",
    intro: "Tuingrond verbeteren begint niet met zomaar mest strooien. Breng eerst structuur, waterhuishouding, organische stof en gebruik in beeld. Een meststof vult voeding aan; een bodemverbeteraar is primair gericht op eigenschappen van de bodem.",
    summary: "Onderzoek eerst of de grond te nat, te droog, arm, verdicht of weinig actief is. Verbeter daarna gericht met organisch materiaal, passende bewerking, plantenkeuze en zo nodig bemesting. Werk stap voor stap en voorkom dat je één product als oplossing voor ieder bodemprobleem presenteert.",
    body: `
      <h2 id="diagnose">Wat betekent ‘arme grond’?</h2>
      <p>Arme grond kan weinig voeding bevatten, maar ook weinig organische stof hebben, snel uitdrogen of slecht doorwortelbaar zijn. Zandgrond, kleigrond en verstoorde bouwgrond vragen daarom niet dezelfde aanpak. Een eenvoudige profielkuil en, bij grotere projecten, een bodemanalyse geven meer richting dan alleen naar de bovenlaag kijken.</p>
      <h2 id="stappen">Tuingrond verbeteren in 5 stappen</h2>
      <ol class="steps-list">
        <li><strong>Bekijk het profiel.</strong> Let op kleur, geur, wortels, storende lagen, wormen, vocht en verdichting.</li>
        <li><strong>Herstel water en lucht.</strong> Los verdichting en afwateringsproblemen op voordat je voeding toevoegt.</li>
        <li><strong>Voeg organisch materiaal passend toe.</strong> Gebruik materiaal dat bij bodem en beplanting past en meng niet onnodig diep.</li>
        <li><strong>Bescherm de bodem.</strong> Beperk onnodig omspitten en laat bodem niet langdurig kaal of uitgedroogd liggen.</li>
        <li><strong>Bemest op doel.</strong> Kies pas daarna een product voor gazon, border, najaar of nieuwe aanplant.</li>
      </ol>
      <h2 id="verschil">Meststof of bodemverbeteraar?</h2>
      <div class="table-wrap"><table class="advice-table">
        <thead><tr><th></th><th>Meststof</th><th>Bodemverbeteraar</th></tr></thead>
        <tbody>
          <tr><th>Hoofddoel</th><td>Voedingsstoffen leveren aan planten</td><td>Eigenschappen van de bodem ondersteunen</td></tr>
          <tr><th>Keuze op basis van</th><td>Plant, seizoen, tekort en groeidoel</td><td>Structuur, organische stof, vocht en bodemleven</td></tr>
          <tr><th>Kan overlappen?</th><td colspan="2">Ja. Sommige producten hebben beide functies, maar beschrijf de primaire functie volgens productspecificatie.</td></tr>
        </tbody>
      </table></div>
      <h2 id="bodemleven">Hoe kun je bodemleven ondersteunen?</h2>
      <p>Een levende bodem heeft voedsel, vocht, lucht en een zo stabiel mogelijke leefomgeving nodig. Organisch materiaal, wortels en beperkte verstoring kunnen daaraan bijdragen. Vermijd absolute beloften: de reactie van bodemleven hangt af van het uitgangspunt en beheer.</p>
      <p>Voor nieuwe aanplant kan Dungking Aanplantmest relevant zijn. Het productblad beschrijft deze als bodemverbeteraar met ten minste 80% insectenmest. Gebruik de dosering die past bij gazon, border, boom of haag en bekijk de gids <a href="/advies/mest-bij-aanplanten">welke mest bij aanplanten</a>.</p>
      <aside class="note-card"><strong>Voor hoveniers:</strong> bij grotere of terugkerende projecten helpt een eenvoudige bodemcheck om advies en producthoeveelheid vooraf beter te onderbouwen.</aside>

      <h2 id="aanplantgrond">Grond kiezen voor nieuwe aanplant</h2>
      <p>Zoek je een grondmengsel voor de plantplaats? Bekijk <a href="/producten/vitalmix">Vitalmix aanplantgrond in zakken van 50 liter</a>. Dit is een ander product dan Dungking Aanplantmest. Lees het <a href="/advies/aanplantgrond-of-tuinaarde">verschil tussen aanplantgrond en tuinaarde</a> en bereken <a href="/advies/hoeveel-aanplantgrond-nodig">hoeveel liters aanplantgrond je nodig hebt</a>. Stem eventuele extra bemesting af op de voeding die al in het grondmengsel zit.</p>
    `,
    faq: [
      ["Hoe verbeter je arme tuingrond?", "Bepaal eerst of voeding, organische stof, verdichting of waterhuishouding het probleem is. Verbeter vervolgens gericht in plaats van alleen extra mest toe te voegen."],
      ["Wat is het verschil tussen mest en bodemverbeteraar?", "Mest levert primair plantenvoeding; een bodemverbeteraar richt zich vooral op bodemeigenschappen. Een product kan beide functies combineren."],
      ["Kun je bodemleven snel verbeteren?", "Bodemleven reageert op voedsel, vocht, lucht en beheer. Verwacht geen universele termijn; werk aan stabiele omstandigheden en volg de ontwikkeling."],
    ],
    related: ["organische-mest", "mest-bij-aanplanten", "gazon-herstellen"],
    product: { href: "/producten/aanplantmest", label: "Bekijk Aanplantmest", note: "Bodemverbeteraar voor nieuwe gazons, borders, bomen en hagen." },
  },
  {
    slug: "mest-bij-aanplanten",
    title: "Welke mest gebruik je bij nieuwe aanplant?",
    seoTitle: "Welke mest bij aanplanten van bomen, hagen en borders?",
    description: "Advies over aanplantmest voor bomen, hagen, borders, gazon en graszoden. Met productspecifieke dosering en stappenplan.",
    dateModified: "2026-09-30",
    sourceNote: "<p>De Dungking-doseringen en productspecificaties zijn gebaseerd op de aangeleverde productbladen. De aanvullende Vitalmix-informatie komt van Eco Yard Supply (28 september 2026). De actuele verpakking en het productspecifieke toepassingsadvies blijven leidend; een Dungking-dosering geldt niet voor Vitalmix.</p>",
    eyebrow: "Aanplantadvies",
    intro: "Bij nieuwe aanplant zijn bodemcontact, vocht en een onbeschadigde wortelkluit minstens zo belangrijk als bemesting. Kies een aanplantmest die bij de toepassing past, meng volgens voorschrift en voorkom dat geconcentreerde mest direct tegen jonge wortels ligt.",
    summary: "Verbeter eerst de plantplaats, maak de kluit goed vochtig en gebruik een passende dosering. Dungking Aanplantmest wordt in het productblad beschreven voor aanleg van gazon en border en voor bomen en hagen. De hoeveelheid verschilt per toepassing.",
    body: `
      <h2 id="keuze">Wanneer is aanplantmest zinvol?</h2>
      <p>Aanplantmest kan de wortelomgeving en de start van nieuwe beplanting ondersteunen. Het vervangt geen goede grondvoorbereiding, gezonde planten of nazorg. Bij extreem natte, verdichte of uitgedroogde grond moet je eerst die beperking aanpakken.</p>
      <h2 id="dosering">Dosering Dungking Aanplantmest</h2>
      <div class="table-wrap"><table class="advice-table">
        <thead><tr><th>Toepassing</th><th>Richtlijn uit het productblad</th><th>Aandachtspunt</th></tr></thead>
        <tbody>
          <tr><td>Aanleg gazon of graszoden</td><td>1 kg per 10 m²</td><td>Werk gelijkmatig door de voorbereidende bovenlaag</td></tr>
          <tr><td>Aanleg border</td><td>1 kg per 10 m²</td><td>Verdeel over het plantvak; vermijd hoopjes bij wortels</td></tr>
          <tr><td>Bomen en hagen</td><td>0,3 kg per 50 L of 5 kg per 10 strekkende meter</td><td>Stem de gekozen rekeneenheid af op plantgat of haagsleuf</td></tr>
        </tbody>
      </table></div>
      <p>Gebruik altijd de actuele verpakking of het productblad als leidend document. Vraag advies wanneer je werkt met afwijkende plantmaten, gevoelige soorten of bestaande bodemproblemen.</p>
      <h2 id="stappenplan">Bomen, hagen en borders aanplanten</h2>
      <ol class="steps-list">
        <li><strong>Controleer de plantplaats.</strong> Test afwatering en maak verdichte zijkanten van plantgat of sleuf los.</li>
        <li><strong>Maak de kluit vochtig.</strong> Vooral containerplanten mogen niet met een kurkdroge kluit de grond in.</li>
        <li><strong>Bereken de hoeveelheid.</strong> Meet oppervlak, volume of strekkende meters voordat je doseert.</li>
        <li><strong>Meng gelijkmatig.</strong> Volg het productvoorschrift en voorkom geconcentreerd contact met jonge wortels.</li>
        <li><strong>Plant op de juiste diepte.</strong> Te diep planten geeft zuurstof- en vochtproblemen rond de wortelhals.</li>
        <li><strong>Geef water en controleer.</strong> Houd de eerste groeiperiode rekening met weer, bodem en plantsoort.</li>
      </ol>
      <h2 id="gazon">Mest bij graszoden of een nieuw gazon</h2>
      <p>Bij graszoden ligt de prioriteit op vlakke, losse en voldoende vochtige grond met goed contact tussen zode en bodem. Werk de voorgeschreven hoeveelheid aanplantmest vóór het leggen gelijkmatig door de toplaag. Houd de zoden daarna vochtig zonder ze langdurig onder water te zetten.</p>
      <h2 id="product">Wat maakt Dungking Aanplantmest anders?</h2>
      <p>Volgens het aangeleverde productblad bestaat de mest voor ten minste 80% uit insectenmest en heeft deze NPK 4-3-3. Dungking beschrijft het product als bodemverbeteraar voor gazon, border, bomen en hagen. Eco Yard Supply gebruikt bewust geen bredere certificerings- of resultaatsclaims zonder aanvullende onderbouwing.</p>
      <aside class="note-card"><strong>Zakelijk project?</strong> Deel oppervlak, plantlijst, bodemtype, planning en locatie in Noord-Brabant. Dan kan Eco Yard Supply gerichter meedenken over hoeveelheid en toepassing.</aside>

      <h2 id="aanplantgrond">Grond kiezen voor nieuwe aanplant</h2>
      <p>Zoek je een grondmengsel voor de plantplaats? Bekijk <a href="/producten/vitalmix">Vitalmix aanplantgrond in zakken van 50 liter</a>. Dit is een ander product dan Dungking Aanplantmest. Lees het <a href="/advies/aanplantgrond-of-tuinaarde">verschil tussen aanplantgrond en tuinaarde</a> en bereken <a href="/advies/hoeveel-aanplantgrond-nodig">hoeveel liters aanplantgrond je nodig hebt</a>. Stem eventuele extra bemesting af op de voeding die al in het grondmengsel zit.</p>
    `,
    faq: [
      ["Hoeveel aanplantmest gebruik je voor een haag?", "Het Dungking-productblad noemt 5 kg per 10 strekkende meter, of 0,3 kg per 50 liter. Bepaal vooraf welke rekeneenheid bij de aanlegmethode past."],
      ["Kun je aanplantmest direct tegen wortels leggen?", "Voorkom geconcentreerde hoopjes tegen jonge wortels. Verdeel en meng het product volgens het actuele voorschrift."],
      ["Welke mest gebruik je onder graszoden?", "Kies een product dat voor gazonaanleg is bedoeld. Dungking Aanplantmest vermeldt voor nieuw gazon 1 kg per 10 m²."],
    ],
    related: ["mest-voor-graszoden", "beukenhaag-bemesten", "tuingrond-verbeteren"],
    product: { href: "/producten/aanplantmest", label: "Bekijk Dungking Aanplantmest", note: "NPK, toepassingen, dosering en productblad op één pagina." },
  },
  {
    slug: "gazon-bemesten-voorjaar",
    title: "Gazon bemesten in het voorjaar: timing en productkeuze",
    seoTitle: "Gazon bemesten in het voorjaar | Wanneer en hoeveel?",
    description: "Wanneer bemest je het gazon in het voorjaar? Vergelijk Startersmest en Gazonmest, bereken de dosering en voorkom bemesten bij vorst of droogte.",
    dateModified: "2026-12-27",
    eyebrow: "Voorjaarsbemesting",
    intro: "Bemest een gazon in het voorjaar pas wanneer de groei zichtbaar op gang komt en de bodem niet bevroren, kletsnat of uitgedroogd is. Kies Startersmest voor een vroege seizoensstart of Gazonmest voor gericht gazononderhoud in maart en april.",
    summary: "Kijk naar groei en bodem in plaats van alleen naar de kalender. Dungking Startersmest kan volgens het productblad van februari tot mei worden gebruikt; Dungking Gazonmest is voor de eerste onderhoudsbeurt in maart-april bedoeld. Beide vermelden 1 kg per 15 m², maar hebben een andere samenstelling en functie.",
    body: `
      <h2 id="moment">Wanneer begin je met voorjaarsbemesting?</h2>
      <p>Een zonnige februaridag betekent niet automatisch dat het gazon al voeding kan benutten. Wacht tot het gras weer groeit, de bodemtemperatuur oploopt en water voldoende kan wegzakken. Bemesten op een bevroren, verzadigde of zeer droge bodem vergroot de kans dat voeding niet op de juiste plek terechtkomt.</p>
      <p>Loop ook eerst een ronde over het gazon. Kale plekken, plassen, een dikke viltlaag of schade door intensief gebruik vragen mogelijk om herstel vóór of naast de bemesting.</p>
      <h2 id="voorjaarscontrole">Gazononderhoud in het voorjaar: eerst controleren</h2>
      <div class="table-wrap"><table class="advice-table">
        <thead><tr><th>Wat zie je?</th><th>Wat betekent dit voor bemesten?</th></tr></thead>
        <tbody>
          <tr><td>Gras groeit en bodem is licht vochtig</td><td>Een geplande voorjaarsgift kan passen wanneer het product voor deze periode bedoeld is</td></tr>
          <tr><td>Nachtvorst of bevroren bovenlaag</td><td>Wacht tot bodem en gras weer actief zijn</td></tr>
          <tr><td>Plassen of sponsachtige grond</td><td>Los afwatering of verdichting eerst op; voeg niet direct voeding toe</td></tr>
          <tr><td>Droge, vale grasmat</td><td>Herstel vocht en vermijd strooien vlak voor een droge periode</td></tr>
          <tr><td>Kale plekken en weinig wortels</td><td>Combineer de diagnose zo nodig met herstel of doorzaaien; mest alleen is niet voldoende</td></tr>
        </tbody>
      </table></div>
      <h2 id="kiezen">Startersmest of Gazonmest?</h2>
      <div class="table-wrap"><table class="advice-table">
        <thead><tr><th>Keuze</th><th>Periode productblad</th><th>Doel</th><th>Dosering</th></tr></thead>
        <tbody>
          <tr><td><a href="/producten/startersmest">Dungking Startersmest</a></td><td>Februari - mei</td><td>Vroege start voor gazon en border</td><td>1 kg per 15 m²</td></tr>
          <tr><td><a href="/producten/gazonmest">Dungking Gazonmest</a></td><td>Maart - april</td><td>Gericht gazononderhoud, groei en beworteling</td><td>1 kg per 15 m²</td></tr>
        </tbody>
      </table></div>
      <p>Gebruik de producten niet automatisch tegelijk. Kies op basis van moment, doel, conditie en eerder uitgevoerde bemesting. Bij twijfel kan Eco Yard Supply helpen bepalen welke voorjaarsbeurt het beste aansluit.</p>
      <h2 id="planning">Praktische planning voor het voorjaar</h2>
      <p>Maak vóór het strooien een korte onderhoudsplanning. Noteer wanneer je voor het laatst hebt bemest, wanneer je wilt maaien en of herstelwerk zoals beluchten of doorzaaien nodig is. Zo voorkom je dat meerdere ingrepen in een korte periode extra stress veroorzaken.</p>
      <p>Na een voorjaarsgift is niet iedere verkleuring een signaal voor meer mest. Geef het product en het gazon tijd, houd vocht en groei bij en beoordeel pas daarna of in juni of juli een onderhoudsbeurt met Gazonmest nodig is.</p>
      <h2 id="stappen">Voorjaarsbemesting in 6 stappen</h2>
      <ol class="steps-list">
        <li><strong>Controleer de bodem.</strong> Wacht bij vorst, plassen of aanhoudende droogte.</li>
        <li><strong>Ruim blad en losse resten op.</strong> De korrels moeten gelijkmatig op de grasmat terechtkomen.</li>
        <li><strong>Maai alleen wanneer het gras groeit.</strong> Maai niet extreem kort en geef de grasmat kort herstel.</li>
        <li><strong>Meet het oppervlak.</strong> Deel het aantal vierkante meters door 15 om de hoeveelheid in kilogram te berekenen.</li>
        <li><strong>Strooi kruislings.</strong> Verdeel de hoeveelheid in twee helften voor een egaler patroon.</li>
        <li><strong>Volg vocht en weer.</strong> Beregen bij uitblijvende regen wanneer het productvoorschrift dit adviseert.</li>
      </ol>
      <h2 id="rekenvoorbeeld">Rekenvoorbeeld voor 120 m²</h2>
      <p>Bij een dosering van 1 kg per 15 m² is voor 120 m² in totaal 8 kg nodig. Weeg de hoeveelheid af en gebruik niet een hele extra zak omdat dit gemakkelijker uitkomt.</p>
      <aside class="note-card"><strong>Niet direct opnieuw bemesten.</strong> Zowel het product, het weer als het maaibeheer beïnvloeden wat je ziet. Wacht de opgegeven werkingsperiode af en beoordeel daarna opnieuw.</aside>
<p>Noteer je eerste gift in het <a href="/advies/gazon-bemesten-schema">bemestingsschema voor je gazon</a>.</p>
    `,
    faq: [
      ["In welke maand bemest je het gazon in het voorjaar?", "De groeiomstandigheden zijn belangrijker dan één vaste maand. Startersmest vermeldt februari-mei; Gazonmest vermeldt maart-april. Wacht bij vorst, verzadiging of droogtestress."],
      ["Kun je gazonmest strooien bij nachtvorst?", "Wacht liever tot de bodem niet bevroren is en het gras actief groeit. Zo voorkom je een slecht benut toepassingsmoment."],
      ["Hoeveel voorjaarsmest heb je nodig?", "Startersmest en Gazonmest vermelden beide 1 kg per 15 m². Meet het oppervlak en controleer altijd het actuele etiket."],
    ],
    related: ["gazon-bemesten", "gazon-herstellen", "gazon-bemesten-najaar"],
    product: { href: "/producten/startersmest", label: "Vergelijk met Startersmest", note: "Voor gazons en borders die vroeg in het seizoen een gerichte start nodig hebben." },
  },
  {
    slug: "gazon-bemesten-najaar",
    title: "Gazon bemesten in het najaar: sterker de winter in",
    seoTitle: "Gazon bemesten in het najaar | Najaarsmest en dosering",
    description: "Praktische gids voor gazonbemesting in september, oktober en november. Met verschil tussen voorjaars- en najaarsmest en dosering per m².",
    dateModified: "2026-12-27",
    eyebrow: "Najaarsbemesting",
    intro: "Najaarsbemesting heeft een ander doel dan een voorjaarsbeurt. In plaats van vooral snelle groei draait het om een samenstelling die past bij afharding en winterweerbaarheid, toegepast terwijl het gazon en de bodem nog actief zijn.",
    summary: "Gebruik voor het gazon in september-november een passende najaarsmest. De Dungking Border- en Najaarsmest vermeldt voor deze fase 1 kg per 10 m². Ruim blad op, strooi gelijkmatig en bemest niet op bevroren, verzadigde of uitgedroogde grond.",
    body: `
      <h2 id="waarom">Waarom gebruik je een andere mest in het najaar?</h2>
      <p>Voorjaarsbemesting ondersteunt de start en groei van de grasmat. Later in het jaar wil je voorkomen dat je zonder plan vooral zachte bladgroei stimuleert. Een najaarssamenstelling legt meer nadruk op de voorbereiding op koudere, nattere en donkerdere maanden.</p>
      <p>Dungking Border- en Najaarsmest heeft NPK 6-3-12 + 3MgO. Het productblad noemt deze mest voor het afharden van gazons en sportvelden en voor gebruik bij borders, heesters, bomen en andere geschikte gewassen.</p>
      <h2 id="wanneer">Wanneer strooi je najaarsmest op het gazon?</h2>
      <div class="table-wrap"><table class="advice-table">
        <thead><tr><th>Periode</th><th>Beoordeling</th><th>Aanpak</th></tr></thead>
        <tbody>
          <tr><td>September</td><td>Bodem is vaak nog warm en gras groeit meestal nog</td><td>Geschikt moment wanneer vocht en conditie goed zijn</td></tr>
          <tr><td>Oktober</td><td>Groei vertraagt en bladval neemt toe</td><td>Ruim blad op en kies een droge strooidag</td></tr>
          <tr><td>November</td><td>Alleen toepassen zolang omstandigheden het toelaten</td><td>Niet strooien op vorst, plassen of gestrest gras</td></tr>
        </tbody>
      </table></div>
      <p>Het Border- en Najaarsmest-productblad vermeldt voor de bredere toepassing september-december. De gazonrichtlijn op de Gazonmest-flyer noemt september-november. Voor gazonadvies houden we daarom de specifiekere gazonperiode aan. Bekijk voor andere tuinonderdelen de <a href="/advies/tuin-bemesten">bemestingskalender per toepassing</a>.</p>
      <h2 id="dosering">Hoeveel najaarsmest per m²?</h2>
      <p>De richtlijn is 1 kg per 10 m². Voor 80 m² is dat 8 kg; voor 150 m² is dat 15 kg. Meet het werkelijke grasoppervlak en trek borders, terras en vijver af.</p>
      <h2 id="stappen">Zo pak je een najaarsbeurt aan</h2>
      <ol class="steps-list">
        <li><strong>Verwijder blad.</strong> Een dikke bladlaag belemmert een gelijkmatige verdeling en houdt het gazon lang nat.</li>
        <li><strong>Beoordeel de bodem.</strong> Los structurele plassen of verdichting niet op met extra mest.</li>
        <li><strong>Meet en weeg.</strong> Reken de producthoeveelheid uit vóór het vullen van de strooier.</li>
        <li><strong>Strooi gelijkmatig.</strong> Werk kruislings en voorkom overlap langs randen.</li>
        <li><strong>Blijf normaal onderhouden.</strong> Maai zolang het gras groeit, maar scalpeer het gazon niet.</li>
      </ol>
      <aside class="note-card"><strong>Mos in het najaar?</strong> Najaarsmest is geen mosbestrijder. Onderzoek ook licht, vocht, verdichting en maaihoogte.</aside>
<p>Vergelijk je eerdere giften in de <a href="/advies/gazon-bemesten-schema">jaarkalender voor gazonmest</a>.</p>
    `,
    faq: [
      ["Welke mest gebruik je voor het gazon in het najaar?", "Kies een najaarssamenstelling die past bij afharding. Binnen het assortiment is dat Dungking Border- en Najaarsmest."],
      ["Kun je in november nog gazonmest strooien?", "Dat kan alleen zolang bodem en gras nog geschikt zijn. Bemest niet bij vorst, verzadiging of wanneer groei volledig stilvalt."],
      ["Hoeveel najaarsmest strooi je?", "Dungking Border- en Najaarsmest vermeldt 1 kg per 10 m² in de najaarsperiode."],
    ],
    related: ["gazon-bemesten", "gazon-bemesten-voorjaar", "gazon-herstellen"],
    product: { href: "/producten/bordermest", label: "Bekijk Border- en Najaarsmest", note: "NPK 6-3-12 + 3MgO voor borders en de latere seizoensfase." },
  },
  {
    slug: "mest-voor-graszoden",
    title: "Welke mest gebruik je bij het leggen van graszoden?",
    seoTitle: "Mest voor graszoden en een nieuw gazon | Stappenplan",
    description: "Welke mest gebruik je bij graszoden? Bereid de bodem voor, bereken 1 kg aanplantmest per 10 m² en lees wanneer je later opnieuw bemest.",
    dateModified: "2026-08-31",
    eyebrow: "Nieuw gazon",
    intro: "Bij graszoden bepaalt vooral de voorbereiding of jonge wortels contact maken met de ondergrond. Gebruik aanplantmest vóór het leggen volgens voorschrift, verdeel gelijkmatig door de toplaag en houd de zoden daarna consequent vochtig.",
    summary: "Dungking Aanplantmest vermeldt voor de aanleg van een gazon 1 kg per 10 m². Werk de afgewogen hoeveelheid gelijkmatig door de voorbereide bovenlaag, leg de graszoden direct en voorkom uitdroging. Voeg niet kort daarna op eigen initiatief nog een tweede mestgift toe.",
    body: `
      <h2 id="voorbereiding">Wat hebben nieuwe graszoden nodig?</h2>
      <p>Nieuwe zoden hebben een vlakke, losse maar stabiele bodem nodig, zonder storende verdichting of wateroverlast. Verwijder puin en hardnekkige wortelresten, egaliseer zorgvuldig en laat de ondergrond niet kurkdroog worden voordat je begint.</p>
      <p>De mestkeuze is maar één onderdeel van de aanleg. Slecht bodemcontact, uitgedroogde rollen of onvoldoende water kunnen niet worden gecompenseerd met een ruimere mestgift.</p>
      <h2 id="dosering">Hoeveel aanplantmest onder graszoden?</h2>
      <p>Het productblad van Dungking Aanplantmest geeft voor gazonaanleg een richtlijn van 1 kg per 10 m². Reken dus 5 kg voor 50 m² en 12 kg voor 120 m². Meet alleen het oppervlak waarop werkelijk gras komt.</p>
      <div class="table-wrap"><table class="advice-table">
        <thead><tr><th>Oppervlak</th><th>Hoeveelheid bij 1 kg/10 m²</th><th>Controle</th></tr></thead>
        <tbody><tr><td>25 m²</td><td>2,5 kg</td><td>Weeg af; niet grof afronden</td></tr><tr><td>50 m²</td><td>5 kg</td><td>Verdeel in twee strooirichtingen</td></tr><tr><td>100 m²</td><td>10 kg</td><td>Werk vak voor vak</td></tr></tbody>
      </table></div>
      <h2 id="leggen">Graszoden leggen in 7 stappen</h2>
      <ol class="steps-list">
        <li><strong>Controleer afwatering.</strong> Los plassen en verdichte lagen vóór de aanleg op.</li>
        <li><strong>Maak de bovenlaag los.</strong> Zorg voor een fijne, doorwortelbare structuur.</li>
        <li><strong>Bereken de mest.</strong> Gebruik 1 kg per 10 m² en weeg de totale hoeveelheid.</li>
        <li><strong>Verdeel en meng.</strong> Werk de mest gelijkmatig door de toplaag; laat geen hoopjes liggen.</li>
        <li><strong>Egaliseer en leg direct.</strong> Voorkom dat uitgerolde zoden uitdrogen of lang opgestapeld blijven.</li>
        <li><strong>Druk aan.</strong> Zorg voor goed contact tussen zode en bodem zonder de grond dicht te rijden.</li>
        <li><strong>Beregen zorgvuldig.</strong> Houd de wortelzone vochtig en pas water aan op weer en bodem.</li>
      </ol>
      <h2 id="wanneer">Wanneer moet je graszoden bemesten?</h2>
      <div class="table-wrap"><table class="advice-table">
        <thead><tr><th>Moment</th><th>Doel</th><th>Aanpak</th></tr></thead>
        <tbody>
          <tr><td>Vóór het leggen</td><td>De voorbereide wortelzone gelijkmatig behandelen</td><td>Aanplantmest volgens 1 kg per 10 m² door de toplaag werken</td></tr>
          <tr><td>Direct na het leggen</td><td>Bodemcontact en beworteling ondersteunen</td><td>Goed aandrukken en consequent water geven; niet automatisch extra mest strooien</td></tr>
          <tr><td>Na zichtbare beworteling</td><td>Beoordelen of regulier onderhoud nodig is</td><td>Kijk naar seizoen, groei, kleur, bodem en wat bij aanleg al is gebruikt</td></tr>
        </tbody>
      </table></div>
      <h2 id="nazorg">Wanneer opnieuw bemesten?</h2>
      <p>Geef de graszoden eerst tijd om vast te groeien. Controleer door voorzichtig aan een hoek te voelen of de zode weerstand geeft en nieuwe wortels contact maken met de bodem. Het juiste vervolg hangt af van aanlegmoment, productwerking, groei en seizoen.</p>
      <p>Gebruik niet automatisch kort na de aanleg Gazonmest. Wanneer het gazon goed is aangeslagen, kies je een volgende onderhoudsbeurt via de <a href="/advies/gazon-bemesten">jaarkalender voor gazonbemesting</a>. Vraag advies als je niet weet wat al in bodem of zode aanwezig was.</p>
      <aside class="note-card"><strong>Veelgemaakte fout:</strong> extra voeding compenseert geen slecht bodemcontact, verdichting of te weinig water.</aside>
    `,
    faq: [
      ["Welke mest gebruik je onder graszoden?", "Dungking Aanplantmest is volgens het productblad geschikt voor gazonaanleg met 1 kg per 10 m²."],
      ["Strooi je mest boven of onder graszoden?", "Werk de afgewogen aanplantmest vóór het leggen gelijkmatig door de voorbereide toplaag volgens het productvoorschrift."],
      ["Wanneer moet je graszoden na het leggen bemesten?", "Niet automatisch direct na aanleg. Laat de zoden eerst wortelen en beoordeel daarna seizoen, groei, bodem en de al gebruikte aanplantmest."],
    ],
    related: ["mest-bij-aanplanten", "gazon-bemesten", "tuingrond-verbeteren"],
    product: { href: "/producten/aanplantmest", label: "Bekijk Aanplantmest voor gazonaanleg", note: "Bodemverbeteraar met een productspecifieke richtlijn van 1 kg per 10 m²." },
  },
  {
    slug: "beukenhaag-bemesten",
    title: "Beukenhaag bemesten: nieuwe aanplant en bestaande haag",
    seoTitle: "Mest voor beukenhaag | Aanplant en onderhoud uitgelegd",
    description: "Welke mest gebruik je voor een beukenhaag? Lees het verschil tussen nieuwe aanplant en een bestaande haag, inclusief doseerrichtlijnen.",
    eyebrow: "Haagadvies",
    intro: "Maak bij een beukenhaag onderscheid tussen aanplanten en onderhouden. Bij een nieuwe haag draait het om bodemvoorbereiding en wortelcontact; een bestaande haag bemest je alleen gericht op basis van seizoen, groei en bodemconditie.",
    summary: "Voor nieuwe hagen vermeldt Dungking Aanplantmest 5 kg per 10 strekkende meter of 0,3 kg per 50 liter. Voor een bestaande beukenhaag is geen aparte productspecifieke dosering beschikbaar: beoordeel eerst bodem, groei en seizoen en gebruik alleen een product dat aantoonbaar voor heesters of hagen past.",
    dateModified: "2026-12-27",
    body: `
      <h2 id="nieuw-of-bestaand">Nieuwe of bestaande beukenhaag?</h2>
      <div class="table-wrap"><table class="advice-table">
        <thead><tr><th>Situatie</th><th>Belangrijkste doel</th><th>Passende route</th></tr></thead>
        <tbody><tr><td>Nieuwe beukenhaag</td><td>Doorwortelbare plantstrook, vocht en vestiging</td><td><a href="/producten/aanplantmest">Aanplantmest</a> volgens haagrichtlijn</td></tr><tr><td>Bestaande haag in voorjaar/zomer</td><td>Alleen voeden wanneer groei en bodem dat vragen</td><td>Vraag productadvies; voorkom een automatische standaardgift</td></tr><tr><td>Bestaande haag richting najaar</td><td>Afharding en winterfase ondersteunen</td><td><a href="/producten/bordermest">Border- en Najaarsmest</a> kan passen bij heesters, na controle</td></tr></tbody>
      </table></div>
      <h2 id="aanplant">Aanplantmest voor een nieuwe beukenhaag</h2>
      <p>Het Dungking-productblad noemt voor bomen en hagen 0,3 kg per 50 liter of 5 kg per 10 strekkende meter. Kies vooraf één passende rekeneenheid voor de werkwijze; tel beide richtlijnen niet bij elkaar op.</p>
      <ol class="steps-list">
        <li><strong>Maak een ruime plantsleuf.</strong> Los verdichte wanden en bodem op.</li>
        <li><strong>Controleer de wortels.</strong> Laat wortels niet uitdrogen tijdens het werk.</li>
        <li><strong>Meet de strekkende meters.</strong> Voor 20 meter is de productrichtlijn 10 kg.</li>
        <li><strong>Verdeel volgens voorschrift.</strong> Vermijd geconcentreerde mest direct tegen jonge wortels.</li>
        <li><strong>Plant op gelijke diepte.</strong> Druk aan zonder de sleuf volledig dicht te rijden.</li>
        <li><strong>Geef water en controleer.</strong> Vooral het eerste groeiseizoen blijft vochtbeheer belangrijk.</li>
      </ol>
      <h2 id="bestaand">Een bestaande beukenhaag bemesten</h2>
      <p>Kijk eerst naar scheutgroei, bladkleur, vocht, concurrentie van gras en verdichting langs de haag. Geel of bruin blad betekent niet automatisch een voedingstekort. Bij structurele problemen kan een bodemcontrole zinvoller zijn dan direct mest strooien.</p>
      <p>Border- en Najaarsmest wordt door Dungking onder meer genoemd voor heesters en bomen. Omdat het productblad geen aparte beukenhaagdosering geeft, adviseert Eco Yard Supply de hoeveelheid en het moment liever op basis van de werkelijke situatie.</p>
      <aside class="note-card"><strong>Regionaal project?</strong> Stuur lengte, plantmaat, aanplantdatum, bodemtype en foto's mee voor gerichter advies in Noord-Brabant.</aside>
<p>Combineer je haag met gras en borders? Bekijk het <a href="/advies/onderhoudsschema-tuin">onderhoudsschema voor de hele tuin</a>.</p>
    `,
    faq: [
      ["Hoeveel aanplantmest gebruik je voor een beukenhaag?", "Dungking Aanplantmest vermeldt voor hagen 5 kg per 10 strekkende meter, of 0,3 kg per 50 liter. Gebruik één passende rekeneenheid."],
      ["Wanneer bemest je een bestaande beukenhaag?", "Beoordeel groei, bodem en seizoen voordat je bemest. Er is geen universeel moment dat voor iedere haag en bodem gelijk is."],
      ["Waarom wordt een beukenhaag bruin?", "Bruin blad kan normaal winterblad zijn, maar ook samenhangen met droogte, wortelschade, natte grond of andere stress. Stel eerst de oorzaak vast."],
    ],
    related: ["mest-bij-aanplanten", "tuingrond-verbeteren", "organische-mest"],
    product: { href: "/producten/aanplantmest", label: "Bekijk Aanplantmest voor hagen", note: "Met doseerrichtlijnen per strekkende meter of per 50 liter." },
  },
  {
    slug: "fruitbomen-bemesten",
    title: "Fruitbomen bemesten: nieuwe boom of bestaande boomgaard",
    seoTitle: "Mest voor fruitbomen | Aanplant, voorjaar en najaar",
    description: "Welke mest gebruik je voor fruitbomen? Vergelijk aanplantmest voor nieuwe bomen met Border- en Najaarsmest voor bestaande fruitbomen.",
    eyebrow: "Bomenadvies",
    intro: "Een nieuwe fruitboom en een dragende boom vragen niet dezelfde aanpak. Bij aanplant zijn wortelomgeving, plantdiepte en water leidend; bij bestaande bomen kijk je naar bodem, groei, vruchtbelasting en seizoen voordat je bemest.",
    summary: "Dungking Aanplantmest vermeldt voor nieuwe bomen 0,3 kg per 50 liter. Dungking Border- en Najaarsmest noemt fruitbomen expliciet als geschikte toepassing en geeft oppervlaktesdoseringen per seizoen. Strooi nooit als een hoop tegen de stam en vertaal een m²-richtlijn niet zonder meting naar een willekeurige hoeveelheid per boom.",
    body: `
      <h2 id="situatie">Welke situatie heb je?</h2>
      <div class="table-wrap"><table class="advice-table">
        <thead><tr><th>Situatie</th><th>Passend product</th><th>Richtlijn productblad</th></tr></thead>
        <tbody><tr><td>Nieuwe fruitboom</td><td><a href="/producten/aanplantmest">Dungking Aanplantmest</a></td><td>0,3 kg per 50 liter bij bomen/hagen</td></tr><tr><td>Bestaande fruitboom, maart-april</td><td><a href="/producten/bordermest">Border- en Najaarsmest</a></td><td>1 kg per 15 m² behandeld oppervlak</td></tr><tr><td>Bestaande fruitboom, juni-juli</td><td>Border- en Najaarsmest</td><td>1 kg per 15 m² behandeld oppervlak</td></tr><tr><td>Najaarsfase, september-december</td><td>Border- en Najaarsmest</td><td>1 kg per 10 m² behandeld oppervlak</td></tr></tbody>
      </table></div>
      <h2 id="nieuwe-boom">Een nieuwe fruitboom aanplanten</h2>
      <p>Maak het plantgat niet alleen breed genoeg, maar voorkom ook een harde, gladde wand waarin water blijft staan. Houd de wortelhals op de juiste hoogte en meng aanplantmest gelijkmatig volgens voorschrift. Een overvolle mestconcentratie in het plantgat is geen vervanging voor goede grond.</p>
      <h2 id="bestaande-boom">Bestaande fruitbomen gericht bemesten</h2>
      <p>Meet het bodemoppervlak dat je werkelijk behandelt. Houd afstand tot de stam en verdeel over de bewortelde zone. De kroonrand kan richting geven, maar wortels houden zich niet aan een perfecte cirkel. Pas de aanpak aan op bestrating, gras, onderbegroeiing en helling.</p>
      <p>Let naast bladkleur ook op scheutlengte, bloem- en vruchtbelasting, droogte en snoei. Een zeer sterke, zachte groei is niet altijd gewenst bij een fruitboom. Meer voeding is daarom niet automatisch beter.</p>
      <h2 id="stappen">Praktisch stappenplan</h2>
      <ol class="steps-list"><li><strong>Bepaal leeftijd en doel.</strong> Aanplant, herstel en productie vragen een andere afweging.</li><li><strong>Controleer bodem en vocht.</strong> Los water- of verdichtingsproblemen eerst op.</li><li><strong>Meet het behandelde oppervlak.</strong> Baseer de hoeveelheid niet op een schatting per boom.</li><li><strong>Weeg en verdeel.</strong> Strooi egaal en niet tegen de stam.</li><li><strong>Volg groei en vruchtzetting.</strong> Evalueer pas na voldoende tijd en houd rekening met het weer.</li></ol>
      <aside class="note-card"><strong>Soortspecifiek advies:</strong> appel, peer, pruim en andere fruitbomen kunnen verschillen in groei, onderstam en standplaats. Deel die informatie bij een adviesaanvraag.</aside>
    `,
    faq: [
      ["Welke mest is geschikt voor fruitbomen?", "Dungking Border- en Najaarsmest noemt fruitbomen als toepassing. Voor een nieuwe boom kan Aanplantmest passen."],
      ["Hoeveel mest geef je per fruitboom?", "Het productblad geeft een dosering per m², niet één hoeveelheid per boom. Meet het werkelijk behandelde bodemoppervlak."],
      ["Kun je mest tegen de stam strooien?", "Nee. Verdeel de mest gelijkmatig over de behandelde wortelzone en voorkom een geconcentreerde hoop tegen de stam."],
    ],
    related: ["mest-bij-aanplanten", "tuingrond-verbeteren", "organische-mest"],
    product: { href: "/producten/bordermest", label: "Bekijk Border- en Najaarsmest", note: "Productblad noemt fruitbomen expliciet en geeft doseerrichtlijnen per m²." },
  },
];

export const adviceHub = {
  title: "Advies over gazon, bemesting en aanplant",
  seoTitle: "Tuinadvies: graszaad, bemesting en aanplant | Eco Yard Supply",
  description: "Praktische kennisbank over graszaad zaaien, gazon en tuin bemesten, insectenmest, aanplantgrond en bodem. Bekijk alle adviesartikelen.",
};
