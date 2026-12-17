// De 9 gidsartikelen (16 december 2026). Elk artikel wordt een pagina via simplePage in tools/build.js.
// Alleen feiten die gecheckt zijn; bronnen staan onderaan elk artikel. Regels kunnen veranderen: datum staat op de pagina.
const L = (href, txt) => `<a href="${href}" rel="noopener" target="_blank">${txt}</a>`;
const src = list => `<section><h2>Bronnen</h2><ul class="tips">${list.map(([h, t]) => `<li>${L(h, t)}</li>`).join('')}</ul></section>`;
const faq = list => `<section><h2>Veelgestelde vragen</h2>${list.map(([q, a]) => `<h3>${q}</h3><p>${a}</p>`).join('\n')}</section>`;
const cta = `<div class="book"><h2>Huizen waar 16+ mag</h2><p>Bekijk de huizen in Albufeira, Lloret de Mar en Chersonissos waar de verhuurder groepen vanaf 16 jaar heeft bevestigd.</p><a class="cta" href="../#alle-huizen">Bekijk alle huizen</a></div>`;
const RIJK = 'https://www.rijksoverheid.nl/documenten/formulieren/2014/02/06/formulier-toestemming-reizen-met-minderjarige-naar-het-buitenland';
const KMAR = 'https://Marechaussee.nl/binaries/marechaussee/documenten/publicaties/2023/12/06/formulier-toestemming-reizen-met-minderjarig-kind-naar-het-buitenland/Toestemming-voor-reizen-met-een-minderjarige-naar-het-buitenland.pdf';
const RIJK_QA = 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/reizen-met-kinderen/moet-ik-een-toestemmingsformulier-invullen-als-mijn-kind-alleen-naar-het-buitenland-reist';
const PT = 'https://www2.gov.pt/en/cidadaos-europeus-viajar-viver-e-fazer-negocios-em-portugal/viajar-para-portugal';
const ES = 'https://sede.policia.gob.es/portalCiudadano/%5Fen/tramites_ciudadania_documentacionviajar.php';
const GR = 'https://www.mfa.gr/en/services/dioikitikes-upotheseis/taxidiotika-eggrapha-gia-anelikous-ellada/';
const EU = 'https://europa.eu/youreurope/citizens/travel/entry-exit/travel-documents-minors/';
const AIRBNB = 'https://www.airbnb.com/help/article/2876';
const BOOKING = 'https://www.booking.com/content/terms.html';

const ARTIKELEN = [
{
  slug: 'toestemmingsformulier-ouders-vakantie',
  title: 'Toestemmingsformulier ouders voor vakantie | Vriendenvilla',
  desc: 'Op vakantie zonder ouders met 16 of 17 jaar? Zo regel je het toestemmingsformulier van je ouders, in het Nederlands en Engels, plus wat je erbij moet doen.',
  h1: 'Toestemmingsformulier van je ouders voor een vakantie zonder ouders',
  lead: 'Kort antwoord: gebruik het officiële formulier van de Rijksoverheid ("Toestemming reizen met minderjarige naar het buitenland"). Je ouders vullen het in en ondertekenen het, en je neemt een kopie van hun paspoort of ID mee. Het is in Nederland niet verplicht, maar wel sterk aangeraden, en voor Portugal en Griekenland heb je het echt nodig.',
  body: `<section><h2>Welk formulier heb je nodig?</h2>
<p class="answer">Het formulier "Toestemming reizen met minderjarige naar het buitenland" van de Rijksoverheid en de Koninklijke Marechaussee. Er is ook een Engelse versie ("Consent letter for minors travelling abroad"), die buitenlandse grenspolitie makkelijker kan lezen.</p>
<ul class="tips"><li>${L(RIJK, 'Formulier bij de Rijksoverheid (Nederlands en Engels)')}</li><li>${L(KMAR, 'Formulier van de Marechaussee (pdf)')}</li></ul>
<p>Per kind vul je één formulier in. Reizen jullie met een groep, dan heeft dus iedereen onder de 18 een eigen formulier van zijn of haar eigen ouders nodig.</p></section>
<section><h2>Zo vul je het in, stap voor stap</h2>
<ol class="steps">
<li><b>Download het formulier</b> (liefst de Nederlandse én de Engelse versie).</li>
<li><b>Je ouder(s) met gezag vullen hun gegevens in</b> en die van jou: naam, geboortedatum, paspoort- of ID-nummer.</li>
<li><b>Vul de reis in:</b> bestemming, vertrek- en terugkomdatum en het adres van het vakantiehuis.</li>
<li><b>Laat het ondertekenen</b> door je ouder(s) met gezag. Hebben allebei je ouders gezag, laat dan allebei tekenen.</li>
<li><b>Voeg kopieën toe</b> van het paspoort of de ID-kaart van je ouders, en eventueel een uittreksel uit de BRP (gemeente) waarop staat wie je ouders zijn.</li>
<li><b>Neem alles mee in je handbagage</b>, samen met je eigen geldige paspoort of ID-kaart.</li>
</ol></section>
<section><h2>Wat vragen Portugal, Spanje en Griekenland?</h2>
<table class="cmp"><tbody>
<tr><td><b>Portugal (Albufeira)</b></td><td>Minderjarigen die zonder ouder reizen, hebben een schriftelijke toestemming nodig. Zonder dat document kan Portugal je weigeren. Volgens het Amerikaanse ministerie van Buitenlandse Zaken moet de handtekening officieel gewaarmerkt zijn. Laat de handtekening van je ouders daarom voor de zekerheid legaliseren bij de gemeente of een notaris.</td></tr>
<tr><td><b>Spanje (Lloret de Mar)</b></td><td>Spanje vraagt dit niet van buitenlandse minderjarigen op vakantie. De luchtvaartmaatschappij kan er wel om vragen, dus neem het formulier toch mee.</td></tr>
<tr><td><b>Griekenland (Chersonissos)</b></td><td>Griekenland vraagt een verklaring die door beide ouders is ondertekend, met handtekeningen die officieel zijn gewaarmerkt (in Nederland: legalisatie bij de gemeente of notaris).</td></tr>
</tbody></table>
<p>Regels kunnen veranderen. Check vlak voor vertrek de site van de ambassade van het land waar je naartoe gaat.</p></section>
${faq([
  ['Is een toestemmingsformulier verplicht?', 'In Nederland niet, maar de Rijksoverheid raadt het sterk aan. Portugal en Griekenland vragen wel een schriftelijke toestemming als je zonder ouder reist.'],
  ['Moeten allebei mijn ouders tekenen?', 'Hebben allebei je ouders gezag, laat dan allebei tekenen. Voor Griekenland is de handtekening van beide ouders nodig.'],
  ['Wat is legaliseren van een handtekening?', 'Je ouder zet de handtekening bij de gemeente of een notaris, die bevestigt dat de handtekening echt is. Bij de gemeente kost dat meestal een klein bedrag; maak er op tijd een afspraak voor.'],
  ['Heb ik ook een formulier nodig voor het vakantiehuis?', 'Soms. Sommige verhuurders vragen een toestemmingsformulier van je ouders met een kopie van hun ID. Bij de huizen op Vriendenvilla staat dat onder "Wat moet je regelen?".'],
])}
${cta}
${src([[RIJK, 'Rijksoverheid: formulier toestemming reizen met minderjarige'], [RIJK_QA, 'Rijksoverheid: toestemmingsformulier als je kind alleen reist'], [PT, 'Portugese overheid: reizen naar Portugal (minderjarigen)'], [ES, 'Spaanse politie: reisdocumenten minderjarigen'], [GR, 'Grieks ministerie van Buitenlandse Zaken: reisdocumenten minderjarigen'], [EU, 'Europese Unie: documenten voor minderjarigen']])}`,
  faq: [['Is een toestemmingsformulier verplicht?', 'In Nederland niet, maar de Rijksoverheid raadt het sterk aan. Portugal en Griekenland vragen wel een schriftelijke toestemming als je zonder ouder reist.'], ['Moeten allebei mijn ouders tekenen?', 'Hebben allebei je ouders gezag, laat dan allebei tekenen. Voor Griekenland is de handtekening van beide ouders nodig.']],
},
{
  slug: 'vakantie-zonder-ouders-16-17-jaar',
  title: 'Vakantie zonder ouders met 16 of 17 jaar | Vriendenvilla',
  desc: 'Mag je met 16 of 17 jaar op vakantie zonder ouders? Wat mag wel en niet: boeken, papieren, alcohol, uitgaan en wat je ouders moeten regelen.',
  h1: 'Op vakantie zonder ouders met 16 of 17 jaar: wat mag wel en niet?',
  lead: 'Kort antwoord: ja, met 16 of 17 jaar mag je zonder ouders op vakantie in Europa. Maar je kunt niet zelf boeken, je hebt toestemming van je ouders nodig, en in Portugal, Spanje en Griekenland mag je pas vanaf 18 alcohol kopen of drinken.',
  body: `<section><h2>Wat mag wel?</h2>
<ul class="tips"><li>Zonder ouders reizen binnen Europa, met een geldig paspoort of ID-kaart.</li><li>In een vakantiehuis verblijven, als de verhuurder heeft bevestigd dat een groep zonder 18-plusser welkom is.</li><li>Een jongerenreis met reisleiding boeken (vaak vanaf 15 of 16 jaar).</li></ul></section>
<section><h2>Wat mag niet (of alleen via een volwassene)?</h2>
<table class="cmp"><tbody>
<tr><td><b>Zelf boeken</b></td><td>Nee. Op Booking.com en Airbnb moet je 18 zijn om te boeken. Een ouder boekt voor jullie.</td></tr>
<tr><td><b>Via Airbnb zonder volwassene</b></td><td>Nee. Volgens Airbnb moeten minderjarigen met een volwassene reizen.</td></tr>
<tr><td><b>Creditcard aanvragen</b></td><td>Nee, ook geen prepaid creditcard: in Nederland vanaf 18 jaar.</td></tr>
<tr><td><b>Alcohol</b></td><td>Nee. In Portugal, Spanje en Griekenland pas vanaf 18.</td></tr>
<tr><td><b>Clubs</b></td><td>Vaak niet. In Griekenland mogen minderjarigen niet in uitgaansgelegenheden waar alcohol wordt geschonken; in Catalonië (Lloret) mag je onder de 16 niet in discotheken. Zie <a href="../uitgaan-met-16-of-17/">uitgaan met 16 of 17</a>.</td></tr>
</tbody></table></section>
<section><h2>Wat moeten je ouders regelen?</h2>
<ol class="steps"><li>Het huis boeken op hun naam, bij een verhuurder die 16+ heeft bevestigd (<a href="../vakantiehuis-huren-16-jaar/">zo werkt dat</a>).</li><li>Een <a href="../toestemmingsformulier-ouders-vakantie/">toestemmingsformulier</a> ondertekenen, met kopie van hun ID. Voor Portugal en Griekenland de handtekening laten legaliseren.</li><li>De borg en de betaling regelen (<a href="../borg-vakantiehuis/">alles over de borg</a>).</li><li>Een reisverzekering en een EHIC-zorgpas (de blauwe Europese zorgpas van je zorgverzekeraar).</li></ol></section>
${faq([['Vanaf welke leeftijd mag je zonder ouders op vakantie?', 'Er is geen vaste leeftijd in de wet. Met 16 of 17 jaar kan het, als je ouders toestemming geven en een volwassene boekt. Verhuurders en reisorganisaties bepalen zelf vanaf welke leeftijd je welkom bent.'], ['Moet er iemand van 18 mee?', 'Niet altijd. Bij de huizen op Vriendenvilla heeft de verhuurder bevestigd dat een groep van 16-jarigen zonder 18-plusser mag verblijven. Een 18-plusser moet wel boeken.']])}
${cta}
${src([[BOOKING, 'Booking.com: voorwaarden'], [AIRBNB, 'Airbnb: regels over leeftijd'], [GR, 'Griekenland: reisdocumenten minderjarigen'], [PT, 'Portugal: reizen met minderjarigen']])}`,
  faq: [['Vanaf welke leeftijd mag je zonder ouders op vakantie?', 'Er is geen vaste leeftijd in de wet. Met 16 of 17 jaar kan het, als je ouders toestemming geven en een volwassene boekt.'], ['Moet er iemand van 18 mee?', 'Niet altijd. Bij de huizen op Vriendenvilla heeft de verhuurder bevestigd dat een groep van 16-jarigen zonder 18-plusser mag verblijven. Een 18-plusser moet wel boeken.']],
},
{
  slug: 'boeken-onder-18-booking-airbnb',
  title: 'Booking.com of Airbnb boeken onder de 18 | Vriendenvilla',
  desc: 'Kun je onder de 18 boeken op Booking.com, Airbnb of bij een hotel? Nee, maar zo boek je wel een huis voor je vriendengroep van 16 of 17 jaar.',
  h1: 'Booking.com, Airbnb of hotel boeken onder de 18: kan dat?',
  lead: 'Kort antwoord: nee. Op Booking.com en Airbnb moet je 18 jaar of ouder zijn om te boeken. Een ouder kan op Booking.com voor jullie boeken, maar alleen bij een verhuurder die akkoord is met een groep zonder 18-plusser. Via Airbnb kan dat niet.',
  body: `<section><h2>Per platform</h2>
<table class="cmp"><tbody>
<tr><td><b>Booking.com</b></td><td>Boeken vanaf 18. Elke accommodatie heeft eigen huisregels, vaak "minimaal één gast 18+". Sommige verhuurders maken een uitzondering als je het vooraf vraagt.</td></tr>
<tr><td><b>Airbnb</b></td><td>Een account en boeken vanaf 18. Minderjarigen moeten volgens Airbnb met een volwassene reizen, dus een groep van 16-jarigen alleen kan niet via Airbnb.</td></tr>
<tr><td><b>Hotel</b></td><td>Hotels bepalen zelf vanaf welke leeftijd je mag inchecken; vaak 18, soms zelfs 21. Vraag het vooraf.</td></tr>
<tr><td><b>Jongerenreis</b></td><td>Reisorganisaties met reisleiding nemen vaak boekingen aan voor 15 of 16 jaar; een ouder tekent mee.</td></tr>
</tbody></table></section>
<section><h2>Zo boek je toch een vakantiehuis</h2>
<ol class="steps"><li>Kies een huis waar de verhuurder groepen vanaf 16 heeft bevestigd (<a href="../#alle-huizen">bekijk de huizen</a>).</li><li>Vraag het zelf nog eens via "Stel een vraag" op Booking.com, met jullie leeftijd en groepsgrootte. Bewaar het antwoord.</li><li>Een ouder boekt op eigen naam en betaalt (vaak met een creditcard).</li><li>Regel het <a href="../toestemmingsformulier-ouders-vakantie/">toestemmingsformulier</a> en de <a href="../borg-vakantiehuis/">borg</a>.</li></ol></section>
${faq([['Mag mijn ouder boeken als die zelf niet meegaat?', 'Ja, als de verhuurder vooraf heeft bevestigd dat de groep zelf verblijft. Zonder die bevestiging kan de verhuurder jullie bij aankomst weigeren.'], ['Kan ik onder de 18 een hotel in Spanje boeken?', 'Meestal niet zelf. Hotels bepalen hun eigen incheckleeftijd, vaak 18. Vraag het hotel vooraf of minderjarigen met toestemming van hun ouders mogen inchecken.']])}
${cta}
${src([[BOOKING, 'Booking.com: voorwaarden (leeftijd 18)'], [AIRBNB, 'Airbnb: regels over leeftijd en minderjarigen']])}`,
  faq: [['Mag mijn ouder boeken als die zelf niet meegaat?', 'Ja, als de verhuurder vooraf heeft bevestigd dat de groep zelf verblijft. Zonder die bevestiging kan de verhuurder jullie bij aankomst weigeren.'], ['Kan ik onder de 18 een hotel in Spanje boeken?', 'Meestal niet zelf. Hotels bepalen hun eigen incheckleeftijd, vaak 18.']],
},
{
  slug: 'borg-vakantiehuis',
  title: 'Borg vakantiehuis: hoeveel en hoe krijg je hem terug?',
  desc: 'Hoeveel borg betaal je voor een vakantiehuis, en hoe krijg je je borg terug? Tips voor vriendengroepen, plus wat je doet als de borg niet terugkomt.',
  h1: 'Borg bij een vakantiehuis: hoeveel, en hoe krijg je hem terug?',
  lead: 'Kort antwoord: de verhuurder bepaalt de hoogte van de borg. Bij huizen op Vriendenvilla zie je bijvoorbeeld een borg per persoon of een contante borg bij aankomst. Je krijgt hem meestal terug bij vertrek of binnen ongeveer 2 weken, als er niets kapot is.',
  body: `<section><h2>Hoe werkt de borg?</h2>
<p class="answer">De borg is een bedrag dat de verhuurder vasthoudt voor eventuele schade. Is er niets aan de hand, dan krijg je het terug. Hoe hoog de borg is en hoe je betaalt (contant, creditcard of overschrijving) staat in de huisregels.</p>
<p>Bij Booking.com regelt de verhuurder de borg zelf. Een terugbetaling gebeurt vaak bij vertrek of binnen 14 dagen; je bank kan er daarna nog een paar werkdagen over doen.</p></section>
<section><h2>Zo krijg je je borg terug</h2>
<ol class="steps"><li><b>Maak bij aankomst foto's en filmpjes</b> van elke kamer, ook van schade die er al is. Stuur ze meteen naar de verhuurder via Booking.com.</li><li><b>Spreek af wie wat betaalt</b>: één ouder betaalt de borg, de groep verdeelt het risico.</li><li><b>Houd je aan de huisregels</b>: geen feesten, rust na de afgesproken tijd, niet roken binnen.</li><li><b>Laat het huis netjes achter</b>: afwas gedaan, afval weg, meubels terug op hun plek.</li><li><b>Maak bij vertrek weer foto's</b> en vraag de verhuurder of alles in orde is.</li></ol></section>
<section><h2>Borg niet terug?</h2>
<ol class="steps"><li>Vraag de verhuurder schriftelijk (via Booking.com) waarom, en vraag om foto's van de schade en bonnetjes.</li><li>Stuur je eigen foto's van aankomst en vertrek.</li><li>Komen jullie er niet uit, neem dan contact op met de klantenservice van Booking.com via je boeking.</li></ol></section>
${faq([['Hoeveel borg is normaal voor een vakantiehuis?', 'Dat verschilt per verhuurder. Kijk in de huisregels op Booking.com; bij sommige huizen gaat het om een bedrag per persoon.'], ['Kan de borg contant?', 'Soms. Sommige verhuurders vragen een contante borg bij aankomst. Spreek af wie dat geld meeneemt en vraag om een bonnetje.']])}
${cta}`,
  faq: [['Hoeveel borg is normaal voor een vakantiehuis?', 'Dat verschilt per verhuurder. Kijk in de huisregels op Booking.com; bij sommige huizen gaat het om een bedrag per persoon.'], ['Kan de borg contant?', 'Soms. Sommige verhuurders vragen een contante borg bij aankomst. Spreek af wie dat geld meeneemt en vraag om een bonnetje.']],
},
{
  slug: 'uitgaan-met-16-of-17',
  title: 'Uitgaan met 16 of 17 in Albufeira, Lloret en Kreta',
  desc: 'Mag je met 16 of 17 uitgaan in Albufeira, Lloret de Mar of Chersonissos? De leeftijdsregels voor clubs en alcohol in Portugal, Spanje en Griekenland.',
  h1: 'Uitgaan met 16 of 17 in Albufeira, Lloret de Mar en Chersonissos',
  lead: 'Kort antwoord: alcohol kopen of drinken mag in Portugal, Spanje en Griekenland pas vanaf 18. Veel clubs laten je onder de 18 niet binnen en vragen je ID. Ga je met 16 of 17, reken dan op een vakantie zonder clubs, of kies een reis met reisleiding die een eigen avondprogramma heeft.',
  body: `<section><h2>De regels per land</h2>
<table class="cmp"><tbody>
<tr><td><b>Portugal (Albufeira)</b></td><td>Alcohol vanaf 18. Veel clubs en bars aan de Strip vragen je ID aan de deur.</td></tr>
<tr><td><b>Spanje (Lloret de Mar)</b></td><td>Alcohol vanaf 18. In Catalonië mag je onder de 16 niet in een discotheek. Lloret heeft clubs beboet die alcohol aan minderjarigen schonken.</td></tr>
<tr><td><b>Griekenland (Chersonissos)</b></td><td>Alcohol vanaf 18. Sinds een wet uit 2025 mogen minderjarigen niet in uitgaansgelegenheden waar alcohol wordt geschonken; clubs kunnen hoge boetes krijgen.</td></tr>
</tbody></table>
<p>Elke club bepaalt daarnaast zelf zijn deurbeleid. Neem altijd je ID-kaart of paspoort mee (een kopie is vaak niet genoeg).</p>
<p>Per bestemming uitgezocht: <a href="../uitgaan-albufeira/">Albufeira</a>, <a href="../uitgaan-lloret-de-mar/">Lloret de Mar</a> en <a href="../uitgaan-chersonissos/">Chersonissos</a>.</p></section>
<section><h2>Wat kun je wel doen?</h2>
<ul class="tips"><li>Overdag naar het strand, waterparken en boottochten.</li><li>'s Avonds eten op de boulevard en de sfeer van de Strip proeven op terrassen waar je zonder alcohol welkom bent.</li><li>Een jongerenreis met reisleiding: die heeft vaak een eigen avondprogramma voor 16- en 17-jarigen.</li><li>Lees de <a href="../albufeira/">tips voor Albufeira</a>, <a href="../lloret-de-mar/">Lloret de Mar</a> en <a href="../chersonissos/">Chersonissos</a>.</li></ul></section>
<section><h2>Veilig op stap</h2>
<ol class="steps"><li>Ga met z'n allen weg en kom met z'n allen terug.</li><li>Laat je drankje nooit onbeheerd staan.</li><li>Gebruik officiële taxi's of de taxi-app.</li><li>Zet het noodnummer 112 in je telefoon (werkt in heel Europa).</li></ol></section>
${faq([['Mag je met 16 naar een club in Lloret de Mar?', 'Onder de 16 mag het in Catalonië niet. Met 16 of 17 bepaalt de club zelf; veel clubs laten alleen 18+ binnen en schenken onder de 18 geen alcohol.'], ['Wat is de drinkleeftijd in Griekenland?', '18 jaar. Minderjarigen mogen daar ook niet in uitgaansgelegenheden waar alcohol wordt geschonken.']])}
${cta}
${src([['https://www.catalannews.com/society-science/item/lloret-de-mar-fines-three-nightclubs-with-30k-for-selling-alcohol-to-minors', 'Catalan News: Lloret beboet clubs om alcohol aan minderjarigen'], ['https://www.diaridetarragona.com/costa/189411/multan-a-una-discoteca-de-salou-por-dejar-entrar-a-32-menores-de-16-anos-dg20045017.html', 'Diari de Tarragona: onder de 16 niet in discotheken (Catalonië)'], ['https://movendi.ngo/policy-updates/2025/07/10/greek-parliament-passes-bill-to-better-protect-minors-from-alcohol-harms/', 'Movendi: Griekse wet 2025 over minderjarigen en alcohol']])}`,
  faq: [['Mag je met 16 naar een club in Lloret de Mar?', 'Onder de 16 mag het in Catalonië niet. Met 16 of 17 bepaalt de club zelf; veel clubs laten alleen 18+ binnen en schenken onder de 18 geen alcohol.'], ['Wat is de drinkleeftijd in Griekenland?', '18 jaar. Minderjarigen mogen daar ook niet in uitgaansgelegenheden waar alcohol wordt geschonken.']],
},
{
  slug: 'eindexamenreis',
  title: 'Eindexamenreis: Albufeira, Lloret of Kreta? | Vriendenvilla',
  desc: 'Na je eindexamen op vakantie met vrienden? Albufeira, Lloret de Mar of Chersonissos vergeleken: kosten, reistijd en wat je moet regelen met 16 of 17.',
  h1: 'Eindexamenreis: Albufeira, Lloret de Mar of Kreta?',
  lead: 'Kort antwoord: Lloret de Mar is meestal het goedkoopst en ook met de bus bereikbaar, Albufeira is het populairst bij Nederlanders, en Chersonissos (Kreta) is het verst weg maar het warmst. Ben je nog 16 of 17, kies dan een huis waar de verhuurder groepen zonder 18-plusser heeft bevestigd.',
  body: `<section><h2>De 3 bestemmingen naast elkaar</h2>
<table class="cmp"><tbody>
<tr><td><b>Albufeira (Portugal)</b></td><td>Vliegen naar Faro. Bekend om de Strip en de stranden. Let op: Portugal vraagt een schriftelijke toestemming van je ouders als je zonder ouder reist. <a href="../albufeira/">Alles over Albufeira</a></td></tr>
<tr><td><b>Lloret de Mar (Spanje)</b></td><td>Vliegen naar Barcelona of Girona, of met de bus. Vaak de goedkoopste optie. <a href="../lloret-de-mar/">Alles over Lloret de Mar</a></td></tr>
<tr><td><b>Chersonissos (Kreta)</b></td><td>Vliegen naar Heraklion. Warm en zonnig. Griekenland vraagt een verklaring van beide ouders met gewaarmerkte handtekeningen. <a href="../chersonissos/">Alles over Chersonissos</a></td></tr>
</tbody></table>
<p>Wat een week ongeveer kost per bestemming, lees je op de bestemmingspagina's.</p></section>
<section><h2>Wanneer ga je?</h2>
<p>De centrale examens zijn meestal in de tweede helft van mei, de uitslag volgt in juni. Veel eindexamengroepen gaan direct na de uitslag of in juli. Check de precieze data op ${L('https://www.examenblad.nl', 'examenblad.nl')}. Boek op tijd: groepshuizen voor juni en juli zijn snel vol.</p></section>
<section><h2>Checklist voor je eindexamenreis</h2>
<ol class="steps"><li>Kies samen een bestemming en een budget.</li><li>Kies een huis dat bij jullie groepsgrootte past (<a href="../#alle-huizen">bekijk de huizen</a>).</li><li>Een ouder boekt; regel het <a href="../toestemmingsformulier-ouders-vakantie/">toestemmingsformulier</a>.</li><li>Spreek de <a href="../borg-vakantiehuis/">borg</a> en de kostenverdeling af.</li><li>Lees de <a href="../checklist-vakantiehuis-huren/">volledige checklist</a>.</li></ol></section>
${faq([['Wat is de beste bestemming voor een eindexamenreis?', 'Dat hangt af van jullie budget en wat jullie willen. Albufeira is het populairst bij Nederlanders, Lloret de Mar is vaak het goedkoopst, Kreta het warmst.'], ['Kan ik op eindexamenreis als ik nog 17 ben?', 'Ja. Een 18-plusser (meestal een ouder) boekt, en je kiest een huis waar de verhuurder groepen zonder 18-plusser toestaat, of een reis met reisleiding.']])}
${cta}`,
  faq: [['Wat is de beste bestemming voor een eindexamenreis?', 'Dat hangt af van jullie budget en wat jullie willen. Albufeira is het populairst bij Nederlanders, Lloret de Mar is vaak het goedkoopst, Kreta het warmst.'], ['Kan ik op eindexamenreis als ik nog 17 ben?', 'Ja. Een 18-plusser (meestal een ouder) boekt, en je kiest een huis waar de verhuurder groepen zonder 18-plusser toestaat, of een reis met reisleiding.']],
},
{
  slug: 'creditcard-onder-18',
  title: 'Creditcard nodig om te boeken onder de 18? | Vriendenvilla',
  desc: 'Heb je een creditcard nodig om een vakantiehuis te boeken, en kun je er onder de 18 een krijgen? Zo regel je het betalen voor je vriendengroep.',
  h1: 'Creditcard nodig? Boeken en betalen als je onder de 18 bent',
  lead: 'Kort antwoord: een creditcard, ook een prepaid creditcard, kun je in Nederland pas vanaf 18 aanvragen. Veel accommodaties vragen een creditcard als garantie. Laat daarom een ouder boeken en betalen met diens kaart, en verdeel de kosten daarna in de groep.',
  body: `<section><h2>Waarom vragen ze een creditcard?</h2>
<p class="answer">Verhuurders gebruiken een creditcard vaak als garantie voor de boeking of de borg. Of het nodig is, zie je bij het boeken op Booking.com.</p></section>
<section><h2>Opties als je onder de 18 bent</h2>
<table class="cmp"><tbody>
<tr><td><b>Ouder boekt met eigen creditcard</b></td><td>De makkelijkste manier. Jullie betalen je ouder terug, bijvoorbeeld met een betaalverzoek.</td></tr>
<tr><td><b>Prepaid creditcard</b></td><td>Pas vanaf 18 jaar (bijvoorbeeld bij ICS en bank.nl).</td></tr>
<tr><td><b>Betaalpas van je eigen rekening</b></td><td>Werkt op vakantie in winkels en bij pinautomaten, maar wordt niet altijd geaccepteerd als garantie bij een boeking.</td></tr>
</tbody></table></section>
<section><h2>Zo verdelen jullie de kosten</h2>
<ol class="steps"><li>Eén ouder boekt en betaalt het huis.</li><li>Iedereen betaalt zijn deel terug via een betaalverzoek.</li><li>Spreek vooraf af wie de borg voorschiet en wat er gebeurt bij schade.</li><li>Neem op vakantie wat contant geld mee en een betaalpas die in het buitenland werkt.</li></ol></section>
${faq([['Kan ik met 17 een prepaid creditcard aanvragen?', 'Nee. In Nederland is de minimumleeftijd voor alle creditcards, ook prepaid, 18 jaar.'], ['Heb ik een creditcard nodig voor Booking.com?', 'Niet altijd. Sommige accommodaties vragen er een als garantie; laat in dat geval een ouder boeken.']])}
${cta}
${src([['https://icscards.nl/creditcard-aanvragen', 'ICS: creditcard aanvragen (vanaf 18 jaar)'], ['https://www.bank.nl/creditcard/prepaid-creditcard/', 'bank.nl: prepaid creditcard']])}`,
  faq: [['Kan ik met 17 een prepaid creditcard aanvragen?', 'Nee. In Nederland is de minimumleeftijd voor alle creditcards, ook prepaid, 18 jaar.'], ['Heb ik een creditcard nodig voor Booking.com?', 'Niet altijd. Sommige accommodaties vragen er een als garantie; laat in dat geval een ouder boeken.']],
},
{
  slug: 'checklist-vakantiehuis-huren',
  title: 'Checklist vakantiehuis huren met vrienden | Vriendenvilla',
  desc: 'Checklist voor een vakantiehuis met vrienden van 16 of 17: eisen van verhuurders, papieren, borg, verzekering en paklijst, alles op een rij.',
  h1: 'Checklist: vakantiehuis huren met vrienden (16 of 17 jaar)',
  lead: 'Kort antwoord: regel 4 dingen voordat je gaat. Een verhuurder die 16+ bevestigt, een ouder die boekt, papieren (ID en toestemmingsformulier) en afspraken over geld en borg. Hieronder staat alles op een rij.',
  body: `<section><h2>1. Eisen van de verhuurder</h2>
<ol class="steps"><li>Schriftelijke bevestiging dat een groep zonder 18-plusser mag verblijven.</li><li>Een 18-plusser die boekt (hoeft niet mee).</li><li>Soms: een borg per persoon, een noodnummer van een ouder of een toestemmingsformulier.</li><li>Huisregels: vaak geen feesten en stilte na een bepaalde tijd.</li></ol></section>
<section><h2>2. Papieren</h2>
<ol class="steps"><li>Geldig paspoort of ID-kaart voor iedereen.</li><li><a href="../toestemmingsformulier-ouders-vakantie/">Toestemmingsformulier van je ouders</a> met kopie van hun ID (voor Portugal en Griekenland: handtekening laten legaliseren).</li><li>Zorgpas en EHIC (de blauwe Europese zorgpas).</li><li>Reisverzekering.</li><li>Boekingsbevestiging en het bericht van de verhuurder (16+ akkoord), ook offline op je telefoon.</li></ol></section>
<section><h2>3. Geld</h2>
<ol class="steps"><li>Wie boekt en betaalt, en hoe betaalt iedereen terug (<a href="../creditcard-onder-18/">creditcard nodig?</a>).</li><li>Wie neemt de <a href="../borg-vakantiehuis/">borg</a> mee, en hoe verdelen jullie schade.</li><li>Pot voor boodschappen en taxi's.</li></ol></section>
<section><h2>4. Paklijst</h2>
<ul class="tips"><li>Zonnebrand, zonnebril, pet</li><li>Opladers en een powerbank</li><li>Stekkerverloopstuk is in Portugal, Spanje en Griekenland niet nodig</li><li>Badhanddoek als de verhuurder die niet levert</li><li>Kleine EHBO-set en eventuele medicijnen</li></ul></section>
<section><h2>5. Bij aankomst</h2>
<ol class="steps"><li>Foto's en filmpjes van het hele huis, en stuur ze naar de verhuurder.</li><li>Check of alles werkt (airco, wifi, keuken).</li><li>Zet het adres en 112 in ieders telefoon.</li></ol></section>
${cta}`,
  faq: null,
},
{
  slug: 'villa-huren-met-vrienden-buitenland',
  title: 'Villa huren met vrienden in het buitenland | Vriendenvilla',
  desc: 'Een villa huren met je vriendengroep in Albufeira, Lloret de Mar of Kreta? Zo kies je het juiste huis, met tips over slaapplekken, ligging en huisregels.',
  h1: 'Villa huren met vrienden in het buitenland: zo pak je het aan',
  lead: 'Kort antwoord: kies eerst de bestemming en de groepsgrootte, en zoek dan een villa met genoeg echte bedden, een goede ligging ten opzichte van het strand en de Strip, en een verhuurder die akkoord is met jullie leeftijd.',
  body: `<section><h2>Waar let je op bij een villa voor een vriendengroep?</h2>
<ol class="steps"><li><b>Echte bedden.</b> "12 personen" kan betekenen dat er 2 op een slaapbank slapen. Op Vriendenvilla staat het erbij, bijvoorbeeld "12 personen, 14 met slaapbank". Met het filter "Geen stapelbedden of slaapbank" zie je alleen huizen met echte bedden.</li><li><b>Badkamers.</b> 13 personen met 2 badkamers is krap in de ochtend.</li><li><b>Ligging.</b> Loopafstand naar strand en centrum, of heb je een taxi nodig?</li><li><b>Zwembad.</b> Eigen of gedeeld, en is het verwarmd (soms tegen betaling)?</li><li><b>Huisregels.</b> Geen feesten, stilte na een bepaalde tijd, borg.</li><li><b>Leeftijd.</b> Zijn jullie 16 of 17, vraag dan vooraf of jullie zonder 18-plusser welkom zijn.</li></ol></section>
<section><h2>Groot huis of twee kleinere?</h2>
<p>Met een grote groep kun je ook 2 appartementen naast elkaar boeken. Vraag de verhuurder vooraf of ze echt naast elkaar liggen.</p></section>
<section><h2>Populaire bestemmingen voor vriendengroepen</h2>
<ul class="tips"><li><a href="../albufeira/">Albufeira</a>: Strip, stranden, veel Nederlanders</li><li><a href="../lloret-de-mar/">Lloret de Mar</a>: vaak het goedkoopst, ook met de bus</li><li><a href="../chersonissos/">Chersonissos</a>: Kreta, warm en zonnig</li></ul></section>
${faq([['Hoe groot moet een villa zijn voor 10 personen?', 'Kijk naar het aantal echte bedden en badkamers, niet alleen naar het maximum aantal personen. Voor 10 personen zijn 4 à 5 slaapkamers en minstens 2 badkamers prettig.'], ['Mag je met vrienden van 16 een villa huren?', 'Een 18-plusser moet boeken, en de verhuurder moet akkoord zijn met een groep zonder 18-plusser. Op Vriendenvilla staan alleen huizen waar dat is bevestigd.']])}
${cta}`,
  faq: [['Hoe groot moet een villa zijn voor 10 personen?', 'Kijk naar het aantal echte bedden en badkamers, niet alleen naar het maximum aantal personen. Voor 10 personen zijn 4 à 5 slaapkamers en minstens 2 badkamers prettig.'], ['Mag je met vrienden van 16 een villa huren?', 'Een 18-plusser moet boeken, en de verhuurder moet akkoord zijn met een groep zonder 18-plusser. Op Vriendenvilla staan alleen huizen waar dat is bevestigd.']],
},
];

// ---- Ronde 2 (17 december 2026): onderwerpen uit Google-zoeksuggesties, gericht op 16- en 17-jarigen ----
const PT_ALC = 'https://www.dge.mec.pt/sites/default/files/Esaude/dl_106_2015_alcool.pdf';
const CAT_BOETE = 'https://www.catalannews.com/society-science/item/lloret-de-mar-fines-three-nightclubs-with-30k-for-selling-alcohol-to-minors';
const CAT_16 = 'https://www.diaridetarragona.com/costa/189411/multan-a-una-discoteca-de-salou-por-dejar-entrar-a-32-menores-de-16-anos-dg20045017.html';
const GR_WET = 'https://www.euronews.com/2025/07/04/greece-passes-law-to-jail-people-for-selling-alcohol-or-tobacco-to-children';
const GR_WET2 = 'https://en.protothema.gr/2025/07/03/no-more-alcohol-in-minors-what-the-health-ministrys-bill-passed-today-provides/';
const ctaStad = (naam, pad) => `<div class="book"><h2>Huizen in ${naam} waar 16+ mag</h2><p>Bekijk de huizen in ${naam} waar de verhuurder groepen vanaf 16 jaar heeft bevestigd, plus alle tips voor je week.</p><a class="cta" href="../${pad}/">Alles over ${naam}</a></div>`;

ARTIKELEN.push(
{
  slug: 'uitgaan-albufeira', path: 'portugal/albufeira/uitgaan', parent: { name: 'Albufeira', path: 'portugal/albufeira/' }, pub: '2026-12-17',
  title: 'Is Albufeira 16+? Uitgaan met 16 of 17 | Vriendenvilla',
  desc: 'Mag je met 16 of 17 uitgaan in Albufeira? Wat de wet zegt, welke clubs vaak 18+ zijn, wat je op de Strip wél kunt doen en hoe je veilig terugkomt.',
  h1: 'Uitgaan in Albufeira met 16 of 17: is Albufeira 16+?',
  lead: 'Kort antwoord: ja, je kunt met 16 of 17 prima naar Albufeira, maar je mag in Portugal pas vanaf 18 alcohol kopen of drinken. Of je een club in mag, bepaalt de club zelf. Veel clubs aan de Strip laten alleen 18+ binnen en checken je ID aan de deur.',
  body: `<section><h2>Wat zegt de wet in Portugal?</h2>
<p class="answer">Sinds 2015 mag je in Portugal geen enkele soort alcohol kopen of krijgen onder de 18, ook geen bier of wijn. Een café of club die het toch schenkt, riskeert een boete.</p>
<p>Er is geen duidelijke landelijke regel die zegt dat je met 16 of 17 nooit een club in mag. Daarom verschilt het per club en soms per avond. Reken erop dat de grote clubs je ID vragen.</p></section>
<section><h2>Welke clubs in Albufeira zijn 18+?</h2>
<p>Vaste regels per club staan zelden online, en ze veranderen per seizoen. Zo weet je het zeker:</p>
<ul class="tips"><li><b>Kijk op de site of Instagram van de club</b> of op het ticket van een speciale avond. Daar staat vaak "18+".</li>
<li><b>Vraag het overdag aan de deur of aan de bar.</b> Dat scheelt een teleurstelling om 02:00.</li>
<li><b>Clubpass:</b> jongerenreisorganisaties verkopen soms een aparte pas voor 16- en 17-jarigen. Vraag vóór je koopt in welke clubs die pas geldt als je onder de 18 bent.</li>
<li><b>Neem je echte ID-kaart of paspoort mee.</b> Een foto op je telefoon wordt vaak niet geaccepteerd.</li></ul>
<p>Lees op de pagina over <a href="../albufeira/">Albufeira</a> welke clubs Nederlanders bezoeken, zoals Club Heaven en Kiss.</p></section>
<section><h2>Wat kun je 's avonds wél doen met 16 of 17?</h2>
<ul class="tips"><li><b>De Strip zelf:</b> de sfeer op de Avenida Sá Carneiro proef je ook op een terras, met frisdrank of een mocktail.</li>
<li><b>Eten in de Oude Stad</b> en daarna over de boulevard en het plein bij het strand lopen.</li>
<li><b>Feestjes bij jullie villa:</b> houd je aan de huisregels en de stilte-uren van de verhuurder, anders ben je je borg kwijt.</li>
<li><b>Een jongerenreis met reisleiding</b> heeft soms een eigen avondprogramma voor 16- en 17-jarigen.</li></ul></section>
<section><h2>Wat kun je overdag doen?</h2>
<ul class="tips"><li>Praia da Oura, het jongerenstrand onder aan de Strip.</li>
<li>Een boottocht langs de rotskust en de grotten bij Benagil.</li>
<li>Zoomarine of een van de waterparken in de buurt.</li>
<li>Jetski, kajak of een quadtour: check vooraf de minimumleeftijd, want die verschilt per aanbieder.</li></ul></section>
<section><h2>Veilig terug naar je huis</h2>
<ul class="tips"><li>Ga samen weg en kom samen terug. Spreek een vaste plek af voor als een telefoon leeg is.</li>
<li>Bestel 's nachts op tijd een Uber of Bolt, want rond de Strip staan lange rijen.</li>
<li>Laat je drankje nooit alleen staan.</li>
<li>Noodnummer: 112.</li></ul></section>
${faq([['Is Albufeira 16+?', 'Je kunt met 16 of 17 naar Albufeira, en er zijn huizen waar groepen vanaf 16 mogen. Alcohol mag pas vanaf 18, en veel clubs laten alleen 18+ binnen.'], ['Mag je met 17 in Club Heaven of Kiss?', 'Dat bepaalt de club zelf, soms per avond. Check het vooraf bij de club en neem je echte ID mee.'], ['Wat is de drinkleeftijd in Portugal?', '18 jaar, voor alle soorten alcohol.']])}
${ctaStad('Albufeira', 'albufeira')}
${src([[PT_ALC, 'Decreto-Lei 106/2015: alcohol in Portugal pas vanaf 18 (pdf)']])}`,
  faq: [['Is Albufeira 16+?', 'Je kunt met 16 of 17 naar Albufeira, en er zijn huizen waar groepen vanaf 16 mogen. Alcohol mag pas vanaf 18, en veel clubs laten alleen 18+ binnen.'], ['Mag je met 17 in Club Heaven of Kiss?', 'Dat bepaalt de club zelf, soms per avond. Check het vooraf bij de club en neem je echte ID mee.'], ['Wat is de drinkleeftijd in Portugal?', '18 jaar, voor alle soorten alcohol.']],
},
{
  slug: 'uitgaan-lloret-de-mar', path: 'spanje/lloret-de-mar/uitgaan', parent: { name: 'Lloret de Mar', path: 'spanje/lloret-de-mar/' }, pub: '2026-12-17',
  title: 'Lloret de Mar 16+: uitgaan met 16 of 17 | Vriendenvilla',
  desc: 'Is Lloret de Mar 16+? Onder de 16 mag je in Catalonië niet in een discotheek. Wat wel kan met 16 of 17, welke regels clubs hebben en hoe je veilig uitgaat.',
  h1: 'Lloret de Mar met 16 of 17: welke clubs mag je in?',
  lead: 'Kort antwoord: in Catalonië mag je onder de 16 niet in een discotheek. Met 16 of 17 kom je soms wel binnen, maar alcohol krijg je pas vanaf 18. Elke club bepaalt zelf of hij 16- en 17-jarigen binnenlaat. Lloret heeft clubs al beboet omdat ze alcohol aan minderjarigen schonken.',
  body: `<section><h2>De regels in Lloret de Mar</h2>
<p class="answer">Lloret ligt in Catalonië. Daar mag je onder de 16 niet in een discotheek. Ben je 16 of 17, dan mag de club je binnenlaten, maar hij mag je geen alcohol geven.</p>
<ul class="tips"><li><b>Alcohol:</b> vanaf 18, in heel Spanje.</li>
<li><b>Controle:</b> de politie controleert clubs op minderjarigen, en Lloret heeft clubs beboet voor het schenken aan jongeren onder de 18.</li>
<li><b>ID:</b> neem je echte ID-kaart of paspoort mee. Zonder ID kom je bij de meeste clubs niet binnen.</li></ul></section>
<section><h2>Welke clubs laten 16- en 17-jarigen binnen?</h2>
<p>Dat wisselt per club en per avond. Sommige clubs zijn altijd 18+, andere hebben avonden waar 16+ welkom is, met een bandje of stempel dat laat zien dat je geen alcohol krijgt. Zo check je het:</p>
<ul class="tips"><li>Kijk bij het evenement of het ticket of er "16+" of "18+" staat.</li>
<li>Vraag het aan de promotors op straat of overdag aan de deur.</li>
<li>Koop je een clubpass, vraag dan eerst in welke clubs hij geldt als je onder de 18 bent.</li></ul>
<p>Op de pagina over <a href="../lloret-de-mar/">Lloret de Mar</a> lees je welke clubs Nederlanders bezoeken, zoals Moef Gaga en Tropics.</p></section>
<section><h2>Wat kun je 's avonds wél doen?</h2>
<ul class="tips"><li>De uitgaansstraat in, op terrassen waar je zonder alcohol welkom bent.</li>
<li>Over de boulevard bij het hoofdstrand lopen, waar 's avonds iedereen is.</li>
<li>Samen koken en chillen bij jullie huis, binnen de huisregels van de verhuurder.</li></ul></section>
<section><h2>Wat kun je overdag doen?</h2>
<ul class="tips"><li>Platja de Lloret, het grote strand vlak bij het centrum.</li>
<li>Water World, het waterpark van Lloret.</li>
<li>Een dagje Barcelona (ruim een uur met de bus) of Tossa de Mar.</li></ul></section>
<section><h2>Veilig uitgaan in Lloret</h2>
<ul class="tips"><li>Houd je telefoon en geld in een voorvak: zakkenrollers zijn er vooral in de drukke uitgaansstraat.</li>
<li>Uber is er meestal niet. Neem een taxi bij een standplaats en spreek af hoe jullie 's nachts terugkomen als jullie huis in de heuvels ligt.</li>
<li>Laat je drankje nooit alleen staan.</li>
<li>Noodnummer: 112.</li></ul></section>
${faq([['Is Lloret de Mar 16+?', 'Je kunt met 16 of 17 naar Lloret, en er zijn huizen waar groepen vanaf 16 mogen. Onder de 16 mag je in Catalonië niet in een discotheek; met 16 of 17 bepaalt de club het zelf.'], ['Mag je met 17 naar Tropics of Moef Gaga?', 'Dat beslist de club, soms per avond. Alcohol krijg je onder de 18 niet. Check het vooraf en neem je echte ID mee.'], ['Wat is de drinkleeftijd in Spanje?', '18 jaar.']])}
${ctaStad('Lloret de Mar', 'lloret-de-mar')}
${src([[CAT_16, 'Diari de Tarragona: onder de 16 niet in discotheken (Catalonië)'], [CAT_BOETE, 'Catalan News: Lloret beboet clubs om alcohol aan minderjarigen']])}`,
  faq: [['Is Lloret de Mar 16+?', 'Je kunt met 16 of 17 naar Lloret, en er zijn huizen waar groepen vanaf 16 mogen. Onder de 16 mag je in Catalonië niet in een discotheek; met 16 of 17 bepaalt de club het zelf.'], ['Mag je met 17 naar Tropics of Moef Gaga?', 'Dat beslist de club, soms per avond. Alcohol krijg je onder de 18 niet. Check het vooraf en neem je echte ID mee.'], ['Wat is de drinkleeftijd in Spanje?', '18 jaar.']],
},
{
  slug: 'uitgaan-chersonissos', path: 'griekenland/chersonissos/uitgaan', parent: { name: 'Chersonissos', path: 'griekenland/chersonissos/' }, pub: '2026-12-17',
  title: 'Chersonissos met 16 of 17: mag je uitgaan? | Vriendenvilla',
  desc: 'Sinds juli 2025 mogen minderjarigen in Griekenland niet in bars en clubs waar alcohol wordt geschonken. Wat dat betekent voor 16- en 17-jarigen in Chersonissos.',
  h1: 'Uitgaan in Chersonissos met 16 of 17: wat mag er nog?',
  lead: 'Kort antwoord: sinds juli 2025 mag je in Griekenland onder de 18 niet in bars en clubs waar alcohol wordt geschonken. Dat geldt dus ook voor de Strip in Chersonissos. Je kunt er met 16 of 17 nog steeds een top vakantie hebben, maar dan vooral overdag en met avonden buiten de clubs.',
  body: `<section><h2>De nieuwe Griekse wet (2025)</h2>
<p class="answer">Minderjarigen mogen niet binnenkomen of blijven in zaken die alcohol schenken, zoals bars en clubs. Die zaken moeten een bordje ophangen en ID checken. Een zaak die het toch toelaat, kan een boete tot € 10.000 krijgen en tijdelijk dicht moeten.</p>
<ul class="tips"><li><b>Alcohol:</b> pas vanaf 18. Ook jij kunt een boete krijgen als je onder de 18 drinkt of rookt.</li>
<li><b>Controle:</b> de Griekse overheid controleert sinds 2025 veel strenger, ook in toeristenplaatsen.</li></ul></section>
<section><h2>Wat betekent dit voor de Strip?</h2>
<p>Bars en clubs als die op de Strip mogen je onder de 18 niet binnenlaten. Ook een clubpass of een kroegentocht verandert daar niets aan. Een restaurant of ijssalon zonder barfunctie is gewoon open voor iedereen.</p>
<p>Wil je echt clubs in met 16 of 17? Kijk dan naar <a href="../uitgaan-lloret-de-mar/">Lloret de Mar</a>, waar 16- en 17-jarigen soms wel binnen mogen.</p></section>
<section><h2>Wat kun je 's avonds wél doen?</h2>
<ul class="tips"><li>Eten bij de haven en daarna over de boulevard lopen.</li>
<li>Naar de bergdorpjes Koutouloufari en Piskopiano voor uitzicht en een toetje.</li>
<li>Een avond bij jullie huis met zwembad, binnen de huisregels van de verhuurder.</li></ul></section>
<section><h2>Wat kun je overdag doen?</h2>
<ul class="tips"><li>Star Beach, het strand bij de Strip, met watersport.</li>
<li>Een van de waterparken rond Chersonissos.</li>
<li>Een boottocht naar Spinalonga of een dagje naar het paleis van Knossos.</li></ul>
<p>Meer tips lees je op de pagina over <a href="../chersonissos/">Chersonissos</a>.</p></section>
<section><h2>Veilig op stap</h2>
<ul class="tips"><li>Uber werkt niet op Kreta; gebruik Bolt of FREENOW.</li>
<li>Ga samen weg en kom samen terug.</li>
<li>Noodnummer: 112.</li></ul></section>
${faq([['Mag je met 17 in een club in Chersonissos?', 'Nee. Sinds juli 2025 mogen minderjarigen in Griekenland niet in bars en clubs waar alcohol wordt geschonken.'], ['Is Chersonissos nog leuk met 16?', 'Ja, voor strand, waterparken, boottochten en avonden samen. Voor clubs moet je 18 zijn.'], ['Wat is de drinkleeftijd in Griekenland?', '18 jaar.']])}
${ctaStad('Chersonissos', 'chersonissos')}
${src([[GR_WET, 'Euronews: Griekse wet tegen alcohol en tabak voor minderjarigen (2025)'], [GR_WET2, 'Proto Thema: wat de nieuwe wet regelt, met boetes']])}`,
  faq: [['Mag je met 17 in een club in Chersonissos?', 'Nee. Sinds juli 2025 mogen minderjarigen in Griekenland niet in bars en clubs waar alcohol wordt geschonken.'], ['Is Chersonissos nog leuk met 16?', 'Ja, voor strand, waterparken, boottochten en avonden samen. Voor clubs moet je 18 zijn.'], ['Wat is de drinkleeftijd in Griekenland?', '18 jaar.']],
},
{
  slug: 'jongerenreis-of-zelf-villa-huren', pub: '2026-12-17',
  title: 'Jongerenreis of zelf een villa huren met 16? | Vriendenvilla',
  desc: 'Jongerenreis boeken of zelf met je vrienden een villa huren als je 16 of 17 bent? De verschillen in prijs, vrijheid, begeleiding en hoe je boekt, op een rij.',
  h1: 'Jongerenreis of zelf een villa huren met 16 of 17?',
  lead: 'Kort antwoord: een jongerenreis is makkelijk, want alles is geregeld en er is reisleiding. Zelf een villa huren geeft meer vrijheid en een eigen zwembad, en is met een grote groep vaak niet duurder. Wel moet een 18-plusser boeken en moet de verhuurder akkoord zijn met een groep van 16 en 17.',
  body: `<section><h2>De verschillen op een rij</h2>
<table class="cmp"><thead><tr><th></th><th>Jongerenreis</th><th>Zelf een villa</th></tr></thead><tbody>
<tr><td>Wie boekt?</td><td data-k="Jongerenreis">Jij, met handtekening van je ouders</td><td data-k="Villa">Een 18-plusser (hoeft niet mee)</td></tr>
<tr><td>Begeleiding</td><td data-k="Jongerenreis">Reisleiding ter plekke</td><td data-k="Villa">Geen; jullie regelen alles zelf</td></tr>
<tr><td>Slapen</td><td data-k="Jongerenreis">Hotel of appartement, vaak met andere groepen</td><td data-k="Villa">Alleen jullie groep, vaak met zwembad</td></tr>
<tr><td>Avondprogramma</td><td data-k="Jongerenreis">Vaak inbegrepen of als clubpass erbij</td><td data-k="Villa">Zelf kiezen; clubs bepalen of 16+ mag</td></tr>
<tr><td>Vervoer</td><td data-k="Jongerenreis">Vaak vlucht of bus plus transfer inbegrepen</td><td data-k="Villa">Zelf vlucht of bus en taxi regelen</td></tr>
<tr><td>Prijs</td><td data-k="Jongerenreis">Vaste prijs per persoon</td><td data-k="Villa">Huur delen: hoe groter de groep, hoe goedkoper</td></tr></tbody></table></section>
<section><h2>Wanneer kies je een jongerenreis?</h2>
<ul class="tips"><li>Je wilt dat alles geregeld is, ook vervoer van het vliegveld.</li>
<li>Je ouders voelen zich prettiger met reisleiding in de buurt.</li>
<li>Je wilt veel andere jongeren leren kennen en mee met een avondprogramma.</li></ul></section>
<section><h2>Wanneer kies je zelf een villa?</h2>
<ul class="tips"><li>Je gaat met een vaste vriendengroep en wilt jullie eigen plek.</li>
<li>Jullie willen zelf bepalen wanneer jullie opstaan, eten en weggaan.</li>
<li>Jullie zijn met 8 of meer: dan wordt de huur per persoon vaak laag.</li></ul>
<p>Belangrijk: niet elke verhuurder wil een groep onder de 18. Op Vriendenvilla staan alleen huizen waar de verhuurder dat heeft bevestigd. Lees hoe dat werkt in <a href="../vakantiehuis-huren-16-jaar/">vakantiehuis huren zonder 18-plusser</a>.</p></section>
<section><h2>Wat moet je bij een villa zelf regelen?</h2>
<ol class="steps"><li><b>Een 18-plusser die boekt</b>, bijvoorbeeld een ouder. Zie <a href="../boeken-onder-18-booking-airbnb/">boeken onder de 18</a>.</li>
<li><b>Toestemming van je ouders</b> op papier: <a href="../toestemmingsformulier-ouders-vakantie/">het toestemmingsformulier</a>.</li>
<li><b>De borg</b>: hoeveel en hoe je hem terugkrijgt, lees je in <a href="../borg-vakantiehuis/">borg bij een vakantiehuis</a>.</li>
<li><b>Vervoer</b> van en naar het vliegveld, en 's nachts van de clubs naar jullie huis.</li></ol></section>
${faq([['Is een jongerenreis goedkoper dan een villa?', 'Niet altijd. Met een grote groep is een villa per persoon vaak even duur of goedkoper, maar dan regel je vlucht en vervoer zelf.'], ['Mag ik met 16 zelf een jongerenreis boeken?', 'Bij veel organisaties wel, met toestemming of handtekening van je ouders. Een villa moet altijd een 18-plusser boeken.']])}
${cta}`,
  faq: [['Is een jongerenreis goedkoper dan een villa?', 'Niet altijd. Met een grote groep is een villa per persoon vaak even duur of goedkoper, maar dan regel je vlucht en vervoer zelf.'], ['Mag ik met 16 zelf een jongerenreis boeken?', 'Bij veel organisaties wel, met toestemming of handtekening van je ouders. Een villa moet altijd een 18-plusser boeken.']],
},
{
  slug: 'paklijst-jongerenvakantie', pub: '2026-12-17',
  title: 'Paklijst jongerenvakantie zonder ouders | Vriendenvilla',
  desc: 'De paklijst voor je vakantie met vrienden als je 16 of 17 bent: papieren, geld, kleding voor de themafeesten en spullen voor de villa. Vink af en vergeet niks.',
  h1: 'Paklijst voor je jongerenvakantie (16 of 17 jaar)',
  lead: 'Kort antwoord: het belangrijkste zijn je papieren. Neem je ID-kaart of paspoort mee, het toestemmingsformulier van je ouders met een kopie van hun ID, je zorgpas en een pinpas. Al het andere kun je ter plekke nog kopen.',
  body: `<section><h2>Papieren (handbagage!)</h2>
<ul class="tips"><li>ID-kaart of paspoort, minstens geldig tot na je terugreis.</li>
<li><a href="../toestemmingsformulier-ouders-vakantie/">Toestemmingsformulier van je ouders</a>, met een kopie van hun ID. Voor Portugal en Griekenland heb je dit echt nodig.</li>
<li>Je zorgpas. Op de achterkant staat vaak de Europese zorgpas (EHIC) voor de dokter in het buitenland.</li>
<li>Gegevens van je reisverzekering.</li>
<li>De boekingsbevestiging, het adres van het huis en het nummer van de verhuurder, ook offline op je telefoon.</li></ul></section>
<section><h2>Geld</h2>
<ul class="tips"><li>Een pinpas die in het buitenland werkt. Zet hem in je bank-app op "Europa".</li>
<li>Wat contant geld voor taxi's en entree.</li>
<li>Spreek af wie de <a href="../borg-vakantiehuis/">borg</a> betaalt en hoe jullie de kosten delen, bijvoorbeeld met een app.</li>
<li>Een creditcard heb je onder de 18 meestal niet nodig: zie <a href="../creditcard-onder-18/">creditcard onder de 18</a>.</li></ul></section>
<section><h2>Kleding</h2>
<ul class="tips"><li>Zwemkleding (2 of 3 sets), slippers en een strandlaken.</li>
<li>Een wit outfit voor een White Party en iets oranjes voor een Dutch Night.</li>
<li>Kleding en schoenen voor 's avonds; sommige clubs laten je niet binnen op slippers.</li>
<li>Een vest of trui: 's avonds kan het aan zee afkoelen.</li></ul></section>
<section><h2>Spullen</h2>
<ul class="tips"><li>Oplader en powerbank. Spanje, Portugal en Griekenland hebben dezelfde stekker als Nederland.</li>
<li>Zonnebrand (factor 30 of hoger) en aftersun.</li>
<li>Je eigen medicijnen, met een lijstje in je handbagage.</li>
<li>Oordopjes: in een villa met 10 vrienden slaapt niet iedereen tegelijk.</li>
<li>Een speaker, maar houd je aan de stilte-uren van het huis.</li></ul></section>
<section><h2>Afspraken voor vertrek</h2>
<ul class="tips"><li>Wie neemt wat mee voor het hele huis (handdoeken? kijk wat de verhuurder levert).</li>
<li>Een groepsapp met iedereen en een vaste plek om af te spreken.</li>
<li>Het noodnummer 112 en het adres van het huis in je telefoon.</li></ul>
<p>Nog niks geboekt? Gebruik de <a href="../checklist-vakantiehuis-huren/">checklist voor het huren van een vakantiehuis</a>.</p></section>
${faq([['Wat mag je echt niet vergeten?', 'Je ID-kaart of paspoort en het toestemmingsformulier van je ouders. Zonder ID kom je het land of het vliegtuig niet in.'], ['Heb je een andere stekker nodig?', 'Nee. Spanje, Portugal en Griekenland hebben dezelfde stopcontacten als Nederland.']])}
${cta}`,
  faq: [['Wat mag je echt niet vergeten?', 'Je ID-kaart of paspoort en het toestemmingsformulier van je ouders. Zonder ID kom je het land of het vliegtuig niet in.'], ['Heb je een andere stekker nodig?', 'Nee. Spanje, Portugal en Griekenland hebben dezelfde stopcontacten als Nederland.']],
},
{
  slug: 'ouders-overtuigen-vakantie-met-vrienden', pub: '2026-12-17',
  title: 'Ouders overtuigen: op vakantie met vrienden | Vriendenvilla',
  desc: 'Wil je met 16 of 17 met vrienden op vakantie maar twijfelen je ouders? Zo pak je het gesprek aan, met de afspraken waar ouders het vaakst om vragen.',
  h1: 'Zo overtuig je je ouders om met vrienden op vakantie te gaan',
  lead: 'Kort antwoord: laat zien dat je het goed hebt uitgezocht. Kom met een plan: waar jullie slapen, hoe jullie reizen, wat het kost en welke afspraken jullie maken. Ouders zeggen eerder ja als ze weten dat de verhuurder akkoord is met een groep van 16 en 17, en dat ze je altijd kunnen bereiken.',
  body: `<section><h2>Waar maken ouders zich zorgen over?</h2>
<ul class="tips"><li><b>Veiligheid:</b> wat als er iets gebeurt?</li>
<li><b>Alcohol en uitgaan:</b> wat doen jullie 's avonds?</li>
<li><b>Geld:</b> wat kost het en wie betaalt de borg?</li>
<li><b>De groep:</b> met wie ga je, en kennen zij hun ouders?</li></ul>
<p>Heb op elk punt een antwoord voordat je het vraagt.</p></section>
<section><h2>Stap voor stap</h2>
<ol class="steps"><li><b>Kies een huis waar 16+ is bevestigd.</b> Laat zien dat de verhuurder akkoord is met jullie groep. Op Vriendenvilla staan alleen zulke huizen.</li>
<li><b>Maak een begroting.</b> Reis, huis, eten, uitgaan. De pagina's over <a href="../albufeira/">Albufeira</a>, <a href="../lloret-de-mar/">Lloret de Mar</a> en <a href="../chersonissos/">Chersonissos</a> geven per bestemming een indicatie.</li>
<li><b>Laat zien hoe de regels zijn.</b> Bijvoorbeeld dat alcohol in alle drie de landen pas vanaf 18 mag: zie <a href="../uitgaan-met-16-of-17/">uitgaan met 16 of 17</a>.</li>
<li><b>Stel zelf afspraken voor</b> (zie hieronder), in plaats van te wachten tot je ouders ze opleggen.</li>
<li><b>Laat de ouders van de groep elkaar spreken,</b> bijvoorbeeld in een eigen groepsapp.</li></ol></section>
<section><h2>Afspraken waar ouders vaak om vragen</h2>
<ul class="tips"><li>Elke dag even een berichtje of belletje op een vaste tijd.</li>
<li>Je locatie delen met je ouders zolang je weg bent.</li>
<li>Nooit alleen terug naar huis; altijd met z'n tweeën of meer.</li>
<li>Een tijd waarop jullie 's nachts thuis zijn, of in elk geval een berichtje als jullie thuis zijn.</li>
<li>Een vast bedrag aan geld per dag, en wie wat betaalt.</li>
<li>Wat jullie doen als iemand ziek wordt of iets kwijtraakt: zorgpas, reisverzekering en 112.</li></ul></section>
<section><h2>Twijfelen ze nog?</h2>
<p>Dan is een reis met reisleiding misschien een tussenstap. Vergelijk het in <a href="../jongerenreis-of-zelf-villa-huren/">jongerenreis of zelf een villa huren</a>. Of stel voor dat er een ouder in de buurt verblijft, bijvoorbeeld in hetzelfde dorp.</p></section>
${faq([['Vanaf welke leeftijd mag je zonder ouders op vakantie?', 'Er is geen vaste leeftijd in de wet. Met 16 of 17 kan het, met toestemming van je ouders en een huis waar de verhuurder een groep onder de 18 toelaat.'], ['Moeten mijn ouders iets tekenen?', 'Ja, het is slim om het toestemmingsformulier van de Rijksoverheid te laten invullen. Voor Portugal en Griekenland heb je het echt nodig.']])}
${cta}`,
  faq: [['Vanaf welke leeftijd mag je zonder ouders op vakantie?', 'Er is geen vaste leeftijd in de wet. Met 16 of 17 kan het, met toestemming van je ouders en een huis waar de verhuurder een groep onder de 18 toelaat.'], ['Moeten mijn ouders iets tekenen?', 'Ja, het is slim om het toestemmingsformulier van de Rijksoverheid te laten invullen. Voor Portugal en Griekenland heb je het echt nodig.']],
},
);

module.exports = { ARTIKELEN };
