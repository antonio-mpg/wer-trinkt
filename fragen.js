// Hier kannst du Fragen ändern, löschen und ergänzen.
var FRAGEN = {};

// Abstimmungsfragen für beide Modi: eine pro Zeile.
FRAGEN.BEIDE = `
Wer kann null flirten, ist aber fest vom Gegenteil überzeugt?
Wer verschwindet auf jeder Party für eine Stunde, und keiner weiß, wohin?
Wer hängt bis vier Uhr morgens auf TikTok?
Wer hat 300 ungelesene Nachrichten und schläft trotzdem gut?
Wer schnorrt immer „nur einen Zug“?
Wer sagt „bin in 5 Minuten da“ und steht noch unter der Dusche?
Wer cancelt 30 Minuten vorher die Pläne?
Wer pennt heute als Erstes weg?
Wer ist die Mama der Gruppe?
Wer ist der Therapeut der Gruppe und bräuchte selber einen?
Wer bringt alle zum Lachen, ohne es zu wollen?
Wer kann ein bisschen zu gut lügen?
Wer verläuft sich im eigenen Viertel?
Wer verliert heute als Erstes das Handy?
Wer hat immer 3 % Akku und nie ein Ladekabel?
Wer klaut dir garantiert die Pommes vom Teller?
Wer meldet sich am 1. Januar im Gym an und geht genau einmal hin?
Wen rufst du nachts um drei an, wenn alles brennt?
Wer ist die treueste Seele hier?
Wer sagt „ich trinke heute nichts“ und trinkt trotzdem?
Wer ist schon komplett dicht und sagt „ich merk noch gar nichts“?
Wer singt beim Karaoke am lautesten?
Wer hat dieses Jahr die dümmsten Entscheidungen getroffen?
`.trim().split('\n');

// Abstimmungsfragen nur für Standard.
FRAGEN.STANDARD = `
Wer hängt am meisten am Handy?
Wer könnte jeden Tag Döner essen?
Wer trinkt am meisten Energy?
Wer redet am meisten übers Gym?
Wer bestellt am meisten Pakete?
Wer kommt in einen Raum, und alle gucken?
Wer hat sich dieses Jahr am meisten blamiert?
Wer kann am besten flirten?
Wer hört einfach nicht auf zu reden?
Wer schickt Sprachnachrichten wie ein ganzer Podcast?
Wer ist komplett delulu?
Wer denkt, das Leben ist ein Film und spielt selbst die Hauptrolle?
Wer ist heimlich der größte Nerd?
Wer ist morgens nicht ansprechbar?
Wer rastet wegen Kleinigkeiten am schnellsten aus?
Wer ist nach zwei Drinks schon komplett durch?
Wer hat sich seit der Schulzeit am krassesten verändert?
Wer zieht sich am besten an?
Wer hat die schlimmsten alten Fotos?
Wer zitiert nur noch TikToks?
Wer schickt 40 TikToks am Tag und fragt dann „hast du gesehen?“
Wer liest deine Nachricht und antwortet einfach nicht?
Wer antwortet nach drei Tagen mit „sorry, grad erst gesehen“?
Wer gibt am häufigsten eine Runde aus?
Wer schuldet am meisten Leuten noch Paypal?
Wer sagt „nur ein Getränk“ und geht um sechs heim?
Wer reißt heute Abend komplett ab?
Wer übernimmt die Musikbox und ruiniert die Stimmung?
Wer hat den besten Musikgeschmack?
Wer gibt beim Karaoke das Mikro nicht mehr her?
Wer ist ein laufender Insider?
Wer kann einfach nicht lügen?
Wer kann beim Zocken gar nicht verlieren?
Wer hätte im Horrorfilm keine zehn Minuten?
Wer bringt alle durch die Zombie-Apokalypse?
Wer würde im Dschungelcamp komplett ausrasten?
Wer sagt beim Banküberfall aus Versehen den eigenen Namen?
Wer labert sich aus jedem Strafzettel raus?
Wer bestellt „nichts“ und isst dann bei allen mit?
Wer saugt am häufigsten die Wohnung?
Wer besitzt die meisten Klamotten und hat „nichts anzuziehen“?
Wer hat den Pullover von jemandem hier und gibt ihn nie zurück?
Wer schafft seine Neujahrsvorsätze wirklich?
Wer heiratet als Erstes?
Wer bekommt als Erstes ein Kind?
Wer wird aus Versehen berühmt?
Wer geht mit einem peinlichen Video viral?
Wer wandert irgendwann einfach nach Bali aus?
Wer macht sich selbstständig und postet nur noch Motivationssprüche?
Wer wird mal der coolste Opa oder die coolste Oma?
Wer googelt Kopfschmerzen und schreibt danach sein Testament?
Wer erzählt dieselbe Story zum zehnten Mal?
Wer ist bei jeder dummen Idee sofort dabei?
`.trim().split('\n');

// Abstimmungsfragen nur für Spicy.
FRAGEN.SPICY = `
Wer ist die größte Red Flag?
Wer wird von Red Flags magisch angezogen?
Wer ist der größte Drug-Fein?
Wer ist die größte Green Flag?
Wer redet am meisten über den oder die Ex?
Wer hatte die meisten failed Situationships?
Wer hat die meisten Herzen gebrochen?
Wer nennt es seit einem halben Jahr „nichts Ernstes“?
Wer ist Mr. oder Miss Delulu?
Wer spielt beim Dating die meisten Games?
Wer verliert wegen der kleinsten Kleinigkeit sofort das Interesse?
Wer könnte jeden haben und sucht sich immer die Falschen aus?
Wer ist in einer Beziehung am toxischsten?
Wer lovebombt drei Tage und ghostet dann?
Wer ghostet am eiskaltesten?
Wer stalkt den Ex vom Fake-Account?
Wer likt beim Stalken aus Versehen ein Bild von 2016?
Wer hat den Ex unter falschem Namen eingespeichert?
Wer schreibt heute Nacht noch dem oder der Ex?
Wer landet heute Nacht wieder beim oder bei der Ex?
Wer hat den höchsten Bodycount?
Wer lügt beim Bodycount?
Wer hatte die meisten Pregnancy Scares?
Wer bekommt ein Kind von einer Urlaubsbekanntschaft?
Wer verliebt sich im Ausland und kommt nie wieder zurück?
Wer hatte den schlimmsten One-Night-Stand?
Wer hatte Sex am wildesten Ort?
Wer wurde schon mal beim Sex erwischt?
Wer ist im Bett am lautesten?
Wer kriegt beim Sex einen Lachflash?
Wer hat die wildeste Schublade im Nachttisch?
Wer hat eine eigene Playlist nur fürs Bett?
Wer hat schon mal den falschen Namen gestöhnt?
Wer hat den Namen vom Date vergessen und zieht es einfach durch?
Wer hat sich schon mal aus einer fremden Wohnung geschlichen?
Wer guckt am unschuldigsten und denkt am dreckigsten?
Wer hat den schlimmsten Browserverlauf?
Wer hat die meisten heiklen Bilder auf dem Handy?
Wer hat schon mal ein heikles Bild an die falsche Person geschickt?
Wer hat aus Versehen was Versautes in die Familiengruppe geschrieben?
Wer hat gerade die meisten Leute gleichzeitig am Start?
Wer hat Tinder öfter gelöscht und neu installiert als alle anderen?
Wer plant nach zwei Tagen Schreiben schon die Hochzeit?
Wer ignoriert jede Red Flag, solange die Person heiß ist?
Wer flirtet sich heute zu Gratis-Drinks?
Wer flirtet mit dem Türsteher, um reinzukommen?
Wer hat die schlechtesten Anmachsprüche und trotzdem Erfolg?
Wer macht heute am ehesten mit jemandem aus dieser Runde rum?
Wer würde was mit dem Chef oder der Chefin anfangen?
Wer war schon mal die Affäre, ohne es zu wissen?
Wer hätte am ehesten einen Sugar Daddy oder eine Sugar Mommy?
Wer tätowiert sich den Namen vom Partner und ist eine Woche später Single?
Wer geht als Erstes nackt baden?
Wer strippt nach drei Drinks?
Wer wacht morgen in einer fremden Wohnung auf?
Wer wacht morgen in einer fremden Stadt auf?
Wer fragt morgen als Erstes „was hab ich gestern gemacht?“
Wer kotzt heute am wahrscheinlichsten?
Wer pinkelt heute irgendwohin, wo man nicht hinpinkeln sollte?
Wer hatte schon mal einen Furz mit Überraschung?
Wer furzt und beschuldigt eiskalt jemand anderen?
Wer würde für Geld getragene Socken verticken?
Wer erzählt Sexstorys mit viel zu vielen Details?
Wer führt heimlich ein Doppelleben?
Wer landet im Knast wegen der dümmsten Sache überhaupt?
Wer hat im Altersheim noch drei Affären gleichzeitig?
Wer lässt ChatGPT den Schlussmach-Text schreiben und schickt ihn einfach so ab?
Wer guckt sich die eigene Story 20 Mal an?
`.trim().split('\n');

FRAGEN.STANDARD.push(...FRAGEN.BEIDE);
FRAGEN.SPICY.push(...FRAGEN.BEIDE);

// Schätzfragen für beide Modi: [Frage, Antwort, Einheit, Bild aus public/bilder.js, Erklärung]. Bei Jahreszahlen die Einheit 'Jahr'.
FRAGEN.GUESSES = [
['Wie viel Liter Sperma soll ein Blauwal bei einer Ejakulation schaffen?', 20, 'Liter', 'walsperma', 'Die Menge bei einem einzigen Mal. Es zählt der höchste Schätzwert, nachgemessen hat keiner.'],
['Wie lang ist der Penis eines Blauwals im Schnitt ungefähr?', 2.4, 'm', 'walpenis', 'Gemeint ist die Länge in Metern.'],
['Wie viele Minuten dauert Sex im Schnitt laut Stoppuhr-Studie, ohne Vorspiel?', 5.4, 'Minuten', 'uhr', 'Paare haben mit der Stoppuhr gemessen, vom Eindringen bis zum Samenerguss.'],
['Wie lang ist ein erigierter Penis im Schnitt laut großer Studie?', 13.1, 'cm', 'laenge', 'Erigiert heißt steif. Gemessen wird die Länge.'],
['Wie viel Milliliter kommen beim Mann pro Ejakulation im Schnitt raus?', 3.4, 'ml', 'becher', 'Gemeint ist die Menge Sperma. Zum Vergleich: Ein Teelöffel sind 5 ml.'],
['Wie viel Gramm Protein stecken ungefähr in 1 Kilo Sperma?', 50, 'g', 'waage', 'Protein ist Eiweiß, also das aus dem Proteinshake.'],
['Wie viele Ejakulationen bräuchte man ungefähr für so viel Protein wie in einem Proteinshake (25 g)?', 146, 'Stück', 'shaker', 'Wie oft müsste ein Mann kommen, bis das Protein zusammen ist?'],
['Wie viele Kalorien verbrennt ein Mann laut Studie im Schnitt beim Sex?', 101, 'kcal', 'kcal', 'Gemeint ist einmal Sex mit allem Drum und Dran.'],
['Wie viele Kalorien verbrennt eine Frau laut Studie im Schnitt beim Sex?', 69, 'kcal', 'kcal', 'Gemeint ist einmal Sex mit allem Drum und Dran.'],
['Wie viele Kinder soll die Frau mit den meisten Kindern der Welt bekommen haben?', 69, 'Kinder', 'kinder', 'Alle Kinder von einer einzigen Frau, mit vielen Mehrlingen.'],
['Wie viele Stunden dauerte der längste Kuss der Welt?', 58, 'Stunden', 'kuss', 'Ohne Pause, beim offiziellen Weltrekord.'],
['Wie lang ist der Rekord-Penis einer argentinischen Ruderente?', 42.5, 'cm', 'ente', 'Gemeint ist der Penis. Die Ente selbst ist ungefähr genauso lang.'],
['Wie viele Stunden am Stück kann sich eine Breitfuß-Beutelmaus paaren?', 14, 'Stunden', 'maus', 'Ein kleines Tier aus Australien, das aussieht wie eine Maus. Das Männchen stirbt kurz danach.'],
['Wie lang ist das Spermium einer bestimmten Fruchtfliege?', 5.8, 'cm', 'fliege', 'Ein einziges Spermium, von vorne bis hinten. Die Fliege selbst ist nur ein paar Millimeter groß.'],
['Wie viel Mal so lang wie ihr Körper kann der Penis einer Seepocke sein?', 8, 'x', 'seepocke', 'Seepocken sind kleine Krebstiere, die auf Felsen kleben. 2 hieße: doppelt so lang wie der Körper.'],
['Wie viele Köpfe hat der Penis eines Ameisenigels?', 4, 'Köpfe', 'igel', 'Ein Ameisenigel ist ein stacheliges Tier aus Australien. Köpfe heißt: Enden vorne am Penis.'],
['Wie alt ist der angeblich älteste Dildo der Welt?', 28000, 'Jahre', 'stein', 'Aus Stein und wirklich in einer Höhle in Baden-Württemberg gefunden.'],
['In einer Höhle in Baden-Württemberg lag ein Steinzeit-Dildo. Wie lang ist er?', 19.2, 'cm', 'steinlang', 'Aus Stein. Gemeint ist die Länge.'],
['Wie oft furzt ein Mensch im Schnitt am Tag?', 14, 'Mal', 'furz', 'Alle Fürze an einem ganz normalen Tag.'],
['Wie laut war der lauteste Rülpser der Welt von einem Mann?', 112.4, 'dB', 'ruelps', 'Zum Vergleich: Reden hat etwa 60 Dezibel, eine Kreissäge etwa 110.'],
['Wie oft kackt ein Panda am Tag?', 40, 'Mal', 'panda', 'Alle Male an einem Tag zusammen.'],
['Wie viele Würfel kackt ein Wombat pro Nacht?', 100, 'Würfel', 'wombat', 'Wombats leben in Australien, und ihre Kacke ist wirklich würfelförmig. Es zählt der Höchstwert.'],
['Wie viele Tage hält ein Faultier durch, bis es wieder kackt?', 7, 'Tage', 'faultier', 'Gemeint ist die normale Pause zwischen zwei Mal.'],
['Wie viele Badezimmer hat der Buckingham-Palast?', 78, 'Badezimmer', 'bad', 'Das ist der Palast vom englischen König in London.'],
['Wie viele Badezimmer hat das Weiße Haus?', 35, 'Badezimmer', 'bad', 'Das ist das Haus vom US-Präsidenten in Washington.'],
['Wie viele Stunden blieb der letzte offizielle Weltrekordler ohne Schlaf wach?', 453, 'Stunden', 'wach', '24 Stunden sind ein Tag.'],
['Wie viele Monate ist ein Elefant schwanger?', 22, 'Monate', 'elefant', 'Zum Vergleich: Beim Menschen sind es 9.'],
['Wie lang ist die Reeperbahn in Hamburg ungefähr?', 930, 'm', 'strasse', 'Die Partystraße auf St. Pauli, vom einen Ende bis zum anderen.'],
['In welchem Jahr kam Viagra auf den Markt?', 1998, 'Jahr', 'pille', 'Das ist die blaue Potenzpille.'],
['In welchem Jahr ging Pornhub online?', 2007, 'Jahr', 'video', 'Gemeint ist der Start der Website.'],
['In welchem Jahr startete Tinder?', 2012, 'Jahr', 'handy', 'Gemeint ist der Start der App.'],
['In welchem Jahr startete OnlyFans?', 2016, 'Jahr', 'handy', 'Gemeint ist der Start der Website.'],
['In welchem Jahr erschien der erste Playboy?', 1953, 'Jahr', 'heft', 'Gemeint ist das erste Heft in den USA.'],
['In welchem Jahr eröffnete Beate Uhse in Flensburg den ersten Sexshop der Welt?', 1962, 'Jahr', 'laden', 'Gemeint ist der erste richtige Laden.'],
['In welchem Jahr kam die Pille in Westdeutschland raus?', 1961, 'Jahr', 'pillen', 'Gemeint ist die Pille zum Verhüten.'],
['In welchem Jahr wurde der moderne Bikini vorgestellt?', 1946, 'Jahr', 'bikini', 'Gemeint ist der Zweiteiler, wie man ihn heute kennt.'],
['In welchem Jahr erschien „Fifty Shades of Grey“ zum ersten Mal?', 2011, 'Jahr', 'buch', 'Gemeint ist das erste Buch, nicht der Film.'],
['In welchem Jahr zog die erste Loveparade durch Berlin?', 1989, 'Jahr', 'musik', 'Das war der riesige Techno-Umzug.'],
['Wie viele Meter lang war der längste zuverlässig gemessene Walhai?', 18.8, 'm', 'walhai', 'Der größte Fisch der Welt, vom Maul bis zur Schwanzspitze.'],
['Wie hoch ist der Eiffelturm mit Antenne?', 330, 'm', 'turm', 'Vom Boden bis zur Spitze.'],
['In welchem Jahr sank die Titanic?', 1912, 'Jahr', 'schiff', 'Gemeint ist das echte Schiff, nicht der Film.'],
['In welchem Jahr kam das erste iPhone raus?', 2007, 'Jahr', 'handy', 'Gemeint ist das allererste Modell.'],
['In welchem Jahr wurde YouTube gegründet?', 2005, 'Jahr', 'video', 'Gemeint ist die Gründung.'],
['In welchem Jahr wurde Facebook gegründet?', 2004, 'Jahr', 'handy', 'Gemeint ist die Gründung.'],
['In welchem Jahr eröffnete Disneyland Paris?', 1992, 'Jahr', 'schloss', 'Gemeint ist der Freizeitpark in Frankreich.'],
['In welchem Jahr erschien das erste Harry-Potter-Buch in England?', 1997, 'Jahr', 'buch', 'Gemeint ist das erste Buch, nicht der Film.'],
['Wie heiß war es beim offiziellen Hitzerekord im Death Valley?', 56.7, '°C', 'thermo', 'Das ist eine Wüste in den USA. Gemessen wurde im Schatten.'],
['Wie viel Koffein steckt in einer 250-ml-Dose Red Bull?', 80, 'mg', 'dose', 'Zum Vergleich: Ein Espresso hat etwa 60 mg.'],
['Wie schnell fliegt die Raumstation ISS ungefähr?', 28000, 'km/h', 'iss', 'Sie kreist um die Erde. Ein Flugzeug schafft etwa 900 km/h.'],
['In welchem Jahr fand das erste Oktoberfest statt?', 1810, 'Jahr', 'mass', 'Gemeint ist die allererste Wiesn in München.'],
['Wie lang ist ein schlaffer Penis im Schnitt laut großer Studie?', 9.2, 'cm', 'laenge', 'Schlaff heißt nicht steif. Gemessen wird die Länge.'],
['In einer Studie wurden 111 deutsche Männer vermessen. Wie lang war der Penis schlaff im Schnitt?', 8.6, 'cm', 'laenge', 'Schlaff heißt nicht steif. Gemessen wird die Länge.'],
['Wie dick ist ein erigierter Penis im Schnitt?', 3.7, 'cm', 'dicke', 'Stell dir vor, du schneidest die Banane durch: quer gemessen, von links nach rechts.'],
['500 Paare haben beim Sex die Zeit gestoppt. Wie viele Sekunden brauchte das schnellste Paar im Schnitt?', 33, 'Sekunden', 'uhrkurz', 'Jedes Paar hat mehrmals gemessen. Das ist der Durchschnitt vom schnellsten Paar.'],
['500 Paare haben beim Sex die Zeit gestoppt. Wie viele Minuten schaffte das ausdauerndste Paar im Schnitt?', 44, 'Minuten', 'uhrlang', 'Jedes Paar hat mehrmals gemessen. Das ist der Durchschnitt vom ausdauerndsten Paar.'],
['Mit wie vielen Frauen haben Männer in Deutschland laut eigener Angabe im Schnitt geschlafen?', 9.8, 'Frauen', 'paare', 'Im ganzen bisherigen Leben zusammengezählt.'],
['Mit wie vielen Männern haben Frauen in Deutschland laut eigener Angabe im Schnitt geschlafen?', 6.1, 'Männer', 'paare', 'Im ganzen bisherigen Leben zusammengezählt.'],
['Wie oft im Monat haben 18- bis 35-Jährige in Deutschland laut Studie im Schnitt Sex?', 5, 'Mal', 'monat', 'Alle Male in vier Wochen zusammen.'],
['Wie viel Prozent der Männer in Deutschland gaben in einer Studie zu, neben der Beziehung was laufen zu haben?', 20, '%', 'hundert', '10 Prozent heißt: 10 von 100 Männern.'],
['Wie viel Prozent der Frauen in Deutschland gaben in einer Studie zu, neben der Beziehung was laufen zu haben?', 13, '%', 'hundert', '10 Prozent heißt: 10 von 100 Frauen.'],
['Wie viele Kondome wurden 2016 für die Sportler bei Olympia in Rio bereitgestellt?', 450000, 'Kondome', 'kondom', 'Alle Kondome zusammen für über 10.000 Sportler.'],
['Wie viele Kondome gab es 2016 bei Olympia in Rio pro Sportler?', 42, 'Kondome', 'kondom', 'So viele hätte jeder einzelne Sportler nehmen können. Das Ganze ging 17 Tage.'],
['Wie viele Päckchen Gleitgel wurden 2016 für die Sportler bei Olympia in Rio bereitgestellt?', 175000, 'Päckchen', 'gleitgel', 'Alle Päckchen zusammen für über 10.000 Sportler.'],
['Wie viele Millionen Bakterien tauscht man bei 10 Sekunden Zungenkuss aus?', 80, 'Millionen', 'bakterien', 'Gib nur die Zahl vor den Millionen ein. 5 heißt: 5 Millionen.'],
['Ein Betrüger hat bis 1981 heimlich eine Frau nach der anderen geheiratet, ohne sich je scheiden zu lassen. Wie viele waren es laut Guinness?', 104, 'Frauen', 'ring', 'Er hatte alle gleichzeitig, und keine wusste von den anderen.'],
['Ein Heiratsschwindler hatte über 100 Ehefrauen gleichzeitig. Wie viele Jahre Haft bekam er?', 34, 'Jahre', 'knast', 'Gemeint ist die Strafe vor Gericht.'],
['Wie viele Rollen Klopapier verbraucht ein Deutscher im Jahr?', 134, 'Rollen', 'klo', 'Alle Rollen einer Person in einem Jahr.'],
['Wie viele Millionen Dollar hat jemand 2024 für eine mit Klebeband an die Wand geklebte Banane bezahlt?', 6.2, 'Mio. $', 'klebebanane', 'Das war Kunst. Gib nur die Zahl vor den Millionen ein: 5 heißt 5 Millionen.'],
['Wie lang ist die längste Nase, die Guinness an einem lebenden Menschen gemessen hat?', 8.8, 'cm', 'nase', 'Gemessen von der Nasenwurzel bis zur Nasenspitze.'],
['Wie breit ist der breiteste Mund der Welt, ohne ihn aufzuziehen?', 17, 'cm', 'mund', 'Gemessen von einem Mundwinkel zum anderen.'],
['Wie lang war der längste Schnurrbart der Welt?', 4.29, 'm', 'bart', 'Gemessen von der linken bis zur rechten Spitze.'],
];
if (typeof module === 'object') module.exports = FRAGEN;
