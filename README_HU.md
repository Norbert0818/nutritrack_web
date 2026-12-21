# NutriTrack étkezésimportáló oldal

Statikus HU / RO / EN köztes oldal a NutriTrack saját AI-promptjából kapott HTTPS-hivatkozáshoz. Nincs AI/API-hívás, nincs kulcs és nincs fotófeltöltés. Az appnyitás felhasználói gombnyomásra történik; JSON-másolás is elérhető. A becslést az appban külön kell ellenőrizni és menteni.

A teljes `vercel-bridge` mappát telepítsd saját Vercel-projektként. Framework: Other; a `vercel.json` tartalmazza a `/log-meal` útvonalat. A kapott tényleges HTTPS-címet a Flutter-projekt `.env` fájljában add meg `EXTERNAL_MEAL_BASE_URL` néven, majd fordítsd újra az appot.

A kiadott URL ne kérjen Vercel-bejelentkezést a felhasználóktól. A saját projekted nyilvános weboldalát használd, ne egy belépéssel védett fejlesztői előnézetet. Saját domain megvásárlása nem szükséges a Vercel által adott projektcímhez.

Helyi parsertesztek: `node --test test/meal.test.js`. A teljes app csomagjában a részletes telepítés a `docs/V10_EXTERNAL_AI_HU.md` fájlban van.
