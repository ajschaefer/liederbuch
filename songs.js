/*
  DEIN LIEDERBUCH
  Nur in dieser Datei stehen Lieder. So ist ein Lied aufgebaut:

    id         Kurzname ohne Leerzeichen und Umlaute, darf nur einmal vorkommen
    titel      So steht das Lied in der Liste
    kategorie  Die id einer Kategorie aus KATEGORIEN, z. B. "kinder"
    tonart     Grundtonart, z. B. "G" oder "Am"
    text       Der Liedtext zwischen zwei `-Zeichen

  Akkorde stehen in eckigen Klammern direkt vor der Silbe: Blät[G]ter
  Eine Leerzeile beginnt eine neue Strophe.
  Bei neueren Songs ist der Text geschützt. Sie haben statt "text":

    folge      Nur die Akkorde. Eine Zeile mit : am Ende ist eine Überschrift.
    interpret  Wer das Lied singt
    link       Die Seite mit dem Songtext
    hinweis    Freiwillig, z. B. zum Kapodaster

  Schreibweise deutsch: H7 (nicht B7), B (nicht Bb). Sonst C#, F#, Eb, Ab.
*/

// Die Kategorien der Startseite, in dieser Reihenfolge. Neue einfach hier ergänzen.
const KATEGORIEN = [
  { id: "weihnachten", name: "Weihnachtslieder" },
  { id: "kinder", name: "Kinderlieder" },
  { id: "pop", name: "Pop & Rock" },
];

const LIEDER = [

  {
    id: "alle-jahre-wieder",
    titel: "Alle Jahre wieder",
    kategorie: "weihnachten",
    tonart: "D",
    text: `
[D]Alle Jahre wie[A7]der
[D]kommt das [G]Christus[A7]kind
[D]auf die [G]Erde [D]nie[A7]der,
[D]wo wir [A7]Menschen [D]sind.

[D]Kehrt mit seinem Se[A7]gen
[D]ein in [G]jedes [A7]Haus,
[D]geht auf [G]allen [D]We[A7]gen
[D]mit uns [A7]ein und [D]aus.

[D]Ist auch mir zur Sei[A7]te,
[D]still und [G]uner[A7]kannt,
[D]dass es [G]treu mich [D]lei[A7]te
[D]an der [A7]lieben [D]Hand.
`
  },

  {
    id: "am-weihnachtsbaum",
    titel: "Am Weihnachtsbaum die Lichter brennen",
    kategorie: "weihnachten",
    tonart: "D",
    text: `
[D]Am Weihnachtsbaum die Lichter brennen,
wie glänzt er [A7]festlich, lieb und [D]mild,
als spräch' er: [G]Wollt in mir er[D]kennen
getreuer [A7]Hoffnung stilles [D]Bild!

[D]Die Kinder stehn mit hellen Blicken,
das Auge [A7]lacht, es lacht das [D]Herz;
o fröhlich', [G]seliges Ent[D]zücken!
Die Alten [A7]schauen himmel[D]wärts.

[D]Zwei Engel sind hereingetreten,
kein Auge [A7]hat sie kommen [D]sehn;
sie gehn zum [G]Weihnachtstisch und [D]beten
und wenden [A7]wieder sich und [D]gehn.
`
  },

  {
    id: "der-christbaum",
    titel: "Der Christbaum ist der schönste Baum",
    kategorie: "weihnachten",
    tonart: "G",
    text: `
Der [G]Christbaum [D7]ist der [G]schönste Baum,
den wir auf [C]Erden [G]ken[D7]nen.
Im [G]Garten [C]klein, im engsten Raum,
wie [D7]lieblich blüht der [G]Wunderbaum,
wenn [C]seine [G]Lichter brennen,
wenn seine Lichter brennen, ja [D7]bren[G]nen.

Denn [G]sieh, in [D7]dieser [G]Wundernacht
ist einst der [C]Herr ge[G]bo[D7]ren,
der [G]Heiland, [C]der uns selig macht.
Hätt' [D7]er den Himmel [G]nicht gebracht,
wär' [C]alle [G]Welt verloren,
wär' alle Welt verloren, ver[D7]lo[G]ren.

Doch [G]nun ist [D7]Freud' und [G]Seligkeit,
ist jede [C]Nacht voll [G]Ker[D7]zen.
Auch [G]dir, mein [C]Kind, ist das bereit't,
dein [D7]Jesus schenkt dir [G]alles heut',
gern [C]wohnt er [G]dir im Herzen,
gern wohnt er dir im Herzen, im [D7]Her[G]zen.
`
  },

  {
    id: "es-ist-ein-ros-entsprungen",
    titel: "Es ist ein Ros entsprungen",
    kategorie: "weihnachten",
    tonart: "G",
    text: `
[G]Es ist ein [C]Ros ent[G]sprungen
[C]aus ei[D7]ner Wurzel [G]zart,
wie uns die [C]Alten [G]sungen,
[C]von Jes[D7]se kam die [G]Art
und [D]hat ein [Em]Blümlein [D]bracht
[G]mitten im [C]kalten [G]Winter
[C]wohl zu [D7]der halben [G]Nacht.

[G]Das Blümlein, [C]das ich [G]meine,
[C]davon [D7]Jesaja [G]sagt,
hat uns ge[C]bracht al[G]leine
[C]Marie, [D7]die reine [G]Magd.
Aus [D]Gottes [Em]ew'gem [D]Rat
[G]hat sie ein [C]Kind ge[G]boren
[C]wohl zu [D7]der halben [G]Nacht.

[G]Das Blüme[C]lein so [G]kleine,
[C]das duf[D7]tet uns so [G]süß;
mit seinem [C]hellen [G]Scheine
[C]vertreibt's [D7]die Finster[G]nis.
Wahr' [D]Mensch und [Em]wahrer [D]Gott,
[G]hilft uns aus [C]allem [G]Leide,
[C]rettet [D7]von Sünd' und [G]Tod.
`
  },

  {
    id: "froehliche-weihnacht-ueberall",
    titel: "Fröhliche Weihnacht überall",
    kategorie: "weihnachten",
    tonart: "G",
    text: `
[G]Fröhliche Weihnacht überall
tönet durch die Lüfte [D7]froher [G]Schall.
[D7]Weihnachtston, [G]Weihnachtsbaum,
[D7]Weihnachts[G]duft in [D7]jedem Raum!
[G]Fröhliche Weihnacht überall
tönet durch die Lüfte [D7]froher [G]Schall.

[D7]Darum alle [G]stimmet
[C]in den Jubelton,
[D7]denn es kommt das [G]Licht der Welt
von des Va[D7]ters [G]Thron.

[G]Fröhliche Weihnacht überall
tönet durch die Lüfte [D7]froher [G]Schall.
[D7]Weihnachtston, [G]Weihnachtsbaum,
[D7]Weihnachts[G]duft in [D7]jedem Raum!
[G]Fröhliche Weihnacht überall
tönet durch die Lüfte [D7]froher [G]Schall.

[D7]Licht auf dunklem [G]Wege,
[C]unser Licht bist du;
[D7]denn du führst, die [G]dir vertraun,
ein zur sel'[D7]gen [G]Ruh'.

[G]Fröhliche Weihnacht überall
tönet durch die Lüfte [D7]froher [G]Schall.
[D7]Weihnachtston, [G]Weihnachtsbaum,
[D7]Weihnachts[G]duft in [D7]jedem Raum!
[G]Fröhliche Weihnacht überall
tönet durch die Lüfte [D7]froher [G]Schall.

[D7]Was wir andern [G]taten,
[C]sei getan für dich,
[D7]dass bekennen [G]jeder muss:
Christkind kam [D7]für [G]mich.

[G]Fröhliche Weihnacht überall
tönet durch die Lüfte [D7]froher [G]Schall.
[D7]Weihnachtston, [G]Weihnachtsbaum,
[D7]Weihnachts[G]duft in [D7]jedem Raum!
[G]Fröhliche Weihnacht überall
tönet durch die Lüfte [D7]froher [G]Schall.
`
  },

  {
    id: "ihr-kinderlein-kommet",
    titel: "Ihr Kinderlein, kommet",
    kategorie: "weihnachten",
    tonart: "D",
    text: `
[D]Ihr Kinderlein, kommet, o [A7]kommet doch [D]all,
zur Krippe her kommet in [A7]Bethlehems [D]Stall
und [A7]seht, was in dieser hoch[D]heiligen [G]Nacht
der [D]Vater im Himmel für [A7]Freude uns [D]macht!

[D]O seht in der Krippe im [A7]nächtlichen [D]Stall,
seht hier bei des Lichtleins hell[A7]glänzendem [D]Strahl
in [A7]reinlichen Windeln das [D]himmlische [G]Kind,
viel [D]schöner und holder, als [A7]Engelein [D]sind.

[D]Da liegt es, das Kindlein, auf [A7]Heu und auf [D]Stroh,
Maria und Josef be[A7]trachten es [D]froh.
Die [A7]redlichen Hirten knien [D]betend da[G]vor,
hoch [D]oben schwebt jubelnd der [A7]Engelein [D]Chor.
`
  },

  {
    id: "jingle-bells",
    titel: "Jingle Bells",
    kategorie: "weihnachten",
    tonart: "G",
    text: `
[G]Dashing through the snow
in a one-horse open [C]sleigh,
o'er the fields we [D7]go,
laughing all the [G]way.
Bells on bobtail ring,
making spirits [C]bright,
what fun it is to [D7]ride and sing
a sleighing song to[G]night!

[G]Jingle bells, jingle bells,
jingle all the way!
[C]Oh, what fun it [G]is to ride
in a [A7]one-horse open [D7]sleigh, hey!
[G]Jingle bells, jingle bells,
jingle all the way!
[C]Oh, what fun it [G]is to ride
in a [D7]one-horse open [G]sleigh!

[G]A day or two ago
I thought I'd take a [C]ride,
and soon Miss Fannie [D7]Bright
was seated by my [G]side.
The horse was lean and lank,
misfortune seemed his [C]lot,
he got into a [D7]drifted bank
and then we got up[G]sot.

[G]Jingle bells, jingle bells,
jingle all the way!
[C]Oh, what fun it [G]is to ride
in a [A7]one-horse open [D7]sleigh, hey!
[G]Jingle bells, jingle bells,
jingle all the way!
[C]Oh, what fun it [G]is to ride
in a [D7]one-horse open [G]sleigh!
`
  },

  {
    id: "josef-lieber-josef-mein",
    titel: "Josef, lieber Josef mein",
    kategorie: "weihnachten",
    tonart: "D",
    text: `
[D]Josef, lieber Josef mein,
hilf mir wiegen mein Kindelein.
[A7]Gott, der wird dein Lohner sein
im [D]Himmelreich, der [A7]Jungfrau Sohn Ma[D]ria.
Eia! Eia!

[D]Gerne, liebe Maria mein,
helf' ich dir wiegen das Kindelein.
[A7]Gott, der wird mein Lohner sein
im [D]Himmelreich, der [A7]Jungfrau Sohn Ma[D]ria.
Eia! Eia!

[D]Freu dich nun, o Christenschar,
der himmlische König klar
[A7]nahm die Menschheit offenbar,
den [D]uns gebar die [A7]reine Magd Ma[D]ria.
Eia! Eia!
`
  },

  {
    id: "kling-gloeckchen",
    titel: "Kling, Glöckchen, klingelingeling",
    kategorie: "weihnachten",
    tonart: "D",
    text: `
[D]Kling, Glöckchen, klingelingeling,
[A7]kling, Glöckchen, [D]kling!
[A7]Lasst mich ein, ihr Kinder,
ist so kalt der Win[D]ter,
[E7]öffnet mir die [A]Türen,
[E7]lasst mich nicht erfrie[A]ren!
[D]Kling, Glöckchen, klingelingeling,
[A7]kling, Glöckchen, [D]kling!

[D]Kling, Glöckchen, klingelingeling,
[A7]kling, Glöckchen, [D]kling!
[A7]Mädchen, hört, und Bübchen,
macht mir auf das Stüb[D]chen,
[E7]bring' euch viele [A]Gaben,
[E7]sollt euch dran erla[A]ben!
[D]Kling, Glöckchen, klingelingeling,
[A7]kling, Glöckchen, [D]kling!

[D]Kling, Glöckchen, klingelingeling,
[A7]kling, Glöckchen, [D]kling!
[A7]Hell erglühn die Kerzen,
öffnet mir die Her[D]zen,
[E7]will drin wohnen [A]fröhlich,
[E7]frommes Kind, wie se[A]lig!
[D]Kling, Glöckchen, klingelingeling,
[A7]kling, Glöckchen, [D]kling!
`
  },

  {
    id: "kommet-ihr-hirten",
    titel: "Kommet, ihr Hirten",
    kategorie: "weihnachten",
    tonart: "G",
    text: `
[G]Kommet, ihr Hirten, ihr Männer [D7]und [G]Fraun,
kommet, das liebliche Kindlein [D7]zu [G]schaun!
Christus, der Herr, ist heute ge[D7]boren,
[G]den Gott zum Heiland euch hat er[D7]koren.
[G]Fürchtet [D7]euch [G]nicht!

[G]Lasset uns sehen in Bethle[D7]hems [G]Stall,
was uns verheißen der himmli[D7]sche [G]Schall!
Was wir dort finden, lasset uns [D7]künden,
[G]lasset uns preisen in frommen [D7]Weisen:
[G]Halle[D7]lu[G]ja!

[G]Wahrlich, die Engel verkündi[D7]gen [G]heut
Bethlehems Hirtenvolk gar gro[D7]ße [G]Freud:
Nun soll es werden Friede auf [D7]Erden,
[G]den Menschen allen ein Wohlge[D7]fallen:
[G]Ehre [D7]sei [G]Gott!
`
  },

  {
    id: "lasst-uns-froh-und-munter-sein",
    titel: "Lasst uns froh und munter sein",
    kategorie: "weihnachten",
    tonart: "D",
    text: `
[D]Lasst uns froh und munter sein
[A7]und uns recht von Herzen freun!
[D]Lustig, lustig, traleralera!
Bald ist Nikolausa[A7]bend da,
[D]bald ist Nikolausa[A7]bend [D]da!

[D]Dann stell' ich den Teller auf,
[A7]Nik'laus legt gewiss was drauf.
[D]Lustig, lustig, traleralera!
Bald ist Nikolausa[A7]bend da,
[D]bald ist Nikolausa[A7]bend [D]da!

[D]Wenn ich schlaf', dann träume ich:
[A7]Jetzt bringt Nik'laus was für mich.
[D]Lustig, lustig, traleralera!
Bald ist Nikolausa[A7]bend da,
[D]bald ist Nikolausa[A7]bend [D]da!
`
  },

  {
    id: "leise-rieselt-der-schnee",
    titel: "Leise rieselt der Schnee",
    kategorie: "weihnachten",
    tonart: "G",
    text: `
[G]Leise rieselt der Schnee,
[C]still und starr liegt der [G]See,
[D7]weihnachtlich glänzet der [G]Wald:
[Am]Freue dich, [D7]Christkind kommt [G]bald!

[G]In den Herzen ist's warm,
[C]still schweigt Kummer und [G]Harm,
[D7]Sorge des Lebens ver[G]hallt:
[Am]Freue dich, [D7]Christkind kommt [G]bald!

[G]Bald ist heilige Nacht,
[C]Chor der Engel er[G]wacht,
[D7]horch nur, wie lieblich es [G]schallt:
[Am]Freue dich, [D7]Christkind kommt [G]bald!
`
  },

  {
    id: "macht-hoch-die-tuer",
    titel: "Macht hoch die Tür",
    kategorie: "weihnachten",
    tonart: "D",
    text: `
[D]Macht hoch die Tür, die Tor macht [A7]weit;
es kommt der [D]Herr der [A7]Herrlich[D]keit,
ein [A7]König [D]aller [E7]König[A]reich,
ein [D]Heiland aller [E7]Welt zu[A]gleich,
der [G]Heil und Leben mit sich [D]bringt;
der[G]halben jauchzt, mit Freuden [D]singt:
Gelobet [G]sei mein [A]Gott,
mein [G]Schöpfer [A7]reich von [D]Rat.

[D]Er ist gerecht, ein Helfer [A7]wert;
Sanftmütig[D]keit ist [A7]sein Ge[D]fährt,
sein [A7]Königs[D]kron' ist [E7]Heilig[A]keit,
sein [D]Zepter ist Barm[E7]herzig[A]keit;
all [G]unsre Not zum End' er [D]bringt,
der[G]halben jauchzt, mit Freuden [D]singt:
Gelobet [G]sei mein [A]Gott,
mein [G]Heiland [A7]groß von [D]Tat.

[D]Komm, o mein Heiland Jesu [A7]Christ,
meins Herzens [D]Tür dir [A7]offen [D]ist.
Ach [A7]zieh mit [D]deiner [E7]Gnade [A]ein,
dein [D]Freundlichkeit auch [E7]uns er[A]schein.
Dein [G]Heil'ger Geist uns führ und [D]leit
den [G]Weg zur ew'gen Selig[D]keit.
Dem Namen [G]dein, o [A]Herr,
sei [G]ewig [A7]Preis und [D]Ehr.
`
  },

  {
    id: "morgen-kommt-der-weihnachtsmann",
    titel: "Morgen kommt der Weihnachtsmann",
    kategorie: "weihnachten",
    tonart: "D",
    text: `
[D]Morgen kommt der [G]Weihnachts[D]mann,
[G]kommt mit [D]seinen [A7]Ga[D]ben.
Trommel, [G]Pfeifen [D]und Ge[A7]wehr,
[D]Fahn' und [G]Säbel [D]und noch [A7]mehr,
[D]ja, ein ganzes [G]Krieges[D]heer
[G]möcht' ich [D]gerne [A7]ha[D]ben!

[D]Bring uns, lieber [G]Weihnachts[D]mann,
[G]bring auch [D]morgen, [A7]brin[D]ge
Muske[G]tier und [D]Grena[A7]dier,
[D]Zottel[G]bär und [D]Panther[A7]tier,
[D]Ross und Esel, [G]Schaf und [D]Stier,
[G]lauter [D]schöne [A7]Din[D]ge!

[D]Doch du weißt ja [G]unsern [D]Wunsch,
[G]kennst ja [D]unsre [A7]Her[D]zen.
Kinder, [G]Vater [D]und Ma[A7]ma,
[D]auch so[G]gar der [D]Großpa[A7]pa,
[D]alle, alle [G]sind wir [D]da,
[G]warten [D]dein mit [A7]Schmer[D]zen.
`
  },

  {
    id: "morgen-kinder-wirds-was-geben",
    titel: "Morgen, Kinder, wird's was geben",
    kategorie: "weihnachten",
    tonart: "G",
    text: `
[G]Morgen, Kinder, [D7]wird's was [G]geben,
morgen werden [D7]wir uns [G]freun!
Welch ein Jubel, [D7]welch ein [G]Leben
wird in unserm [D7]Hause [G]sein!
Einmal [C]werden wir noch [G]wach,
heißa, [C]dann ist [D7]Weihnachts[G]tag!

[G]Wie wird dann die [D7]Stube [G]glänzen
von der großen [D7]Lichter[G]zahl,
schöner als bei [D7]frohen [G]Tänzen
ein geputzter [D7]Kronen[G]saal!
Wisst ihr [C]noch, wie vor'ges [G]Jahr
es am [C]Heil'gen [D7]Abend [G]war?

[G]Welch ein schöner [D7]Tag ist [G]morgen!
Neue Freude [D7]hoffen [G]wir.
Unsre guten [D7]Eltern [G]sorgen
lange, lange [D7]schon da[G]für.
O ge[C]wiss, wer sie nicht [G]ehrt,
ist der [C]ganzen [D7]Lust nicht [G]wert.
`
  },

  {
    id: "o-du-froehliche",
    titel: "O du fröhliche",
    kategorie: "weihnachten",
    tonart: "D",
    text: `
[D]O [G]du [D]fröhliche, o [G]du [D]selige,
gnaden[E7]bringende [A]Weih[E7]nachts[A]zeit!
[A7]Welt ging verloren, [D]Christ ist geboren:
[G]Freue, freue [D]dich, o Chris[A7]ten[D]heit!

[D]O [G]du [D]fröhliche, o [G]du [D]selige,
gnaden[E7]bringende [A]Weih[E7]nachts[A]zeit!
[A7]Christ ist erschienen, [D]uns zu versühnen:
[G]Freue, freue [D]dich, o Chris[A7]ten[D]heit!

[D]O [G]du [D]fröhliche, o [G]du [D]selige,
gnaden[E7]bringende [A]Weih[E7]nachts[A]zeit!
[A7]Himmlische Heere [D]jauchzen dir Ehre:
[G]Freue, freue [D]dich, o Chris[A7]ten[D]heit!
`
  },

  {
    id: "o-tannenbaum",
    titel: "O Tannenbaum",
    kategorie: "weihnachten",
    tonart: "G",
    text: `
O [G]Tannenbaum, o Tannenbaum,
wie [D7]grün sind deine Blät[G]ter!
Du grünst nicht [C]nur zur [D7]Sommerzeit,
nein, auch im Winter, [G]wenn es schneit.
O Tannenbaum, o Tannenbaum,
wie [D7]grün sind deine Blät[G]ter!

O [G]Tannenbaum, o Tannenbaum,
du [D7]kannst mir sehr gefal[G]len!
Wie oft hat [C]nicht zur [D7]Weihnachtszeit
ein Baum von dir mich [G]hoch erfreut!
O Tannenbaum, o Tannenbaum,
du [D7]kannst mir sehr gefal[G]len!

O [G]Tannenbaum, o Tannenbaum,
dein [D7]Kleid will mich was leh[G]ren:
Die Hoffnung [C]und Be[D7]ständigkeit
gibt Trost und Kraft zu [G]jeder Zeit.
O Tannenbaum, o Tannenbaum,
dein [D7]Kleid will mich was leh[G]ren.
`
  },

  {
    id: "schneefloeckchen-weissroeckchen",
    titel: "Schneeflöckchen, Weißröckchen",
    kategorie: "weihnachten",
    tonart: "D",
    text: `
Schnee[D]flöckchen, Weiß[A7]röckchen,
wann kommst du ge[D]schneit?
Du wohnst in den [A7]Wolken,
dein [D]Weg ist [A7]so [D]weit.

Komm, [D]setz dich ans [A7]Fenster,
du lieblicher [D]Stern,
malst Blumen und [A7]Blätter,
wir [D]haben [A7]dich [D]gern.

Schnee[D]flöckchen, Weiß[A7]röckchen,
komm zu uns ins [D]Tal.
Dann baun wir den [A7]Schneemann
und [D]werfen [A7]den [D]Ball.
`
  },

  {
    id: "stille-nacht",
    titel: "Stille Nacht",
    kategorie: "weihnachten",
    tonart: "A",
    text: `
[A]Stille Nacht, heilige Nacht!
[E7]Alles schläft, [A]einsam wacht
[D]nur das traute, hoch[A]heilige Paar.
[D]Holder Knabe im [A]lockigen Haar,
[E7]schlaf in himmlischer [A]Ruh,
schlaf in [E7]himmlischer [A]Ruh.

[A]Stille Nacht, heilige Nacht!
[E7]Hirten erst [A]kundgemacht,
[D]durch der Engel [A]Halleluja
[D]tönt es laut von [A]fern und nah:
[E7]Christ, der Retter, ist [A]da,
Christ, der [E7]Retter, ist [A]da!

[A]Stille Nacht, heilige Nacht!
[E7]Gottes Sohn, [A]o wie lacht
[D]Lieb aus deinem [A]göttlichen Mund,
[D]da uns schlägt die [A]rettende Stund',
[E7]Christ, in deiner Ge[A]burt,
Christ, in [E7]deiner Ge[A]burt.
`
  },

  {
    id: "still-still-still",
    titel: "Still, still, still, weil's Kindlein schlafen will",
    kategorie: "weihnachten",
    tonart: "D",
    text: `
[D]Still, still, still, weil's [A7]Kindlein schlafen [D]will.
Ma[A7]ria tut es [D]niedersingen,
[A7]ihre keusche [D]Brust darbringen.
[D]Still, still, still, weil's [A7]Kindlein schlafen [D]will.

[D]Schlaf, schlaf, schlaf, mein [A7]liebes Kindlein, [D]schlaf!
Die [A7]Englein tun schön [D]musizieren,
[A7]vor dem Kripplein [D]jubilieren.
[D]Schlaf, schlaf, schlaf, mein [A7]liebes Kindlein, [D]schlaf!

[D]Groß, groß, groß, die [A7]Lieb' ist über[D]groß!
Gott [A7]hat den Himmels[D]thron verlassen
[A7]und muss reisen [D]auf den Straßen.
[D]Groß, groß, groß, die [A7]Lieb' ist über[D]groß!
`
  },

  {
    id: "suesser-die-glocken-nie-klingen",
    titel: "Süßer die Glocken nie klingen",
    kategorie: "weihnachten",
    tonart: "D",
    text: `
[D]Süßer die Glocken nie [A7]klingen
als zu der Weihnachts[D]zeit,
ist, als ob Engelein [G]singen
[D]wieder von [A7]Frieden und [D]Freud',
[A7]wie sie ge[D]sungen in seliger [A7]Nacht,
wie sie ge[D]sungen in seliger [A7]Nacht!
[D]Glocken mit heiligem [G]Klang,
[D]klingt doch die [A7]Erde ent[D]lang!

[D]O wenn die Glocken er[A7]klingen,
schnell sie das Christkindlein [D]hört,
tut sich vom Himmel dann [G]schwingen,
[D]eilet her[A7]nieder zur [D]Erd'.
[A7]Segnet den [D]Vater, die Mutter, das [A7]Kind,
segnet den [D]Vater, die Mutter, das [A7]Kind!
[D]Glocken mit heiligem [G]Klang,
[D]klingt doch die [A7]Erde ent[D]lang!

[D]Klinget mit lieblichem [A7]Schalle
über die Meere noch [D]weit,
dass sich erfreuen doch [G]alle
[D]seliger [A7]Weihnachts[D]zeit.
[A7]Alle auf[D]jauchzen mit einem Ge[A7]sang,
alle auf[D]jauchzen mit einem Ge[A7]sang!
[D]Glocken mit heiligem [G]Klang,
[D]klingt doch die [A7]Erde ent[D]lang!
`
  },

  {
    id: "vom-himmel-hoch",
    titel: "Vom Himmel hoch, da komm ich her",
    kategorie: "weihnachten",
    tonart: "D",
    text: `
[D]Vom [A7]Himmel hoch, da [G]komm [A7]ich [D]her,
ich bring' euch gute [A7]neue [D]Mär;
der [G]guten [A7]Mär bring [G]ich so [A7]viel,
[D]da[A7]von ich [D]singn [G]und sa[A7]gen [D]will.

[D]Euch [A7]ist ein Kindlein [G]heut [A7]ge[D]born
von einer Jungfrau [A7]auser[D]korn,
ein [G]Kinde[A7]lein so [G]zart und [A7]fein,
[D]das [A7]soll eu'r [D]Freud [G]und Won[A7]ne [D]sein.

[D]Des [A7]lasst uns alle [G]fröh[A7]lich [D]sein
und mit den Hirten [A7]gehn hi[D]nein,
zu [G]sehn, was [A7]Gott uns [G]hat be[A7]schert,
[D]mit [A7]seinem [D]lie[G]ben Sohn [A7]ver[D]ehrt.
`
  },

  {
    id: "alle-meine-entchen",
    titel: "Alle meine Entchen",
    kategorie: "kinder",
    tonart: "D",
    text: `
[D]Alle meine Entchen
[G]schwimmen auf dem [D]See,
[G]schwimmen auf dem [D]See,
[A7]Köpfchen in das [D]Wasser,
[A7]Schwänzchen in die [D]Höh'.

[D]Alle meine Täubchen
[G]gurren auf dem [D]Dach,
[G]gurren auf dem [D]Dach,
[A7]fliegt eins in die [D]Lüfte,
[A7]fliegen alle [D]nach.

[D]Alle meine Hühner
[G]scharren in dem [D]Stroh,
[G]scharren in dem [D]Stroh,
[A7]finden sie ein [D]Körnchen,
[A7]sind sie alle [D]froh.
`
  },

  {
    id: "alle-voegel-sind-schon-da",
    titel: "Alle Vögel sind schon da",
    kategorie: "kinder",
    tonart: "D",
    text: `
[D]Alle Vögel [G]sind schon [D]da,
[G]alle [D]Vögel, [A7]al[D]le.
Welch ein [A7]Singen, [D]Musi[A7]ziern,
[D]Pfeifen, [A7]Zwitschern, [D]Tiri[A7]liern!
[D]Frühling will nun [G]einmar[D]schiern,
[G]kommt mit [D]Sang und [A7]Schal[D]le.

[D]Wie sie alle [G]lustig [D]sind,
[G]flink und [D]froh sich [A7]re[D]gen!
Amsel, [A7]Drossel, [D]Fink und [A7]Star
[D]und die [A7]ganze [D]Vogel[A7]schar
[D]wünschen dir ein [G]frohes [D]Jahr,
[G]lauter [D]Heil und [A7]Se[D]gen.

[D]Was sie uns ver[G]künden [D]nun,
[G]nehmen [D]wir zu [A7]Her[D]zen:
Wir auch [A7]wollen [D]lustig [A7]sein,
[D]lustig [A7]wie die [D]Vöge[A7]lein,
[D]hier und dort, feld[G]aus, feld[D]ein,
[G]singen, [D]springen, [A7]scher[D]zen.
`
  },

  {
    id: "bruder-jakob",
    titel: "Bruder Jakob",
    kategorie: "kinder",
    tonart: "D",
    text: `
[D]Bruder Jakob, Bruder Jakob,
schläfst du noch? Schläfst du noch?
Hörst du nicht die Glocken?
Hörst du nicht die Glocken?
Ding [A7]dang [D]dong, ding [A7]dang [D]dong!
`
  },

  {
    id: "haenschen-klein",
    titel: "Hänschen klein",
    kategorie: "kinder",
    tonart: "G",
    text: `
[G]Hänschen klein [D7]ging allein
[G]in die weite Welt hinein,
Stock und Hut [D7]steht ihm gut,
[G]ist gar [D7]wohlge[G]mut.
[D7]Aber Mutter weinet sehr,
[G]hat ja nun kein Hänschen mehr.
Da besinnt [D7]sich das Kind,
[G]läuft nach [D7]Haus ge[G]schwind.
`
  },

  {
    id: "kuckuck-kuckuck-rufts-aus-dem-wald",
    titel: "Kuckuck, Kuckuck, ruft's aus dem Wald",
    kategorie: "kinder",
    tonart: "G",
    text: `
[G]Kuckuck, Kuckuck, [D7]ruft's aus dem [G]Wald.
[D7]Lasset uns singen,
[G]tanzen und springen!
Frühling, Frühling [D7]wird es nun [G]bald.

[G]Kuckuck, Kuckuck [D7]lässt nicht sein [G]Schrei'n:
[D7]Komm in die Felder,
[G]Wiesen und Wälder!
Frühling, Frühling, [D7]stelle dich [G]ein!

[G]Kuckuck, Kuckuck, [D7]trefflicher [G]Held!
[D7]Was du gesungen,
[G]ist dir gelungen:
Winter, Winter [D7]räumet das [G]Feld.
`
  },

  {
    id: "summ-summ-summ",
    titel: "Summ, summ, summ",
    kategorie: "kinder",
    tonart: "G",
    text: `
[G]Summ, [D7]summ, [G]summ!
[D7]Bienchen, summ he[G]rum!
Ei, wir tun dir [D7]nichts zuleide,
[G]flieg nun aus in [D7]Wald und Heide!
[G]Summ, [D7]summ, [G]summ!
[D7]Bienchen, summ he[G]rum!

[G]Summ, [D7]summ, [G]summ!
[D7]Bienchen, summ he[G]rum!
Such in Blumen, [D7]such in Blümchen
[G]dir ein Tröpfchen, [D7]dir ein Krümchen!
[G]Summ, [D7]summ, [G]summ!
[D7]Bienchen, summ he[G]rum!

[G]Summ, [D7]summ, [G]summ!
[D7]Bienchen, summ he[G]rum!
Kehre heim mit [D7]reicher Habe,
[G]bau uns manche [D7]volle Wabe!
[G]Summ, [D7]summ, [G]summ!
[D7]Bienchen, summ he[G]rum!
`
  },

  {
    id: "der-kuckuck-und-der-esel",
    titel: "Der Kuckuck und der Esel",
    kategorie: "kinder",
    tonart: "D",
    text: `
[D]Der Kuckuck und der [A7]Esel,
die hatten großen [D]Streit,
wer wohl am besten [A7]sänge,
wer wohl am besten [D]sänge
zur schönen Maienzeit,
zur schönen [A7]Maien[D]zeit.

[D]Der Kuckuck sprach: „Das [A7]kann ich!“
und fing gleich an zu [D]schrein.
„Ich aber kann es [A7]besser,
ich aber kann es [D]besser!“,
fiel gleich der Esel ein,
fiel gleich der [A7]Esel [D]ein.

[D]Das klang so schön und [A7]lieblich,
so schön von fern und [D]nah.
Sie sangen alle [A7]beide,
sie sangen alle [D]beide:
Kuckuck, kuckuck, i-a,
kuckuck, kuck[A7]uck, i-[D]a!
`
  },

  {
    id: "der-mond-ist-aufgegangen",
    titel: "Der Mond ist aufgegangen",
    kategorie: "kinder",
    tonart: "D",
    text: `
[D]Der [A7]Mond ist aufgegan[D]gen,
die goldnen [G]Sternlein [A7]pran[D]gen
am Himmel [A7]hell und klar.
[D]Der [A7]Wald steht schwarz und schwei[D]get,
und aus den [G]Wiesen [A7]stei[D]get
der weiße [G]Nebel [A7]wunder[D]bar.

[D]Wie [A7]ist die Welt so stil[D]le
und in der [G]Dämmrung [A7]Hül[D]le
so traulich [A7]und so hold
[D]als [A7]eine stille Kam[D]mer,
wo ihr des [G]Tages [A7]Jam[D]mer
verschlafen [G]und ver[A7]gessen [D]sollt.

[D]Seht [A7]ihr den Mond dort ste[D]hen?
Er ist nur [G]halb zu [A7]se[D]hen
und ist doch [A7]rund und schön.
[D]So [A7]sind wohl manche Sa[D]chen,
die wir ge[G]trost be[A7]la[D]chen,
weil unsre [G]Augen [A7]sie nicht [D]sehn.
`
  },

  {
    id: "fuchs-du-hast-die-gans-gestohlen",
    titel: "Fuchs, du hast die Gans gestohlen",
    kategorie: "kinder",
    tonart: "D",
    text: `
[D]Fuchs, du hast die Gans gestohlen,
[G]gib sie wieder [D]her,
[G]gib sie wieder [D]her!
[A7]Sonst wird dich der [D]Jäger holen
[A7]mit dem Schießge[D]wehr,
[A7]sonst wird dich der [D]Jäger holen
[A7]mit dem Schießge[D]wehr.

[D]Seine große, lange Flinte
[G]schießt auf dich den [D]Schrot,
[G]schießt auf dich den [D]Schrot,
[A7]dass dich färbt die [D]rote Tinte
[A7]und dann bist du [D]tot,
[A7]dass dich färbt die [D]rote Tinte
[A7]und dann bist du [D]tot.

[D]Liebes Füchslein, lass dir raten,
[G]sei doch nur kein [D]Dieb,
[G]sei doch nur kein [D]Dieb!
[A7]Nimm, du brauchst nicht [D]Gänsebraten,
[A7]mit der Maus vor[D]lieb,
[A7]nimm, du brauchst nicht [D]Gänsebraten,
[A7]mit der Maus vor[D]lieb.
`
  },

  {
    id: "schlaf-kindlein-schlaf",
    titel: "Schlaf, Kindlein, schlaf",
    kategorie: "kinder",
    tonart: "D",
    text: `
[D]Schlaf, [A7]Kindlein, [D]schlaf,
der Vater [A7]hüt't die [D]Schaf,
die [A7]Mutter schüttelt's [D]Bäumelein,
da [A7]fällt herab ein [D]Träumelein.
[A7]Schlaf, Kindlein, [D]schlaf!

[D]Schlaf, [A7]Kindlein, [D]schlaf,
am Himmel [A7]ziehn die [D]Schaf,
die [A7]Sternlein sind die [D]Lämmerlein,
der [A7]Mond, der ist das [D]Schäferlein.
[A7]Schlaf, Kindlein, [D]schlaf!

[D]Schlaf, [A7]Kindlein, [D]schlaf,
so schenk ich [A7]dir ein [D]Schaf
mit [A7]einer goldnen [D]Schelle fein,
das [A7]soll dein Spielge[D]selle sein.
[A7]Schlaf, Kindlein, [D]schlaf!
`
  },

  {
    id: "weisst-du-wie-viel-sternlein-stehen",
    titel: "Weißt du, wie viel Sternlein stehen",
    kategorie: "kinder",
    tonart: "D",
    text: `
[D]Weißt du, wie viel [A7]Sternlein [D]stehen
an dem [A7]blauen Himmels[D]zelt?
Weißt du, wie viel [A7]Wolken [D]gehen
weithin [A7]über alle [D]Welt?
Gott der [A7]Herr hat sie ge[D]zählet,
dass ihm [A7]auch nicht eines [D]fehlet
an der ganzen [A7]großen [D]Zahl,
an der [A7]ganzen großen [D]Zahl.

[D]Weißt du, wie viel [A7]Mücklein [D]spielen
in der [A7]heißen Sonnen[D]glut,
wie viel Fischlein [A7]auch sich [D]kühlen
in der [A7]hellen Wasser[D]flut?
Gott der [A7]Herr rief sie mit [D]Namen,
dass sie [A7]all ins Leben [D]kamen,
dass sie nun so [A7]fröhlich [D]sind,
dass sie [A7]nun so fröhlich [D]sind.

[D]Weißt du, wie viel [A7]Kinder [D]frühe
stehn aus [A7]ihren Bettlein [D]auf,
dass sie ohne [A7]Sorg und [D]Mühe
fröhlich [A7]sind im Tages[D]lauf?
Gott im [A7]Himmel hat an [D]allen
seine [A7]Lust, sein Wohlge[D]fallen,
kennt auch dich und [A7]hat dich [D]lieb,
kennt auch [A7]dich und hat dich [D]lieb.
`
  },

  {
    id: "bad-moon-rising",
    titel: "Bad Moon Rising",
    interpret: "Creedence Clearwater Revival",
    kategorie: "pop",
    tonart: "D",
    link: "https://tabs.ultimate-guitar.com/tab/creedence-clearwater-revival/bad-moon-rising-chords-15892",
    folge: `
Strophe:
D A G D

Refrain:
G D A G D
`
  },

  {
    id: "knockin-on-heavens-door",
    titel: "Knockin’ on Heaven’s Door",
    interpret: "Bob Dylan",
    kategorie: "pop",
    tonart: "G",
    link: "https://tabs.ultimate-guitar.com/tab/bob-dylan/knockin-on-heavens-door-chords-66587",
    folge: `
Strophe:
G D Am Am
G D C C

Refrain:
G D Am Am
G D C C
`
  },

  {
    id: "leaving-on-a-jet-plane",
    titel: "Leaving on a Jet Plane",
    interpret: "John Denver",
    kategorie: "pop",
    tonart: "G",
    link: "https://tabs.ultimate-guitar.com/tab/john-denver/leaving-on-a-jet-plane-chords-32979",
    folge: `
Strophe:
G C G C
G C D D

Refrain:
G C G C
G C D D
`
  },

  {
    id: "let-it-be",
    titel: "Let It Be",
    interpret: "The Beatles",
    kategorie: "pop",
    tonart: "C",
    link: "https://tabs.ultimate-guitar.com/tab/the-beatles/let-it-be-chords-60690",
    folge: `
Strophe:
C G Am F
C G F C

Refrain:
Am G F C
C G F C
`
  },

  {
    id: "stand-by-me",
    titel: "Stand by Me",
    interpret: "Ben E. King",
    kategorie: "pop",
    tonart: "G",
    hinweis: "Zum Mitspielen mit der Aufnahme: Kapodaster in den 2. Bund.",
    link: "https://tabs.ultimate-guitar.com/tab/ben-e-king/stand-by-me-chords-1724608",
    folge: `
Strophe:
G G Em Em
C D G G

Refrain:
G G Em Em
C D G G
`
  },

  {
    id: "take-me-home-country-roads",
    titel: "Take Me Home, Country Roads",
    interpret: "John Denver",
    kategorie: "pop",
    tonart: "G",
    hinweis: "Zum Mitspielen mit der Aufnahme: Kapodaster in den 2. Bund.",
    link: "https://tabs.ultimate-guitar.com/tab/john_denver/take_me_home_country_roads_chords_57606",
    folge: `
Strophe:
G Em D C G

Refrain:
G D Em C
G D C G

Zwischenteil:
Em D G G
C G D D
Em F C G
D D D7 D7
`
  },

  {
    id: "whats-up",
    titel: "What’s Up?",
    interpret: "4 Non Blondes",
    kategorie: "pop",
    tonart: "G",
    hinweis: "Zum Mitspielen mit der Aufnahme: Kapodaster in den 2. Bund.",
    link: "https://tabs.ultimate-guitar.com/tab/4-non-blondes/whats-up-chords-349210",
    folge: `
Strophe:
G Am C G

Refrain:
G Am C G
`
  },

  {
    id: "zombie",
    titel: "Zombie",
    interpret: "The Cranberries",
    kategorie: "pop",
    tonart: "Em",
    link: "https://tabs.ultimate-guitar.com/tab/the-cranberries/zombie-chords-844902",
    folge: `
Strophe:
Em C G D

Refrain:
Em C G D
`
  },

];
