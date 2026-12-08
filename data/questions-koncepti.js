// =========================================================================
// GRUPA 1: Identifikovanje AI koncepata i mogućnosti (40–45%)
// Dodatna pitanja za oblasti 1–4.
// =========================================================================

// --- OBLAST 1: Responsible AI (ostali principi) ---
addQuestions(1, [
    {
        type: "single",
        question: "Microsoftov okvir odgovorne veštačke inteligencije ima šest principa. Koji od navedenih NIJE jedan od njih?",
        options: [
            "Pouzdanost i bezbednost (Reliability and safety)",
            "Inkluzivnost (Inclusiveness)",
            "Profitabilnost (Profitability)",
            "Transparentnost (Transparency)"
        ],
        correct: 2,
        explanation: "Šest principa su: Fairness, Reliability and safety, Privacy and security, Inclusiveness, Transparency i Accountability. Profitabilnost nije princip odgovorne AI."
    },
    {
        type: "single",
        question: "Sistem za automatsko otkrivanje kvarova u fabrici mora da radi ispravno i u neočekivanim uslovima (loše osvetljenje, oštećeni senzori), a pre puštanja u rad se testira na graničnim slučajevima. Koji princip se primenjuje?",
        options: [
            "Pouzdanost i bezbednost (Reliability and safety)",
            "Inkluzivnost (Inclusiveness)",
            "Transparentnost (Transparency)",
            "Pravičnost (Fairness)"
        ],
        correct: 0,
        explanation: "Pouzdanost i bezbednost znače da sistem radi kako je predviđeno, i u neočekivanim uslovima, uz rigorozno testiranje i praćenje u produkciji."
    },
    {
        type: "single",
        question: "AI aplikacija za glasovno upravljanje treba da radi i za osobe sa oštećenjem govora i za korisnike sa različitim akcentima. Koji princip ovo opisuje?",
        options: [
            "Privatnost i zaštita (Privacy and security)",
            "Inkluzivnost (Inclusiveness)",
            "Odgovornost (Accountability)",
            "Pouzdanost i bezbednost (Reliability and safety)"
        ],
        correct: 1,
        explanation: "Inkluzivnost znači da AI sistem osnažuje sve ljude i uključuje ih, uključujući osobe sa invaliditetom i različitim sposobnostima."
    },
    {
        type: "single",
        question: "Banka korisnicima objašnjava koji su faktori najviše uticali na odluku AI modela o kreditu i objavljuje dokument sa ograničenjima modela. Koji princip se time ispunjava?",
        options: [
            "Transparentnost (Transparency)",
            "Pravičnost (Fairness)",
            "Inkluzivnost (Inclusiveness)",
            "Privatnost i zaštita (Privacy and security)"
        ],
        correct: 0,
        explanation: "Transparentnost znači da ljudi razumeju kako sistem radi, koja su mu ograničenja i zašto donosi određene odluke. Microsoft za svoje servise objavljuje Transparency Notes."
    },
    {
        type: "single",
        question: "Tim uklanja lične podatke (imena, brojeve telefona) iz podataka za obuku i šifruje podatke u mirovanju. Koji princip se primenjuje?",
        options: [
            "Inkluzivnost (Inclusiveness)",
            "Transparentnost (Transparency)",
            "Privatnost i zaštita (Privacy and security)",
            "Odgovornost (Accountability)"
        ],
        correct: 2,
        explanation: "Privatnost i zaštita obuhvataju zaštitu ličnih podataka, kontrolu pristupa i bezbedno rukovanje podacima tokom celog životnog ciklusa AI sistema."
    },
    {
        type: "matrix",
        question: "Za svaku tvrdnju o principima odgovorne AI izaberite Da ako je tačna, a Ne ako nije.",
        statements: [
            "Objavljivanje Transparency Note dokumenta za AI servis primer je transparentnosti.",
            "Testiranje modela u ekstremnim uslovima primer je inkluzivnosti.",
            "Titlovi i podrška za čitače ekrana u AI aplikaciji primer su inkluzivnosti."
        ],
        correct: [true, false, true],
        explanation: "Transparency Note je primer transparentnosti. Testiranje graničnih slučajeva spada u pouzdanost i bezbednost, a ne u inkluzivnost. Pristupačnost (titlovi, čitači ekrana) je primer inkluzivnosti."
    },
    {
        type: "single",
        question: "Koja funkcija Azure AI Content Safety otkriva pokušaje korisnika da zaobiđe pravila modela (jailbreak) ili skrivene instrukcije u dokumentima?",
        options: [
            "Groundedness detection",
            "Prompt Shields",
            "Protected material detection",
            "Custom categories"
        ],
        correct: 1,
        explanation: "Prompt Shields otkrivaju direktne napade (jailbreak u korisničkom promptu) i indirektne napade (skrivene instrukcije u dokumentima ili sadržaju koji model čita)."
    },
    {
        type: "multi",
        requiredCount: 2,
        question: "Koje dve kategorije štetnog sadržaja podrazumevani filteri sadržaja (content filters) u Microsoft Foundry-ju proveravaju? (Izaberite dva odgovora)",
        options: [
            "Mržnja (hate) i nasilje (violence)",
            "Seksualni sadržaj (sexual) i samopovređivanje (self-harm)",
            "Gramatičke greške i pravopis",
            "Dužina odgovora i broj tokena"
        ],
        correct: [0, 1],
        explanation: "Podrazumevani filteri proveravaju četiri kategorije štete: hate, sexual, violence i self-harm, i to i za ulaz (prompt) i za izlaz (odgovor modela)."
    },
    {
        type: "single",
        question: "Model u RAG aplikaciji ponekad navodi podatke kojih nema u priloženim dokumentima. Koja funkcija Content Safety pomaže da se takvi odgovori otkriju?",
        options: [
            "Prompt Shields",
            "Groundedness detection",
            "Content filter za nasilje",
            "Blocklist"
        ],
        correct: 1,
        explanation: "Groundedness detection proverava da li je odgovor modela utemeljen (grounded) u izvornim dokumentima i označava neutemeljene tvrdnje (halucinacije)."
    },
    {
        type: "single",
        question: "Zašto je pristup funkcijama prepoznavanja lica (Face identification i verification) u Azure-u ograničen politikom Limited Access?",
        options: [
            "Zato što je servis još u ranoj fazi razvoja",
            "Da bi se smanjio rizik od zloupotrebe osetljive tehnologije; pristup se odobrava na osnovu prijave i namene",
            "Zato što radi samo u jednom Azure regionu",
            "Zato što zahteva poseban hardver"
        ],
        correct: 1,
        explanation: "Face prepoznavanje je osetljiva tehnologija. U skladu sa principima odgovorne AI, Microsoft pristup odobrava samo upravljanim klijentima i partnerima, na osnovu prijave i opravdane namene."
    },
    {
        type: "single",
        question: "Generativni AI asistent za korisničku podršku jasno obaveštava korisnike da razgovaraju sa AI sistemom, a ne sa čovekom. Koji princip se time primenjuje?",
        options: [
            "Transparentnost (Transparency)",
            "Pouzdanost i bezbednost (Reliability and safety)",
            "Pravičnost (Fairness)",
            "Privatnost i zaštita (Privacy and security)"
        ],
        correct: 0,
        explanation: "Obaveštavanje korisnika da komuniciraju sa AI sistemom deo je transparentnosti: ljudi treba da znaju kada i kako se AI koristi."
    },
    {
        type: "single",
        question: "Pre puštanja chatbota u produkciju, tim sprovodi \"red teaming\" i pokušava da izazove štetne odgovore. Koji princip ova aktivnost najdirektnije podržava?",
        options: [
            "Inkluzivnost (Inclusiveness)",
            "Pouzdanost i bezbednost (Reliability and safety)",
            "Transparentnost (Transparency)",
            "Privatnost i zaštita (Privacy and security)"
        ],
        correct: 1,
        explanation: "Red teaming otkriva načine na koje sistem može da proizvede štetne ili nebezbedne izlaze pre nego što dođe do korisnika, pa podržava pouzdanost i bezbednost."
    }
]);

// --- OBLAST 2: Generativni AI modeli i promptovi ---
addQuestions(2, [
    {
        type: "single",
        question: "Kako veliki jezički model (LLM) generiše odgovor?",
        options: [
            "Pretražuje internet i kopira najrelevantniju stranicu",
            "Predviđa sledeći token na osnovu prethodnih tokena, jedan po jedan",
            "Bira odgovor iz unapred napisane baze odgovora",
            "Izvršava SQL upit nad bazom znanja"
        ],
        correct: 1,
        explanation: "LLM (zasnovan na transformer arhitekturi) generiše tekst tako što na osnovu konteksta predviđa najverovatniji sledeći token, pa taj token dodaje kontekstu i ponavlja postupak."
    },
    {
        type: "single",
        question: "Šta je token u kontekstu jezičkih modela?",
        options: [
            "Ključ za autentifikaciju na Azure resursu",
            "Osnovna jedinica teksta koju model obrađuje (reč, deo reči ili znak)",
            "Jedna rečenica u promptu",
            "Jedan poziv API-ja"
        ],
        correct: 1,
        explanation: "Model tekst deli na tokene, koji mogu biti cele reči, delovi reči ili znakovi interpunkcije. Ograničenja konteksta i naplata računaju se u tokenima."
    },
    {
        type: "single",
        question: "Šta su embeddings (ugrađeni vektori)?",
        options: [
            "Slike ugrađene u PDF dokument",
            "Numerički vektori koji predstavljaju značenje teksta, tako da slični pojmovi imaju bliske vektore",
            "Kompresovani audio zapisi",
            "Šifrovane lozinke korisnika"
        ],
        correct: 1,
        explanation: "Embeddings su vektori brojeva koji hvataju semantičko značenje. Koriste se za semantičku pretragu, RAG i poređenje sličnosti (npr. model text-embedding-3-large)."
    },
    {
        type: "single",
        question: "Želite da odgovori modela budu što dosledniji i predvidljiviji (npr. za izvlačenje podataka). Kako podešavate parametar temperature?",
        options: [
            "Postavljate visoku vrednost, npr. 1.5",
            "Postavljate nisku vrednost, npr. 0 do 0.2",
            "Temperature ne utiče na doslednost",
            "Postavljate temperature na broj tokena odgovora"
        ],
        correct: 1,
        explanation: "Niska temperature daje determinističnije i fokusiranije odgovore. Visoka temperature povećava nasumičnost i kreativnost."
    },
    {
        type: "single",
        question: "Koji parametar ograničava maksimalnu dužinu odgovora modela?",
        options: [
            "temperature",
            "top_p",
            "max_tokens (ili max_completion_tokens / max_output_tokens)",
            "frequency_penalty"
        ],
        correct: 2,
        explanation: "Parametar za maksimalan broj tokena u odgovoru ograničava dužinu izlaza. Tačan naziv zavisi od API-ja i modela (max_tokens, max_completion_tokens ili max_output_tokens)."
    },
    {
        type: "matrix",
        question: "Za svaku tvrdnju o parametrima modela izaberite Da ako je tačna, a Ne ako nije.",
        statements: [
            "top_p ograničava izbor sledećeg tokena na najverovatnije tokene čija ukupna verovatnoća dostiže zadatu vrednost.",
            "frequency_penalty smanjuje ponavljanje istih reči u odgovoru.",
            "Stop sequence povećava kreativnost modela."
        ],
        correct: [true, true, false],
        explanation: "top_p (nucleus sampling) bira iz skupa najverovatnijih tokena. frequency_penalty smanjuje ponavljanje. Stop sequence samo zaustavlja generisanje kada se pojavi zadati niz i ne utiče na kreativnost."
    },
    {
        type: "single",
        question: "Šta je sistemska poruka (system prompt / system message)?",
        options: [
            "Poruka o grešci koju vraća Azure",
            "Instrukcije koje definišu ulogu, ton, pravila i ograničenja modela za ceo razgovor",
            "Prvo pitanje korisnika",
            "Log zapis o korišćenju tokena"
        ],
        correct: 1,
        explanation: "Sistemska poruka postavlja ponašanje modela: ulogu (npr. 'Ti si asistent za IT podršku'), stil, format odgovora i ograničenja. Korisničke poruke sadrže konkretna pitanja."
    },
    {
        type: "multi",
        requiredCount: 2,
        question: "Koje dve tehnike najviše poboljšavaju kvalitet promptova? (Izaberite dva odgovora)",
        options: [
            "Jasno navesti zadatak, kontekst i željeni format izlaza",
            "Dati nekoliko primera željenog ulaza i izlaza (few-shot)",
            "Pisati što kraće promptove bez konteksta",
            "Postaviti temperature na najveću vrednost"
        ],
        correct: [0, 1],
        explanation: "Jasne instrukcije sa kontekstom i formatom, kao i few-shot primeri, značajno poboljšavaju tačnost i doslednost odgovora."
    },
    {
        type: "single",
        question: "U promptu dajete modelu dva primera recenzija sa oznakom sentimenta, a zatim treću recenziju bez oznake. Kako se zove ova tehnika?",
        options: [
            "Zero-shot prompting",
            "Few-shot prompting",
            "Fine-tuning",
            "Retrieval-augmented generation"
        ],
        correct: 1,
        explanation: "Few-shot prompting znači da u promptu date nekoliko primera zadatka. Zero-shot je zadatak bez primera. Fine-tuning menja težine modela dodatnom obukom."
    },
    {
        type: "single",
        question: "Kompanija želi da chatbot odgovara na pitanja na osnovu internih dokumenata koji se često menjaju, bez ponovne obuke modela. Koji pristup je najprikladniji?",
        options: [
            "Fine-tuning modela svake nedelje",
            "Retrieval-augmented generation (RAG): pronalaženje relevantnih delova dokumenata i njihovo dodavanje u prompt",
            "Povećanje temperature",
            "Treniranje sopstvenog modela od nule"
        ],
        correct: 1,
        explanation: "RAG utemeljuje (grounding) odgovore u aktuelnim podacima tako što u prompt dodaje pronađene relevantne delove dokumenata. Ne zahteva ponovnu obuku kada se dokumenti promene."
    },
    {
        type: "single",
        question: "Šta je \"halucinacija\" generativnog AI modela?",
        options: [
            "Odgovor koji zvuči uverljivo, ali sadrži netačne ili izmišljene informacije",
            "Greška u mrežnoj konekciji",
            "Odgovor koji je prekinut zbog max_tokens",
            "Generisanje slike umesto teksta"
        ],
        correct: 0,
        explanation: "Halucinacija je uverljiv, ali netačan ili izmišljen sadržaj. Smanjuje se utemeljenjem (RAG), jasnim instrukcijama i proverom (npr. groundedness detection)."
    },
    {
        type: "single",
        question: "Potreban vam je model koji rešava složene višekoračne probleme (matematika, planiranje, analiza koda), čak i ako je sporiji. Koju vrstu modela birate?",
        options: [
            "Reasoning model (npr. o-serija ili GPT-5 sa rasuđivanjem)",
            "Embedding model",
            "Model za generisanje slika",
            "Model za prepoznavanje govora"
        ],
        correct: 0,
        explanation: "Reasoning modeli pre odgovora \"razmišljaju\" kroz više koraka i daju bolje rezultate na složenim zadacima, uz veću latenciju i trošak."
    },
    {
        type: "single",
        question: "Aplikacija treba da radi na uređaju sa ograničenim resursima i da obavlja jednostavne zadatke uz nisku cenu. Koju vrstu modela razmatrate?",
        options: [
            "Najveći dostupni frontier model",
            "Mali jezički model (SLM), npr. iz Phi porodice",
            "Model za generisanje videa",
            "Embedding model"
        ],
        correct: 1,
        explanation: "Mali jezički modeli (Small Language Models, npr. Microsoft Phi) su brži i jeftiniji, a mogu da rade i lokalno na uređaju. Dovoljni su za jednostavnije zadatke."
    },
    {
        type: "single",
        question: "Gde u Microsoft Foundry-ju upoređujete modele po kvalitetu, ceni i brzini pre nego što izaberete koji ćete postaviti?",
        options: [
            "U katalogu modela, preko model kartica i benchmark tabela (leaderboards)",
            "U Azure Monitor log-ovima",
            "U Content Understanding Studiju",
            "U Speech Studiju"
        ],
        correct: 0,
        explanation: "Katalog modela u Foundry-ju prikazuje model kartice (mogućnosti, licenca, cena) i benchmark tabele za poređenje modela po kvalitetu, ceni i brzini."
    },
    {
        type: "single",
        question: "Koja opcija postavljanja (deployment type) obezbeđuje rezervisan, predvidiv kapacitet obrade za produkciju sa velikim i stalnim opterećenjem?",
        options: [
            "Global Standard (plaćanje po tokenu)",
            "Provisioned (rezervisane jedinice propusnosti, PTU)",
            "Global Batch",
            "Developer (trial)"
        ],
        correct: 1,
        explanation: "Provisioned deployment rezerviše kapacitet (Provisioned Throughput Units) i daje predvidivu latenciju. Standard tipovi se plaćaju po tokenu, a Batch služi za asinhronu obradu velikih količina zahteva uz nižu cenu."
    },
    {
        type: "single",
        question: "Morate da obradite milion zahteva preko noći, a odgovori vam ne trebaju odmah. Koji tip postavljanja je najekonomičniji?",
        options: [
            "Provisioned",
            "Global Batch",
            "Standard sa visokim temperature",
            "Real-time Standard"
        ],
        correct: 1,
        explanation: "Batch deployment obrađuje velike količine zahteva asinhrono (obično u roku od 24 sata) po nižoj ceni od standardnih poziva u realnom vremenu."
    },
    {
        type: "single",
        question: "Kada je fine-tuning bolji izbor od prompt inženjeringa i RAG-a?",
        options: [
            "Kada model treba da zna aktuelne podatke koji se menjaju svakog dana",
            "Kada model treba dosledno da prati specifičan stil, format ili zadatak koji se teško opisuje u promptu, a imate dovoljno primera za obuku",
            "Uvek, jer je fine-tuning najjeftiniji",
            "Kada želite da smanjite broj tokena u promptu na nulu"
        ],
        correct: 1,
        explanation: "Fine-tuning prilagođava model dodatnom obukom na primerima i koristan je za specifičan stil ili zadatak. Za aktuelne podatke bolji je RAG, a prompt inženjering je uvek prvi i najjeftiniji korak."
    },
    {
        type: "single",
        question: "Šta je kontekstni prozor (context window) modela?",
        options: [
            "Prozor u Foundry portalu za pisanje koda",
            "Maksimalan broj tokena (ulaz i izlaz zajedno) koje model može da obradi u jednom zahtevu",
            "Vreme koje model čeka na odgovor korisnika",
            "Broj modela koje možete uporediti istovremeno"
        ],
        correct: 1,
        explanation: "Context window je ograničenje ukupnog broja tokena (prompt, istorija razgovora i odgovor) koje model obrađuje u jednom pozivu."
    }
]);

// --- OBLAST 3: AI scenariji i izbor servisa ---
addQuestions(3, [
    {
        type: "single",
        question: "Kompanija želi automatski da pretvara snimke telefonskih poziva u tekst. Koji AI scenario je u pitanju?",
        options: [
            "Sinteza govora (text to speech)",
            "Prepoznavanje govora (speech to text)",
            "Computer vision",
            "Generisanje slika"
        ],
        correct: 1,
        explanation: "Pretvaranje govora u tekst je prepoznavanje govora (speech recognition / speech to text), npr. preko Azure Speech."
    },
    {
        type: "single",
        question: "Aplikacija za navigaciju treba da čita uputstva naglas vozaču. Koja mogućnost je potrebna?",
        options: [
            "Speech to text",
            "Text to speech (sinteza govora)",
            "Analiza sentimenta",
            "OCR"
        ],
        correct: 1,
        explanation: "Čitanje teksta naglas je sinteza govora (text to speech). Azure Speech nudi neuralne glasove i SSML za kontrolu izgovora."
    },
    {
        type: "single",
        question: "Kompanija dobija hiljade skeniranih faktura i želi automatski da izvuče broj fakture, dobavljača i ukupan iznos. Koji tip AI rada je u pitanju?",
        options: [
            "Generisanje slika",
            "Ekstrakcija informacija (information extraction) iz dokumenata",
            "Sinteza govora",
            "Analiza sentimenta"
        ],
        correct: 1,
        explanation: "Izvlačenje strukturiranih polja iz dokumenata je ekstrakcija informacija. U Foundry-ju se to radi preko Azure Content Understanding (npr. prebuilt-invoice)."
    },
    {
        type: "single",
        question: "Sistem treba samostalno da planira korake, poziva alate (pretraga, API za rezervacije) i izvršava višekoračne zadatke u ime korisnika. Kako se zove ovaj tip rešenja?",
        options: [
            "Agentni AI (AI agent)",
            "Klasifikacija slika",
            "Prepoznavanje entiteta",
            "Batch transkripcija"
        ],
        correct: 0,
        explanation: "AI agent koristi model, instrukcije i alate da bi samostalno zaključivao i preduzimao akcije. U Foundry-ju se gradi preko Foundry Agent Service."
    },
    {
        type: "single",
        question: "Prodavnica želi da kamera automatski prebroji proizvode na policama i označi njihove lokacije na slici. Koja computer vision tehnika je u pitanju?",
        options: [
            "Klasifikacija slike",
            "Detekcija objekata (object detection)",
            "OCR",
            "Generisanje slika"
        ],
        correct: 1,
        explanation: "Detekcija objekata pronalazi objekte na slici i vraća njihove granične okvire (bounding boxes). Klasifikacija samo dodeljuje oznaku celoj slici."
    },
    {
        type: "single",
        question: "Marketinški tim želi da iz tekstualnog opisa napravi ilustraciju za kampanju. Koja vrsta modela je potrebna?",
        options: [
            "Model za generisanje slika (npr. GPT-image serija)",
            "Model za prepoznavanje govora",
            "Model za analizu sentimenta",
            "Embedding model"
        ],
        correct: 0,
        explanation: "Generativni modeli za slike (npr. gpt-image-1 i noviji) prave nove slike na osnovu tekstualnog prompta."
    },
    {
        type: "matrix",
        question: "Za svaki scenario izaberite Da ako je odgovarajuća tehnika tačno navedena, a Ne ako nije.",
        statements: [
            "Pronalaženje imena ljudi i firmi u člancima → prepoznavanje entiteta (NER).",
            "Pretvaranje rukom pisanog formulara u digitalni tekst → OCR.",
            "Određivanje da li je recenzija pozitivna ili negativna → izdvajanje ključnih fraza."
        ],
        correct: [true, true, false],
        explanation: "NER pronalazi imena ljudi, organizacija i lokacija. OCR pretvara štampani i rukom pisani tekst sa slike u digitalni tekst. Ton recenzije određuje analiza sentimenta, a ne izdvajanje ključnih fraza."
    },
    {
        type: "single",
        question: "Aplikacija treba da prevede razgovor uživo sa engleskog na italijanski, tako da sagovornici čuju prevod. Koja mogućnost je potrebna?",
        options: [
            "Speech translation (prevod govora)",
            "Analiza sentimenta",
            "Content Understanding za dokumente",
            "Detekcija objekata"
        ],
        correct: 0,
        explanation: "Azure Speech translation prevodi govor u realnom vremenu u tekst ili govor na ciljnom jeziku."
    },
    {
        type: "single",
        question: "Kompanija ima hiljade sati video snimaka obuka i želi za svaki segment transkript, opis i sažetak, radi pretrage. Koji servis je najprikladniji?",
        options: [
            "Azure Content Understanding sa analizatorom za video (npr. prebuilt-videoSearch)",
            "Azure Language analiza sentimenta",
            "Image Analysis za jednu sliku",
            "Text to speech"
        ],
        correct: 0,
        explanation: "Content Understanding obrađuje video: deli ga na segmente i vraća transkript, ključne kadrove i opis ili sažetak, što je pogodno za pretragu (RAG)."
    },
    {
        type: "single",
        question: "Korisnik pošalje fotografiju kvara na mašini i pita model šta vidi i kako da reši problem. Koja mogućnost se koristi?",
        options: [
            "Multimodalni model koji razume slike u promptu (vision-enabled chat)",
            "Speech to text",
            "Generisanje slika",
            "Batch transkripcija"
        ],
        correct: 0,
        explanation: "Multimodalni modeli (npr. GPT-4o, GPT-4.1, GPT-5 serija) prihvataju sliku kao deo prompta i mogu da je opišu i analiziraju."
    },
    {
        type: "multi",
        requiredCount: 2,
        question: "Koja dva scenarija su primeri analize teksta (text analysis)? (Izaberite dva odgovora)",
        options: [
            "Automatsko otkrivanje jezika na kom je napisana poruka",
            "Pronalaženje i maskiranje ličnih podataka (PII) u imejlovima",
            "Generisanje fotografije proizvoda",
            "Pretvaranje teksta u govor"
        ],
        correct: [0, 1],
        explanation: "Otkrivanje jezika i PII detekcija su funkcije Azure Language servisa za analizu teksta. Generisanje slika i TTS nisu analiza teksta."
    },
    {
        type: "single",
        question: "Bezbednosni sistem treba da poredi lice osobe na ulazu sa fotografijom iz lične karte (1:1). Koju mogućnost koristi i šta je potrebno?",
        options: [
            "Face verification; pristup je ograničen (Limited Access) i traži odobrenu prijavu",
            "Image captioning; dostupno svima bez ograničenja",
            "OCR; dovoljan je bilo koji Azure nalog",
            "Speech diarization"
        ],
        correct: 0,
        explanation: "Poređenje dva lica (1:1) je Face verification. Prepoznavanje lica je pod politikom Limited Access i dostupno je samo odobrenim upravljanim klijentima i partnerima."
    },
    {
        type: "single",
        question: "Kontakt centar želi da iz snimaka poziva automatski izvuče teme razgovora, sentiment i ključne informacije. Koji prebuilt analizator Content Understanding-a je namenjen tome?",
        options: [
            "prebuilt-invoice",
            "prebuilt-callCenter",
            "prebuilt-layout",
            "prebuilt-imageSearch"
        ],
        correct: 1,
        explanation: "prebuilt-callCenter analizira snimke poziva i izvlači teme, sentiment i ključne informacije iz razgovora."
    },
    {
        type: "single",
        question: "Aplikacija za učenje jezika treba da oceni koliko tačno i tečno korisnik izgovara rečenice. Koja Azure Speech funkcija se koristi?",
        options: [
            "Pronunciation assessment",
            "Custom voice",
            "Batch synthesis",
            "Speech translation"
        ],
        correct: 0,
        explanation: "Pronunciation assessment ocenjuje tačnost, tečnost i potpunost izgovora i daje povratnu informaciju korisnicima koji uče jezik."
    }
]);

// --- OBLAST 4: Analiza teksta (dodatno) ---
addQuestions(4, [
    {
        type: "single",
        question: "Koja funkcija Azure Language servisa pronalazi i može da maskira lične podatke, kao što su brojevi telefona, imejl adrese i JMBG?",
        options: [
            "Key phrase extraction",
            "PII detection (detekcija ličnih podataka)",
            "Language detection",
            "Summarization"
        ],
        correct: 1,
        explanation: "PII detection pronalazi osetljive lične podatke u tekstu i vraća i redigovanu (maskiranu) verziju teksta."
    },
    {
        type: "single",
        question: "Dobijate poruke korisnika na nepoznatim jezicima i želite da ih prosledite odgovarajućem timu. Koju funkciju koristite prvo?",
        options: [
            "Language detection",
            "Entity linking",
            "Sentiment analysis",
            "Text to speech"
        ],
        correct: 0,
        explanation: "Language detection vraća jezik teksta (npr. naziv i ISO 639-1 kod) i ocenu pouzdanosti."
    },
    {
        type: "single",
        question: "Koja je razlika između ekstraktivnog i apstraktivnog sažimanja (summarization)?",
        options: [
            "Ekstraktivno bira najvažnije rečenice iz originalnog teksta, a apstraktivno piše novi sažetak sopstvenim rečima",
            "Ekstraktivno radi samo na slikama",
            "Apstraktivno samo briše interpunkciju",
            "Nema razlike"
        ],
        correct: 0,
        explanation: "Ekstraktivno sažimanje izdvaja ključne rečenice iz originala. Apstraktivno generiše novi, kraći tekst koji prenosi suštinu."
    },
    {
        type: "single",
        question: "Recenzija glasi: \"Hrana je bila odlična, ali je usluga bila spora.\" Koja funkcija vraća sentiment posebno za \"hrana\" i posebno za \"usluga\"?",
        options: [
            "Opinion mining (aspect-based sentiment)",
            "Language detection",
            "Key phrase extraction",
            "PII detection"
        ],
        correct: 0,
        explanation: "Opinion mining je proširenje analize sentimenta koje povezuje mišljenja sa konkretnim aspektima (targetima) u tekstu."
    },
    {
        type: "matrix",
        question: "Za svaku tvrdnju o rezultatima analize teksta izaberite Da ako je tačna, a Ne ako nije.",
        statements: [
            "Analiza sentimenta može da vrati oznaku 'mixed' za dokument sa pozitivnim i negativnim rečenicama.",
            "Entity recognition vraća kategoriju entiteta (npr. Person, Location, Organization).",
            "Key phrase extraction vraća ocenu pozitivnosti teksta."
        ],
        correct: [true, true, false],
        explanation: "Sentiment na nivou dokumenta može biti positive, neutral, negative ili mixed. NER vraća kategorije entiteta. Key phrase extraction vraća listu fraza, a ne ocenu sentimenta."
    },
    {
        type: "single",
        question: "Programer koristi Python SDK azure-ai-textanalytics. Koja metoda klijenta TextAnalyticsClient prepoznaje imenovane entitete?",
        options: [
            "recognize_entities",
            "analyze_sentiment",
            "extract_key_phrases",
            "detect_language"
        ],
        correct: 0,
        explanation: "recognize_entities vraća entitete sa kategorijom i ocenom pouzdanosti. Za PII postoji recognize_pii_entities, a za jezik detect_language."
    }
]);
