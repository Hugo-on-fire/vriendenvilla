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
  title: 'Zonder ouders op vakantie met 16 of 17? | Vriendenvilla',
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
  title: 'Onder de 18 boeken op Booking of Airbnb? | Vriendenvilla',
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
  title: 'Uitgaan met 16 of 17: mag je de club in? | Vriendenvilla',
  desc: 'Mag je met 16 of 17 uitgaan in Albufeira, Lloret de Mar of Chersonissos? De leeftijdsregels voor clubs en alcohol in Portugal, Spanje en Griekenland.',
  h1: 'Uitgaan met 16 of 17 in Albufeira, Lloret de Mar en Chersonissos',
  lead: 'Kort antwoord: alcohol kopen of drinken mag in Portugal, Spanje en Griekenland pas vanaf 18. Veel clubs laten je onder de 18 niet binnen en vragen je ID. Elke club bepaalt zelf zijn deurbeleid, dus neem altijd je echte ID mee en check per avond of je naar binnen kunt.',
  body: `<section><h2>De regels per land</h2>
<table class="cmp"><tbody>
<tr><td><b>Portugal (Albufeira)</b></td><td>Alcohol vanaf 18. Veel clubs en bars aan de Strip vragen je ID aan de deur.</td></tr>
<tr><td><b>Spanje (Lloret de Mar)</b></td><td>Alcohol vanaf 18. In Catalonië mag je vanaf 16 een discotheek in.</td></tr>
<tr><td><b>Griekenland (Chersonissos)</b></td><td>Alcohol vanaf 18. Zaken die alcohol schenken zijn officieel 18+; clubs checken je ID aan de deur.</td></tr>
</tbody></table>
<p>Elke club bepaalt daarnaast zelf zijn deurbeleid. Neem altijd je ID-kaart of paspoort mee (een kopie is vaak niet genoeg).</p>
<p>Per bestemming uitgezocht: <a href="../uitgaan-albufeira/">Albufeira</a>, <a href="../uitgaan-lloret-de-mar/">Lloret de Mar</a> en <a href="../uitgaan-chersonissos/">Chersonissos</a>.</p></section>
<section><h2>Wat kun je wel doen?</h2>
<ul class="tips"><li>Overdag naar het strand, waterparken en boottochten.</li><li>'s Avonds eten op de boulevard en de sfeer van de Strip proeven op terrassen waar je zonder alcohol welkom bent.</li><li>Een jongerenreis met reisleiding: die heeft vaak een eigen avondprogramma voor 16- en 17-jarigen.</li><li>Lees de <a href="../albufeira/">tips voor Albufeira</a>, <a href="../lloret-de-mar/">Lloret de Mar</a> en <a href="../chersonissos/">Chersonissos</a>.</li></ul></section>
<section><h2>Veilig op stap</h2>
<ol class="steps"><li>Ga met z'n allen weg en kom met z'n allen terug.</li><li>Laat je drankje nooit onbeheerd staan.</li><li>Gebruik officiële taxi's of de taxi-app.</li><li>Zet het noodnummer 112 in je telefoon (werkt in heel Europa).</li></ol></section>
${faq([['Mag je met 16 naar een club in Lloret de Mar?', 'Ja, in Catalonië mag je vanaf 16 een discotheek in. Elke club bepaalt zelf zijn deurbeleid, en alcohol krijg je onder de 18 niet.'], ['Wat is de drinkleeftijd in Griekenland?', '18 jaar.']])}
${cta}
${src([['https://www.diaridetarragona.com/costa/189411/multan-a-una-discoteca-de-salou-por-dejar-entrar-a-32-menores-de-16-anos-dg20045017.html', 'Diari de Tarragona: leeftijdsgrens 16 voor discotheken in Catalonië'], ['https://movendi.ngo/policy-updates/2025/07/10/greek-parliament-passes-bill-to-better-protect-minors-from-alcohol-harms/', 'Movendi: Griekse wet 2025 over alcohol en minderjarigen']])}`,
  faq: [['Mag je met 16 naar een club in Lloret de Mar?', 'Ja, in Catalonië mag je vanaf 16 een discotheek in. Elke club bepaalt zelf zijn deurbeleid, en alcohol krijg je onder de 18 niet.'], ['Wat is de drinkleeftijd in Griekenland?', '18 jaar.']],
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
<p>Wat een week ongeveer kost per bestemming, lees je op de bestemmingspagina's. Twijfel je nog? Lees <a href="../albufeira-lloret-of-chersonissos/">Albufeira, Lloret de Mar of Chersonissos: welke past bij jullie?</a></p></section>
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
  title: 'Creditcard onder 18: vanaf welke leeftijd? | Vriendenvilla',
  desc: 'Vanaf welke leeftijd mag je een creditcard aanvragen? In Nederland vanaf 18, ook prepaid. Zo boek en betaal je toch een vakantiehuis als je 16 of 17 bent.',
  h1: 'Creditcard onder 18: vanaf welke leeftijd, en hoe boek je zonder?',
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
${faq([['Vanaf welke leeftijd mag je een creditcard aanvragen?', 'In Nederland vanaf 18 jaar. Dat geldt voor gewone en prepaid creditcards.'], ['Kan ik met 17 een prepaid creditcard aanvragen?', 'Nee. In Nederland is de minimumleeftijd voor alle creditcards, ook prepaid, 18 jaar.'], ['Heb ik een creditcard nodig voor Booking.com?', 'Niet altijd. Sommige accommodaties vragen er een als garantie; laat in dat geval een ouder boeken.']])}
${cta}
${src([['https://icscards.nl/creditcard-aanvragen', 'ICS: creditcard aanvragen (vanaf 18 jaar)'], ['https://www.bank.nl/creditcard/prepaid-creditcard/', 'bank.nl: prepaid creditcard']])}`,
  faq: [['Vanaf welke leeftijd mag je een creditcard aanvragen?', 'In Nederland vanaf 18 jaar. Dat geldt voor gewone en prepaid creditcards.'], ['Kan ik met 17 een prepaid creditcard aanvragen?', 'Nee. In Nederland is de minimumleeftijd voor alle creditcards, ook prepaid, 18 jaar.'], ['Heb ik een creditcard nodig voor Booking.com?', 'Niet altijd. Sommige accommodaties vragen er een als garantie; laat in dat geval een ouder boeken.']],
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
const CAT_16 = 'https://www.diaridetarragona.com/costa/189411/multan-a-una-discoteca-de-salou-por-dejar-entrar-a-32-menores-de-16-anos-dg20045017.html';
const GR_WET = 'https://www.euronews.com/2025/07/04/greece-passes-law-to-jail-people-for-selling-alcohol-or-tobacco-to-children';
const ctaStad = (naam, pad) => `<div class="book"><h2>Huizen in ${naam} waar 16+ mag</h2><p>Bekijk de huizen in ${naam} waar de verhuurder groepen vanaf 16 jaar heeft bevestigd, plus alle tips voor je week.</p><a class="cta" href="../${pad}/">Alles over ${naam}</a></div>`;

ARTIKELEN.push(
{
  slug: 'uitgaan-albufeira', pub: '2026-12-17',
  title: 'Uitgaan Albufeira: clubs en leeftijd (16+) | Vriendenvilla',
  desc: 'Uitgaan in Albufeira als je 16 of 17 bent: de Strip, de clubs waar Nederlanders heen gaan, wat je meeneemt, wat je overdag doet en hoe je veilig thuiskomt.',
  h1: 'Uitgaan in Albufeira met 16 of 17: alle tips',
  lead: 'Kort antwoord: Albufeira is een van de populairste bestemmingen voor Nederlandse jongeren. Het uitgaan zit op de Strip, met clubs als Club Heaven en Kiss en feestcafés als Albufissa. Neem altijd je echte ID mee: elke club bepaalt zelf zijn deurbeleid, en alcohol is in Portugal vanaf 18.',
  body: `<section><h2>Hoe werkt uitgaan in Albufeira?</h2>
<p class="answer">De avond begint in de feestcafés en bars aan de Strip (Avenida Sá Carneiro) en gaat daarna door naar de clubs. Club Heaven gaat pas om 02:00 open.</p>
<ul class="tips"><li><b>De Strip:</b> een lange straat vol bars, terrassen en clubs, vlak boven het strand Praia da Oura.</li>
<li><b>Feestcafés:</b> Albufissa en Celebration, waar Nederlanders de avond beginnen.</li>
<li><b>Clubs:</b> Club Heaven met Nederlandse artiesten, Kiss, Libertos voor White Party en Tropicana voor de Full Moon Party.</li></ul>
<p>Lees op de pagina over <a href="../albufeira/">Albufeira</a> meer over elke club en wat een avond kost.</p></section>
<section><h2>Clubs in Albufeira</h2><ul class="tips"><li><b>Club Heaven:</b> dé club van de Nederlanders, met optredens van Nederlandse artiesten. Gaat pas om 02:00 open; overdag is er een poolparty.</li><li><b>Kiss:</b> de grootste club bij de Strip.</li><li><b>Libertos:</b> open-air club met terras, bekend van de cocktailparty en de White Party.</li><li><b>Tropicana:</b> bekend om de Full Moon Party.</li><li><b>Club Vida:</b> vooral populair in augustus en september.</li></ul><p><b>Welke leeftijd?</b> Elke club bepaalt zelf zijn deurbeleid, soms per avond. Neem altijd je echte ID mee. Alcohol is in Portugal vanaf 18: zie de <a href="../drinkleeftijd-spanje-portugal-griekenland/">drinkleeftijd per land</a>.</p></section>
<section><h2>Partypakket of clubpass</h2><p>Jongerenreisorganisaties verkopen een clubpass of partypakket, waarmee je vaak gratis of goedkoper binnenkomt, bijvoorbeeld bij Kiss tot 02:30. Zo'n pas kun je vaak ook los kopen als je niet met hen reist. Vraag vóór je koopt in welke clubs hij geldt en of hij ook voor 16- en 17-jarigen werkt.</p><p>Waar de Strip precies ligt, lees je in <a href="../strip-albufeira/">de Strip in Albufeira</a>.</p></section>
<section><h2>Tips voor de deur</h2>
<ul class="tips"><li><b>Neem je echte ID-kaart of paspoort mee.</b> Een foto op je telefoon wordt vaak niet geaccepteerd.</li>
<li><b>Check vooraf het deurbeleid</b> van speciale avonden op de site of Instagram van de club, of vraag het overdag aan de deur.</li>
<li><b>Clubpass:</b> jongerenreisorganisaties verkopen soms een pas, ook los. Vraag vóór je koopt in welke clubs hij geldt.</li>
<li><b>Alcohol</b> is in Portugal vanaf 18. Frisdrank, energy en mocktails zijn er overal.</li></ul></section>
<section><h2>Wat kun je overdag doen?</h2>
<ul class="tips"><li>Praia da Oura, het jongerenstrand onder aan de Strip.</li>
<li>Een boottocht langs de rotskust en de grotten bij Benagil.</li>
<li>Zoomarine of een van de waterparken in de buurt.</li>
<li>Jetski, kajak of een quadtour (check de minimumleeftijd per aanbieder).</li></ul></section>
<section><h2>Veilig terug naar je huis</h2>
<ul class="tips"><li>Ga samen weg en kom samen terug. Spreek een vaste plek af voor als een telefoon leeg is.</li>
<li>Bestel op tijd een Uber of Bolt, want rond de Strip staan 's nachts lange rijen.</li>
<li>Laat je drankje nooit alleen staan.</li>
<li>Noodnummer: 112.</li></ul></section>
${faq([['Is Albufeira 16+?', 'Ja, Albufeira is populair bij Nederlandse jongeren van 16 en 17, en er zijn huizen waar groepen vanaf 16 mogen. Elke club bepaalt zelf zijn deurbeleid.'], ['Waar gaan Nederlanders uit in Albufeira?', 'Op de Strip: ze beginnen in Albufissa of Celebration en gaan daarna naar Club Heaven of Kiss.'], ['Wat is de drinkleeftijd in Portugal?', '18 jaar, voor alle soorten alcohol.']])}
${ctaStad('Albufeira', 'albufeira')}
${src([[PT_ALC, 'Decreto-Lei 106/2015: alcohol in Portugal vanaf 18 (pdf)']])}`,
  faq: [['Is Albufeira 16+?', 'Ja, Albufeira is populair bij Nederlandse jongeren van 16 en 17, en er zijn huizen waar groepen vanaf 16 mogen. Elke club bepaalt zelf zijn deurbeleid.'], ['Waar gaan Nederlanders uit in Albufeira?', 'Op de Strip: ze beginnen in Albufissa of Celebration en gaan daarna naar Club Heaven of Kiss.'], ['Wat is de drinkleeftijd in Portugal?', '18 jaar, voor alle soorten alcohol.']],
},
{
  slug: 'uitgaan-lloret-de-mar', pub: '2026-12-17',
  title: 'Uitgaan in Lloret: clubs en Moef Gaga (16+) | Vriendenvilla',
  desc: 'Uitgaan in Lloret de Mar als je 16 of 17 bent: de clubs waar Nederlanders heen gaan, hoe het aan de deur werkt, wat je overdag doet en hoe je veilig thuiskomt.',
  h1: 'Uitgaan in Lloret de Mar met 16 of 17: alle tips',
  lead: 'Kort antwoord: Lloret de Mar is dé uitgaansplek van de Costa Brava, en in Catalonië mogen 16- en 17-jarigen een discotheek in. Elke club bepaalt zelf zijn deurbeleid, vaak per avond, en alcohol is vanaf 18. Neem dus altijd je echte ID mee.',
  body: `<section><h2>Hoe werkt uitgaan in Lloret?</h2>
<p class="answer">Alles zit dicht bij elkaar in het centrum, rond de uitgaansstraat. Je loopt van bar naar club, en het strand ligt om de hoek.</p>
<ul class="tips"><li><b>Moef Gaga:</b> Nederlandse naam en vol Nederlanders, vaak met Open Bar Nights.</li>
<li><b>Tropics:</b> al meer dan 30 jaar dé club, met vier zalen en schuim- en neonfeesten.</li>
<li><b>Bumpers, Cartoon, St. Trop en Londoner:</b> populair bij Nederlandse groepen.</li></ul>
<p>Meer over elke club lees je op de pagina over <a href="../lloret-de-mar/">Lloret de Mar</a>. Waar de uitgaansstraat ligt: <a href="../uitgaansstraat-lloret-de-mar/">de uitgaansstraat in Lloret de Mar</a>.</p></section>
<section><h2>Tips voor de deur</h2>
<ul class="tips"><li><b>16 of 17?</b> In Catalonië mag je vanaf 16 een discotheek in. Clubs geven je soms een bandje of stempel, zodat de bar weet dat je geen alcohol krijgt.</li>
<li><b>Check het per avond:</b> bij het evenement of ticket staat vaak "16+" of "18+". De promotors op straat weten het ook.</li>
<li><b>Neem je echte ID-kaart of paspoort mee.</b></li>
<li><b>Clubpass:</b> vraag vóór je koopt in welke clubs hij geldt.</li></ul></section>
<section><h2>Wat kun je overdag doen?</h2>
<ul class="tips"><li>Platja de Lloret, het grote strand vlak bij het centrum.</li>
<li>Water World, het waterpark van Lloret.</li>
<li>Sanddance, de bekende poolparty overdag.</li>
<li>Een dagje Barcelona (ruim een uur met de bus) of Tossa de Mar.</li></ul></section>
<section><h2>Veilig terug naar je huis</h2>
<ul class="tips"><li>Houd telefoon en geld in een voorvak in de drukke uitgaansstraat.</li>
<li>Uber is er meestal niet: neem een taxi bij een standplaats, en spreek vooraf af hoe jullie terugkomen als jullie huis in de heuvels ligt.</li>
<li>Laat je drankje nooit alleen staan.</li>
<li>Noodnummer: 112.</li></ul></section>
${faq([['Is Lloret de Mar 16+?', 'Ja. In Catalonië mag je vanaf 16 een discotheek in, en er zijn huizen waar groepen vanaf 16 mogen. Elke club bepaalt zelf zijn deurbeleid.'], ['Waar gaan Nederlanders uit in Lloret?', 'Vooral in Moef Gaga en Tropics, en in Bumpers en Cartoon.'], ['Wat is de drinkleeftijd in Spanje?', '18 jaar.']])}
${ctaStad('Lloret de Mar', 'lloret-de-mar')}
${src([[CAT_16, 'Diari de Tarragona: leeftijdsgrens 16 voor discotheken in Catalonië']])}`,
  faq: [['Is Lloret de Mar 16+?', 'Ja. In Catalonië mag je vanaf 16 een discotheek in, en er zijn huizen waar groepen vanaf 16 mogen. Elke club bepaalt zelf zijn deurbeleid.'], ['Waar gaan Nederlanders uit in Lloret?', 'Vooral in Moef Gaga en Tropics, en in Bumpers en Cartoon.'], ['Wat is de drinkleeftijd in Spanje?', '18 jaar.']],
},
{
  slug: 'uitgaan-chersonissos', pub: '2026-12-17',
  title: 'Uitgaan Chersonissos: Strip en clubs (16+) | Vriendenvilla',
  desc: 'Uitgaan in Chersonissos als je 16 of 17 bent: de Strip aan zee, waar Nederlanders heen gaan, Malia by Night, wat je overdag doet en hoe je veilig thuiskomt.',
  h1: 'Uitgaan in Chersonissos met 16 of 17: alle tips',
  lead: 'Kort antwoord: in Chersonissos zit het uitgaan op één Strip langs de zee, met bars, clubs en strandfeesten, en Malia ligt om de hoek. Nederlanders verzamelen zich in \'t Hof van Holland. Neem altijd je echte ID mee: clubs checken aan de deur, en alcohol is in Griekenland vanaf 18.',
  body: `<section><h2>Hoe werkt uitgaan in Chersonissos?</h2>
<p class="answer">De avond begint rond 21:30 bij de bars aan het water en gaat langs de danscafés en clubs op de Strip. Bij veel clubs is de gewone entree gratis.</p>
<ul class="tips"><li><b>'t Hof van Holland:</b> de Hollandse kroeg, met de Dutch Night in oranje.</li>
<li><b>Bio Bio, Malibu en El Paradiso:</b> bars en clubs vlak bij zee. Bij Malibu is de Full Moon Party.</li>
<li><b>Star Beach en Palm Beach:</b> overdag de feeststranden, met muziek en watersport.</li>
<li><b>Malia by Night:</b> ± 30 minuten verderop, met Zig Zag als favoriet van Nederlanders.</li></ul>
<p>Meer tips lees je op de pagina over <a href="../chersonissos/">Chersonissos</a>. Waar de Strip precies ligt, met kaart: <a href="../strip-chersonissos/">de Strip in Chersonissos</a>.</p></section>
<section><h2>Tips voor de deur</h2>
<ul class="tips"><li><b>Neem je echte ID-kaart of paspoort mee.</b> Clubs en bars checken je leeftijd aan de deur.</li>
<li><b>Ken de regels:</b> volgens de Griekse wet is alcohol vanaf 18, en zaken die alcohol schenken zijn officieel 18+.</li>
<li><b>Speciale avonden</b> kosten vaak apart entree. Check het vooraf.</li></ul></section>
<section><h2>Wat kun je overdag doen?</h2>
<ul class="tips"><li>Star Beach, het strand bij de Strip, met watersport.</li>
<li>Een van de waterparken rond Chersonissos.</li>
<li>Een boottocht naar Spinalonga of een dagje naar het paleis van Knossos.</li>
<li>'s Avonds eten bij de haven of in de bergdorpjes Koutouloufari en Piskopiano.</li></ul></section>
<section><h2>Veilig terug naar je huis</h2>
<ul class="tips"><li>Uber werkt niet op Kreta; gebruik Bolt of FREENOW.</li>
<li>Ga samen weg en kom samen terug.</li>
<li>Laat je drankje nooit alleen staan.</li>
<li>Noodnummer: 112.</li></ul></section>
${faq([['Waar gaan Nederlanders uit in Chersonissos?', "In 't Hof van Holland en de bars op de Strip, zoals Bio Bio, Malibu en El Paradiso. Voor een avond Malia gaan ze vaak naar Zig Zag."], ['Wat is de drinkleeftijd in Griekenland?', '18 jaar.']])}
${ctaStad('Chersonissos', 'chersonissos')}
${src([[GR_WET, 'Euronews: Griekse wet over alcohol en minderjarigen (2025)']])}`,
  faq: [['Waar gaan Nederlanders uit in Chersonissos?', "In 't Hof van Holland en de bars op de Strip, zoals Bio Bio, Malibu en El Paradiso. Voor een avond Malia gaan ze vaak naar Zig Zag."], ['Wat is de drinkleeftijd in Griekenland?', '18 jaar.']],
},
{
  slug: 'albufeira-lloret-of-chersonissos', pub: '2026-12-17',
  title: 'Albufeira, Lloret of Chersonissos kiezen? | Vriendenvilla',
  desc: 'Twijfel je tussen Albufeira, Lloret de Mar en Chersonissos? De verschillen in prijs, reis, strand, uitgaan en sfeer, en welke bestemming bij jullie groep past.',
  h1: 'Albufeira, Lloret de Mar of Chersonissos: welke past bij jullie?',
  lead: 'Kort antwoord: kies Lloret de Mar als je budget krap is en je alles op loopafstand wilt. Kies Albufeira voor de meeste Nederlanders, Club Heaven en mooie stranden. Kies Chersonissos voor de warmste zee, het eilandgevoel en de meeste zon.',
  body: `<section><h2>De 3 bestemmingen naast elkaar</h2>
<table class="cmp"><thead><tr><th></th><th>Albufeira</th><th>Lloret de Mar</th><th>Chersonissos</th></tr></thead><tbody>
<tr><td>Land</td><td data-k="Albufeira">Portugal (Algarve)</td><td data-k="Lloret">Spanje (Costa Brava)</td><td data-k="Chersonissos">Griekenland (Kreta)</td></tr>
<tr><td>Reis</td><td data-k="Albufeira">Vliegen naar Faro, ± 2 u 45</td><td data-k="Lloret">Vliegen naar Girona of Barcelona, ± 2 uur, of met de bus</td><td data-k="Chersonissos">Vliegen naar Heraklion, ± 3 u 30</td></tr>
<tr><td>Week per persoon</td><td data-k="Albufeira">± € 975 – 1.675</td><td data-k="Lloret">± € 755 – 1.440</td><td data-k="Chersonissos">± € 880 – 1.550</td></tr>
<tr><td>Zee in de zomer</td><td data-k="Albufeira">Fris, ± 20 – 22 °C</td><td data-k="Lloret">± 23 – 24 °C</td><td data-k="Chersonissos">Warmst, ± 25 – 26 °C</td></tr>
<tr><td>Strand</td><td data-k="Albufeira">Gouden zand en rotsen</td><td data-k="Lloret">Groot stadsstrand, grof zand</td><td data-k="Chersonissos">Baaien en feeststranden</td></tr>
<tr><td>Uitgaan</td><td data-k="Albufeira">De Strip, Club Heaven, veel Nederlanders</td><td data-k="Lloret">Veel clubs dicht bij elkaar, vanaf 16 de disco in</td><td data-k="Chersonissos">Strip aan zee, Malia om de hoek</td></tr>
<tr><td>Vervoer ter plekke</td><td data-k="Albufeira">Uber en Bolt</td><td data-k="Lloret">Lopen; taxi bij de standplaats</td><td data-k="Chersonissos">Bolt en FREENOW, bus</td></tr></tbody></table>
<p class="note">Kosten: indicatie voor een week in juli of augustus, met vlucht of bus, verblijf, eten, uitgaan en vervoer. Watertemperaturen zijn gemiddelden in juli en augustus.</p></section>
<section><h2>Kies Albufeira als…</h2>
<ul class="tips"><li>jullie willen waar de meeste Nederlandse jongeren zijn;</li>
<li>jullie naar Club Heaven willen, met optredens van Nederlandse artiesten;</li>
<li>jullie van mooie stranden met rotsen en boottochten naar grotten houden;</li>
<li>jullie het handig vinden dat Uber en Bolt werken.</li></ul>
<p>Minder geschikt als jullie het goedkoopst willen of een warme zee belangrijk vinden. <a href="../albufeira/">Alles over Albufeira</a> · <a href="../uitgaan-albufeira/">Uitgaan in Albufeira</a></p></section>
<section><h2>Kies Lloret de Mar als…</h2>
<ul class="tips"><li>jullie budget het belangrijkst is: dit is meestal de goedkoopste;</li>
<li>jullie met de bus willen, of een korte vlucht;</li>
<li>jullie alles op loopafstand willen: strand, clubs en supermarkt;</li>
<li>jullie vooral 16 zijn: in Catalonië mag je vanaf 16 de disco in;</li>
<li>jullie een dagje Barcelona leuk vinden.</li></ul>
<p>Minder geschikt als jullie rust of de mooiste stranden zoeken. <a href="../lloret-de-mar/">Alles over Lloret de Mar</a> · <a href="../uitgaan-lloret-de-mar/">Uitgaan in Lloret</a></p></section>
<section><h2>Kies Chersonissos als…</h2>
<ul class="tips"><li>jullie de meeste zon en de warmste zee willen;</li>
<li>jullie van een eilandgevoel en baaien houden;</li>
<li>jullie overdag veel willen doen: waterparken, boottochten, Knossos;</li>
<li>jullie het gezellig vinden om met andere Nederlanders in 't Hof van Holland te zitten.</li></ul>
<p>Minder geschikt als jullie een korte reis willen: de vlucht is het langst. <a href="../chersonissos/">Alles over Chersonissos</a> · <a href="../uitgaan-chersonissos/">Uitgaan in Chersonissos</a></p></section>
<section><h2>Snel kiezen</h2>
<table class="cmp"><tbody>
<tr><td><b>Kleinste budget</b></td><td>Lloret de Mar</td></tr>
<tr><td><b>Meeste Nederlanders</b></td><td>Albufeira</td></tr>
<tr><td><b>Warmste zee</b></td><td>Chersonissos</td></tr>
<tr><td><b>Alles op loopafstand</b></td><td>Lloret de Mar</td></tr>
<tr><td><b>Mooiste stranden</b></td><td>Albufeira of Chersonissos</td></tr>
<tr><td><b>Met de bus</b></td><td>Lloret de Mar</td></tr></tbody></table></section>
<section><h2>Wat moet je overal regelen?</h2>
<p>Waar je ook heen gaat: een 18-plusser boekt, en je ouders vullen het <a href="../toestemmingsformulier-ouders-vakantie/">toestemmingsformulier</a> in. Voor Portugal en Griekenland heb je dat echt nodig. Gaan jullie na je examen? Lees ook <a href="../eindexamenreis/">eindexamenreis</a>.</p></section>
${faq([['Wat is goedkoper, Albufeira of Lloret de Mar?', 'Lloret de Mar is meestal goedkoper, vooral omdat je ook met de bus kunt en de reis korter is.'], ['Waar is het het warmst?', 'In Chersonissos op Kreta. Daar is ook de zee het warmst, rond 25 °C in de zomer.'], ['Waar gaan de meeste Nederlandse jongeren heen?', 'Albufeira en Lloret de Mar zijn het populairst; in Chersonissos is ook een vaste Nederlandse groep.']])}
${cta}`,
  faq: [['Wat is goedkoper, Albufeira of Lloret de Mar?', 'Lloret de Mar is meestal goedkoper, vooral omdat je ook met de bus kunt en de reis korter is.'], ['Waar is het het warmst?', 'In Chersonissos op Kreta. Daar is ook de zee het warmst, rond 25 °C in de zomer.'], ['Waar gaan de meeste Nederlandse jongeren heen?', 'Albufeira en Lloret de Mar zijn het populairst; in Chersonissos is ook een vaste Nederlandse groep.']],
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

// ---- Ronde 3 (21 december 2026): kosten en vervoer (zoekvragen in tools/zoekvragen.md). Cijfers = dezelfde indicaties als op de bestemmingspagina's ----
ARTIKELEN.push(
{
  slug: 'kosten-vakantie-met-vrienden', pub: '2026-12-21',
  title: 'Kosten week Albufeira, Lloret of Kreta | Vriendenvilla',
  desc: 'Wat kost een week met vrienden in Albufeira, Lloret de Mar of Chersonissos? Reis, huis, eten en uitgaan per persoon op een rij, plus tips om te besparen.',
  h1: 'Wat kost een week vakantie met vrienden? Albufeira, Lloret en Chersonissos',
  lead: 'Kort antwoord: reken op ongeveer € 755 – 1.440 per persoon voor een week Lloret de Mar, € 880 – 1.550 voor Chersonissos en € 975 – 1.675 voor Albufeira. Dat is alles samen: reis, huis, eten, uitgaan en vervoer in juli of augustus.',
  body: `<section><h2>Een week per persoon, naast elkaar</h2>
<table class="cmp"><thead><tr><th></th><th>Albufeira</th><th>Lloret de Mar</th><th>Chersonissos</th></tr></thead><tbody>
<tr><td>Reis (retour)</td><td data-k="Albufeira">€ 250 – 450 (vliegen naar Faro)</td><td data-k="Lloret">€ 150 – 350 (bus of vliegen)</td><td data-k="Chersonissos">€ 300 – 500 (vliegen naar Heraklion)</td></tr>
<tr><td>Huis, 7 nachten</td><td data-k="Albufeira">€ 400 – 650</td><td data-k="Lloret">€ 300 – 550</td><td data-k="Chersonissos">€ 350 – 600</td></tr>
<tr><td>Eten en drinken</td><td data-k="Albufeira">€ 175 – 245</td><td data-k="Lloret">€ 175 – 230</td><td data-k="Chersonissos">€ 140 – 210</td></tr>
<tr><td>Uitgaan (entree)</td><td data-k="Albufeira">€ 100 – 250</td><td data-k="Lloret">€ 100 – 250</td><td data-k="Chersonissos">€ 60 – 180</td></tr>
<tr><td>Vervoer ter plekke</td><td data-k="Albufeira">€ 50 – 80</td><td data-k="Lloret">€ 30 – 60</td><td data-k="Chersonissos">€ 30 – 60</td></tr>
<tr><td><b>Totaal</b></td><td data-k="Albufeira"><b>€ 975 – 1.675</b></td><td data-k="Lloret"><b>€ 755 – 1.440</b></td><td data-k="Chersonissos"><b>€ 880 – 1.550</b></td></tr></tbody></table>
<p class="note">Indicatie per persoon voor een week in juli of augustus. Prijzen verschillen per datum en per huis; check altijd de actuele prijs bij de aanbieder.</p></section>
<section><h2>Wat kost uitgaan?</h2>
<ul class="tips"><li><b>Albufeira:</b> een drankje op de Strip kost € 4 – 7, de entree van een club € 5 – 20. Bij de meeste bars betaal je geen entree.</li>
<li><b>Lloret de Mar:</b> clubs vragen vaak € 10 – 25 entree. Met flyers of een clubpass is het goedkoper.</li>
<li><b>Chersonissos:</b> de entree is vaak gratis vóór middernacht en daarna € 5 – 10. Een drankje kost € 3 – 8, goedkoper tijdens happy hour.</li></ul>
<p>Lees ook hoe uitgaan werkt in <a href="../uitgaan-albufeira/">Albufeira</a>, <a href="../uitgaan-lloret-de-mar/">Lloret de Mar</a> en <a href="../uitgaan-chersonissos/">Chersonissos</a>.</p></section>
<section><h2>Zo houd je het goedkoop</h2>
<ul class="tips"><li><b>Ga met een grotere groep.</b> De huur van een villa deel je: met 10 man betaal je per persoon vaak minder dan in een hotel.</li>
<li><b>Boek vroeg</b> of ga in juni of september: dan zijn vluchten en huizen vaak goedkoper.</li>
<li><b>Kook samen</b> een paar avonden in jullie huis; doe boodschappen in de supermarkt.</li>
<li><b>Deel taxi's</b> van en naar het vliegveld: je betaalt per auto, niet per persoon.</li>
<li><b>Spreek vooraf af</b> hoe jullie de huur en de <a href="../borg-vakantiehuis/">borg</a> verdelen, bijvoorbeeld met een app.</li></ul></section>
<section><h2>Welke bestemming past bij jullie budget?</h2>
<p>Is geld het belangrijkst, dan is Lloret de Mar meestal het goedkoopst, ook omdat je met de bus kunt. Twijfel je nog? Lees <a href="../albufeira-lloret-of-chersonissos/">Albufeira, Lloret de Mar of Chersonissos: welke past bij jullie?</a></p></section>
${faq([['Wat kost een week Lloret de Mar met vrienden?', 'Ongeveer € 755 – 1.440 per persoon, voor reis, huis, eten, uitgaan en vervoer in juli of augustus.'], ['Wat kost uitgaan in Albufeira?', 'Een drankje op de Strip kost € 4 – 7 en de entree van een club € 5 – 20. Bij de meeste bars betaal je geen entree.'], ['Is Kreta duur voor een vakantie met vrienden?', 'Uitgaan en eten zijn in Chersonissos vaak goedkoper dan in Albufeira of Lloret, maar de vlucht naar Heraklion is duurder. Samen kost een week ongeveer € 880 – 1.550 per persoon.']])}
${cta}`,
  faq: [['Wat kost een week Lloret de Mar met vrienden?', 'Ongeveer € 755 – 1.440 per persoon, voor reis, huis, eten, uitgaan en vervoer in juli of augustus.'], ['Wat kost uitgaan in Albufeira?', 'Een drankje op de Strip kost € 4 – 7 en de entree van een club € 5 – 20. Bij de meeste bars betaal je geen entree.'], ['Is Kreta duur voor een vakantie met vrienden?', 'Uitgaan en eten zijn in Chersonissos vaak goedkoper dan in Albufeira of Lloret, maar de vlucht naar Heraklion is duurder. Samen kost een week ongeveer € 880 – 1.550 per persoon.']],
},
{
  slug: 'vliegveld-naar-je-vakantiehuis', pub: '2026-12-21',
  title: 'Vliegveld naar Albufeira, Lloret of Kreta | Vriendenvilla',
  desc: 'Welk vliegveld voor Lloret de Mar, Albufeira of Chersonissos, en hoe kom je bij je vakantiehuis? Taxi, bus en apps per bestemming, met prijzen en reistijd.',
  h1: 'Van het vliegveld naar je vakantiehuis: Albufeira, Lloret en Chersonissos',
  lead: 'Kort antwoord: voor Albufeira vlieg je naar Faro (± 40 minuten met de taxi), voor Lloret de Mar naar Girona (± 35 km) of Barcelona (± 75 km), en voor Chersonissos naar Heraklion (± 30 minuten met de taxi). Met een groep is een gedeelde taxi of transfer vaak het makkelijkst.',
  body: `<section><h2>Per bestemming</h2>
<table class="cmp"><thead><tr><th></th><th>Albufeira</th><th>Lloret de Mar</th><th>Chersonissos</th></tr></thead><tbody>
<tr><td>Vliegveld</td><td data-k="Albufeira">Faro</td><td data-k="Lloret">Girona (dichtst bij) of Barcelona</td><td data-k="Chersonissos">Heraklion</td></tr>
<tr><td>Afstand</td><td data-k="Albufeira">± 40 minuten rijden</td><td data-k="Lloret">± 35 km (Girona), ± 75 km (Barcelona)</td><td data-k="Chersonissos">± 30 minuten rijden</td></tr>
<tr><td>Taxi</td><td data-k="Albufeira">€ 40 – 60 per auto</td><td data-k="Lloret">Vooraf regelen of bij de standplaats</td><td data-k="Chersonissos">€ 35 – 45 per auto</td></tr>
<tr><td>Apps ter plekke</td><td data-k="Albufeira">Uber en Bolt</td><td data-k="Lloret">Meestal geen Uber</td><td data-k="Chersonissos">Bolt en FREENOW, geen Uber</td></tr>
<tr><td>Zonder vliegen</td><td data-k="Albufeira">Nee</td><td data-k="Lloret">Ja, met de bus vanuit Nederland</td><td data-k="Chersonissos">Nee</td></tr></tbody></table></section>
<section><h2>Albufeira: vliegveld Faro</h2>
<p class="answer">Een taxi van Faro naar Albufeira kost € 40 – 60 per auto en duurt ongeveer 40 minuten. Met 4 personen in een auto betaal je per persoon dus weinig.</p>
<p>In Albufeira zelf werken Uber en Bolt. Slaap je in Montechoro of Oura, dan loop je naar de Strip. Meer tips staan op de pagina over <a href="../albufeira/">Albufeira</a>.</p></section>
<section><h2>Lloret de Mar: Girona, Barcelona of de bus</h2>
<p class="answer">Girona ligt het dichtst bij Lloret (± 35 km), Barcelona ligt verder weg (± 75 km). Vanuit Nederland kun je ook met de bus: dat is vaak het goedkoopst, maar reken op een lange nacht in de bus.</p>
<p>In Lloret loop je overal heen. Uber is er meestal niet; neem een taxi bij een standplaats. Ligt jullie huis in de heuvels, spreek dan vooraf af hoe jullie 's nachts terugkomen. Meer op de pagina over <a href="../lloret-de-mar/">Lloret de Mar</a>.</p></section>
<section><h2>Chersonissos: vliegveld Heraklion</h2>
<p class="answer">Een taxi van Heraklion naar Chersonissos kost € 35 – 45 per auto en duurt ongeveer 30 minuten. Uber werkt niet op Kreta; Bolt en FREENOW wel.</p>
<p>Er rijden ook streekbussen tussen Heraklion, Chersonissos en Malia: goedkoop voor een dagje weg. Meer op de pagina over <a href="../chersonissos/">Chersonissos</a>.</p></section>
<section><h2>Tips voor je groep</h2>
<ul class="tips"><li>Kom je met meer dan 4 personen aan, regel dan vooraf een grotere taxi of busje, of verdeel je over twee auto's.</li>
<li>Zet het adres van jullie huis offline in je telefoon, en het nummer van de verhuurder.</li>
<li>Vraag de verhuurder hoe laat je kunt inchecken en waar je de sleutel krijgt.</li>
<li>Neem je ID en het <a href="../toestemmingsformulier-ouders-vakantie/">toestemmingsformulier van je ouders</a> mee in je handbagage.</li></ul>
<p>Nog niet ingepakt? Gebruik de <a href="../paklijst-jongerenvakantie/">paklijst</a>.</p></section>
${faq([['Welk vliegveld is het dichtst bij Lloret de Mar?', 'Girona, op ongeveer 35 km. Barcelona ligt op ongeveer 75 km.'], ['Wat kost een taxi van Faro naar Albufeira?', 'Ongeveer € 40 – 60 per auto, en de rit duurt zo’n 40 minuten.'], ['Werkt Uber op Kreta?', 'Nee. Gebruik Bolt of FREENOW om een taxi te bestellen.']])}
${cta}`,
  faq: [['Welk vliegveld is het dichtst bij Lloret de Mar?', 'Girona, op ongeveer 35 km. Barcelona ligt op ongeveer 75 km.'], ['Wat kost een taxi van Faro naar Albufeira?', 'Ongeveer € 40 – 60 per auto, en de rit duurt zo’n 40 minuten.'], ['Werkt Uber op Kreta?', 'Nee. Gebruik Bolt of FREENOW om een taxi te bestellen.']],
},
);

// ---- Ronde 4 (21 december 2026): wat te doen, slapen, periode, bus, veilig. Feiten = bestemmingspagina's (GUIDE in index.html) ----
const SCHOOL = 'https://www.rijksoverheid.nl/onderwerpen/schoolvakanties/overzicht-schoolvakanties-per-schooljaar';
const doeArt = (slug, stad, pad, title, desc, lead, secties, fq) => ({ slug, pub: '2026-12-21', title, desc,
  h1: `Wat te doen in ${stad} met vrienden: de leukste dingen`, lead,
  body: secties + `\n<section><h2>Meer over ${stad}</h2><p>Waar je uitgaat, slaapt en wat een week kost, lees je op de pagina over <a href="../${pad}/">${stad}</a> en in <a href="../uitgaan-${pad}/">uitgaan in ${stad}</a>. Wat een week kost: <a href="../kosten-vakantie-met-vrienden/">kosten per bestemming</a>.</p></section>\n${faq(fq)}\n${ctaStad(stad, pad)}`, faq: fq });
ARTIKELEN.push(
doeArt('wat-te-doen-albufeira', 'Albufeira', 'albufeira',
  'Wat te doen in Albufeira met vrienden | Vriendenvilla',
  'Wat te doen in Albufeira met vrienden? Stranden, de boottocht naar Benagil, waterparken, watersport en avondtips voor 16- en 17-jarigen.',
  'Kort antwoord: in Albufeira ga je overdag naar Praia da Oura of Praia da Falésia, maak je een boottocht naar de grotten van Benagil en ga je naar een waterpark of Zoomarine. \'s Avonds is de Strip het centrum van alles.',
  `<section><h2>Stranden</h2><ul class="tips"><li><b>Praia da Oura:</b> het drukke, gezellige strand onder aan de Strip. Hier zijn de meeste jongeren.</li><li><b>Praia dos Pescadores:</b> het grote stadsstrand bij de Oude Stad.</li><li><b>Praia da Falésia:</b> kilometers strand onder rode kliffen, even buiten de stad. Mooi voor foto's.</li></ul></section>
<section><h2>Op het water</h2><ul class="tips"><li><b>Boottocht naar Benagil:</b> de bekende grotten in de kliffen. Je vertrekt vanaf de jachthaven.</li><li><b>Jetski en parasailing:</b> te huur bij de grote stranden. Check vooraf de minimumleeftijd.</li></ul></section>
<section><h2>Waterparken en Zoomarine</h2><p>Rond Albufeira liggen meerdere grote waterparken en Zoomarine. Ideaal voor een dag met de hele groep; koop je tickets online, dat is vaak goedkoper.</p></section>
<section><h2>'s Avonds</h2><ul class="tips"><li>Begin bij de feestcafés aan het begin van de Strip, waar Nederlanders samenkomen.</li><li>Eet in de Oude Stad en loop daarna over het plein bij het strand.</li><li>Kook een avond samen in jullie villa; dat is gezellig en scheelt geld.</li></ul></section>
<section><h2>Handige tips</h2><ul class="tips"><li>Drink niet op straat en loop niet in zwemkleding door de stad: dat kost in Albufeira € 300 – 1.500 boete.</li><li>Uber en Bolt werken; een rit van de Strip naar de Oude Stad kost ongeveer € 4 – 10.</li><li>Smeer je goed in: de zon in de Algarve is sterker dan je denkt.</li></ul></section>`,
  [['Wat is het leukste strand in Albufeira voor jongeren?', 'Praia da Oura, onder aan de Strip. Daar zijn de meeste jongeren en het is vlak bij de uitgaansstraat.'], ['Wat kun je overdag doen in Albufeira?', 'Naar het strand, een boottocht naar de grotten van Benagil, een waterpark of Zoomarine, of jetskiën en parasailen.']]),
doeArt('wat-te-doen-lloret-de-mar', 'Lloret de Mar', 'lloret-de-mar',
  'Wat te doen in Lloret de Mar met vrienden | Vriendenvilla',
  'Wat te doen in Lloret de Mar met vrienden? Stranden, waterpark Water World, dagtrips naar Tossa de Mar en Barcelona en avondtips voor 16- en 17-jarigen.',
  'Kort antwoord: in Lloret de Mar ga je overdag naar Platja de Lloret of de baai Santa Cristina, naar waterpark Water World of op dagtrip naar Tossa de Mar of Barcelona. \'s Avonds loop je zo de uitgaansstraat in.',
  `<section><h2>Stranden en baaien</h2><ul class="tips"><li><b>Platja de Lloret:</b> het grote stadsstrand vlak bij de uitgaansstraat.</li><li><b>Platja de Fenals:</b> iets rustiger, met watersport.</li><li><b>Santa Cristina:</b> een mooie baai met bos eromheen.</li><li><b>Camí de Ronda:</b> wandelpad langs baaien en kliffen, mooi voor een ochtend.</li></ul></section>
<section><h2>Water World</h2><p>Het grote waterpark ligt in Lloret zelf. Een vaste favoriet voor een dag met de hele groep.</p></section>
<section><h2>Dagtrips</h2><ul class="tips"><li><b>Tossa de Mar:</b> oud stadje met een kasteelmuur, met de boot of de bus.</li><li><b>Barcelona:</b> ruim een uur met de bus. Leuk voor winkelen en het stadsstrand.</li></ul></section>
<section><h2>'s Avonds</h2><ul class="tips"><li>Spreek af op de boulevard bij het hoofdstrand, bij de kerk Sant Romà of bij Moef Gaga.</li><li>Loop de uitgaansstraat in: in Catalonië mag je vanaf 16 een discotheek in, elke club bepaalt zelf zijn deurbeleid.</li><li>Poolparty Sanddance overdag is een bekende afsluiter van de week.</li></ul></section>
<section><h2>Handige tips</h2><ul class="tips"><li>Let op zakkenrollers in de drukte en betaal nooit vooraf aan promoters op straat.</li><li>Ontbijt in jullie huis en doe boodschappen in de supermarkt: dat scheelt veel geld.</li><li>Neem een powerbank mee voor de lange avonden.</li></ul></section>`,
  [['Wat kun je overdag doen in Lloret de Mar?', 'Naar het strand of de baai Santa Cristina, naar waterpark Water World, of op dagtrip naar Tossa de Mar of Barcelona.'], ['Hoe ver is Barcelona van Lloret de Mar?', 'Met de bus ben je er in ruim een uur.']]),
doeArt('wat-te-doen-chersonissos', 'Chersonissos', 'chersonissos',
  'Wat te doen in Chersonissos met vrienden | Vriendenvilla',
  'Wat te doen in Chersonissos met vrienden? Star Beach, waterparken, de boottocht naar Spinalonga, Knossos en avondtips voor 16- en 17-jarigen.',
  'Kort antwoord: in Chersonissos ga je overdag naar Star Beach of de baai Sarandaris, naar een van de waterparken, op boottocht naar Spinalonga of naar het paleis van Knossos. \'s Avonds loop je over de boulevard en de Strip langs de zee.',
  `<section><h2>Stranden</h2><ul class="tips"><li><b>Star Beach:</b> bij de Strip, met watersport en een klein waterpark. Hier is overdag het feest.</li><li><b>Sarandaris:</b> kleine baai met helder water.</li><li><b>Anissaras:</b> rustigere stranden ten westen van de stad.</li></ul></section>
<section><h2>Waterparken</h2><p>Rond Chersonissos liggen meerdere waterparken. Perfect voor een dag met de groep, zeker op de heetste dagen.</p></section>
<section><h2>Uitstapjes</h2><ul class="tips"><li><b>Spinalonga:</b> boottocht naar een eilandje met een oud fort.</li><li><b>Knossos:</b> het beroemde paleis van de Minoërs, bij Heraklion.</li><li><b>Malia:</b> ± 30 minuten verderop, met de streekbus goedkoop te bereiken.</li></ul></section>
<section><h2>'s Avonds</h2><ul class="tips"><li>Spreek af bij de haven of in 't Hof van Holland, de Hollandse kroeg.</li><li>Eet een gyros: lekker en een stuk goedkoper dan een restaurant.</li><li>Ga naar de bergdorpjes Koutouloufari en Piskopiano voor het uitzicht.</li></ul></section>
<section><h2>Handige tips</h2><ul class="tips"><li>Het is in de zomer erg heet: drink veel water.</li><li>Voor quads en scooters heb je een rijbewijs nodig; onder de 18 kan het meestal niet.</li><li>Uber werkt niet op Kreta; gebruik Bolt of FREENOW.</li></ul></section>`,
  [['Wat kun je overdag doen in Chersonissos?', 'Naar Star Beach of Sarandaris, naar een waterpark, op boottocht naar Spinalonga of naar het paleis van Knossos.'], ['Kun je met 16 een quad huren op Kreta?', 'Meestal niet: voor quads en scooters heb je een rijbewijs nodig.']]),
{
  slug: 'waar-slapen-albufeira-lloret-chersonissos', pub: '2026-12-21',
  title: 'Beste wijk: Albufeira, Lloret en Kreta | Vriendenvilla',
  desc: 'In welke wijk slaap je het best in Albufeira, Lloret de Mar of Chersonissos? Dicht bij de Strip, bij het strand of juist rustig: de wijken per bestemming.',
  h1: 'Waar slaap je het best in Albufeira, Lloret de Mar en Chersonissos?',
  lead: 'Kort antwoord: in Albufeira slaap je het best in Montechoro of Oura, in Lloret de Mar in het centrum, en in Chersonissos bij de haven. Dan loop je naar de Strip en het strand, en hoef je \'s nachts geen taxi te zoeken.',
  body: `<section><h2>Albufeira</h2><ul class="tips"><li><b>Montechoro:</b> op of naast de Strip. De beste keus als je wilt uitgaan.</li><li><b>Oura:</b> onder aan de Strip en vlak bij Praia da Oura, 5 – 10 minuten lopen.</li><li><b>Areias de São João:</b> tussen de Strip en de Oude Stad, 15 – 20 minuten lopen.</li><li><b>Oude Stad:</b> gezellig en dicht bij zee, maar naar de Strip neem je een taxi.</li></ul></section>
<section><h2>Lloret de Mar</h2><ul class="tips"><li><b>Centrum:</b> clubs, strand en supermarkt op loopafstand. De beste keus.</li><li><b>Fenals:</b> rustiger strandwijk, 10 – 15 minuten lopen naar de clubs.</li><li><b>Heuvels rond de stad:</b> villa's met zwembad, maar naar de uitgaansstraat neem je elke avond een taxi.</li></ul></section>
<section><h2>Chersonissos</h2><ul class="tips"><li><b>Centrum en haven:</b> op of vlak bij de Strip en Star Beach. De beste keus als je wilt uitgaan.</li><li><b>Anissaras:</b> rustiger, veel appartementen met zwembad; naar de Strip neem je een taxi.</li><li><b>Koutouloufari en Piskopiano:</b> bergdorpjes met mooi uitzicht, maar een flink stuk bergop lopen.</li></ul></section>
<section><h2>Villa met zwembad of dicht bij de Strip?</h2><p>Een villa met eigen zwembad is overdag het leukst, maar ligt vaak iets verder weg. Spreek dan vooraf af hoe jullie 's nachts samen terugkomen, en reken de taxi's mee in jullie <a href="../kosten-vakantie-met-vrienden/">budget</a>. Hoe je van het vliegveld bij je huis komt, lees je in <a href="../vliegveld-naar-je-vakantiehuis/">van het vliegveld naar je vakantiehuis</a>.</p></section>
${faq([['Waar slaap je het best in Albufeira?', 'In Montechoro of Oura: dan loop je in een paar minuten naar de Strip en Praia da Oura.'], ['Waar slaap je het best in Lloret de Mar?', 'In het centrum, want daar liggen clubs, strand en supermarkt op loopafstand.'], ['Waar slaap je het best in Chersonissos?', 'In het centrum bij de haven, vlak bij de Strip en Star Beach.']])}
${cta}`,
  faq: [['Waar slaap je het best in Albufeira?', 'In Montechoro of Oura: dan loop je in een paar minuten naar de Strip en Praia da Oura.'], ['Waar slaap je het best in Lloret de Mar?', 'In het centrum, want daar liggen clubs, strand en supermarkt op loopafstand.'], ['Waar slaap je het best in Chersonissos?', 'In het centrum bij de haven, vlak bij de Strip en Star Beach.']],
},
{
  slug: 'beste-periode-vakantie-met-vrienden', pub: '2026-12-21',
  title: 'Beste maand: Albufeira, Lloret of Kreta | Vriendenvilla',
  desc: 'De beste maand voor een vakantie met vrienden in Albufeira, Lloret de Mar of Chersonissos: weer, drukte en prijzen van mei tot en met oktober.',
  h1: 'Wanneer ga je? De beste periode voor Albufeira, Lloret en Chersonissos',
  lead: 'Kort antwoord: juli en augustus zijn het drukst, het warmst en het gezelligst, maar ook het duurst. Juni en begin september zijn vaak goedkoper en nog lekker warm. In mei en oktober is het rustiger en kan het water nog fris zijn.',
  body: `<section><h2>Per periode</h2><table class="cmp"><thead><tr><th></th><th>Hoe is het?</th></tr></thead><tbody>
<tr><td>Mei</td><td>Rustig en aangenaam warm; de zee is nog fris. Veel uitgaansplekken draaien nog niet op volle toeren.</td></tr>
<tr><td>Juni</td><td>Warm en minder druk dan in de zomervakantie. Populair voor eindexamenreizen, vaak goedkoper.</td></tr>
<tr><td>Juli en augustus</td><td>Hoogseizoen: het warmst, het drukst en de meeste feesten, maar ook de hoogste prijzen.</td></tr>
<tr><td>September</td><td>Nog warm, de zee is op zijn warmst en het is minder druk. Vaak goedkoper.</td></tr>
<tr><td>Oktober</td><td>Rustiger en vaak nog zonnig, vooral op Kreta. Een deel van de clubs is dicht.</td></tr></tbody></table></section>
<section><h2>Per bestemming</h2><ul class="tips"><li><b>Albufeira:</b> zonnig van mei tot oktober. De Atlantische zee blijft fris, ± 20 – 22 °C in de zomer.</li><li><b>Lloret de Mar:</b> het hoogseizoen is juli en augustus; de zee is dan ± 23 – 24 °C.</li><li><b>Chersonissos:</b> het warmst van de drie, met de warmste zee (± 25 – 26 °C). Ook in september en oktober vaak nog strandweer.</li></ul>
<p>Twijfel je nog tussen de drie? Lees <a href="../albufeira-lloret-of-chersonissos/">Albufeira, Lloret de Mar of Chersonissos</a>.</p></section>
<section><h2>Na je examen of in de zomervakantie</h2><p>De centrale examens zijn meestal in mei, de uitslag volgt in juni; veel eindexamengroepen gaan direct daarna. De zomervakantie verschilt per regio. Check de data van jouw regio bij de ${L(SCHOOL, 'Rijksoverheid')}. Meer tips staan in <a href="../eindexamenreis/">eindexamenreis</a>.</p></section>
<section><h2>Boek op tijd</h2><p>Grote groepshuizen voor juni, juli en augustus zijn snel vol. Hoe eerder jullie boeken, hoe meer keus en vaak hoe goedkoper. Wat een week kost, staat in <a href="../kosten-vakantie-met-vrienden/">kosten per bestemming</a>.</p></section>
${faq([['Wat is de beste maand voor Albufeira?', 'Juli en augustus voor de meeste drukte en feesten; juni en begin september als je het goedkoper en rustiger wilt.'], ['Is het in oktober nog warm op Kreta?', 'Vaak wel. Chersonissos is van de drie bestemmingen het warmst en heeft ook in het najaar nog vaak strandweer.']])}
${cta}`,
  faq: [['Wat is de beste maand voor Albufeira?', 'Juli en augustus voor de meeste drukte en feesten; juni en begin september als je het goedkoper en rustiger wilt.'], ['Is het in oktober nog warm op Kreta?', 'Vaak wel. Chersonissos is van de drie bestemmingen het warmst en heeft ook in het najaar nog vaak strandweer.']],
},
{
  slug: 'busreis-lloret-de-mar', pub: '2026-12-21',
  title: 'Met de bus naar Lloret de Mar: tips | Vriendenvilla',
  desc: 'Met de bus naar Lloret de Mar? Waarom het vaak het goedkoopst is, hoe lang je onderweg bent, wat je meeneemt en hoe je in Lloret bij je huis komt.',
  h1: 'Met de bus naar Lloret de Mar: zo doe je het',
  lead: 'Kort antwoord: met de bus naar Lloret de Mar is vaak de goedkoopste manier om er te komen. Reken op een lange nacht in de bus: je bent ongeveer een dag onderweg. Neem eten, drinken, een powerbank en een kussen mee.',
  body: `<section><h2>Waarom de bus?</h2><ul class="tips"><li><b>Goedkoop:</b> de reis kost vaak minder dan vliegen, zeker in de zomervakantie.</li><li><b>Geen vliegveld:</b> je stapt in Nederland in en komt in Lloret aan, zonder transfer vanaf Girona of Barcelona.</li><li><b>Meer bagage:</b> in de bus mag je vaak meer meenemen dan met een goedkope vlucht.</li></ul></section>
<section><h2>Hoe lang ben je onderweg?</h2><p>Lloret de Mar ligt ruim 1.300 km van Nederland. Met pauzes ben je ongeveer een dag onderweg, en je rijdt meestal 's nachts. Vliegen naar Girona of Barcelona duurt ± 2 uur, plus de reis naar Lloret: zie <a href="../vliegveld-naar-je-vakantiehuis/">van het vliegveld naar je vakantiehuis</a>.</p></section>
<section><h2>Wat neem je mee in de bus?</h2><ul class="tips"><li>Je ID of paspoort en het <a href="../toestemmingsformulier-ouders-vakantie/">toestemmingsformulier van je ouders</a>.</li><li>Eten en drinken voor onderweg.</li><li>Een powerbank, oordopjes en een nekkussen.</li><li>Een trui of vest: in de bus kan de airco koud zijn.</li></ul>
<p>De hele lijst staat in de <a href="../paklijst-jongerenvakantie/">paklijst</a>.</p></section>
<section><h2>Aangekomen in Lloret</h2><p>In het centrum van Lloret loop je overal heen. Uber is er meestal niet; neem een taxi bij een standplaats. Ligt jullie huis in de heuvels, spreek dan met de verhuurder af hoe jullie er komen. Meer op de pagina over <a href="../lloret-de-mar/">Lloret de Mar</a>.</p></section>
${faq([['Hoe lang duurt een busreis naar Lloret de Mar?', 'Ongeveer een dag, met pauzes. Je rijdt meestal \'s nachts.'], ['Is de bus goedkoper dan vliegen naar Lloret?', 'Vaak wel, zeker in de zomervakantie. Vergelijk altijd even de prijzen voor jullie datum.']])}
${ctaStad('Lloret de Mar', 'lloret-de-mar')}`,
  faq: [['Hoe lang duurt een busreis naar Lloret de Mar?', 'Ongeveer een dag, met pauzes. Je rijdt meestal \'s nachts.'], ['Is de bus goedkoper dan vliegen naar Lloret?', 'Vaak wel, zeker in de zomervakantie. Vergelijk altijd even de prijzen voor jullie datum.']],
},
{
  slug: 'veilig-op-vakantie-met-vrienden', pub: '2026-12-21',
  title: 'Veilig op vakantie met vrienden (16+): tips | Vriendenvilla',
  desc: 'Veilig op vakantie met vrienden als je 16 of 17 bent: afspraken in de groep, veilig uitgaan, taxi\'s, je spullen en wat je doet als er iets gebeurt.',
  h1: 'Veilig op vakantie met vrienden: de beste tips',
  lead: 'Kort antwoord: maak vooraf afspraken in de groep, ga samen weg en kom samen terug, gebruik officiële taxi\'s of apps, houd je spullen dicht bij je en zet 112 in je telefoon. Dan heb je de vakantie van je leven, zonder gedoe.',
  body: `<section><h2>Afspraken in de groep</h2><ul class="tips"><li>Maak een groepsapp en deel je locatie met elkaar.</li><li>Spreek een vaste plek en tijd af voor als iemands telefoon leeg is.</li><li>Ga samen weg en kom samen terug; laat niemand alleen naar huis gaan.</li></ul></section>
<section><h2>Uitgaan</h2><ul class="tips"><li>Laat je drankje nooit alleen staan.</li><li>Neem je echte ID mee; elke club bepaalt zelf zijn deurbeleid.</li><li>Alcohol is in Portugal, Spanje en Griekenland vanaf 18.</li><li>Lees per bestemming: <a href="../uitgaan-albufeira/">Albufeira</a>, <a href="../uitgaan-lloret-de-mar/">Lloret de Mar</a> en <a href="../uitgaan-chersonissos/">Chersonissos</a>.</li></ul></section>
<section><h2>Vervoer</h2><ul class="tips"><li>Gebruik officiële taxi's of een app: Uber en Bolt in Albufeira, Bolt en FREENOW op Kreta.</li><li>Bestel 's nachts op tijd een rit, want er staan vaak rijen.</li><li>Voor quads en scooters heb je een rijbewijs nodig; onder de 18 kan het meestal niet.</li></ul></section>
<section><h2>Je spullen</h2><ul class="tips"><li>Houd telefoon en geld in een voorvak, zeker in de drukte bij de clubs.</li><li>Betaal nooit vooraf aan promoters op straat.</li><li>Neem een powerbank mee, zodat je telefoon het de hele avond doet.</li></ul></section>
<section><h2>Zon en hitte</h2><ul class="tips"><li>Smeer je goed in, ook als het waait.</li><li>Drink veel water, zeker na een nacht uit.</li></ul></section>
<section><h2>Regels ter plekke</h2><ul class="tips"><li>Drinken op straat kan een boete opleveren; in Albufeira ook in zwemkleding door de stad lopen (€ 300 – 1.500).</li><li>Houd je aan de huisregels en stilte-uren van jullie huis, anders ben je je <a href="../borg-vakantiehuis/">borg</a> kwijt.</li></ul></section>
<section><h2>Als er iets gebeurt</h2><ul class="tips"><li>Bel 112: het noodnummer werkt in heel Europa.</li><li>Neem je zorgpas en de gegevens van je reisverzekering mee.</li><li>Laat je ouders weten waar je bent; zie ook <a href="../ouders-overtuigen-vakantie-met-vrienden/">afspraken met je ouders</a>.</li></ul></section>
${faq([['Wat is het noodnummer in Spanje, Portugal en Griekenland?', '112. Dat nummer werkt in heel Europa.'], ['Hoe ga je veilig uit op vakantie?', 'Ga samen weg en kom samen terug, laat je drankje nooit alleen staan en gebruik officiële taxi\'s of een app.']])}
${cta}`,
  faq: [['Wat is het noodnummer in Spanje, Portugal en Griekenland?', '112. Dat nummer werkt in heel Europa.'], ['Hoe ga je veilig uit op vakantie?', 'Ga samen weg en kom samen terug, laat je drankje nooit alleen staan en gebruik officiële taxi\'s of een app.']],
},
);

// ---- Ronde 5 (28 december 2026): op basis van Search Console (veel vertoningen, weinig klikken) ----
const MAPS = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
ARTIKELEN.push(
{
  slug: 'strip-chersonissos', pub: '2026-12-28',
  title: 'De Strip in Chersonissos: waar ligt hij? | Vriendenvilla',
  desc: 'Waar ligt de Strip in Chersonissos? De uitgaansstraat op de kaart, de bekendste bars en clubs, waar Nederlanders heen gaan en tips voor jongeren van 16 en 17.',
  h1: 'De Strip in Chersonissos: waar ligt hij en wat is er te doen?',
  lead: 'Kort antwoord: de Strip in Chersonissos is de lange uitgaansstraat die evenwijdig aan de kust door het centrum loopt, Eleftheriou Venizelou, samen met de boulevard bij de haven. Hier zitten de meeste bars en clubs, en Star Beach ligt aan het einde.',
  body: `<section><h2>Waar ligt de Strip?</h2>
<p class="answer">De Strip loopt door het centrum van Chersonissos, evenwijdig aan de zee: de hoofdstraat Eleftheriou Venizelou en de boulevard langs de haven. Je loopt er van de haven zo naar Star Beach.</p>
<ul class="tips"><li>${L(MAPS('Eleftheriou Venizelou, Hersonissos'), 'Bekijk de Strip op Google Maps')}</li><li>${L(MAPS('Star Beach Hersonissos'), 'Star Beach op de kaart')}</li><li>${L(MAPS('Hersonissos harbour'), 'De haven op de kaart')}</li></ul>
<p>Slaap je in het centrum of bij de haven, dan loop je overal heen. Lees welke wijk het handigst is in <a href="../waar-slapen-albufeira-lloret-chersonissos/">waar slaap je het best</a>.</p></section>
<section><h2>Bars en clubs op de Strip</h2><ul class="tips"><li><b>'t Hof van Holland:</b> de Hollandse kroeg, met een Dutch Night in oranje.</li><li><b>White Lion:</b> bar en restaurant aan de Strip, vaste stek van Nederlandse reisleiders.</li><li><b>Bio Bio, Malibu en El Paradiso:</b> bars en clubs vlak bij zee. Bij Malibu is de Full Moon Party.</li><li><b>Kroegentocht:</b> begint rond 21:30 bij de bars aan het water.</li></ul>
<p>Bij veel clubs is de gewone entree gratis vóór middernacht. Speciale avonden kosten apart.</p></section>
<section><h2>Overdag aan de Strip</h2><p>Star Beach ligt aan het einde van de Strip, met watersport, muziek en een klein waterpark. Meer ideeën staan in <a href="../wat-te-doen-chersonissos/">wat te doen in Chersonissos</a>.</p></section>
<section><h2>Malia by Night</h2><p>Malia ligt ± 30 minuten verderop. Nederlanders gaan daar vaak naar Zig Zag. Met de streekbus of een taxi via Bolt of FREENOW kom je er makkelijk.</p></section>
<section><h2>Tips voor 16- en 17-jarigen</h2><ul class="tips"><li>Neem je echte ID mee: clubs en bars checken je leeftijd aan de deur.</li><li>Alcohol is in Griekenland vanaf 18: zie de <a href="../drinkleeftijd-spanje-portugal-griekenland/">drinkleeftijd per land</a>.</li><li>Ga samen weg en kom samen terug.</li></ul>
<p>Alles over uitgaan lees je in <a href="../uitgaan-chersonissos/">uitgaan in Chersonissos</a>.</p></section>
${faq([['Waar ligt de Strip in Chersonissos?', 'In het centrum, evenwijdig aan de kust: de hoofdstraat Eleftheriou Venizelou en de boulevard bij de haven. Star Beach ligt aan het einde.'], ['Waar gaan Nederlanders uit in Chersonissos?', "In 't Hof van Holland en de bars op de Strip, zoals Bio Bio, Malibu en El Paradiso."], ['Hoe ver is Malia van Chersonissos?', 'Ongeveer 30 minuten met de bus of taxi.']])}
${ctaStad('Chersonissos', 'chersonissos')}`,
  faq: [['Waar ligt de Strip in Chersonissos?', 'In het centrum, evenwijdig aan de kust: de hoofdstraat Eleftheriou Venizelou en de boulevard bij de haven. Star Beach ligt aan het einde.'], ['Waar gaan Nederlanders uit in Chersonissos?', "In 't Hof van Holland en de bars op de Strip, zoals Bio Bio, Malibu en El Paradiso."], ['Hoe ver is Malia van Chersonissos?', 'Ongeveer 30 minuten met de bus of taxi.']],
},
{
  slug: 'strip-albufeira', pub: '2026-12-28',
  title: 'De Strip in Albufeira: waar ligt hij? | Vriendenvilla',
  desc: 'Waar ligt de Strip in Albufeira? De uitgaansstraat in Montechoro op de kaart, hoe ver het strand en de Oude Stad zijn, en de clubs waar Nederlanders heen gaan.',
  h1: 'De Strip in Albufeira: waar ligt hij en hoe kom je er?',
  lead: 'Kort antwoord: de Strip in Albufeira is de Avenida Sá Carneiro in de wijk Montechoro, ten oosten van de Oude Stad. Onderaan ligt het strand Praia da Oura. Van de Strip naar de Oude Stad is het 20 – 30 minuten lopen of een korte taxirit.',
  body: `<section><h2>Waar ligt de Strip?</h2>
<p class="answer">De Strip is de lange uitgaansstraat Avenida Sá Carneiro in Montechoro. Hij loopt naar beneden richting Praia da Oura, het jongerenstrand.</p>
<ul class="tips"><li>${L(MAPS('Avenida Sá Carneiro, Albufeira'), 'Bekijk de Strip op Google Maps')}</li><li>${L(MAPS('Praia da Oura, Albufeira'), 'Praia da Oura op de kaart')}</li></ul></section>
<section><h2>Hoe ver is het?</h2><table class="cmp"><thead><tr><th></th><th>Afstand</th></tr></thead><tbody>
<tr><td>Praia da Oura</td><td>Onder aan de Strip, 5 – 10 minuten lopen</td></tr>
<tr><td>Oude Stad</td><td>20 – 30 minuten lopen, of € 4 – 10 met Uber of Bolt</td></tr>
<tr><td>Vliegveld Faro</td><td>± 40 minuten met de taxi (€ 40 – 60 per auto)</td></tr></tbody></table>
<p>Slaap je in Montechoro of Oura, dan loop je elke avond zo naar de Strip: zie <a href="../waar-slapen-albufeira-lloret-chersonissos/">waar slaap je het best</a>.</p></section>
<section><h2>Wat vind je op de Strip?</h2><ul class="tips"><li><b>Feestcafés:</b> Albufissa en Celebration, waar Nederlanders de avond beginnen.</li><li><b>Bars:</b> Route 66, Renos en La Bamba.</li><li><b>Clubs:</b> Kiss bij de Strip; Club Heaven met Nederlandse artiesten.</li></ul>
<p>Alle clubs en het partypakket staan in <a href="../uitgaan-albufeira/">uitgaan in Albufeira</a>.</p></section>
<section><h2>Tips</h2><ul class="tips"><li>Bestel 's nachts op tijd een Uber of Bolt: rond de Strip staan lange rijen.</li><li>Drink niet op straat en loop niet in zwemkleding door de stad: dat kost in Albufeira € 300 – 1.500 boete.</li><li>Neem je echte ID mee.</li></ul></section>
${faq([['Waar ligt de Strip in Albufeira?', 'In de wijk Montechoro: de Avenida Sá Carneiro, ten oosten van de Oude Stad. Onderaan ligt Praia da Oura.'], ['Ligt de Strip in Albufeira bij het strand?', 'Ja, Praia da Oura ligt onder aan de Strip, op 5 – 10 minuten lopen.']])}
${ctaStad('Albufeira', 'albufeira')}`,
  faq: [['Waar ligt de Strip in Albufeira?', 'In de wijk Montechoro: de Avenida Sá Carneiro, ten oosten van de Oude Stad. Onderaan ligt Praia da Oura.'], ['Ligt de Strip in Albufeira bij het strand?', 'Ja, Praia da Oura ligt onder aan de Strip, op 5 – 10 minuten lopen.']],
},
{
  slug: 'uitgaansstraat-lloret-de-mar', pub: '2026-12-28',
  title: 'Uitgaansstraat Lloret de Mar: waar is het? | Vriendenvilla',
  desc: 'Waar is de uitgaansstraat (party street) van Lloret de Mar? De straten met clubs op de kaart, Moef Gaga en Tropics, en tips voor jongeren van 16 en 17.',
  h1: 'De uitgaansstraat in Lloret de Mar: waar is het feest?',
  lead: 'Kort antwoord: het uitgaan in Lloret de Mar zit in het centrum, op een paar honderd meter van het strand, rond de straat Just Marlès en de zijstraten richting de Riera. Daar vind je de grote clubs zoals Tropics, Moef Gaga en St. Trop.',
  body: `<section><h2>Waar is de uitgaansstraat?</h2>
<p class="answer">De "party street" van Lloret is de straat Just Marlès in het centrum, met de zijstraten rond de Riera. Alles ligt op loopafstand van het hoofdstrand.</p>
<ul class="tips"><li>${L(MAPS('Carrer de Just Marlès, Lloret de Mar'), 'Bekijk de uitgaansstraat op Google Maps')}</li><li>${L(MAPS('Platja de Lloret de Mar'), 'Het hoofdstrand op de kaart')}</li></ul></section>
<section><h2>Clubs in en rond de uitgaansstraat</h2><ul class="tips"><li><b>Moef Gaga:</b> met een Nederlandse naam en vol Nederlanders, vaak met Open Bar Nights. Ook een bekend afspreekpunt.</li><li><b>Tropics:</b> al meer dan 30 jaar dé club van Lloret, met vier zalen en schuim- en neonfeesten.</li><li><b>St. Trop:</b> vlak bij het strand, in een zijstraat van de uitgaansstraat.</li><li><b>Bumpers, Cartoon en Londoner:</b> populair bij Nederlandse groepen.</li></ul>
<p>Promoters op straat geven flyers met korting. Prima, maar betaal nooit vooraf aan iemand op straat.</p></section>
<section><h2>16 of 17?</h2><p>In Catalonië mag je vanaf 16 een discotheek in. Elke club bepaalt zelf zijn deurbeleid, vaak per avond, en alcohol krijg je pas vanaf 18. Neem je echte ID mee. Meer in <a href="../uitgaan-lloret-de-mar/">uitgaan in Lloret de Mar</a> en <a href="../drinkleeftijd-spanje-portugal-griekenland/">drinkleeftijd per land</a>.</p></section>
<section><h2>Slapen dicht bij het feest</h2><p>In het centrum loop je overal heen. Ligt jullie huis in de heuvels, spreek dan vooraf af hoe jullie 's nachts terugkomen: Uber is er meestal niet. Zie <a href="../waar-slapen-albufeira-lloret-chersonissos/">waar slaap je het best</a>.</p></section>
${faq([['Waar is de uitgaansstraat in Lloret de Mar?', 'In het centrum, rond de straat Just Marlès en de zijstraten richting de Riera, op loopafstand van het strand.'], ['Waar ligt Moef Gaga in Lloret de Mar?', 'In het uitgaansgebied in het centrum van Lloret. Het is een bekend afspreekpunt voor Nederlanders.']])}
${ctaStad('Lloret de Mar', 'lloret-de-mar')}`,
  faq: [['Waar is de uitgaansstraat in Lloret de Mar?', 'In het centrum, rond de straat Just Marlès en de zijstraten richting de Riera, op loopafstand van het strand.'], ['Waar ligt Moef Gaga in Lloret de Mar?', 'In het uitgaansgebied in het centrum van Lloret. Het is een bekend afspreekpunt voor Nederlanders.']],
},
{
  slug: 'drinkleeftijd-spanje-portugal-griekenland', pub: '2026-12-28',
  title: 'Drinkleeftijd Spanje, Portugal, Griekenland | Vriendenvilla',
  desc: 'Wat is de drinkleeftijd in Spanje, Portugal en Griekenland? Overal 18. Wat dat betekent voor je vakantie in Lloret, Albufeira of Kreta als je 16 of 17 bent.',
  h1: 'Drinkleeftijd in Spanje, Portugal en Griekenland',
  lead: 'Kort antwoord: in Spanje, Portugal en Griekenland is de drinkleeftijd 18 jaar, net als in Nederland. Onder de 18 mag je geen alcohol kopen of krijgen, ook geen bier of wijn. Bars en clubs checken daarom vaak je ID.',
  body: `<section><h2>Per land</h2><table class="cmp"><thead><tr><th></th><th>Drinkleeftijd</th></tr></thead><tbody>
<tr><td>Spanje (Lloret de Mar)</td><td>18 jaar. In Catalonië mag je vanaf 16 wel een discotheek in.</td></tr>
<tr><td>Portugal (Albufeira)</td><td>18 jaar, voor alle soorten alcohol (sinds 2015).</td></tr>
<tr><td>Griekenland (Chersonissos)</td><td>18 jaar. Zaken die alcohol schenken zijn officieel 18+.</td></tr>
<tr><td>Nederland</td><td>18 jaar.</td></tr></tbody></table></section>
<section><h2>Wat betekent dat voor je vakantie?</h2><ul class="tips"><li>Neem altijd je echte ID-kaart of paspoort mee; een foto op je telefoon is vaak niet genoeg.</li><li>Clubs geven 16- en 17-jarigen soms een bandje of stempel, zodat de bar weet dat je geen alcohol krijgt.</li><li>Frisdrank, energy en mocktails zijn er overal, ook op de feestjes.</li><li>Drinken op straat kan een boete opleveren, ook voor volwassenen.</li></ul></section>
<section><h2>Uitgaan per bestemming</h2><p>Lees per bestemming hoe uitgaan werkt: <a href="../uitgaan-lloret-de-mar/">Lloret de Mar</a>, <a href="../uitgaan-albufeira/">Albufeira</a> en <a href="../uitgaan-chersonissos/">Chersonissos</a>.</p></section>
${faq([['Wat is de drinkleeftijd in Spanje?', '18 jaar.'], ['Wat is de drinkleeftijd in Portugal?', '18 jaar, voor alle soorten alcohol.'], ['Wat is de drinkleeftijd in Griekenland?', '18 jaar.']])}
${cta}
${src([[PT_ALC, 'Decreto-Lei 106/2015: alcohol in Portugal vanaf 18 (pdf)'], [CAT_16, 'Diari de Tarragona: leeftijdsgrens 16 voor discotheken in Catalonië'], [GR_WET, 'Euronews: Griekse wet over alcohol en minderjarigen (2025)']])}`,
  faq: [['Wat is de drinkleeftijd in Spanje?', '18 jaar.'], ['Wat is de drinkleeftijd in Portugal?', '18 jaar, voor alle soorten alcohol.'], ['Wat is de drinkleeftijd in Griekenland?', '18 jaar.']],
},
);

module.exports = { ARTIKELEN };
