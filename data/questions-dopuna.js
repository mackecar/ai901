// =========================================================================
// DOPUNA: teme koje su se pojavile u javnim AI-901 vežbama (savemycert,
// codingnconcepts, examinotion), a nisu bile dovoljno pokrivene u bazi.
// Pitanja i objašnjenja su originalna; sa tih sajtova su uzete samo teme.
// =========================================================================

// --- OBLAST 1: Responsible AI ---
addQuestions(1, [
    {
        type: "single",
        question: "Interni AI asistent kompanije, na pažljivo sročen upit, otkrije zaposlenom plate njegovih kolega iz HR dokumenata. Koji princip odgovorne AI je prekršen?",
        options: [
            "Privatnost i zaštita (Privacy and security)",
            "Inkluzivnost (Inclusiveness)",
            "Pravičnost (Fairness)",
            "Transparentnost (Transparency)"
        ],
        correct: 0,
        explanation: "Otkrivanje poverljivih ličnih podataka neovlašćenoj osobi krši privatnost i zaštitu. Ovaj princip obuhvata i podatke za obuku i to da li se model upitima može navesti da otkrije lične podatke."
    },
    {
        type: "matrix",
        question: "Glasovni asistent ima dva problema. Za svaku tvrdnju izaberite Da ako je princip tačno naveden, a Ne ako nije.",
        statements: [
            "Asistent pravi znatno više grešaka za korisnike sa regionalnim akcentom: to je problem pravičnosti (fairness).",
            "Asistent nema nikakav način unosa osim govora, pa ga osobe koje ne mogu da govore ne mogu koristiti: to je problem inkluzivnosti (inclusiveness).",
            "Oba problema su primeri principa odgovornosti (accountability)."
        ],
        correct: [true, true, false],
        explanation: "Različit kvalitet usluge za grupe korisnika je pitanje pravičnosti. Isključivanje ljudi zbog nedostatka alternativnog načina korišćenja je pitanje inkluzivnosti. Odgovornost se odnosi na to ko odgovara za sistem, a ne na ova dva problema."
    },
    {
        type: "single",
        question: "Tim želi da nova AI aplikacija bude inkluzivna od samog početka. Koji pristup je najbolji?",
        options: [
            "Uključiti ljude različitih sposobnosti i iskustava u dizajn i testiranje, od rane faze",
            "Dodati podršku za pristupačnost tek posle objavljivanja, ako se korisnici žale",
            "Testirati aplikaciju samo sa članovima razvojnog tima",
            "Povećati veličinu modela"
        ],
        correct: 0,
        explanation: "Inkluzivni dizajn znači da se ljudi sa različitim sposobnostima i iskustvima uključe rano. Tako se prepreke otkrivaju pre nego što dođu do korisnika."
    },
    {
        type: "single",
        question: "Klijent kome je odbijen kredit dobija objašnjenje koji su podaci iz njegove prijave najviše uticali na tu konkretnu odluku. Koji princip ovo podržava?",
        options: [
            "Transparentnost (Transparency)",
            "Pravičnost (Fairness)",
            "Pouzdanost i bezbednost (Reliability and safety)",
            "Inkluzivnost (Inclusiveness)"
        ],
        correct: 0,
        explanation: "Objašnjenje pojedinačne odluke (lokalna interpretabilnost) čini sistem razumljivim, pa spada u transparentnost. Poređenje ishoda između grupa bi bilo pitanje pravičnosti."
    },
    {
        type: "single",
        question: "AI sistem automatski odbija zahteve za naknadu štete. Šta je najbolji primer principa odgovornosti (accountability) u ovom slučaju?",
        options: [
            "Čovek pregleda odbijene zahteve, a klijent ima mogućnost žalbe koju rešava osoba",
            "Model se trenira na većem skupu podataka",
            "Interfejs ima veća slova",
            "Odgovori se šifruju u bazi"
        ],
        correct: 0,
        explanation: "Kod odgovornosti ljudi zadržavaju konačnu reč: ljudski pregled odluka sa velikim uticajem i put za žalbu ka čoveku."
    }
]);

// --- OBLAST 2: Generativni AI modeli ---
addQuestions(2, [
    {
        type: "single",
        question: "Šta je osnovni (foundation) model?",
        options: [
            "Veliki model unapred obučen na ogromnoj količini podataka, koji se koristi direktno ili se prilagođava za konkretne zadatke",
            "Model obučen samo na podacima jedne kompanije, od nule",
            "Baza podataka sa pitanjima i odgovorima",
            "Pravilo u filteru sadržaja"
        ],
        correct: 0,
        explanation: "Osnovni modeli (npr. GPT serija) unapred su obučeni na velikim i raznovrsnim podacima. Mogu se koristiti odmah ili prilagoditi promptovima, RAG-om ili fine-tuning-om."
    },
    {
        type: "single",
        question: "Evropska kompanija želi plaćanje po tokenu, ali podaci smeju da se obrađuju samo unutar EU. Koji tip postavljanja bira?",
        options: [
            "Data Zone Standard",
            "Global Standard",
            "Global Batch",
            "Developer"
        ],
        correct: 0,
        explanation: "Data Zone deployment zadržava obradu u zadatoj zoni (npr. EU), uz plaćanje po tokenu i veći kapacitet od jednog regiona. Global Standard može da obrađuje zahteve bilo gde u svetu."
    },
    {
        type: "single",
        question: "Tim želi da što brže isproba model iz kataloga, plaća samo potrošene tokene i ne želi da upravlja GPU kapacitetom. Koja opcija postavljanja odgovara?",
        options: [
            "Serverless (standardno) postavljanje sa plaćanjem po tokenu",
            "Managed compute sa sopstvenim virtuelnim mašinama",
            "Sopstveni Kubernetes klaster",
            "Lokalno pokretanje na laptopu"
        ],
        correct: 0,
        explanation: "Serverless postavljanje ne traži rezervisanje GPU kapaciteta: plaća se po tokenu i model je dostupan brzo. Managed compute traži kvotu za virtuelne mašine i plaća se po satu rada."
    }
]);

// --- OBLAST 4: Analiza teksta ---
addQuestions(4, [
    {
        type: "single",
        question: "Treba vam kratak sažetak svakog tiketa podrške, a u projektu već imate postavljen chat model. Šta je najjednostavnije rešenje?",
        options: [
            "Poslati tekst tiketa chat modelu sa promptom koji traži sažetak",
            "Obučiti sopstveni model za sažimanje",
            "Koristiti Azure Speech batch transkripciju",
            "Koristiti Image Analysis"
        ],
        correct: 0,
        explanation: "Generativni model sa dobrim promptom može da sažme tekst bez dodatnog servisa. Azure Language je bolji kada je potreban strukturiran, predvidiv izlaz (npr. PII ili NER kategorije)."
    }
]);

// --- OBLAST 5: Foundry portal i SDK ---
addQuestions(5, [
    {
        type: "single",
        question: "Koji paket je klijent za Foundry projekat, a koji samo obezbeđuje identitet za prijavu?",
        options: [
            "azure-ai-projects (AIProjectClient) je klijent projekta, a azure-identity daje akreditive (npr. DefaultAzureCredential)",
            "azure-identity je klijent projekta, a azure-ai-projects daje akreditive",
            "Oba paketa rade isto",
            "Nijedan se ne koristi sa Foundry-jem"
        ],
        correct: 0,
        explanation: "AIProjectClient iz azure-ai-projects radi sa projektom (modeli, agenti). azure-identity obezbeđuje akreditive. Stariji paket azure-ai-inference je bio zasebna biblioteka samo za inference."
    },
    {
        type: "multi",
        requiredCount: 2,
        question: "Skripta sa AIProjectClient i DefaultAzureCredential vraća grešku o autentifikaciji. Koja dva koraka rešavaju problem? (Izaberite dva odgovora)",
        options: [
            "Prijaviti se komandom az login",
            "Dodeliti korisniku RBAC ulogu Foundry User na projektu ili resursu",
            "Ubaciti API ključ u parametar credential kao običan tekst",
            "Povećati max_tokens"
        ],
        correct: [0, 1],
        explanation: "DefaultAzureCredential koristi vaš Entra ID identitet (npr. iz az login), a identitet mora imati odgovarajuću ulogu (Foundry User). Klijent projekta koristi Entra ID autentifikaciju, a ne API ključ kao tekst."
    },
    {
        type: "single",
        question: "Bez kreiranja conversation objekta želite da naredni poziv Responses API-ja nastavi prethodni razgovor. Koji parametar prosleđujete?",
        options: [
            "previous_response_id sa id-em prethodnog odgovora",
            "store=False",
            "temperature=0",
            "stream=True"
        ],
        correct: 0,
        explanation: "previous_response_id povezuje novi poziv sa prethodnim odgovorom, pa server koristi istoriju. Sa store=False odgovor se ne čuva i ne može se nastaviti."
    },
    {
        type: "single",
        question: "Ulančavate pozive preko previous_response_id. U prvom pozivu ste poslali instructions (\"Odgovaraj na srpskom\"). Šta važi za naredne pozive?",
        options: [
            "Instrukcije se ne prenose automatski; treba ih poslati u svakom pozivu",
            "Instrukcije se trajno čuvaju za sve buduće pozive u projektu",
            "Instrukcije se pretvaraju u fine-tuning",
            "previous_response_id briše instrukcije i istoriju"
        ],
        correct: 0,
        explanation: "Istorija poruka se prenosi, ali instructions iz prethodnog odgovora ne. Zato se instrukcije šalju u svakom pozivu, ili se ponašanje trajno definiše u agentu."
    },
    {
        type: "single",
        question: "Gde podešavate da postavljeni model blokira nasilne ili mrzilačke odgovore?",
        options: [
            "U filterima sadržaja (guardrails) koji se primenjuju na deployment modela",
            "U parametru temperature",
            "U Azure Speech podešavanjima",
            "U README fajlu projekta"
        ],
        correct: 0,
        explanation: "Filteri sadržaja (guardrails) se konfigurišu i dodeljuju deployment-u. Proveravaju i ulaz i izlaz po kategorijama hate, sexual, violence i self-harm, sa podesivim pragovima."
    }
]);

// --- OBLAST 6: Agenti ---
addQuestions(6, [
    {
        type: "multi",
        requiredCount: 2,
        question: "Agent treba da odgovara na osnovu internih PDF pravilnika i na osnovu najnovijih javnih vesti. Koja dva alata dodajete? (Izaberite dva odgovora)",
        options: [
            "File search",
            "Web search",
            "Code interpreter",
            "Image generation"
        ],
        correct: [0, 1],
        explanation: "File search pokriva otpremljene dokumente, a web search aktuelni javni sadržaj sa interneta. Code interpreter izvršava kod, a image generation pravi slike."
    },
    {
        type: "single",
        question: "Šta vidite kada testirate agenta u playground-u Foundry portala, pre pisanja klijentskog koda?",
        options: [
            "Višekoračni razgovor, pozive alata koje je agent napravio i efekat izmena instrukcija",
            "Samo cenu deployment-a",
            "Samo listu Azure regiona",
            "Izvorni kod modela"
        ],
        correct: 0,
        explanation: "U playground-u agenta testirate razgovor u više koraka, vidite koje alate je agent pozvao i podešavate instrukcije pre objavljivanja i pisanja koda."
    }
]);

// --- OBLAST 7: Multimodalni audio ---
addQuestions(7, [
    {
        type: "single",
        question: "Treba vam glasovni asistent sa vrlo malim kašnjenjem, koji korisnik može da prekine dok govori, bez ručnog povezivanja STT, LLM i TTS servisa. Šta koristite?",
        options: [
            "Voice Live API",
            "Batch transcription",
            "Image Analysis",
            "Content Understanding prebuilt-invoice"
        ],
        correct: 0,
        explanation: "Voice Live API objedinjuje prepoznavanje govora, model i sintezu u govor-u-govor razgovor sa malim kašnjenjem i podrškom za prekidanje."
    }
]);

// --- OBLAST 9: Vizija ---
addQuestions(9, [
    {
        type: "single",
        question: "Sajt ima hiljade fotografija bez alternativnog teksta (alt text) za čitače ekrana. Koji je najjednostavniji pristup?",
        options: [
            "Poslati svaku sliku multimodalnom modelu sa promptom koji traži kratak opis",
            "Obučiti sopstveni model za klasifikaciju slika",
            "Koristiti Azure Speech TTS",
            "Generisati nove slike pomoću GPT-image"
        ],
        correct: 0,
        explanation: "Multimodalni model sa kratkim promptom (\"Opiši sliku u jednoj rečenici za alt tekst\") daje opis bez obuke. Ovo je i primer inkluzivnosti."
    },
    {
        type: "single",
        question: "Korisnik fotografiše rukom pisane beleške sa sastanka i želi uredan spisak zadataka. Šta je najbolje rešenje?",
        options: [
            "Multimodalni model koji pročita rukopis sa slike i u istom koraku izdvoji zadatke",
            "Speech to text",
            "Generisanje slika",
            "Language detection"
        ],
        correct: 0,
        explanation: "Multimodalni model istovremeno čita tekst sa slike i razume ga, pa može odmah da napravi listu zadataka."
    }
]);

// --- OBLAST 10: Content Understanding ---
addQuestions(10, [
    {
        type: "single",
        question: "Iz izvučenih polja na fakturama želite da vrednosti sa niskom pouzdanošću automatski šaljete čoveku na proveru. Šta uključujete u analizatoru?",
        options: [
            "Ocene pouzdanosti i izvor polja (estimateFieldSourceAndConfidence)",
            "enableFormula",
            "tableFormat: markdown",
            "omitContent"
        ],
        correct: 0,
        explanation: "Uz ocenu pouzdanosti (0–1) i izvor (stranica i lokacija) za svako polje, aplikacija može da pošalje na ljudsku proveru polja ispod zadatog praga (human-in-the-loop)."
    },
    {
        type: "single",
        question: "Lanac prodavnica želi da sa fotografija polica izdvoji brendove proizvoda i da li je polica puna ili prazna. Kako pravite analizator?",
        options: [
            "Prilagođeni analizator sa baseAnalyzerId prebuilt-image i sopstvenim poljima (npr. brendovi i status police)",
            "prebuilt-invoice bez izmena",
            "prebuilt-audioSearch",
            "Prilagođeni analizator sa baseAnalyzerId prebuilt-document i metodom extract"
        ],
        correct: 0,
        explanation: "Za slike se prilagođeni analizator zasniva na prebuilt-image, a polja definišete u fieldSchema. Status police je zgodan za metodu classify. Metoda extract je samo za dokumente."
    },
    {
        type: "single",
        question: "Šta definiše analizator u Content Understanding-u?",
        options: [
            "Podešavanja obrade i šemu polja koja se vraćaju za određenu vrstu sadržaja",
            "Azure region u kom se čuvaju fajlovi",
            "Glas za sintezu govora",
            "Ulogu korisnika u projektu"
        ],
        correct: 0,
        explanation: "Analizator (prebuilt ili prilagođeni) sadrži konfiguraciju (npr. OCR, layout, jezik) i fieldSchema. Svaki fajl se šalje analyze operaciji izabranog analizatora."
    }
]);
