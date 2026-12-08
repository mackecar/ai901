# AI-901 — Priprema za ispit

Vodič kroz ključne oblasti ispita **Microsoft Azure AI Fundamentals (AI-901)** i interaktivni probni test.

## Struktura

| Putanja | Sadržaj |
|---|---|
| `index.html` | Stranica: vodič kroz oblasti i ekran testa |
| `data/questions.js` | Oblasti (`CATEGORIES`) i pitanja (`QUESTIONS_DB`) |
| `js/app.js` | Logika testa |
| `js/tailwind-config.js` | Tailwind tema (fontovi, boje) |
| `css/style.css` | Dodatni stilovi |

## Dodavanje pitanja

Dodaj novi objekat u niz `QUESTIONS_DB` u `data/questions.js`. Podržani tipovi:

- `single`: jedan tačan odgovor (`correct: 0`)
- `multi`: više tačnih (`correct: [0, 2]`, `requiredCount: 2`)
- `matrix`: tvrdnje Da/Ne (`statements: [...]`, `correct: [true, false]`)

## Lokalno pokretanje

```
python -m http.server 8901
```

Zatim otvori http://localhost:8901. Može i direktno dvoklikom na `index.html`.
