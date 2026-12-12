# Purrtal Box - supplied story

Supplied by the user on 2026-09-20. The user subsequently requested an expanded poetic edition; the playable expanded dialogue is maintained in src/content/story.ts. The original text below is preserved verbatim. English dialogue is player-facing; Dutch commentary and image descriptions are authoring notes, not website copy. Tentative physical details remain proposals. PRODUCT.md and CODEX_BRIEF.md record the current implementation requirements.

Current character roles: Yuumi stole the box and made a mess of its library and Purrtals; she is not its owner. Zilean is its true protector and overseer. Yuumi admits the theft in the introduction, while Zilean's identity and role stay hidden until the vault's NFC scan. The playable final act acknowledges the theft when they meet.

Current Zilean tone: preserve his emotional reflection on time and shared moments, including the thought that hours can feel like minutes with the right person. This additional beat lives in `src/content/story.ts`; the original supplied dialogue below remains unchanged.

Current Yuumi mechanic (supersedes the original card/sleeve trail below): the player helps Yuumi tidy the upper layer's miniature books with covers, physically magnets, into their intended resting place. Player copy frames this as cleaning the library, not arranging magnets. The chapter opens with her reacting to the mess rather than repeating her introduction. Moving the books clears access to an NFC spot. Dialogue hints that a doorway waits beneath the mess, then describes the phone indirectly as a small glass window that wakes at a touch and asks the player to hold its back near the uncovered spot. Yuumi's waiting message preserves the puzzle instead of explicitly naming the phone or NFC tags. The NFC scan restores the portal and reveals one digit. Exact book count and positions remain open. The expanded playable chapter remains eleven scenes.

Current Lux physical design (supersedes the top-hole mechanism below): use the existing half-moon-shaped opening in the opposite side of the box, preserving the lid. A 5 cm-wide white paper strip across the normal visible floor will carry runes and symbols, including a moon at the Lux NFC location. With the box closed, the player looks through Morgana's viewing hole and moves the light entering the side opening toward the matching moon, then reopens the box and scans there. The light shape and alignment need a physical test before finalizing artwork. Do not add an explanatory dialogue hint for the shape match; the player should discover it. The original supplied story below is preserved.

Current chapter order (supersedes the free portal choice below): the introduction enters Yuumi's portal, restoring Yuumi unlocks Morgana, and restoring Morgana unlocks Lux. Completed chapters remain revisitable. Portal navigation and NFC writes both enforce the sequence.

Current Zilean mechanic (supersedes the original no-extra-puzzle note below): after his secret portal opens, Zilean asks how many Yuumis are in the physical box. The player enters the count before a single subtle clue: "There is still a side of this story you haven't seen." Later dialogue offers a quiet farewell without repeating directions toward the underside, hole, gate, or tool. Do not announce that an envelope has been found; the website cannot detect the physical discovery. This supersedes the repeated final hints in the original story below. The expected count is configurable and currently tentatively set to 34; the playable wording lives in `src/content/story.ts`.

Current lock design (supersedes the three-digit vault below): the physical lock has four digits. Yuumi gives the configurable first digit, 7, during the introduction before her portal. The other three digits remain rewards for Yuumi, Morgana, and Lux. The confirmed order is Opening, Yuumi, Morgana, Lux; retain the opening digit in collected digits after reveal and on refresh. This adds no puzzle, NFC tag, or Zilean digit. Configuration lives in src/content/vault.ts and the playable dialogue in src/content/story.ts. The original supplied story below is preserved.

---

Ja — deze versie vind ik veel sterker, omdat de drie hoofdstukken nu elk een **eigen fysieke wet** krijgen:

**Yuumi = chaos. Morgana = duisternis. Lux = licht.**
En pas als je letterlijk **licht en donker samenbrengt**, ontdek je Lux. Daarna opent de vault met drie cijfers en blijkt Zilean niet de verteller van het begin, maar de **verborgen vierde act**. Dat is veel leuker.

Ik zou het verhaal nu zo herschrijven.

## De opening — Yuumi heeft er een zooitje van gemaakt

Na het starten van de website zien we eerst een slapende wereld. Dan verschijnt Yuumi.

> **O-oh. You found me.**
>
> I may have opened a few Purrtals.
>
> And then a few more.
>
> And then I may have forgotten which one went where.
>
> There are pieces of the path everywhere now.
> And, apparently, pieces of me too.
>
> We should probably fix that.

**Beeld:** Yuumi komt half uit een blauw-gouden portal gevallen. Om haar heen zweven kaarten, boeken en meerdere kleine Yuumi-echo’s. Op de achtergrond lopen paden kriskras door elkaar.

Daarna verschijnen drie bestemmingen: Yuumi, Morgana en Lux.

> **Three paths are still connected to this box.**
>
> Mine is... messy.
> Morgana’s is hiding something.
> And Lux keeps insisting everything becomes obvious if you “just look at the light.”
>
> Pick one.

**Beeld:** drie gebieden in één brede fantasy-scène. Links chaotische blauw-gouden luchtwegen, midden een donkere paarse ruïne, rechts een helder landschap waar de toegang nog bijna volledig door wit licht wordt verborgen.

---

# Yuumi — The Wayward Path

Dit hoofdstuk mag vol chaos zitten. Yuumi reist letterlijk met de speler mee.

> **Welcome to my Purrtal!**
>
> It looked different before.
> Probably.
>
> There used to be one path.
> Now there are... lots.

**Beeld:** een zwevende bibliotheek vol bruggen die nergens logisch op aansluiten. Verschillende Yuumi’s zitten op planken, trappen en zwevende stukken landschap.

De fysieke puzzel gebruikt jouw vele Yuumi-kaarten en sleeves. De site hoeft niet te zeggen wat precies moet worden gedaan; het verhaal stuurt haar steeds richting het patroon in de chaos.

> **Don't try to fix everything.**
>
> Cats are very good at finding their way through things that make absolutely no sense.
>
> Find the Yuumis that seem to belong together.
> Then let them show you where they were trying to go.

**Beeld:** vijf of zes Yuumi-echo’s kijken allemaal verschillende kanten op, maar hun lichtsporen blijken samen één route te vormen.

Wanneer ze de fysieke puzzel oplost, leidt die naar de **Yuumi-NFC**.

Op de site stopt Yuumi dan:

> **Wait.**
>
> I know this place.
>
> The path ends somewhere in your world now.
>
> Find where my trail stops.
> And give it a little tap.

**Beeld:** Yuumi staat bij een portal waarvan de andere helft letterlijk buiten het beeld lijkt te liggen. Kleine pootjes lopen uit het scherm.

Na de NFC-tap:

> **THERE!**
>
> One Purrtal restored.
>
> And look! It remembered something.

**Beeld:** de chaos trekt ineens samen tot één helder blauw-gouden portal. Een cijfer verschijnt als een lichtsymbool.

> **Keep this one:**
> **[CIJFER 1]**

Dat is het eerste cijfer van de kluis.

---

# Morgana — The Veiled Path

Morgana’s wereld is het tegenovergestelde. Waar Yuumi overal zit, lijkt hier bijna niets aanwezig.

> **Yuumi:**
> Okay.
>
> This place is considerably less cheerful.

**Beeld:** Yuumi zweeft door een enorme donkere gotische gang. Paarse mist, veren, kaarsen en muren waar bijna geen einde aan lijkt te komen.

Dan verschijnt Morgana.

> **Morgana:**
> You have spent your journey searching for what can be seen.
>
> That will not help you here.

**Beeld:** Morgana staat half in schaduw. Achter haar verdwijnen de muren in zwart.

> **Morgana:**
> Darkness does not remove what is there.
>
> It removes what distracts you from it.

**Beeld:** de hele scène wordt steeds donkerder. Alleen randen, contouren en enkele paarse reflecties blijven over.

De fysieke puzzel leidt naar de **dubbele / flippende wand** van jouw doos.

> **Yuumi:**
> I think she wants us to look behind something.
>
> She could have just said that.

**Beeld:** Yuumi probeert langs een enorme stenen muur te gluren.

Wanneer de speler de wand opent, ontdekt ze het **kijkgat**.

En daar zou ik echt een mooi moment van maken.

De website zegt:

> **Morgana:**
> Do not open what was hidden.
>
> Look through it.

**Beeld:** Morgana staat voor een cirkelvormige opening. Daarachter is alleen totale duisternis.

De speler kijkt fysiek door het kijkgat.

Wat ze daar precies ziet, kunnen we later ontwerpen — misschien een symbool, positie of deel van Lux’ mechaniek.

Daarna wordt ze naar de verborgen Morgana-NFC geleid.

> **Something waits beyond the wall.**
>
> Touch what the darkness kept from you.

NFC-tap.

De site reageert direct:

> **The veil has broken.**

**Beeld:** de donkere muur scheurt open in violet licht. Kettingen vallen uiteen.

> **Morgana:**
> Remember what darkness revealed.
>
> **[CIJFER 2]**

Tweede cijfer.

---

# Lux — The Luminous Path

Hier wordt het echt interessant, want Morgana en Lux gaan nu **fysiek samenwerken**.

Lux’ hoofdstuk begint juist extreem helder.

> **Yuumi:**
> Oh good.
>
> Now I can't see anything for an entirely different reason.

**Beeld:** bijna wit scherm dat langzaam verandert in een gouden lichttempel. Yuumi houdt een pootje voor haar ogen.

Lux verschijnt.

> **Lux:**
> You've learned to search the dark.
>
> Now stop searching.

**Beeld:** Lux staat midden in een enorme lichtstraal. Overal prisma’s en reflecties.

> **Lux:**
> Light does not hide answers.
>
> It draws a path to them.

**Beeld:** verschillende lichtbundels vallen door gaten en ramen, maar lijken nergens specifiek heen te wijzen.

Dan geef je de belangrijke aanwijzing:

> **Lux:**
> One ray is already inside your world.
>
> You only need to let it fall.

**Beeld:** een straal schijnt van boven naar beneden door een klein rond gat.

Dit verwijst naar het **gat boven in jouw doos**.

Maar alleen licht schijnen is nog niet voldoende.

Yuumi:

> **Wait...**
>
> Morgana showed us how to see without light.
>
> Lux wants us to see with it.
>
> What happens if we use both?

**Beeld:** Yuumi tussen twee zwevende symbolen: Morgana’s donkere maan links en Lux’ gouden zon rechts. De twee schuiven langzaam over elkaar.

Nu moet de speler dus fysiek begrijpen:

**doos sluiten + licht door het bovengat + Morgana’s kijkgat gebruiken.**

Dat vind ik echt een heel sterk moment.

De site:

> **Lux:**
> Darkness gives the light somewhere to land.
>
> Close the world.
> Let one ray inside.
>
> Then look through the place Morgana left behind.

**Beeld:** doorsnedeachtige fantasy-scène van een donkere kamer waarin één smalle lichtbundel door het plafond valt.

Dus ze sluit de doos.

Licht komt door het gat bovenin.

Ze kijkt door het kijkgat achter de verborgen wand.

En daardoor ziet ze binnen in de doos bijvoorbeeld:

* een oplichtend pootsymbool;
* een X;
* een cirkel;
* of letterlijk de plek waar de Lux-NFC verborgen zit.

Daar zou ik fysiek een klein gouden **🐾** zetten.

Ze opent de doos weer en tapt precies daar.

NFC → website.

> **Lux:**
> There.
>
> It was never hidden.
>
> You simply needed the right light to see it.

**Beeld:** het hele gebied explodeert zacht in gouden prisma’s.

> **[CIJFER 3]**

Derde cijfer.

---

# De drie cijfers openen nu de Vault

Hier verandert de website.

De drie portals staan hersteld en sturen hun energie naar een groot gesloten symbool.

> **Yuumi:**
> That's all three!
>
> Which means...
>
> ...we're done?

Kleine pauze.

> **Yuumi:**
>
> We're not done, are we?

**Beeld:** Yuumi kijkt naar een grote gesloten deur. Daarop verschijnen drie cijferhouders.

Daarna:

> **Three paths.**
> **Three numbers.**
> **One lock.**

**[YUUMI] — [MORGANA] — [LUX]**

De speler gebruikt die drie cijfers op het **echte fysieke slot van de Riftbound Vault**.

Dit vind ik ook beter dan vier cijfers. Het is veel cleaner: ieder hoofdportaal levert exact één cijfer.

---

# De Vault gaat open — en daar zit Zilean

Dit is de twist.

In de vault:

* de cadeaukaarten;
* Zilean-kaart/toploader;
* Zilean heeft het poot/telefoon-symbool;
* eventueel ook het stokje/pennetje dat later nodig is voor de bodem.

Dat betekent dat Zilean pas zichtbaar wordt nadat ze denkt dat ze klaar is.

Dat is veel sterker.

Ze tapt Zilean.

Op de laptop gebeurt iets compleet onverwachts.

Alle drie portals stoppen even.

Tijd bevriest.

> **...**

**Beeld:** alles staat stil. Zelfs Yuumi hangt midden in de lucht. Kleine tijdfragmenten verschijnen.

Dan:

> **A fourth Purrtal has been detected.**

**Beeld:** midden tussen de drie portals verschijnt langzaam een antiek gouden klokportaal.

Zilean verschijnt.

> **Zilean:**
> Ah.
>
> Finally.

**Beeld:** Zilean staat rustig midden in zwevende klokringen. Yuumi is nog steeds bevroren naast hem.

Dan mag je een grap maken:

> **Zilean:**
> I leave one box unattended for a moment...

Yuumi begint weer te bewegen.

> **Yuumi:**
> In my defense, the portals were already there.

> **Zilean:**
> They were not.

Dat vind ik precies het soort klein character-moment dat het verhaal leuk maakt.

---

# Zilean — The Last Purrtal

Zilean levert **geen cijfer meer**.

Zijn hoofdstuk is de overgang van spel naar persoonlijke boodschap.

> **Zilean:**
> The vault was never the end of this journey.
>
> It was merely the moment you needed to reach.

**Beeld:** achter Zilean zie je de drie eerdere werelden als kleine zwevende herinneringen.

> **Zilean:**
> There is one thing in this box that no Purrtal can deliver.
>
> No puzzle can solve it.
>
> No timeline can replace it.

Yuumi kijkt naar hem.

> **Yuumi:**
> Oh.
>
> That thing.

Zilean:

> **You already have what you need to find it.**

Hier komt het object uit de kluis — bijvoorbeeld het stokje.

Daarna geef je een hint naar jouw externe push-gate / false bottom.

Maar niet letterlijk:

> **Zilean:**
> The journey began when you looked inside.
>
> The final path begins when you look at the box from somewhere else.

**Beeld:** de box wordt in fantasyvorm als zwevende kubus getoond, langzaam draaiend. Voor het eerst zie je de onderkant.

Volgende klik:

> **Yuumi:**
> We've looked above things.
> Behind things.
> Through things.
>
> There's really only one direction left.

**Beeld:** Yuumi kijkt nadrukkelijk naar beneden.

En dan misschien nog één zin:

> **Zilean:**
> Not every gate is made to be walked through.

Dat verwijst prachtig naar jouw **uitgesneden gate onder de box die je naar binnen kunt duwen**.

De speler gebruikt het pennetje/stokje.

Duwt door de gate.

False floor komt omhoog.

---

# En daar stopt de website

Dit vind ik belangrijk.

Geen digitale brief.

Geen extra puzzel.

Als ze de bodem opent, ligt daar jouw echte persoonlijke kaart.

De website toont alleen:

> **Yuumi:**
> I think this part is yours.

**Beeld:** Yuumi zit rustig naast een gesloten envelop. Geen portals meer, geen chaos.

En na klik:

> **No more Purrtals.**
> **No more puzzles.**
>
> **Just open it.**

**Beeld:** warme sterrenhemel, de vier personages heel klein op afstand. Yuumi vooraan, Morgana in violet, Lux in goud, Zilean in kloklicht.

Dat is het einde.

---

En daardoor krijgen je fysieke mechanismen nu ook echt een logische rol:

* **Yuumi:** de zichtbare chaos van kaarten.
* **Morgana:** de dubbele wand en het kijkgat.
* **Lux:** het gat bovenin + lichtstraal + doos dicht + kijken door Morgana's gat.
* **Vault:** fysieke beloning na drie cijfers.
* **Zilean:** geheime vierde portal die pas in de vault verschijnt.
* **Gate onder de box:** allerlaatste route.
* **False bottom:** persoonlijke brief.

Vooral **Morgana → Lux** vind ik nu een van de beste onderdelen: Morgana laat je het kijkgat ontdekken, maar je begrijpt pas tijdens Lux waarom dat gat écht bestaat. Dat is precies zo'n mechaniek waarbij een eerdere ontdekking later opeens een tweede betekenis krijgt.
