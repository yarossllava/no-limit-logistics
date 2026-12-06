# Zadanie webu No Limit Logistics

## 1. Cieľ

Návrh spája sledovanie zásielok bez registrácie, klientsku zónu Môj No Limit a online objednanie prepravy. Príjemcom má sprístupniť stav a čas doručenia, e-shopom prehľad objednávok, zásob a vratiek a firmám jednoduché zadanie prepravy. Zobrazené zásielky, prepravy a kontakty sú ilustračné; používateľ môže v klientskom účte uložiť vlastný názov firmy a e-mail v prehliadači.

### Kto bude web používať

Príjemcovia zásielok, manažéri e-shopov a logistici alebo nákupcovia vo firmách.

### Aký problém rieši

Používatelia potrebujú rýchlo nájsť informácie o zásielke a pri probléme vedieť, ako pokračovať. E-shopy potrebujú prehľad objednávok, zásob a vratiek bez samostatného zisťovania každej položky.

### V čom má byť prínos

Prínosom je spojenie sledovania zásielok, klientskej zóny a objednávania prepravy na jednom webe.

### Prečo web potrebuje firma

Má obmedziť bežné otázky na podporu, uľahčiť spoluprácu s e-shopmi a podporiť online objednávanie a opakované využívanie služieb.

### KPI

- **Lucia:** počet otázok „Kde je môj balík?“ na zákazníckej podpore. Cieľom je znížiť ich počet tým, že príjemca nájde stav a čas doručenia bez registrácie.
- **Martin:** počet e-shopov, ktoré pravidelne používajú klientsku zónu. Cieľom je podporiť jej pravidelné používanie a znížiť telefonáty a e-maily o objednávkach a zásobách.
- **Peter:** počet prepráv objednaných online. Cieľom je presunúť objednávanie bežných prepráv do online prostredia a podporiť opakované využívanie služieb.

KPI vychádzajú z potrieb firmy opísaných pri jednotlivých persónach.

## 2. Používatelia

### Lucia – 30 rokov

Segment: príjemkyňa zásielok, pravidelne nakupuje online a sleduje zásielky najmä v mobile.

Problém: pri meškaní nevie, kedy zásielka príde; nechce sa registrovať iba kvôli sledovaniu. Potrebuje zrozumiteľný stav, čas doručenia, úpravu doručenia s potvrdením a kontakt na pobočku. Firma chce menej bežných otázok na podporu a spokojnejších príjemcov.

### Martin – 34 rokov

Segment: manažér menšieho rastúceho e-shopu.

Problém: stráca prehľad o zásobách, expedícii a vratkách. Potrebuje aktuálne zásoby, objednávky na jednom mieste, vyhľadávanie, filtrovanie a označenie problémov. Firma chce pravidelné používanie Môj No Limit, menej telefonátov a e-mailov a dlhodobú spoluprácu.

### Peter – 41 rokov

Segment: logistik alebo nákupca vo výrobnej firme.

Problém: potrebuje poznať rozsah služby a pri meškaní stav, nový čas doručenia a kontakt. Potrebuje prehľad služieb a podmienok, online zadanie zásielky, nakládky a vykládky, potvrdenie a sledovanie prepráv. Pri opakovanom použití chce využiť uložené firemné údaje. Firma chce získať B2B klienta a presunúť bežné objednávky do online prostredia.

## 3. Štruktúra webu

- **Sledovanie zásielky:** sledovanie bez registrácie; stav a čas doručenia; úprava doručenia; problém so zásielkou a kontakt na pobočku.
- **Môj No Limit:** prihlásenie a registrácia → registračný formulár; Objednávky → prehľad, vyhľadávanie a filtrovanie; Sklad → zásoby; Vratky → prehľad vratiek; Prepravy → stav a meškanie; Účet → firemné a kontaktné údaje.
- **Služby a preprava:** logistické služby; podmienky prepravy; objednanie prepravy → formulár s údajmi o preprave.

Tri hlavné sekcie vychádzajú z pôvodnej informačnej architektúry. Digitálny prototyp dopĺňa prihlásenie, registráciu, úpravu doručenia a obsahy podsekcií klientskej zóny.

## 4. Obrazovky

### Klikateľný prototyp No Limit Logistics

Logo No Limit a Sledovanie zásielky vedú na hlavnú stránku. Služby a preprava otvárajú služby a formulár. Môj No Limit otvorí prihlásenie; po testovacom prihlásení prehľad objednávok. Aktívna hlavná sekcia aj podsekcia sú podčiarknuté.

### Hlavná stránka a sledovanie zásielky

![Hlavná stránka a sledovanie zásielky](prototyp/uvod.png)

Najdôležitejšie sú číslo zásielky, jej stav, poloha a predpokladaný čas doručenia. Sledovať vyhľadá fiktívnu zásielku bez registrácie; prázdne alebo neplatné číslo vyvolá upozornenie. V preprave znamená presun medzi skladmi, V doručovaní rozvoz kuriérom k príjemcovi.

Upraviť doručenie otvorí v rovnakom bloku adresu a dostupné dátumy. Uložiť zmeny aktualizuje testovacie údaje a zobrazí potvrdenie; Zrušiť úpravu zahodí. Zmena je dostupná pri Prijatá a V preprave, zablokovaná pri V doručovaní a Doručená. Ide o pravidlo školského prototypu, nie overené podmienky firmy.

### Môj No Limit a prehľad objednávok

![Môj No Limit – Prehľad objednávok](prototyp/objednavky.png)

Pre Martina sú najdôležitejšie zoznam objednávok, vyhľadávanie podľa čísla, filter podľa stavu a označenie problémov. Objednávky zobrazujú záznamy TEST-OBJ-001 až TEST-OBJ-003; dokončené záznamy sa nájdu filtrom Doručená. Detail každej objednávky sa dá rozbaliť priamo v riadku a obsahuje položku, typ zásielky, počet kusov, nakládku a vykládku. Objednať prepravu vedie na existujúci formulár v Služby a preprava. Odhlásiť sa vráti používateľa na prihlásenie.

### Ďalšie podsekcie klientskej zóny

- **Sklad:** kód položky, názov a množstvo na sklade. Tri položky sú iba na prezeranie; každá má ilustračný minimálny limit a pri poklese pod limit sa zobrazí farebné aj textové upozornenie.
- **Vratky:** číslo vratky, číslo objednávky a stav Prijatá, Spracováva sa alebo Vybavená.
- **Prepravy:** tri ilustračné prepravy zobrazujú číslo, stav, polohu, ETA, prípadné meškanie a samostatný ilustračný kontakt ku každej preprave.
- **Účet:** názov firmy a kontaktný e-mail možno upraviť a uložiť v prehliadači; pri objednávaní sa predvyplnia. Login sa zobrazuje, heslo nie. Profil sa ukladá v `localStorage` a nie je synchronizovaný medzi zariadeniami.

### Služby a preprava a objednanie prepravy

![Služby a preprava – Objednanie prepravy](prototyp/sluzby-preprava.png)

Tri položky služieb sú Zmluvná logistika, Distribúcia a E-commerce logistika. Stránka uvádza orientačné podmienky prepravy. Formulár vyžaduje typ zásielky, miesto nakládky, dátum nakládky, miesto vykládky, počet kusov a kontaktný e-mail. Čas nakládky a dátum aj čas vykládky sú nepovinné. Názov firmy je voliteľný a môže sa predvyplniť z uloženého profilu.

Odoslať vyžaduje dátum nakládky a overí kladný celý počet kusov. Čas nakládky aj dátum a čas vykládky sú nepovinné; ak je termín vykládky zadaný, kontroluje sa jeho nadväznosť na nakládku. Termín vykládky sa upresní po potvrdení prepravy. Kalkulačka vypočíta orientačnú cenu podľa ilustračných sadzieb LTL/FTL, vzdialenosti, objemu a hmotnosti; výsledok je bez DPH a príplatkov a nie je cenovou ponukou. Nebezpečný alebo neznámy náklad vyžaduje individuálne nacenenie. Po úspešnej odpovedi Formspree sa potvrdí odoslanie dopytu, nie prijatie prepravy dopravcom.

### Prihlásenie a registrácia

![Môj No Limit – Prihlásenie](prototyp/prihlasenie.png)

![Môj No Limit – Registrácia](prototyp/registracia.png)

Klientska zóna rozlišuje osobný a firemný účet. Demo loginy sú `demo.osoba` a `demo.logistika`; heslo pre ukážku je `Demo123!`. Prihlásenie smeruje osobný účet k zásielkam a firemný k objednávkam. Nejde o skutočné zabezpečenie ani ochranu údajov.

Registrácia ponúka výber účtu a príslušné polia pre osobné alebo firemné údaje. E-mail sa kontroluje podľa bežného formátu bez obmedzenia na konkrétnu doménu. V demonštračnom režime sa používa heslo `Demo123!`, ktoré sa do účtu neukladá. Nové účty sú iba v relácii karty a nemajú priradené cudzie záznamy ani služby. Skutočný účet ani obnova hesla nie sú pripojené.

Osobné demo ukazuje priradené zásielky, históriu, adresy, preferencie a upozornenia. Osobné adresy a preferencie a úspešne odoslané dopyty sa ukladajú v localStorage konkrétneho prehliadača podľa loginu účtu a zostávajú dostupné po odhlásení; nesynchronizujú sa medzi zariadeniami. Firemný účet zobrazuje firemný profil a príslušné objednávky/dopyty. Príjemca môže zásielku sledovať aj bez registrácie.

### Spätná väzba a zmeny po testovaní

Papierový návrh som testovala s prvým účastníkom. Klikateľný prototyp som následne testovala s iným človekom. Pri papierovej verzii zaznel návrh doplniť termín priamo k nakládke a vykládke. Druhý účastník pripomienkoval presnosť stavov, údaje vo formulári a význam skladu.

- **Stavy:** zachovala som rozdiel medzi presunom medzi skladmi a doručovaním kuriérom. Doplnila som vysvetlenie a testový údaj o trase alebo konkrétnom sklade.
- **Formulár:** dátum a čas nakládky aj vykládky sú oddelené. Povinný je dátum nakládky; čas nakládky a dátum aj čas vykládky zostávajú nepovinné.
- **Sklad:** návrh nahradiť zásoby históriou objednávok som neprijala. Martin potrebuje vidieť dostupné množstvo tovaru. Sklad preto zostáva samostatný a dokončené objednávky sa zobrazujú v Objednávky.
- **Cena:** automatický výpočet som odložila. Pred jeho prípravou treba určiť tarify a pravidlá výpočtu. Nepridávala som ani nové druhy dopravy a hmotnostné limity.

### Kontrola a rozsah prototypu

Technicky boli overené navigácia a návrat cez logo, sledovanie a chybové stavy, úprava doručenia so zrušením a potvrdením, obmedzenie podľa stavu, testovací vstup a registrácia, vyhľadávanie a filter objednávok, otvorenie všetkých podsekcií, povinné polia formy, počet kusov a poradie termínov. Úspešné testovacie odoslanie zobrazí potvrdenie. Technická kontrola nenahrádza test s používateľom.

Konkrétne podmienky prepravy, kontakt na vybranú pobočku, skutočné účty a napojenie na systémy firmy zostávajú mimo implementovaného rozsahu. Údaje v detailoch objednávok a minimálne limity zásob sú ilustračné.

## 5. Vizuálny štýl

Prototyp používa čiernu, žltú a bielu farbu, bezpätkové písmo a svetlú mapu sveta v pozadí. Aktívna navigácia je podčiarknutá a hlavné tlačidlá sú žlté. Doplnkový text je v pomalej svetložltej lište s možnosťou pozastavenia.

## Príloha – Papierový prototyp

Pôvodné tri ručné obrazovky vychádzajú z informačnej architektúry. Obdĺžniky predstavujú polia a tlačidlá, vlnovky zatiaľ neurčený text a poznámky označujú účel prvkov. Fotografie zachovávam ako dokumentáciu návrhu pred následnými digitálnymi úpravami.

### Hlavná stránka a sledovanie zásielky

Zachované zostali logo, hlavné menu, zadanie čísla, stav zásielky a úprava doručenia. Digitálna verzia dopĺňa texty, testovacie údaje a nadväzujúci stav úpravy s potvrdením.

### Môj No Limit a prehľad objednávok

Zachované sú hlavné menu, podsekcie, vyhľadávanie, filter, zoznam objednávok a tlačidlo Objednať prepravu nad zoznamom. Nadväzujúce podsekcie a vstup do účtu sú dopracované v digitálnej verzii.

### Služby a objednanie prepravy

Fotografia ešte obsahuje samostatný Termín. Aktuálna digitálna verzia má šesť polí s oddeleným miestom a dátumom s časom, typom zásielky a počtom kusov. Táto fotografia dokumentuje skoršiu verziu.