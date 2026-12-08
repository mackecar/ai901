# AI-901 — Priprema za ispit

Vodič kroz ispit **Microsoft Azure AI Fundamentals (AI-901)** i interaktivni probni test.

Oblasti prate zvanični Microsoft spisak veština (*Skills measured*, verzija od 15. aprila 2026):

| Grupa | Oblasti |
|---|---|
| 1. AI koncepti i mogućnosti (40–45%) | 1 Responsible AI • 2 Generativni AI i promptovi • 3 AI scenariji • 4 Analiza teksta |
| 2. Rešenja u Microsoft Foundry-ju (55–60%) | 5 Foundry portal i SDK • 6 Agenti • 7 Multimodalni audio • 8 Azure Speech • 9 Vizija i slike • 10 Content Understanding |

Režimi testa: simulacija ispita (50 pitanja po težinama grupa), sva pitanja, brzi test, po oblasti, moja pogrešna i neviđena pitanja. Napredak se čuva u `localStorage` browsera.

## Struktura

| Putanja | Sadržaj |
|---|---|
| `index.html` | Stranica: vodič kroz oblasti i ekran testa |
| `data/questions.js` | Oblasti (`CATEGORY_INFO`, `GROUPS`), prvih 60 pitanja i funkcija `addQuestions` |
| `data/questions-*.js` | Dodatna pitanja po grupama (`koncepti`, `foundry`, `vizija`) i tematska dopuna (`dopuna`) |
| `js/app.js` | Logika testa |
| `js/tailwind-config.js` | Tailwind tema (fontovi, boje) |
| `css/style.css` | Dodatni stilovi |

## Dodavanje pitanja

Dodaj pitanje u odgovarajući `data/questions-*.js` fajl, unutar `addQuestions(<broj oblasti>, [...])`. Id se dodeljuje automatski. Nova pitanja dodaj **na kraj** postojećih fajlova, jer zapamćeni napredak koristi id pitanja. Opcije se pri svakom testu mešaju. Podržani tipovi:

- `single`: jedan tačan odgovor (`correct: 0`)
- `multi`: više tačnih (`correct: [0, 2]`, `requiredCount: 2`)
- `matrix`: tvrdnje Da/Ne (`statements: [...]`, `correct: [true, false]`)

## Lokalno pokretanje

```
python -m http.server 8901
```

Zatim otvori http://localhost:8901. Može i direktno dvoklikom na `index.html`.
