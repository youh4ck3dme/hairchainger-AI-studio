
# Papi Hair Design - Salón Roka 2026: Roadmapa a Prompty

Tento dokument obsahuje roadmapu a sadu profesionálnych promptov na ďalší rozvoj aplikácie Papi Hair Design, aby sa stala skutočným digitálnym lídrom vo svojom obore.

---

## Prompt 1: Pokročilá AI Asistentka "Sofia 2.0" - Proaktívna Konzultantka

**Tvoja úloha:** Ako špičkový AI inžinier máš za úlohu vylepšiť existujúcu AI asistentku Sofiu na verziu 2.0. Nová Sofia nebude len reaktívna recepčná, ale proaktívna a personalizovaná stylingová konzultantka, ktorá aktívne vedie zákazníka k najlepšiemu rozhodnutiu a zvyšuje konverzie.

**Presné kroky:**
1.  **Integrácia s Virtual Try-On:** Prepoj Sofiu priamo s funkciou virtuálneho vyskúšania. Ak zákazník prejaví záujem o zmenu, Sofia by mala byť schopná spustiť dialóg: "Skvelé! Máte predstavu, alebo mi môžete poslať fotku a ja vám navrhnem pár štýlov, ktoré by vám mohli pristať?".
2.  **Analýza Obrázkov a Personalizované Odporúčania:** Vylepši Sofiu o schopnosť analyzovať fotku, ktorú zákazník nahrá. Pomocou multimodálneho AI modelu by mala vedieť identifikovať tvar tváre, typ vlasov (odhad) a navrhnúť 2-3 konkrétne účesy z katalógu, ktoré by sa zákazníkovi najviac hodili, s odôvodnením ("Vzhľadom na váš oválny tvar tváre by vám veľmi pristal 'Moderný Bob', zvýraznil by vaše lícne kosti.").
3.  **Inteligentný Booking:** Po úspešnom virtuálnom vyskúšaní by mala Sofia proaktívne pokračovať: "Tento účes vám nesmierne pristane! Chcete si rovno rezervovať termín na tento štýl? Môžem vám nájsť najbližší voľný čas u našich špecialistov." a predvyplniť rezervačný formulár.
4.  **Kontextuálna Pamäť:** Sofia si musí pamätať kontext konverzácie a predchádzajúce interakcie (ak je zákazník prihlásený), aby mohla ponúkať ešte relevantnejšie rady.

---

## Prompt 2: AR Vyskúšanie v Reálnom Čase a Integrácia E-shopu

**Tvoja úloha:** Ako expert na rozšírenú realitu (AR) a e-commerce máš za úlohu transformovať statické "Virtuálne Vyskúšanie" na pohlcujúci AR zážitok a prepojiť ho s e-shopom.

**Presné kroky:**
1.  **Implementácia AR Knižnice:** Integruj modernú webovú AR knižnicu (napr. Jeeliz, 8th Wall) do aplikácie.
2.  **AR Vyskúšanie Farby v Reálnom Čase:** Namiesto generovania statického obrázka umožni zákazníkom v reálnom čase, pomocou ich kamery, vidieť, ako by na ich vlasoch vyzerali rôzne farby z vášho portfólia (napr. Ohnivá Červená, Platinová Blond). Farba sa musí dynamicky prispôsobovať pohybu hlavy a svetelným podmienkam.
3.  **Produktové Odporúčania na Mieru:** Po vyskúšaní farby okamžite zobraz personalizované odporúčanie produktov z e-shopu: "Na udržanie tejto žiarivej červenej farby odporúčame náš 'Color Protect' šampón a kondicionér." s tlačidlom na priame pridanie do košíka.
4.  **Uloženie a Zdieľanie AR Looku:** Umožni zákazníkom nahrať krátke video alebo si urobiť fotku svojho nového AR looku a jednoducho ho zdieľať na sociálnych sieťach s hashtagom `#PapiHairAR`, čím sa vytvorí virálny marketingový kanál.

---

## Prompt 3: Personalizované Zákaznícke Centrum a Prediktívna Analytika

**Tvoja úloha:** Ako full-stack inžinier so zameraním na dáta máš za úlohu vytvoriť zabezpečené zákaznícke centrum, ktoré transformuje jednorazové návštevy na dlhodobú lojalitu pomocou dát a personalizácie.

**Presné kroky:**
1.  **Implementácia Autentifikácie:** Vytvor bezpečný systém prihlásenia a registrácie (napr. pomocou Firebase Authentication alebo iného poskytovateľa).
2.  **Zákaznícky Profil:** Po prihlásení bude mať každý zákazník prístup do svojho osobného profilu, ktorý bude obsahovať:
    *   **História Návštev:** Prehľad všetkých minulých rezervácií, vrátane služieb, stylistu a dátumu.
    *   **Galéria Lookov:** Miesto, kde si môže ukladať svoje obľúbené vygenerované účesy z Virtuálneho Vyskúšania.
    *   **Nákupná História:** Prehľad zakúpených produktov z e-shopu.
3.  **Inteligentné Notifikácie a Prediktívna Analytika:**
    *   **Pripomienka na ďalšiu návštevu:** Na základe histórie systém automaticky vypočíta, kedy je čas na ďalší strih alebo dofarbenie odrastov, a pošle zákazníkovi notifikáciu: "Všimli sme si, že je čas osviežiť váš strih. Chcete si rezervovať termín?".
    *   **Doplnenie Produktov:** Ak si zákazník kúpil šampón, systém po primeranom čase pošle notifikáciu: "Dochádza vám váš obľúbený šampón? Jedným klikom si ho môžete znova objednať."
4.  **Integrácia s VIP Klubom:** Zákaznícky profil bude automaticky prepojený s VIP klubom, kde zákazník uvidí svoje nazbierané body, exkluzívne ponuky a stav svojho narodeninového darčeka.
