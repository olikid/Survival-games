# Survival Games — The Fallen Valley
**Projektbibel / handover.** Uppdaterad 2026-12-21. Aktuell utvecklingsversion: ALPHA 0.4.31 (Living Regions). Senaste godkända combat-baslinje: ALPHA 0.4.19 (Wider Sweep); 0.4.25 godkänd av Markus; han vill nu mot en levande, djup 2,5D fantasyvärld och godkände vår originalkonceptbild och asset-pack. Läs även aktuell kod och versionsfil: dokumentationen beskriver avsikt och verifierat nuläge, men kodens beteende är källan till sanningen.

## 1. Vision och arbetsregler
- Markus och ChatGPT bygger ett eget, färgstarkt fantasyinspirerat top-down survivalspel för mobil och dator. Inspiration: känslan av klassiska Minecraft Survival Games / Hunger Games, inte en kopia av spelets specifika karta eller tillgångar.
- Tolv spelare ska till slut starta i en cirkel kring ett monument med loot i mitten. Risk/reward: rusa in, eller fly ut och leta kistor med bättre loot. Sista överlevande vinner.
- Första handgjorda kartan heter **The Fallen Valley**. Fler kartor långt senare. Prioritera spelkänsla framför att bygga onlinefunktioner för tidigt.
- Stanna inom ALPHA 0.4.X tills Markus gemensamt godkänner ett större versionssteg. Ändra inte godkända funktioner utan anledning; gör små testbara iterationer, låt Markus prova på sin telefon/dator och återkoppla. Uppdatera projektbibeln vid varje större funktion eller ändrat design-/balansbeslut.
- Design: klassisk spelnostalgi möter färgstark arkadfantasy; tydlig kontrast, djup och levande miljö, inte urvattnat grått eller överdrivet neon/skrikigt. Originalgrafik. Kompakta menyer med materialkänsla, inga dekorativa siffror eller onödiga symboler. Inga antal kvarvarande kistor. Hellre snabba funktionella klick än omfattande modaltexter.
- Mobil är viktigt: porträtt fungerar bäst i nuvarande test; landskap ska också vara användbart. Bevara säkra skärmkanter och installerbar webapp. Markus gillar joystick, detaljerad karaktär/loot och snabb kistöppning.

## 2. Repo, publicering och rutin för ny chatt
- Repo: [olikid/Survival-games](https://github.com/olikid/Survival-games), default branch `main`.
- Spel: [GitHub Pages](https://olikid.github.io/Survival-games/).
- `world-art.js`: ny separat miljörenderer med sprites, terräng, djup, partiklar och vatten. `valley-atlas.webp` (12 sprites) och `valley-terrain.webp` (4 material) är optimerade runtime-assets. Högupplöst art-pack och godkänd moodbild sparas i `art/`.
- `index.html`: huvudmeny, spelbehållare, HUD, inventory, kontroller, Phaser CDN (3.90.0) och scripts. `style.css`: responsiv layout och UI. `game.js`: spelmotor, kartgrafik, tillstånd, fysik, procedural art och gameplay. `version.json`: versionsendpoint. `update.js`: CHECK FOR UPDATES, läser version.json med cache-buster och laddar index.html med refresh-query vid ny version. Manifest och appikon gör webappen installerbar.
- Ingen egen nätverksserver eller byggpipeline krävs för aktuell statisk prototyp. Phaser laddas från jsDelivr.
- Vid ny chatt: läs PROJECT_BIBLE.md, version.json, game.js, index.html, style.css, update.js och senaste relevanta commits direkt från GitHub. Begär hjälp om repot inte nås; påstå aldrig att full kod finns i minnet. Sammanfatta senaste godkända läge, teststatus och nästa steg innan större ändringar.
- Spara ändringar till samma repo. Uppdatera versionsetikett i index.html, query-version (`?v=0431` för 0.4.31) på CSS/game.js/update.js och version.json. Ändra version.json sist om separata commits används. Kontrollera återläst filinnehåll. GitHub Pages kan behöva någon minut; CHECK FOR UPDATES ska fungera.
- Testa syntax och spelsystem, rendera visuella tillgångar där möjligt. Redovisa uttryckligen skillnaden mellan logiktester, faktisk webbläsare/iPhone-test och publicering. Markus desktop- och mobiltester är en viktig acceptanskontroll.
- **Senast godkända funktion:** 0.4.14 combat upplevdes som "svinbra", men användaren begärde 30% kortare cooldown. 0.4.16 testades av Markus på iPhone: striden kändes långsam samtidigt som HP sjönk för fort, figurer och HUD smälte ihop. 0.4.17 godkändes av Markus ("sjukt mycket bättre"), nästa önskemål var tydligare/större svärd i handen.

## 3. Karta och rörelse (aktuellt)
- En 1 800 × 1 800 world-unit arena med monument kring (900,900), sten/stentrappor, vägar, hus, flod och broar, pelare, träd, högt gräs, kistor, animerad eld, glöd och fanor. Kamerazoom 0,86; kameran centreras på spelarens faktiska position varje postupdate, utan kamerans begränsning vid kanterna. Fysikgränsen för kartan finns kvar. Kamera utanför kartan visar mörkgrön bakgrund. Nuvarande soloprototyp börjar vid (900,1053).
- Monumentets kant: upp endast via trapporna; man får lämna/hoppa ned utanför trappor. Pilar och övriga hinder ska ha logisk kollisionsyta; framför/bakom-djup och delvis transparens vid överlapp. Buskar/högt gräs är avsedda att ge skydd; nuvarande visuella prototyp sänker spelarens alpha och visar HIDDEN. AI:n i 0.4.16 respekterar HIDDEN och solida hinder vid detektion (kan avslöja spelaren på mycket nära håll). Multiplayer-synk återstår.
- Mobil: genomskinlig flytande joystick, håll SPRINT för att springa. Desktop: piltangenter, Shift för sprint, mellanslag attack, mus för kistor/loot och knappar. Riktning avgörs av faktiskt förflyttning med diagonal hysteres; behåll riktningen när man står still.
- Karaktären är en illustrerad äventyrare med blå klädsel och blå mantel (rival röd), ljus silhuettkontur (inte en rektangel); framifrån åt söder, bakifrån åt norr, sidoprofil åt öst/väst. Nio bilder per riktning inkl. vila, åtta stegposer; separata sprintposer, kropps-/huvudgung, ledade armar och ben, svärd följer handen. Rustning och vapen är integrerade i grafiken, inte fria sprites som släpar. Fötter och skugga är förankrade. Oförändrad fysisk hitbox även när visuell storlek förändras.

## 4. Loot och inventory — godkänt
- 23 kistor i aktuell karta (8 centrala och 15 yttre). 1–3 föremål per kista; item-kind väljs likformigt ur Sword, Helmet, Chestplate, Healing Potion, Stamina Potion. Material vid utrustningsroll:
  - Centern: 85% trä/läder, 14% järn, 1% guld.
  - Yttre kistor: 65% trä/läder, 28% järn, 7% guld.
  - Dessa procent är materialfördelning för utrustning, inte generell sannolikhet för alla lootobjekt. Potions har ingen materialnivå.
- Kistor har delat innehåll i spelmodellen: tömda föremål försvinner, kvarlämnat innehåll finns kvar. Nuvarande singleplayer; nätverkssynk och atomär serverpickup behövs först i onlineversionen.
- 6 platser i ryggsäcken + tre utrustningsplatser (svärd, hjälm, chestplate). Potions av samma slag staplas och visar tydlig kvantitet (ingen maxstack i nuvarande kod).
- Automatiskt utrustas bara bättre nivå än den man bär, eller en tom slot. Den gamla läggs i väskan om plats; annars nekas pickup för att inte radera loot. Sämre/lika nivå hamnar i väskan. Manuellt klick i väskan kan byta vapen/rustning även till sämre. Klick på utrustad del kan lägga den i ryggsäcken om plats. TAKE ALL försöker ta varje föremål; överblivet innehåll stannar i kistan.
- DROP ITEM är ett läge: tryck sedan på föremål i väska eller utrustning för drop. Föremål ligger kvar på marken, har egen tydlig ikon, svävning/gnistrande ring, och samma skick/kvantitet vid upplockning. En pickup kräver att spelaren är nära; andra spelare ska senare kunna plocka upp det.
- Kistmeny: mörkt trä, mässingsram, insänkta slots. Backpack: läder, sömmar, materialkänsla. Menyerna kompakt nere till höger. Snabb öppning, item art med metallglans/läder, inte generiska emojis. Den uppåtpil som tidigare visade uppgradering är borttagen på Markus begäran; automatisk uppgradering finns kvar.

## 5. Spelregler (aktuella värden)
### HP och stamina
| Regel | Värde |
|---|---:|
| Max HP / stamina | 100 / 100 |
| Normal hastighet | 172 world units/s |
| Sprint | 224 world units/s (+30%) |
| Sprintförbrukning | 12 stamina/s vid faktisk rörelse, netto 9 med passiv regen |
| Vila innan stamina börjar återhämta sig | Endast vid 0 stamina: 5 sekunder helt stilla och utan attack |
| Återhämtning | Passivt 3 stamina/s när inte låst av utmattning, även vid rörelse/strid |
| Healing/Stamina Potion | upp till +25, aldrig över 100 |
| Snabbknapp healing | HP ≤20, har potion, lever |
| Snabbknapp stamina | stamina ≤15, har potion |

En potion förbrukas per klick, stack minskar korrekt, ingen potion slösas vid full mätare. HP återhämtas inte automatiskt. Vid tom stamina går spelaren i vanlig gång och natural regen låses tills fem obrutna sekunder utan rörelse/attack. Stamina-potion låser upp direkt. HUD visar REST med antal kvarvarande sekunder. HP röd och stamina blå; kompakt högkontrast-HUD strax ovanför joystick på vänster sida. BAG ovanför ATTACK/SPRINT på höger sida; snabbpotions ovan bag. Kvar/kills högst upp. Från 0.4.16 visar HUD riktiga värden för spelare kvar och kills i matchen (från 0.4.21 fyra deltagare: spelaren + tre rivaler). Träningsdockan räknas inte som spelare/kill. Tolvspelarmatch är fortfarande planerad.

### Combat
| Vapen | Skada | Räckvidd | Stamina/slag |
|---|---:|---:|---:|
| Nävar | 5 | 0,7 m | 4 |
| Träsvärd | 15 | 1 m | 6 |
| Järnsvärd | 20 | 1,5 m | 6 |
| Guldsvärd | 25 | 2 m | 6 |

- 1 spelmeter = 30 world units. Räckvidd mäts mot målets kropp (centrumavstånd minus målets radie). Slag har en kon ±65° (130° totalt) i faktisk rörelseriktning (inklusive diagonaler) och väljer närmaste giltiga mål. Linjesegment mot solida kollisionsrutor ska blockera träff. Slag bakom spelaren ska inte träffa. Miss kostar stamina.
- Normal cooldown 364 ms; otillräcklig stamina 805 ms (0.4.15, tidigare 520/1150 ms). Slag går fortfarande att göra utan stamina, med samma skada men längre cooldown. Attackanimation 265 ms, träffpunkt 95 ms, 115 ms inputbuffert för sent tryck innan cooldown slutar, ingen dubbelträff från samma svingslag. Rörelse 90% av gånghastighet under attack, sprint avstängd under slag. Visuell vapen-/armsving och konformad slash-effekt. Attackknapp har aktuell vapenikon och cooldownmätare, Space på dator.
- Övningsdocka: (900,650), norr om monumentet (flyttad för att inte konkurrera visuellt med rivalen), 100 HP, visar skadesiffra och återställs efter 1,75 s. Ger ingen kill. Detta är testfunktion, inte färdig spelare/AI.

### Rustning
| Material | Hållbarhet per del | Hjälm skydd | Chestplate skydd |
|---|---:|---:|---:|
| Läder | 100 | 5% | 10% |
| Järn | 175 | 10% | 20% |
| Guld | 250 | 15% | 30% |

Procentskydd summeras (max 45%). Båda utrustade rustningsdelarna förlorar lika mycket hållbarhet som rå inkommande skada, innan skyddsreduktion. Skyddet gäller även slaget som gör att delen går sönder. Trasig del tas bort; bästa reservdel av samma typ i ryggsäcken utrustas automatiskt (högre kvalitet först, därefter hållbarhet). Behåll hållbarhet vid förflyttning mellan bag/equip/drop. Visuell tillståndsbar grön/gul/röd + aktuellt/max. Svärd har inte hållbarhet. Från 0.4.16 kan en rival ge och ta verklig skada med samma rustningsslitage. Inkommande skada och slitage är logiktestade; spelkänsla på Markus dator/iPhone återstår.

## 6. Tekniska landmärken och regressionsrisker
- `Object.assign(this,lootMethods,survivalMethods,combatMethods,rivalMethods)` i Phaser-scenen create: nödvändigt eftersom Phaser inte alltid behåller fria metoder i scene-objektet. När nya scene-helpers läggs till, initiera dem uttryckligen; tidigare 0.4.0–0.4.1 gick kartan sönder p.g.a. detta.
- `survivalRules`, `combatRules`, `armorLimits`, `attackSpec`, `isAttackTarget`, `crossesBox`: centrala balans-/datastrukturer. `wearArmor`, `spendStamina`, `takeDamage`, `usePotion` delar spelregler för framtida AI.
- `makeItemArt`, `makeHeroArt`, `makeDirectionalHeroArt` genererar Canvas-baserade originalikoner och kombinerade sprites. Cache begränsas till 135 nycklar. Från 0.4.16 delar spelaren och rivalen texturer via setHeroTexture; eviktering skyddar båda aktiva sprites. Från 0.4.21 skyddar eviktering samtliga aktiva rival-sprites och player-spriten; cachegränsen är fortfarande 135. Nyckeln innehåller utrustning, riktning, frame, sprint och attackpose. Bevara visuell storlek/center och kollisionsbody. Testa texturkanter för alla animationer.
- `drawGear` och `updateCombat` körs i postupdate. Rörelse baseras på faktisk förflyttning och delta, inte bara input. Phaser Arcade Physics för kropp och hinder, game.js är delvis kompakt/minifierad. Refaktorera försiktigt, isolera gärna nya system.
- Spelstart, bag/chest, manuell och auto equip, TAKE ALL, drop/pickup, potion och snabbknapp, 5 s vila, sprint vid 0 stamina, fyra riktningar, attack/hit/cooldown och restart/menu är regressionschecklista.
- Nuvarande lokala logik-/renderingstester har verifierat material och rustningslogik, 64 utrustningskombinationer, riktningar/animationsrutor, clipping, stamina, potions, svärdsräckvidd/cooldown/dockreset. Testskript i tidigare utvecklingsmiljö är inte automatiskt del av repot; vid fortsatt arbete återskapa eller spara dem. Ingen garanti om full end-to-end mobiltest utan Markus.

## 7. Versionshistorik (grupperade GitHub-commits)
| Version | Innehåll |
|---|---|
| 0.1.0–0.1.1 | Grund, design, huvudmeny, första Phaser-prototyp |
| 0.2.0–0.2.1 | Explorable Valley, rörelse/landskap |
| 0.2.2–0.2.5 | Edge-to-edge/rotation, installerbar webapp, versionsendpoint och CHECK FOR UPDATES |
| 0.3.0–0.3.2 | Arena, högt gräs, monument, eld/fanor, stenrelief/atmosfär |
| 0.3.3–0.3.4 | Trappregel, en väg ut från monumentet, pelare/ocklusion, djup |
| 0.4.0–0.4.1 | Loot, backpack och sceninit-buggfix |
| 0.4.2–0.4.3 | Illustrerat loot, bag count, slots, stackar, lootåtgärder |
| 0.4.4 | Balanserad tidig loot, bra gear svårare att hitta |
| 0.4.5–0.4.6 | Snabb utrustning och drops, känsla och synlig gear |
| 0.4.7 | Smart auto-equip, sex slots, stackmärkning, läderväska |
| 0.4.8 | Durability, fantasykista och illustrerade ikoner/markloot |
| 0.4.9 | Ny karaktär, kompaktare menyer, bort med uppgraderingspil |
| 0.4.10–0.4.11 | Gångcykel, menyer längre ned, kropp/huvudrörelse |
| 0.4.12 | Fyrvägs riktad grafik, godkänd av Markus |
| 0.4.13 | HP, stamina, sprint, potions/snabbknappar; testad av Markus på dator |
| 0.4.14 | Riktningsstrid, vapenräckvidd, stamina/cooldown, attackanimationer och dummy |
| 0.4.15 | Cooldown −30% på Markus begäran |
| 0.4.16 | First Blood: en aktiv rival, gemensamma aktörsregler, nederlag, loot vid död, spelare kvar och kills |
| 0.4.17 | Combat Feel: rappare kontroll, längre AI-attackintervall, telegraph, träff-feedback, separata färger och ny HUD |
| 0.4.18 | Bigger Blades: större handhållna svärd, materialberoende bladstorlek, oförändrad combat-balans |
| 0.4.19 | Wider Sweep: träffkon 100° → 130°, visuell svepeffekt och AI-varning följer samma vinkel |
| 0.4.20 | Loot Race: rival startar tom, delar loot, A*-navigering, taktiskt sök/flykt/vila |
| 0.4.21 | Four Fighters: tre oberoende rivaler, AI slåss mot AI, lägre attackstamina, synlig AI-stamina |
| 0.4.22 | Endurance & Navigation: ständig långsam staminaåterhämtning, 5 s utmattningslås vid noll, stabilare kantnavigering |
| 0.4.23 | Spawn & Visibility: låst spelarkamera, egna overhead-mätare, tree-clearance/bypass, synkroniserad start och tidiga lootstrategier |
| 0.4.24 | Clean Restart & Anti-Ghosting: matchavgränsad multitouch, säker teardown, ny nedräkningsklocka, UI-reset |
| 0.4.25 | Free Movement & Quick Potions: glesare mittloot/pelare, fotbaserade hitboxar, samtidiga potiontryck och rörelse |
| 0.4.26 | The World Reborn I: originalmålade miljösprites, material, djup/skuggor, levande eld, vegetation, animerat flödesvatten |

## 8. First Blood — 0.4.16 (historik; 0.4.17 justerar balansen)
- En aktiv testmotståndare **RIVAL** med 100 HP/stamina, fast startutrustning (träsvärd, läderhjälm, läder-chestplate och en healing-potion) vid (900,1275), söder om dockan. Detta är inte en full matchstart; boten har fast testloadout för att kunna prova riktiga strider.
- Vision inom 195 world units och fri sikt via statiska kollisionsrutor. HIDDEN förhindrar vanlig detektion utom inom 47 units. Boten kommer ihåg senast sedda position i 1,35 s. Lokal kollisionsmedveten styrning och samma trappregel, inte full global pathfinding.
- Samma vapen, HP, stamina, sprintförbrukning, återhämtning, rustningsslitage och potionvärden som spelaren. Boten reagerar 165 ms långsammare än minsta tillåtna attackintervall, och använder healing vid låg HP om den har kvar potion. Den använder inte loot från kistor ännu.
- Tydlig röd fotmarkering, namn och röd HP-mätare i närheten. Återanvänder fyrvägsgrafiken och svärdsanimationerna, ingen fri svärdssprite.
- Boten kan dö, överlevande gear/potions droppas med kvarvarande skick och samma pickup-system, killcounter ökar, spelare kvar minskar. Träningsdockan kvarstår separat. Spelaren kan dö och får DEFEATED med PLAY AGAIN / BACK TO MENU. När boten dör stannar kartan öppen så spelaren kan plocka upp loot; komplett vinst/spectator-flow är inte färdigt.
- Gemensamma helpers: armorDamage, tickActorStamina, actorPotion, setHeroTexture. Logiktest: detektion/hiding, sprintkostnad, reaktion/cooldown, riktad träff, inkommande skada, rustning, potion, död/loot/counters. Ingen verifierad hel mobil- eller webbläsarmatch ännu.

## 9. Combat Feel — 0.4.17
- Markus vill att kampen ska kännas tydlig, snabb och dramatisk, utan att förlora HP så snabbt att det blir förvirrande. Layout i porträtt: kvar/kills uppe i mitten, mindre HP/stamina nere till vänster precis ovan joystick, BAG nere till höger ovan ATTACK/SPRINT, emergency potions ovan BAG. Samma kompakta fantasy-menyer, safe-area och layout i landskap.
- Player walk 172, sprint 224 world units/s. Attackanimation 265 ms, träff 95 ms, rörelse 90% vid attack; cooldown oförändrad 364/805 ms. Faktisk diagonal aim, sent attacktryck buffras upp till 115 ms. Kamera 0,86 zoom, följer lite snabbare.
- Rivalen flyttad till (900,1390), övningsdocka (900,650). Rivalens attack har 310 ms uppladdning (synlig röd riktningskon), 520 ms total animation, cooldown 1 100 ms / 1 500 ms vid otillräcklig stamina och första reaktion 220 ms. Rival har 90% av spelarens gång/sprintfart; försöker backa vid mindre än 29 units avstånd. Skada, skydd, hållbarhet, hälsa och potionvärden är oförändrade. Boten har fortfarande fast startgear och lokal navigering.
- Skilda identitetsfärger: spelaren genomgående blå mantel/ljusblå fotring, rivalen röd mantel/kläder och röd fotring; armor har samma materialfärger. Roll ingår i art-cache-nyckeln, även vid lika gear. Y-sorterad figurgrafik. Namn/HP på motståndaren mer kontrast; dockan separerad. Ljusstark slash, sparkar av ljus vid faktisk träff, större skadesiffror placerade åt sidorna, lätt kameraskakning, kort recoil med befintliga fysiska kollisionsytor, träffblink, röda skärmkanter när spelaren träffas/låg HP samt varierat träffljud. Reduced-motion tar bort kameraskak och vignettanimation.
- Logiktest: riktning inkl. diagonaler, buffrad attack, uppdaterade cooldowns/reaction/telegraph, oförändrad skada/rustning/stamina/loot, rivalens död och räknare. Full mobiltest återstår; Markus feedback styr finjustering innan vi skalar till fler motståndare.

## 10. Bigger Blades — 0.4.18
- Markus godkände 0.4.17 och önskade att svärden syns mycket tydligare i handen. Ny gemensam Canvas-rendering via drawHeldSword: trä/järn/guld har breda blad (44/55/66 lokala art-pixlar plus fäste), utåtvinklad silhuett, materialglans, ordentligt parerstång/grepp och synlig hand. Spelaren och rivalen använder samma art med separata identitetsfärger.
- Större transparent marginal för beväpnad sprite (184 vid vila/gång/sprint, 240 vid attack); obeväpnad sprite behåller storlek 136/176. setHeroTexture skalar kompensatoriskt så kroppens verkliga bildstorlek, position, fötter, fysikhitbox, kamerazoom och spelbalans är oförändrade. Inget separat vapenobjekt. Skada/räckvidd/stamina/cooldown oförändrade.
- Alla tre material visualiserade i fram-, bak- och sidovy; väst speglar öst. Testat 1 152 attack- och 1 536 sprintkombinationer samt 378 rollkombinationer utan avklippta sprites/blad. Fullt mobiltest återstår.

## 11. Wider Sweep — 0.4.19
- Markus önskade något bredare skadeområde utan att kunna träffa runt hela kroppen. Gemensam attackkon breddad från ±50° till ±65° (100° → 130° totalt) för både spelare och rival, svärd och nävar. Svepeffekten och AI:ns tydliga röda varningsområde följer den nya vinkeln. Slag bakom eller rakt åt sidan ger fortfarande ingen skada.
- Räckvidd, skada, träffpunkt, stamina, cooldown och val av närmaste giltiga mål är oförändrade. Ingen ny områdesskada på flera fiender och ingen träff genom väggar. Logiktest: ny träffyta vid ±60°, miss vid ±66°, rakt åt sidan och bakåt samt oförändrad räckvidd.

## 12. Loot Race — 0.4.20
- Markus godkände 0.4.19 ("Perfekt") och vill gå vidare, finslipning senare. Rivalen startar nu på monumentets motsatta startplatta (900,747) med tom väska, utan rustning/svärd/potions. Spelaren startar som tidigare (900,1053).
- AI går till kistor utifrån fysisk närhet, ej deras okända loot. Öppning/loot tar 360 ms, därefter 260 ms mellan items. Använder spelarens faktiska loot/store/rank/canStore-regler, sex slots, stackar, smart auto-equip och gear med bevarad durability. Prioriterar saknat svärd, bättre gear, upp till tre potions per typ; reservrustning vid skadad utrustning. Lämnar onödigt loot kvar. Kistor ritas öppna/tomma korrekt och spelarens öppna chest-panel uppdateras även om AI tar föremål. Närliggande användbara markdrops kan också plockas upp efter drop-animationen. Rivalens död droppar den riktiga insamlade utrustningen.
- A* på 24-unit rutnät, statiska kollisionsboxar med marginal, riktade trappkanter, återanvändbara kanter och kollisionsmedveten väg nära kista. Stannar inom 55 units med fri sikt till kistan, använder inte genom-vägg-pickup; ruttcache och omplanering vid rörligt mål/hinder, lokala escape-steg. Patrullerar när inga tillgängliga kistor finns, pausar efter låg stamina utanför strid för att kunna återhämta sig. När beväpnad jagar den synlig eller nyligen sedd spelare; obeväpnad prioriterar loot eller flyr beväpnad motståndare, kan slåss nära. Flyr även vid mycket låg HP utan healing; använder stamina-potion enligt spelarens tröskel.
- Fortfarande en ensam rival i samma testmatch; full 12-spelarmatch, nedräkning och vinstflöde är nästa större etapp. Ingen online ännu. Skada, cooldown, lootprocent och HUD är oförändrade.
- Test: 32 rutter runt monumentets faktiska fasta hinder, flodpassage, riktade trappkanter, simulerad rörelse fram till tre pickups, delade kistor, auto-equip/upgrades, markdrop och aktiv chest-panel, tidigare combat/stamina/durability/regressionstest. Ingen full webbläsar-/iPhone-match verifierad; eventuell pathfinding och loottempo finjusteras med Markus.

## 13. Four Fighters — 0.4.21
- Markus testade 0.4.20 och tyckte strid tog stamina för snabbt, undrade om AI också förbrukar stamina och noterade att det bara fanns en AI. Vi minskar attackkostnad istället för att ändra femsekundersvilan: svärd 10 → 6, nävar 6 → 4, övriga stamina-regler oförändrade. Både spelare och AI använder samma attackSpec/spendStamina, sprintDrain/restDelay/restRate och potionvärde. AI:s långsammare attackintervall gör naturligt att attackstamina minskar långsammare per sekund. Varje rival visar nu en tunn blå riktig staminamätare under sin röda HP-bar.
- Fyra deltagare: spelaren på södra plattan plus tre rivaler på norra/östra/västra plattorna. Alla startar utan gear och har egna tillstånd, inventory, lootmål, stamina, path/visited/cache-state och HP. Samma delade kistor/drops och gemensam statisk A*-nav; separata rutter. Pairwise Arcade-collider för bot/bot och player/bot. Alla gear-sprites skyddas vid texture-eviction. AI har riktiga motståndare: spelare och andra levande rivaler, fri sikt/hidden/avstånd styr val och närmaste valid träff. AI-botfight ger inte automatisk spelarkill, dödsloot består av den verkliga utrustningen. Avlägsna botfighter skakar inte spelarens kamera och ger inte distansljud.
- 4 LEFT initialt, endast egen kill ökar spelarens kill counter. Sista överlevande anges med LAST SURVIVOR; spelaren får fortsätta utforska/loota. Vid spelardöd fryses alla, full vinst-/spectatorvy och tolvstart/nedräkning återstår.
- Logiktest: tre riktiga botspawn/colliders, AI väljer annan AI, träff vid rätt tid, stamina från 100 till 94, exhausted cooldown 1500 ms vid 2 stamina, riktig skada och död bot/bot utan spelarkill, spelarkill räknas, defeat fryser samtliga. Tidigare navigation/loot, armor/stamina/combat-regressionstester gröna. Full faktisk mobilmatch med fyra deltagare återstår.

## 14. Endurance & Navigation — 0.4.22
- Markus såg rivals fastna/jittra vid monumentets kant och vill att stamina återgenereras sakta hela tiden, men vid 0 krävs 5 s helt stilla. Passiv återhämtning 3/s vid gång, vila, attack och sprint; sprint fortsatt råförbrukning 12/s (netto 9/s). Noll är ett ihållande exhausted-tillstånd. Vid noll stoppas naturlig återhämtning; rörelse, rörelseinput eller attack nollställer vilotimern. Efter fem stillastående sekunder släpper utmattningslåset och passiv återhämtning fortsätter även vid gång. Stamina-potion +25 fungerar direkt även vid 0 och häver låset. Samma regler för spelare/rivaler. HUD visar REST 5s / kvarvarande sekunder i staminaetiketten. Inga ändringar av attackkostnad, skada, cooldown eller vapenräckvidd.
- Navigation: A*-kanter använder centrerad stair-marginal (20 istället för 23) inom densamma spelarterrängregeln, lokal styrning kontrollerar ruttsegment mot riktad klippkant och statiska hinder; behåller svängpreferens och undviker att byta håll varje frame. Botens slutliga velocity kontrolleras även för melee-spacing och recoil. Tillåter steg ut ur kollisionsmarginalen om steget faktiskt närmar sig närmaste fria kant. Net displacement mäts över 650 ms så även oscillation upptäcks, inte bara exakt stillastående. Escape-waypoint leder bort från monumentkant till fri mark innan ny rutt via trappa, och kan också hjälpa ur andra hinder. Ruttomplanering throttlas. Vid låg (men positiv) stamina behöver rivalen inte stå still; bara vid faktiskt exhausted och utanför strid.
- Test: 3/s regen vid gång/slag, sprint netto -9/s, exakt noll utmattning, vilotimer reset vid rörelse/attack/input, exakt 5 s, potionhäver lås, full cap och tidigare HP/rustning/loot/fyra deltagare. Simulerat steg ur kollisionspadding, stopp av otillåten kantpassage, flykt från diagonalkant och verklig A*-rutt via trappa, tidigare 32 monumentrutter/flod/botfight. Fullt mobilt omtest av observerat kantproblem återstår.

## 15. Spawn & Visibility — 0.4.23
- Markus testade på iPhone och såg att spelaren kunde försvinna ur bilden samt rivaler fastna/skaka vid träd. Använder nu kamerans centerOn varje postupdate efter spelarfysik/grafik, zoom 0,86 oförändrad, ingen kameraclampping vid världskanten (fysikkollisionsgräns kvar). Resizes synkar faktiska canvasdimensioner endast vid behov. Grön mörk bakgrund utanför map bounds. Spelarens art sätts explicit synlig; lokal självmarkering är läsbar i högt gräs (art ovan foliage med minst 0,68 alpha, AI-detektion oförändrad). Egna små HP/stamina-bars direkt ovanför spelaren utöver befintlig HUD. Markeringar försvinner vid död.
- Trädkollision: ökad clearance kring trädstammar (x ±16, y −23/+9, övriga hinder marginellt större), stabila korta förbipasseringsmål (38 units, upp till 650 ms), inga vänster/höger-växlingar varje frame vid blockerat steg. Behåller tidigare fastnatdetektion, A*, trappregel och lokalfysik. Tester på tre rutter genom trädkluster och tidigare kant/rutt/loot/combat-regressioner. Kameralås och bars verifierade på kod-/logiknivå; exakt iPhone-problem behöver Markus testa om.
- Vision för starten bekräftad av Markus: alla deltagare spawnar på cirkulära plattor i monumentet, väljer sedan att riskera fight om mittkistorna eller lämna monumentet och söka säkrare outer-loot. I fyraspelartestet startar alla med 3–2–1/GO, kan inte röra sig, loota eller attackera innan samma starttid. Två rivaler har mittloot som första sök, en söker en ytterkista i öppningen. Fortfarande fyra deltagare, inte 12.
- **Planerat senare: krympande säker zon.** Inspirerad av battle-royale-genrens funktion (egen design), zonens faser begränsar den spelbara kartan och för samman överlevande mot ett mindre område nära mitten. Planera varningar/teman, tidsintervall och skada utanför zonen tillsammans med Markus först efter stabil matchstart/AI/prestanda. Ingen zon implementerad i 0.4.23.

## 16. Clean Restart & Anti-Ghosting — 0.4.24
- Markus såg att kontrollerna slutade fungera och en tom nedräkningsruta låg kvar efter ny match. Den tidigare omstarten använde en fast 160 ms delay, trots att Phaser först förstör spelet på en senare frame. PLAY AGAIN väntar nu på destroy-eventet och den synkrona renderer-/canvas-teardown innan en ny spelmotor skapas. Back/play och dubbla tryck skyddas av övergångslås, scene-token och kontroll av aktiv scen. Gamla lyssnare, input, notice-timer, ljudkontext och HUD/paneler nollställs. Nytt gear, loot, HP och rivaler skapas i ny scen som tidigare.
- Nedräkning initieras från första riktiga scene-update (inte create-klockan som på ny match kan ha fel utgångsvärde), med 3–2–1/GO, lås fram till synkron start och automatisk döljning även om en frame hoppas över. CSS döljer tom ruta som extra skydd.
- Native Pointer Events på kartans canvas, sprint och attack; Phaser mouse/touch avstängt för att undvika dubbelhantering, keyboard kvar. Separata finger-ID:n, pointer capture, joystick kan inte övertas av ett annat finger, samma attacktryck hanteras en gång. Release på pointerup/cancel/lostcapture och reset vid blur, pagehide, dold app, viewportresize, bag/chest, död och omstart. Sceneägda listeners avregistreras vid teardown. Befintlig movement/attack/cooldown/stamina-balans (inkl. sprint begränsas av attackanimationen) oförändrad.
- Test: 12 simulerade växlande omstarter via retry/meny med fördröjt destroy, inga överlappande motorer eller läckta listeners, ren HUD, ny klocka även efter långt öppnad sida, multitouch (3 fingrar), oavsiktliga dubbla tryck, release/cancel/blur/visibility. Alla tidigare logikregressionstester gröna. Inte verifierat på riktig iPhone; Markus provar framför allt 2–3 omstarter och kontrollerna samtidigt.

## 17. Free Movement & Quick Potions — 0.4.25
- Markus fastnade mellan mittkistor och pelare. Tidigare r55/110 med kist-/pelarhitboxar 24×16/30×23 gav på vissa ställen en smalare fysisk passage än spelarens Arcade-body (20×17,5 world units). Kistor ligger nu på radie 72 och pelare radie 144; åtta respektive fyra objekt, samma stil och lootprocent. Fotbaserade kist-/pelarkollisioner 18×12/24×18. Ingen ändring av spelarens eller rivalernas kroppsstorlek, rörelsehastighet, trappregler, kamerazoom eller spelskada. AI:s nav använder de faktiska nya hitboxarna.
- Snabbpotions använde tidigare click medan övrig mobilinput registrerades på pointerdown. HP/stamina-snabbknappar har nu egna match-scopade pointerdown-lyssnare, finger-ID:n, capture/release och touch-action:none. Potionanvändning förändrar enbart inventory/survival/HUD, inte joystick/sprint/attack. Ett pointerdown använder högst en potion, kompatibilitetsclick ignoreras, tangentbordsaktivering bibehålls. Potionägarskap städas vid avbrott, appblur, omstart, död etc. Samma potionvärde +25 och synlighetströsklar HP ≤20, stamina ≤15.
- Test: 8 fysiskt fria passager mellan mittkistor, minsta separation i testade kista/pelarpar 29,9 units, 16 489 sammanhängande fria gridpunkter med 2 units extra kroppsmarginal. 32 AI-rutter med exakt nya hitboxar, verklig loot-logik. 12 simulerade restartcykler med flerfingers potionanvändning, stackförbrukning, HP/stamina +25 utan att tappa joystick/sprint/attack, dubbla tryck, cleanup. Alla äldre logikregressioner gröna. iPhone-test återstår.

## 18. The World Reborn — Stage 1 (0.4.26)
- Markus godkände den nya art directionen: samma spel och 2D-top-down-kollisionskarta, men rikt 2,5D handmålat fantasyutseende med fylliga träd, massiva mossiga stenpelare, naturliga ljus och skuggor, levande effekter, färgrikedom utan överdriven neon. Konceptbilden är en målbild, inte en exakt spelbar nivå. Ingen kopiering av någon existerande spels assets eller nivå.
- Ny originalatlas med 12 separata miljösprites: två lövträd, gran, högt gräs, stenpelare, stängd/öppen kista, fackelkärl med röd fana, två hus, sten och buske. Fyra separata texturer för gräsmark, sten i monument, gångsten och vatten. Originalgrafiken lagras i högupplösta WebP-källbilder i art/; optimerade runtime-filer i roten. Atlasrendering följer objektens fotpositioner, djupordningen och skuggor. Höga träd/hus tonas vid behov när spelaren är bakom, pelartransparens behålls. Högt gräs har subtil vindrörelse. Eld har åtta bildrutor, glow och glödpartiklar; skorstenar ryker. Facklarnas flaggor är ännu bakade i sprites och får separat flagganimation senare.
- 1800x1800 grundrendering i en gemensam Canvas-textur, speglade materialtiles för mindre sömmar, stensockel och trappor, mossiga plattor, strandkant och plankbroar. Vatten har **egen kontinuerligt rörlig texturyta** i fyra segment mellan broar, försiktiga krusningar/reflektioner och separat strandrendering. Broar rör sig inte. Begränsad effektredraw ~30 Hz och synlighetskontroll för vatten/luft. Tolv separata spriteframes, inga extra kollisionsobjekt. Om atlas inte laddas finns äldre world art som fallback. 
- Oförändrad klick-/loot-, kamera-, AI-, stamina-, attack-, restart- och kollisionslogik; samma spawnplatser, r72/r144 samt glesare gångar som i 0.4.25. Fysik och grafik separerade. Karaktärsgrafiken är fortfarande från tidigare version; full dynamisk 3D-motor, separat flaggsvaj, mer specifik terräng och ytterligare atmosfär är senare etapper.
- Test: renderprov via Canvas med riktiga texturer/sprites och mockade scenobjekt, verifierade atlasframes, 1800x1800 grund, vattenförflyttning och brosegment, props och effektuppdateringar. Alla tidigare logikregressionstester (geometri, 32 AI-rutter, restart/multitouch, loot, stamina, combat) gröna. Ingen faktisk mobilbrowser verifierad ännu; Markus testar prestanda, läsbarhet, vatten och karaktär/objektöverlagring.

## 19. Living Valley — Stage 2 (0.4.27)
- Markus godkände världens 2,5D fantasyutseende i mobiltest. Nästa iteration fokuserar på konsekvent skala, magiskt vatten och en välplanerad, levande miljö. Oförändrade originalmaterial och originalassets från 0.4.26.
- Gemensam deterministisk kartplan i makeValleyLayout: 8 större hus (155–170 × 118–126 world units), framtida entrépositioner och fria tillträdesytor. Husen är fortfarande solida; interiörer är ännu inte spelbara. 10 yttre kistor, varav 6 vid husen, och 8 mittkistor. Lootreglerna och mittmonumentets geometri är oförändrade.
- Alla 3 broar får stenlandningar och sammanhängande vägar genom båda ändarna av bron. De östra diagonalvägarna böjer av till respektive bro; mittenvägen är rak. Samma broöppningar för grafik och kollisioner.
- 61 träd, 26 ellipsformade gömställen (18 buskar, 8 högt gräs) och 178 mindre dekorativa gräs-/stenobjekt. Visuella fotavtryck reserveras så att träd, hus, buskar och gräs inte placeras ovanpå varandra eller blockerar vägar, husentréer och kistor. Dekorativt gräs är inte en gömzon; större buskar/högt gräs använder gemensam HIDDEN-regel för spelare/rivaler. Trädens fysiska kolliderare ligger vid stammen.
- Vattnets texturflöde sänkt från 16 till 5 world units/s; mjuk turkos strandglöd och långsamt drivande, pulserande ljus i vattnet samt lugnare krusningar. Inga effekter på brodäcken. Inga gameplay-/balansändringar i combat, stamina, sprint, potioner, input eller HUD.
- Test: 72 AI-rutter från fyra spawnplatser till samtliga 18 kistor, tre linjerade och fria broövergångar, deterministisk placering och disjunkta reserverade miljöytor (husets egen dörrzon undantagen), korrekta gömzoner, Canvas-renderprov av hela kartan och brovy med verkliga assets. Samtliga tidigare geometri-, restart/multitouch-, AI-, loot-, combat- och stamina-regressioner gröna. Fysisk iPhone och faktisk visuell animationstakt behöver Markus kontrollera.

## 20. Spring Green & Quick Bar (0.4.28)
- Markus godkände 0.4.27 och bad om lite ljusare och grönare gräs samt att utforska en hotbar. Grästexturen färgjusteras lokalt (mer grönt, försiktigt ljusare, mindre gult) utan att ändra material, props, kollision eller kartlayout. Vägens stentextur maskas via vanlig Canvas-fyllning i stället för mönstrad stroke, då Markus skärmbild visade enfärgade vägar. Canvas-renderprovet visar stentextur; riktig iPhone behöver verifieras.
- Första kompakta hotbar-prototypen: fyra fasta platser med original-fantasyutseende, aktivt svärd/nävar (informationsplats med markerad ram), reservsvärd (bästa i ryggsäcken; tryck för byte), HP och stamina. Reservsvärd byter med utrustat svärd i exakt samma ryggsäcksplats, så inget tappas ens vid 6/6. Automatisk loot/equip för bättre gear är oförändrad. Eventuell framtida generell mappning av hotbar-platser/drag-drop inte implementerad.
- Potionplatser visas alltid, även utan potion (dämpad, avaktiverad, ×0). Vid låg HP/stamina får platsen tydlig röd/blå glöd i stället för en separat knapp. Ett tryck använder en potion direkt oavsett gammal tröskel; full HP/stamina konsumerar inget. Tangentbord: 2 reservsvärd, 3 HP, 4 stamina. Använder matchscopad pointer-ownership och cleanup från 0.4.25, så rörelse/sprint/attack inte stoppas.
- Hotbar längst ned centrerad; befintlig BAG, joystick, HP/stamina, attack/sprint kvar och lyfts 60 CSS-px i stående format för plats. Bred landscape har hotbar mellan kontrollgrupperna. Hotbar döljs när BAG/CHEST eller matchslut visas. Ingen förändring i spelarhastighet, attack-, loot-, stamina- eller potionsvärden. Hudlayout på fysisk telefon behöver bedömas.
- Test: 12 simulerade restartcykler med hotbar, potioner över gamla snabbtrösklar, stackräkning, full ryggsäck, reservsvärdsbyte medan joystick/sprint/attack är aktiva, tangentbord, dubblettskydd och noll läckta listeners/captures. Canvas-prov med faktiska texturer och vägmask, tidigare logik- och layoutregressioner gröna. Lokal Chromium-binär saknades; ingen full browser-/iPhoneverifiering.

## 21. Compact Survival HUD (0.4.29)
- Markus godkände hotbar-prototypen och ville placera HP och stamina sida vid sida precis ovanför den. Båda mätarna använder samma totala bredd och centrering som hotbaren; HP till vänster (röd), stamina till höger (blå). 5 px mellan hotbar och mätare, numeriska värden och utmattningsindikator bevarade.
- I stående layout lyfts attack, sprint, BAG och joystickens viloposition ytterligare 24 CSS-px för att hålla mätaren fri. Liggande/bred landscape behåller sin placering. Inga ändringar i world art, gameplay, input-ägarskap, föremål eller potions. Verifierat med beräknade layoutmått och input-/survival-regressioner; fysisk mobiltest återstår.

## 22. Backpack Dock (0.4.30)
- Markus godkände hotbar/HUD-layouten i 0.4.29. Raden med fyra hotbarplatser och mätarna sänks 4–5 CSS-px (beroende på safe-area). BAG flyttas från den stora knappen ovanför attack/sprint till en liten separat fantasy-knapp direkt till höger om hotbaren, med samma höjd/baslinje och 6 px mellanrum. Hotbaren och mätarna behåller gemensam centrering i portrait; vid bred landscape centreras hela gruppen med BAG för plats. Kompakt landscape ger stridsknapparna extra utrymme för att undvika överlapp.
- Gamla fristående quick potion CSS-positioneringar borttagna. Exakt en HP- och en stamina-potionknapp i DOM, båda uteslutande i hotbaren och alltid på samma plats. Låg HP/stamina får endast glöd inom samma plats; ingen ny knapp eller placering. BAG öppnar samma ryggsäck, med samma sex platser. Inga ändringar på gameplay, input, loot eller världsart.
- Test: beräknade layoutmått och säkerhetsmarginaler; input-/survival-regressioner samt kontroll av att potionknapparna bara finns i hotbaren. Ingen faktisk iPhone-test.

## 23. Living Regions — Stage 3 (0.4.31)
- Markus godkände hotbar/BAG och vill utveckla The Fallen Valley med fler områden, liv och mindre platta sprites. Tre distinkta landmärken inom oförändrad 1800×1800 arena: Emberbrook Village (väst, bybrunn, marknadsstånd och varm stenlagd gård), Whisperwood Grove (nordväst, tätare skog, kristaller, runsten och eldflugor), Mosswatch Ruins (sydväst, valvbåge, mossiga murar, kristaller och runsten). Kort diskret platsnamn vid inträde, även vid återinträde.
- Sex nya originalmiljösprites i `valley-regions.webp`, högupplöst källbild `art/region-source.webp`. 13 placerade landmärken, skuggor och fotbaserad depth-sort, bakomtransparens för höga hinder, separata kollisionsfotavtryck; valvet har två kolliderande fötter med fri passage mellan. Kristaller är dekorativa. Tre regionala stengångar förbinder områdena med befintliga vägar. Reserverade ytor mot otillåtna objektöverlapp.
- Mer liv med långsam, rotförankrad trädkronrörelse, vinddrivna löv, eldflugor i lunden, damm/magiskt skimmer i ruinerna, pulserande runor/kristaller, varma fladdrande lyktglöder, rörliga reflexer i brunnen. Existerande vatten, eld, gräs, rök och övrigt fortsätter animera. Effekter nära kameran och atmosfärsredraw begränsad till cirka 30 Hz. Ingen 3D-motor och ingen fysisk ljussimulering.
- Totalt 23 kistor (8 i mitten, 15 yttre), varav fem nya ytterkistor. Lootprocent, combat, stamina, HUD, kartsstorlek, broar och spawnregler är oförändrade. 49 träd (fler koncentrerade i skogen), 28 skyddszoner (16 buskar), 178 ambientobjekt. Husinteriörer ej implementerade.
- Test: 92 rutter från samtliga fyra spawnplatser till samtliga 23 kistor, fri valvpassage, tre fria linjerade broar, reservationsytor, 18 atlasframes och Canvas-render med riktiga tillgångar; tidsvariation i trädrörelse och magiljus, culling. Tidigare spelmekanikregressioner. Ingen faktisk mobilbrowser verifierad. Markus bedömer känsla, detaljrikedom och prestanda på telefon.
 
## 24. Roadmap
1. Testa Living Regions på mobilen; vidare grafiskt djup, läsbarhet, rörliga miljödetaljer och jämn prestanda. Behåll fungerande fyraspelarmatch.
2. Matchflow: vinst/spectator, avslut/restart. Startnedräkning implementerad 0.4.23.
3. Skala till tolv startplatser och elva AI efter att prestanda och spelkänsla i fyraspelartestet är godkända; därefter krympande säker zon (planerad, ej implementerad).
4. Online: riktig lobby, matchmaking, privata lobbies, auktoritativ server/realtidssynk, gemensamma kistor och loot, motverka fusk. GitHub Pages är statisk, den kan hosta klienten men inte ensam vara spelserver.
5. Kartor, karriär, customization långt senare; motsvarande huvudmenyknappar är låsta i nuvarande spel.
