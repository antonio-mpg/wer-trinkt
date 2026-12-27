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
Wer ist am loyalsten?
Wer ist am nettesten?
Wer würde im Horrorfilm als Erstes sterben?
Wer kommt am ehesten in eine Schlägerei?
Wer sagt „ich trinke heute nichts“ und trinkt trotzdem?
Wer ist schon komplett dicht und sagt „ich merk noch gar nichts“?
Wer singt beim Karaoke am lautesten?
Wer hat dieses Jahr die dümmsten Entscheidungen getroffen?
`.trim().split('\n');

// Abstimmungsfragen nur für Family.
FRAGEN.FAMILY = `
Wer landet am ehesten im Gefängnis?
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

// Abstimmungsfragen nur für 18+.
FRAGEN.AB18 = `
Wer ist die größte Red Flag?
Wer wird von Red Flags magisch angezogen?
Wen würdest du niemals deine Tochter oder deinen Sohn daten lassen?
Wer ist am gemeinsten?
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

FRAGEN.FAMILY.push(...FRAGEN.BEIDE);
FRAGEN.AB18.push(...FRAGEN.BEIDE);

// Schätzfragen für beide, also auch für Family: [Frage, Antwort, Einheit, Bild aus public/bilder.js, Erklärung]. Bei Jahreszahlen die Einheit 'Jahr'.
FRAGEN.GUESSES = [
['Wie viele Stunden dauerte der längste Kuss der Welt?', 58, 'Stunden', 'kuss', 'Ohne Pause, beim offiziellen Weltrekord.'],
['Wie oft furzt ein Mensch im Schnitt am Tag?', 14, 'Mal', 'furz', 'Alle Fürze an einem ganz normalen Tag.'],
['Wie laut war der lauteste Rülpser der Welt von einem Mann?', 112.4, 'dB', 'ruelps', 'Zum Vergleich: Reden hat etwa 60 Dezibel, eine Kreissäge etwa 110.'],
['Wie oft kackt ein Panda am Tag?', 40, 'Mal', 'panda', 'Alle Male an einem Tag zusammen.'],
['Wie viele Würfel kackt ein Wombat pro Nacht?', 100, 'Würfel', 'wombat', 'Wombats leben in Australien, und ihre Kacke ist wirklich würfelförmig. Es zählt der Höchstwert.'],
['Wie viele Tage hält ein Faultier durch, bis es wieder kackt?', 7, 'Tage', 'faultier', 'Gemeint ist die normale Pause zwischen zwei Mal.'],
['Wie viele Badezimmer hat der Buckingham-Palast?', 78, 'Badezimmer', 'bad', 'Das ist der Palast vom englischen König in London.'],
['Wie viele Badezimmer hat das Weiße Haus?', 35, 'Badezimmer', 'bad', 'Das ist das Haus vom US-Präsidenten in Washington.'],
['Wie viele Stunden blieb der letzte offizielle Weltrekordler ohne Schlaf wach?', 453, 'Stunden', 'wach', '24 Stunden sind ein Tag.'],
['Wie viele Monate ist ein Elefant schwanger?', 22, 'Monate', 'elefant', 'Zum Vergleich: Beim Menschen sind es 9.'],
['In welchem Jahr wurde der moderne Bikini vorgestellt?', 1946, 'Jahr', 'bikini', 'Gemeint ist der Zweiteiler, wie man ihn heute kennt.'],
['In welchem Jahr zog die erste Loveparade durch Berlin?', 1989, 'Jahr', 'musik', 'Das war der riesige Techno-Umzug.'],
['Wie viele Meter lang war der längste zuverlässig gemessene Walhai?', 18.8, 'm', 'walhai', 'Der größte Fisch der Welt, vom Maul bis zur Schwanzspitze.'],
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
['Wie viele Rollen Klopapier verbraucht ein Deutscher im Jahr?', 134, 'Rollen', 'klo', 'Alle Rollen einer Person in einem Jahr.'],
['Wie viele Millionen Dollar hat jemand 2024 für eine mit Klebeband an die Wand geklebte Banane bezahlt?', 6.2, 'Mio. $', 'klebebanane', 'Das war Kunst. Gib nur die Zahl vor den Millionen ein: 5 heißt 5 Millionen.'],
['Wie lang ist die längste Nase, die Guinness an einem lebenden Menschen gemessen hat?', 8.8, 'cm', 'nase', 'Gemessen von der Nasenwurzel bis zur Nasenspitze.'],
['Wie breit ist der breiteste Mund der Welt, ohne ihn aufzuziehen?', 17, 'cm', 'mund', 'Gemessen von einem Mundwinkel zum anderen.'],
['Wie lang war der längste Schnurrbart der Welt?', 4.29, 'm', 'bart', 'Gemessen von der linken bis zur rechten Spitze.'],
['Wie lang ist die längste Zunge, die Guinness bei einem Mann gemessen hat?', 10.1, 'cm', 'zunge', 'Gemessen von der Zungenspitze bis zur Mitte der geschlossenen Lippen.'],
['Eine Frau hat sich über 25 Jahre lang die Fingernägel nicht geschnitten. Wie lang waren alle zehn zusammen?', 13.1, 'm', 'naegel', 'Alle zehn Nägel hintereinandergelegt, in Metern.'],
['Wie groß war der größte Mensch aller Zeiten?', 272, 'cm', 'gross', 'Gib die Größe in Zentimetern ein. 2 Meter sind 200.'],
['Wie groß war der kleinste erwachsene Mann der Welt?', 54.6, 'cm', 'klein', 'Gib die Größe in Zentimetern ein.'],
['Wie viel wog der schwerste Mensch aller Zeiten?', 635, 'kg', 'schwer', 'Gemeint ist sein höchstes Gewicht.'],
['Wie alt wurde der älteste Mensch aller Zeiten?', 122, 'Jahre', 'torte', 'Gemeint ist das höchste Alter, das offiziell bestätigt ist.'],
['Wie lang waren die längsten Haare, die Guinness je gemessen hat?', 5.6, 'm', 'haare', 'Kopfhaare, vom Ansatz bis zur Spitze, in Metern.'],
['Wie viele Jahre dauerte der längste Schluckauf der Welt?', 68, 'Jahre', 'schluckauf', 'Der Mann hatte wirklich all die Jahre durchgehend Schluckauf.'],
['Wie viele Jahre war das am längsten verheiratete Paar der Welt verheiratet?', 86, 'Jahre', 'ehe', 'Von der Hochzeit, bis einer von beiden gestorben ist.'],
['Wie viele Hotdogs schaffte der Gewinner 2021 beim berühmten Wettessen in New York?', 76, 'Hotdogs', 'hotdog', 'Er hatte dafür nur 10 Minuten, und das Brötchen zählt mit.'],
['Ein amerikanischer Ranger hält den Rekord: Wie oft wurde er vom Blitz getroffen und hat überlebt?', 7, 'Mal', 'blitz', 'Verteilt über sein ganzes Leben.'],
['Wie oft hat die Frau mit den meisten Hochzeiten der Welt geheiratet?', 23, 'Mal', 'ring', 'Schön nacheinander und jedes Mal vorher geschieden oder verwitwet.'],
['Wie viele Sekunden braucht ein Elefant im Schnitt zum Pinkeln?', 21, 'Sekunden', 'pinkel', 'Laut einer Studie brauchen fast alle größeren Säugetiere gleich lang, egal wie groß sie sind.'],
['Forscher haben das Herz eines Blauwals gewogen. Wie schwer war es?', 180, 'kg', 'walherz', 'Zum Vergleich: Dein Herz wiegt etwa 0,3 kg.'],
['Wie oft kann das Herz eines Kolibris pro Minute schlagen?', 1260, 'Mal', 'kolibri', 'Zum Vergleich: Deins schlägt in Ruhe etwa 70 Mal. Es zählt der Höchstwert.'],
['Wie viele Herzen hat ein Oktopus?', 3, 'Herzen', 'oktopus', 'Mehr als eins, so viel sei verraten.'],
['Wie viele Zähne hat eine Gartenschnecke ungefähr?', 14000, 'Zähne', 'schnecke', 'Die Zähnchen sitzen winzig klein auf ihrer Zunge.'],
['Wie alt war die älteste Muschel, die Forscher je gefunden haben?', 507, 'Jahre', 'muschel', 'Man zählt die Ringe auf der Schale wie bei einem Baum.'],
['Auf wie alt schätzen Forscher den ältesten untersuchten Grönlandhai?', 392, 'Jahre', 'hai', 'Kein Wirbeltier wird älter. Es zählt der mittlere Schätzwert.'],
['Wie alt wurde die älteste Katze der Welt?', 38, 'Jahre', 'katze', 'Zum Vergleich: Die meisten Katzen werden etwa 15.'],
['Wie viel Prozent Alkohol hat „Snake Venom“, eins der stärksten Biere der Welt?', 67.5, '%', 'prozent', 'Zum Vergleich: Normales Bier hat etwa 5, Wodka etwa 40.'],
['Wie viele Millionen Scoville hat „Pepper X“, die schärfste Chili der Welt?', 2.7, 'Mio.', 'chili', 'Scoville misst die Schärfe. Tabasco kommt nicht mal auf 0,01 Millionen.'],
['Wie groß war die größte Pizza der Welt?', 1297, 'm²', 'pizza', 'Gemeint ist die Fläche. Ein Tennisplatz hat etwa 260 Quadratmeter.'],
['Wie viele Millionen Bläschen steigen in einem Glas Champagner ungefähr auf?', 1, 'Millionen', 'sekt', 'Ein Glas mit 0,1 Liter, und keiner trinkt davon. Gib nur die Zahl vor den Millionen ein.'],
['Wie viele Millionen Euro wurden in Deutschland Ende 2023 für Silvesterfeuerwerk ausgegeben?', 180, 'Mio. €', 'rakete', 'Alle Böller und Raketen zusammen. Gib nur die Zahl vor den Millionen ein.'],
['Wie oft stolpert der Butler bei „Dinner for One“ über den Tigerkopf?', 11, 'Mal', 'tiger', 'Der alte Sketch, der jedes Silvester im Fernsehen läuft.'],
['In welchem Jahr wurde „Dinner for One“ fürs deutsche Fernsehen aufgezeichnet?', 1963, 'Jahr', 'fernseher', 'Der alte Sketch, der jedes Silvester im Fernsehen läuft.'],
['In welchem Jahr wurde am Times Square zum ersten Mal der Silvesterball heruntergelassen?', 1907, 'Jahr', 'ball', 'Die leuchtende Kugel in New York, die um Mitternacht herunterfährt.'],
['Wie viel Bier trank ein Deutscher 2023 im Schnitt?', 88, 'Liter', 'biere', 'Im ganzen Jahr, alle mitgezählt, auch Kinder und Leute, die nie Bier trinken.'],
['Wie viele Millionen Maß Bier wurden 2023 auf dem Oktoberfest getrunken?', 6.5, 'Mio.', 'biere', 'Eine Maß ist ein Liter. Gib nur die Zahl vor den Millionen ein.'],
['Wie viele Sachen wurden 2023 auf dem Oktoberfest verloren und im Fundbüro abgegeben?', 3250, 'Stück', 'fund', 'Handys, Jacken, Geldbeutel und was man betrunken sonst so liegen lässt.'],
['In welchem Jahr wurde die allererste SMS verschickt?', 1992, 'Jahr', 'handy', 'Darin stand „Merry Christmas“.'],
['In welchem Jahr filmte die erste Webcam der Welt eine Kaffeemaschine?', 1991, 'Jahr', 'kanne', 'Forscher wollten vom Schreibtisch aus sehen, ob noch Kaffee da ist.'],
['In welchem Jahr hat sich zum ersten Mal ein Mensch selbst fotografiert?', 1839, 'Jahr', 'kamera', 'Also das erste Selfie der Welt.'],
['In welchem Jahr machte der erste McDonald’s in Deutschland auf?', 1971, 'Jahr', 'burger', 'Das war in München.'],
['In welchem Jahr soll in Berlin der erste Döner im Brot verkauft worden sein?', 1972, 'Jahr', 'doener', 'So wird es meistens erzählt, ganz sicher ist es nicht.'],
['In welchem Jahr kam die erste Barbie auf den Markt?', 1959, 'Jahr', 'puppe', 'Gemeint ist die Puppe, nicht der Film.'],
['In welchem Jahr wurden die Haribo-Goldbären erfunden?', 1922, 'Jahr', 'baer', 'Damals hießen sie noch Tanzbären.'],
['Aus wie vielen Kräutern, Blüten, Wurzeln und Früchten besteht Jägermeister?', 56, 'Zutaten', 'kraeuter', 'Die Zahl steht sogar in der Werbung.'],
['In welchem Jahr lief die erste Folge GZSZ?', 1992, 'Jahr', 'fernseher', '„Gute Zeiten, schlechte Zeiten“ auf RTL.'],
['In welchem Jahr startete Big Brother in Deutschland?', 2000, 'Jahr', 'fernseher', 'Gemeint ist die allererste Staffel.'],
['In welchem Jahr lief das erste Dschungelcamp?', 2004, 'Jahr', 'fernseher', 'Gemeint ist die erste deutsche Staffel.'],
['In welchem Jahr machte das Berghain auf?', 2004, 'Jahr', 'musik', 'Der berühmte Technoclub in Berlin, in den kaum einer reinkommt.'],
['In welchem Jahr ging Instagram online?', 2010, 'Jahr', 'handy', 'Gemeint ist der Start der App.'],
['In welchem Jahr startete Snapchat?', 2011, 'Jahr', 'handy', 'Gemeint ist der Start der App.'],
['Wie viele Buchstaben hat der längste Ortsname Europas?', 58, 'Buchstaben', 'schild', 'Das Dorf liegt in Wales. Auf dem Schild steht nur der Anfang.'],
['Wie viele Buchstaben hatte das längste Wort in einem deutschen Gesetz?', 63, 'Buchstaben', 'wort', 'Es ging um Rindfleisch. Das Wort war der Name vom Gesetz.'],
['Wie viele Minuten dauerte der kürzeste Krieg der Welt?', 38, 'Minuten', 'krieg', '1896 zwischen Großbritannien und Sansibar.'],
['Wie viele Sekunden dauerte der schnellste Flug auf der kürzesten Linienstrecke der Welt?', 53, 'Sekunden', 'flug', 'Zwischen zwei Inseln in Schottland, vom Abheben bis zur Landung.'],
['Wie viele Anläufe brauchte eine Südkoreanerin, bis sie ihren Führerschein hatte?', 960, 'Anläufe', 'fahrschule', 'Alle Prüfungen zusammen, Theorie und Praxis.'],
['Wie viele Jahre hat ein Mann im Pariser Flughafen gewohnt?', 18, 'Jahre', 'koffer', 'Er hatte keine gültigen Papiere und durfte weder rein noch raus.'],
['Wie schnell fuhr das schnellste Klo der Welt?', 113.5, 'km/h', 'schuessel', 'Eine Toilette mit Motor und Rädern, und einer saß drauf.'],
['Wie schnell fuhr das schnellste Sofa der Welt?', 163, 'km/h', 'sofa', 'Ein Sofa mit Motor und Rädern.'],
['Wie lang ist die Strecke bei der Weltmeisterschaft im Frauentragen?', 253.5, 'm', 'tragen', 'Männer rennen in Finnland mit einer Frau auf dem Rücken um die Wette.'],
['Wie weit flog das Handy beim Weltrekord im Handyweitwurf?', 110.4, 'm', 'weitwurf', 'Ein Fußballfeld ist etwa 105 Meter lang.'],
['Wie weit flog der Kern beim Weltrekord im Kirschkernspucken?', 28.5, 'm', 'kirsche', 'Nur mit dem Mund, ohne Hilfsmittel.'],
['Wie viele Babys hat eine Frau beim Weltrekord auf einmal bekommen?', 9, 'Babys', 'babys', 'Bei einer einzigen Geburt, und alle haben überlebt.'],
['Wie viele Jahre später als geplant machte der Berliner Flughafen BER auf?', 9, 'Jahre', 'flug', 'Vom ersten geplanten Termin bis zur echten Eröffnung.'],
['Wie viele Millionen Euro hat die Elbphilharmonie in Hamburg insgesamt gekostet?', 866, 'Mio. €', 'konzert', 'Geplant waren mal 77 Millionen. Gib nur die Zahl vor den Millionen ein.'],
['Wie viele Jahre hat es gedauert, bis der Kölner Dom fertig war?', 632, 'Jahre', 'dom', 'Vom ersten Stein bis zur Fertigstellung, mit einer sehr langen Pause.'],
['Wie viele Beutel mit Kacke, Pipi und Kotze liegen noch auf dem Mond?', 96, 'Beutel', 'mondbeutel', 'Die Astronauten haben sie einfach dagelassen.'],
['Wie viele Menschen haben bisher den Mond betreten?', 12, 'Menschen', 'mondmann', 'Es zählt nur, wer wirklich draufgestanden hat.'],
['Wie schnell war Usain Bolt bei seinem Weltrekord an der schnellsten Stelle?', 44.7, 'km/h', 'sprint', 'Zum Vergleich: Ein normaler Jogger schafft etwa 10.'],
['2026 gab es in Brasilien ein Fußballspiel mit so vielen Platzverweisen wie noch nie. Wie viele Leute flogen raus?', 53, 'Leute', 'karte', 'Spieler, Ersatzbank, Betreuer und Vereinsleute zusammen.'],
['Wie viele Sekunden dauerte es bis zur schnellsten Roten Karte im Fußball?', 2, 'Sekunden', 'karte', 'Gezählt ab dem Anpfiff. Der Spieler hatte über die laute Pfeife geflucht.'],
['Wie viele Tore fielen im torreichsten Fußballspiel aller Zeiten?', 149, 'Tore', 'tor', 'Alles Eigentore, aus Protest gegen den Schiedsrichter.'],
['Wie viele Tage dauerte die längste Partie Monopoly?', 70, 'Tage', 'brett', 'Am Stück, laut dem Hersteller.'],
];

// Schätzfragen nur für 18+, gleicher Aufbau. In 18+ kommen die von oben auch dran.
FRAGEN.GUESSES18 = [
['Wie viel Liter Sperma soll ein Blauwal bei einer Ejakulation schaffen?', 20, 'Liter', 'walsperma', 'Die Menge bei einem einzigen Mal. Es zählt der höchste Schätzwert, nachgemessen hat keiner.'],
['Wie lang ist der Penis eines Blauwals im Schnitt ungefähr?', 2.4, 'm', 'walpenis', 'Gemeint ist die Länge in Metern.'],
['Wie viele Minuten dauert Sex im Schnitt laut Stoppuhr-Studie, ohne Vorspiel?', 5.4, 'Minuten', 'uhr', 'Paare haben mit der Stoppuhr gemessen, vom Eindringen bis zum Samenerguss.'],
['Wie lang ist ein erigierter Penis im Schnitt laut großer Studie?', 13.1, 'cm', 'laenge', 'Erigiert heißt steif. Gemessen wird die Länge.'],
['Wie viel Milliliter kommen beim Mann pro Ejakulation im Schnitt raus?', 3.4, 'ml', 'becher', 'Gemeint ist die Menge Sperma. Zum Vergleich: Ein Teelöffel sind 5 ml.'],
['Wie viel Gramm Protein stecken ungefähr in 1 Kilo Sperma?', 50, 'g', 'waage', 'Protein ist Eiweiß, also das aus dem Proteinshake.'],
['Wie viele Ejakulationen bräuchte man ungefähr für so viel Protein wie in einem Proteinshake (25 g)?', 146, 'Stück', 'shaker', 'Wie oft müsste ein Mann kommen, bis das Protein zusammen ist?'],
['Wie viele Kalorien verbrennt ein Mann laut Studie im Schnitt beim Sex?', 101, 'kcal', 'kcal', 'Gemeint ist einmal Sex mit allem Drum und Dran.'],
['Wie lang ist der Rekord-Penis einer argentinischen Ruderente?', 42.5, 'cm', 'ente', 'Gemeint ist der Penis. Die Ente selbst ist ungefähr genauso lang.'],
['Wie viele Stunden am Stück kann sich eine Breitfuß-Beutelmaus paaren?', 14, 'Stunden', 'maus', 'Ein kleines Tier aus Australien, das aussieht wie eine Maus. Das Männchen stirbt kurz danach.'],
['Wie lang ist das Spermium einer bestimmten Fruchtfliege?', 5.8, 'cm', 'fliege', 'Ein einziges Spermium, von vorne bis hinten. Die Fliege selbst ist nur ein paar Millimeter groß.'],
['Wie viel Mal so lang wie ihr Körper kann der Penis einer Seepocke sein?', 8, 'x', 'seepocke', 'Seepocken sind kleine Krebstiere, die auf Felsen kleben. 2 hieße: doppelt so lang wie der Körper.'],
['Wie viele Köpfe hat der Penis eines Ameisenigels?', 4, 'Köpfe', 'igel', 'Ein Ameisenigel ist ein stacheliges Tier aus Australien. Köpfe heißt: Enden vorne am Penis.'],
['Wie alt ist der angeblich älteste Dildo der Welt?', 28000, 'Jahre', 'stein', 'Aus Stein und wirklich in einer Höhle in Baden-Württemberg gefunden.'],
['In einer Höhle in Baden-Württemberg lag ein Steinzeit-Dildo. Wie lang ist er?', 19.2, 'cm', 'steinlang', 'Aus Stein. Gemeint ist die Länge.'],
['In welchem Jahr kam Viagra auf den Markt?', 1998, 'Jahr', 'pille', 'Das ist die blaue Potenzpille.'],
['In welchem Jahr ging Pornhub online?', 2007, 'Jahr', 'video', 'Gemeint ist der Start der Website.'],
['In welchem Jahr startete OnlyFans?', 2016, 'Jahr', 'handy', 'Gemeint ist der Start der Website.'],
['In welchem Jahr erschien der erste Playboy?', 1953, 'Jahr', 'heft', 'Gemeint ist das erste Heft in den USA.'],
['In welchem Jahr eröffnete Beate Uhse in Flensburg den ersten Sexshop der Welt?', 1962, 'Jahr', 'laden', 'Gemeint ist der erste richtige Laden.'],
['In welchem Jahr kam die Pille in Westdeutschland raus?', 1961, 'Jahr', 'pillen', 'Gemeint ist die Pille zum Verhüten.'],
['In welchem Jahr erschien „Fifty Shades of Grey“ zum ersten Mal?', 2011, 'Jahr', 'buch', 'Gemeint ist das erste Buch, nicht der Film.'],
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
['In welchem Jahr eröffnete in Island das Penis-Museum?', 1997, 'Jahr', 'museum', 'Das gibt es wirklich. Dort stehen Penisse von Tieren, vom Hamster bis zum Wal.'],
['In welchem Jahr wurde das erste Kondom aus Gummi hergestellt?', 1855, 'Jahr', 'kondomj', 'Davor nahm man zum Beispiel Tierdarm.'],
['Ab wie vielen Millionen Spermien pro Milliliter gilt Sperma laut WHO noch als normal?', 16, 'Mio.', 'spermien', 'Gemeint ist der untere Grenzwert. Gib nur die Zahl vor den Millionen ein.'],
['Wie viele Nervenfasern hat die Klitoris laut einer Studie im Schnitt?', 10281, 'Fasern', 'nerven', 'Nerven sorgen dafür, dass man etwas spürt.'],
['Wie viele Leute haben sich 2007 in Mexiko-Stadt für ein einziges Foto nackt ausgezogen?', 18000, 'Leute', 'nackt', 'Alle gleichzeitig auf einem großen Platz, für einen Künstler.'],
['Wie lang ist die Reeperbahn in Hamburg ungefähr?', 930, 'm', 'strasse', 'Die Partystraße auf St. Pauli, vom einen Ende bis zum anderen.'],
['In welchem Jahr startete Tinder?', 2012, 'Jahr', 'handy', 'Gemeint ist der Start der App.'],
['Wie viele Millionen Bakterien tauscht man bei 10 Sekunden Zungenkuss aus?', 80, 'Millionen', 'bakterien', 'Gib nur die Zahl vor den Millionen ein. 5 heißt: 5 Millionen.'],
['Ein Betrüger hat bis 1981 heimlich eine Frau nach der anderen geheiratet, ohne sich je scheiden zu lassen. Wie viele waren es laut Guinness?', 104, 'Frauen', 'ring', 'Er hatte alle gleichzeitig, und keine wusste von den anderen.'],
['Wie viel Prozent der heterosexuellen Männer kommen laut Studie beim Sex fast immer oder immer?', 95, '%', 'hundert', '50 Prozent heißt: die Hälfte aller Männer.'],
['Wie viel Prozent der heterosexuellen Frauen kommen laut Studie beim Sex fast immer oder immer?', 65, '%', 'hundert', '50 Prozent heißt: die Hälfte aller Frauen.'],
['Wie viel Prozent der lesbischen Frauen kommen laut Studie beim Sex fast immer oder immer?', 86, '%', 'hundert', '50 Prozent heißt: die Hälfte aller lesbischen Frauen.'],
['Wie viele Minuten blieb man 2024 pro Besuch im Schnitt auf Pornhub?', 9.7, 'Minuten', 'uhr', 'Weltweiter Durchschnitt, vom Öffnen bis zum Schließen der Seite.'],
['Wie lang ist der steife Penis eines Gorillas ungefähr?', 3, 'cm', 'laenge', 'Der Gorilla selbst wiegt bis zu 200 Kilo.'],
['Wie lang ist der steife Penis eines Schimpansen ungefähr?', 8, 'cm', 'laenge', 'Schimpansen sind deutlich kleiner als wir.'],
['Wie viel wiegen die beiden Hoden eines Glattwals zusammen?', 1000, 'kg', 'walhoden', 'Kein Tier hat größere. Es zählt der Höchstwert.'],
['Wie tief ist eine Vagina im Schnitt, wenn die Frau nicht erregt ist?', 6.3, 'cm', 'lineal', 'Gemessen mit einem MRT. Bei Erregung wird sie länger.'],
['Wie lang ist die Klitoris ungefähr, wenn man den Teil im Körper mitzählt?', 10, 'cm', 'lineal', 'Von außen sieht man nur einen winzigen Teil davon.'],
['Wie viel Sperma schafft ein Eber ungefähr bei einem Mal?', 250, 'ml', 'becherleer', 'Ein Eber ist ein männliches Schwein. Beim Menschen sind es ein paar Milliliter.'],
['Wie oft am Tag kann sich ein Löwe paaren, wenn die Löwin bereit ist?', 40, 'Mal', 'loewe', 'Das geht dann mehrere Tage so. Es zählt der oft genannte Höchstwert.'],
['Wie viele Tage kann Sperma im Körper einer Frau höchstens überleben?', 5, 'Tage', 'spermatage', 'Deshalb kann man auch vom Sex vor ein paar Tagen noch schwanger werden.'],
['Wie viele Spermien produziert ein Mann ungefähr pro Sekunde?', 1500, 'Spermien', 'spermasek', 'Rund um die Uhr, auch im Schlaf.'],
['Wie schnell soll Sperma beim Rausschießen sein?', 45, 'km/h', 'tempo', 'Zum Vergleich: In der Stadt darf man 50 fahren. Es ist ein oft genannter Wert.'],
['Wie viele Stellungen soll das Kamasutra beschreiben?', 64, 'Stellungen', 'buchherz', 'Das ist das uralte indische Buch über Liebe und Sex.'],
['Wie viele Stunden hat der Rekordhalter beim Dauer-Masturbieren durchgehalten?', 10, 'Stunden', 'uhr', 'Bei einem echten Wettbewerb. Auf ganze Stunden gerundet.'],
['Ab wie vielen Samenergüssen im Monat hatten Männer in einer Harvard-Studie seltener Prostatakrebs?', 21, 'Mal', 'monat', 'Verglichen mit Männern, die nur 4 bis 7 Mal im Monat kamen.'],
['In welchem Jahr lief „Tutti Frutti“ zum ersten Mal im deutschen Fernsehen?', 1990, 'Jahr', 'fernseher', 'Die RTL-Show, in der sich Leute für Punkte ausgezogen haben.'],
['In welchem Jahr erschien der erste deutsche Playboy?', 1972, 'Jahr', 'heft', 'Gemeint ist das erste Heft in Deutschland.'],
['Seit welchem Jahr beantwortet Dr. Sommer in der Bravo Fragen zu Sex?', 1969, 'Jahr', 'heft', 'Gemeint ist das erste Jahr der Rubrik.'],
['Seit welchem Jahr ist Prostitution in Deutschland per Gesetz ein normaler Beruf?', 2002, 'Jahr', 'laden', 'Gemeint ist das Jahr, ab dem das Prostitutionsgesetz galt.'],
['In welchem Jahr kam der Porno „Deep Throat“ ins Kino?', 1972, 'Jahr', 'video', 'Einer der bekanntesten Pornos aller Zeiten.'],
['In welchem Jahr lief die erste Folge „Sex and the City“?', 1998, 'Jahr', 'fernseher', 'Gemeint ist der Start in den USA.'],
['In welchem Jahr kam „American Pie“ ins Kino?', 1999, 'Jahr', 'video', 'Der Film mit dem Apfelkuchen. Gemeint ist der erste Teil.'],
['In welchem Jahr erschien „Feuchtgebiete“?', 2008, 'Jahr', 'buch', 'Gemeint ist das Buch von Charlotte Roche, nicht der Film.'],
];
if (typeof module === 'object') module.exports = FRAGEN;
