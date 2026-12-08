/**
 * Oblasti prate zvanični "Skills measured" za AI-901 (verzija od 15. aprila 2026).
 * group 1 = Identify AI concepts and capabilities (40–45%)
 * group 2 = Implement AI solutions by using Microsoft Foundry (55–60%)
 */
const CATEGORY_INFO = {
    1:  { name: "Responsible AI", group: 1 },
    2:  { name: "Generativni AI modeli i promptovi", group: 1 },
    3:  { name: "AI scenariji i izbor servisa", group: 1 },
    4:  { name: "Analiza teksta (Azure Language)", group: 1 },
    5:  { name: "Foundry portal i Foundry SDK", group: 2 },
    6:  { name: "Agenti u Foundry-ju", group: 2 },
    7:  { name: "Multimodalni audio (Chat API)", group: 2 },
    8:  { name: "Azure Speech (STT, TTS, prevod)", group: 2 },
    9:  { name: "Vizija i generisanje slika", group: 2 },
    10: { name: "Content Understanding", group: 2 }
};

const GROUPS = {
    1: { name: "Identifikovanje AI koncepata i mogućnosti", weight: 0.42 },
    2: { name: "Implementacija AI rešenja u Microsoft Foundry-ju", weight: 0.58 }
};

// Kratki nazivi oblasti sa rednim brojem (koriste se u bedževima i padajućem meniju)
const CATEGORIES = Object.fromEntries(
    Object.entries(CATEGORY_INFO).map(([id, c]) => [id, `${id}. ${c.name}`])
);

/**
 * Baza pitanja.
 * Tipovi pitanja:
 * - "single": jedan tačan odgovor (correct: index)
 * - "multi": više tačnih odgovora (correct: [index1, index2, ...], requiredCount: N)
 * - "matrix": tvrdnje Da/Ne (statements: [...], correct: [true, false, true])
 *
 * Nova pitanja se dodaju preko addQuestions(categoryId, [...]) u fajlovima data/questions-*.js;
 * id se dodeljuje automatski.
 */
const QUESTIONS_DB = [
    // --- OBLAST 5: Foundry portal i postavljanje modela ---
    {
        id: 1,
        category: 5,
        type: "single",
        question: "Razvijate aplikaciju koristeći Chat Completions API u Microsoft Foundry-ju. Koja podešavanja treba dodati u zahtev da bi model pored teksta vratio i govorni odgovor?",
        options: [
            'modalities: ["text", "audio"] uz objekat audio (npr. voice: "alloy", format: "wav")',
            'output_type: "speech" uz parametar language: "en-US"',
            'response_format: "mp3" uz objekat voice_settings',
            'stream: true uz parametar enable_tts: true'
        ],
        correct: 0,
        explanation: "Da bi multimodalni model vratio i govorni odgovor pored teksta, u zahtev se dodaje modalities: [\"text\", \"audio\"] zajedno sa objektom audio koji definiše glas (npr. voice: \"alloy\") i format (npr. format: \"wav\")."
    },
    {
        id: 2,
        category: 5,
        type: "single",
        question: "Želite da izvršite uporedno testiranje (benchmarking) do tri postavljena modela koristeći isti upit direktno u Microsoft Foundry portalu. Koju funkciju koristite?",
        options: [
            "Model catalog",
            "Compare models",
            "Batch evaluation",
            "Deployment details"
        ],
        correct: 1,
        explanation: "Funkcija 'Compare models' u Microsoft Foundry portalu omogućava uporedno testiranje do tri postavljena modela istim upitom."
    },
    {
        id: 3,
        category: 5,
        type: "single",
        question: "Upravo ste pokrenuli postavljanje (deployment) novog modela u Microsoft Foundry portalu. Koji status postavljanja (deployment status) potvrđuje da je model spreman za redovnu upotrebu?",
        options: [
            "Active",
            "Provisioned",
            "Succeeded",
            "Running"
        ],
        correct: 2,
        explanation: "Status 'Succeeded' potvrđuje da je postavljanje modela uspešno završeno i da je model spreman za upotrebu."
    },
    {
        id: 4,
        category: 5,
        type: "multi",
        requiredCount: 2,
        question: "Koja dva preduslova Microsoft navodi za postavljanje partnerskog ili community modela u Microsoft Foundry portalu? (Izaberite dva odgovora)",
        options: [
            "Uloga Cognitive Services Contributor (ili ekvivalentne dozvole)",
            "Dozvole za Azure Marketplace pretplatu",
            "Kreiran poseban Azure Kubernetes Service (AKS) klaster",
            "Uloga Billing Reader na nivou menadžment grupe"
        ],
        correct: [0, 1],
        explanation: "Za partnerske i community modele u Foundry portalu potrebni su uloga Cognitive Services Contributor (ili ekvivalentne RBAC dozvole) i dozvole za Azure Marketplace pretplatu."
    },
    {
        id: 5,
        category: 5,
        type: "single",
        question: "Preuzeli ste primer koda sa kartice Code u Microsoft Foundry portalu. U kom polju zahteva se prosleđuje deployment_name prilikom programskog pozivanja modela?",
        options: [
            "endpoint=deployment_name",
            "model=deployment_name",
            "deployment_id=deployment_name",
            "engine_version=deployment_name"
        ],
        correct: 1,
        explanation: "U Azure OpenAI / Foundry SDK-u naziv vašeg postavljanja (deployment_name) prosleđuje se kroz parametar model=deployment_name."
    },
    {
        id: 6,
        category: 5,
        type: "matrix",
        question: "Procenite tačnost sledećih tvrdnji o Foundry modelima i portalu (Da / Ne):",
        statements: [
            "Svaki Foundry model zahteva Azure Marketplace pretplatu.",
            "Nakon postavljanja možete uneti upit i videti izlaz u playground-u.",
            "Kartica Code prikazuje detalje za programski pristup."
        ],
        correct: [false, true, true],
        explanation: "Ne, Da, Da — Azure Marketplace pretplata je potrebna samo za partnerske i community modele, dok modeli koje direktno prodaje Azure to ne zahtevaju."
    },
    {
        id: 7,
        category: 5,
        type: "single",
        question: "Koji prekidač u gornjoj traci Microsoft Foundry portala treba da bude uključen da biste pratili aktuelnu Microsoft dokumentaciju?",
        options: [
            "Preview features",
            "New Foundry",
            "Classic Azure ML",
            "Developer mode"
        ],
        correct: 1,
        explanation: "Prekidač 'New Foundry' u gornjoj traci portala omogućava aktuelni korisnički interfejs opisan u zvaničnoj dokumentaciji."
    },
    {
        id: 8,
        category: 5,
        type: "single",
        question: "Želite da testirate govorne upite kod postavljenog multimodalnog modela u Microsoft Foundry portalu bez pisanja koda. Koji interfejs koristite?",
        options: [
            "Audio studio",
            "Chat playground",
            "Speech synthesizer",
            "Prompt flow"
        ],
        correct: 1,
        explanation: "Chat playground je dokumentovani interfejs za testiranje tekstualnih i govornih upita kod multimodalnih modela bez pisanja koda."
    },
    {
        id: 9,
        category: 5,
        type: "single",
        question: "Koju putanju u aktuelnom Microsoft Foundry portalu prvo birate da biste započeli novo postavljanje modela?",
        options: [
            "Management -> Deployments",
            "Discover -> Models",
            "Build -> Workspaces",
            "Assets -> Endpoints"
        ],
        correct: 1,
        explanation: "Putanja 'Discover -> Models' u aktuelnom Foundry portalu služi za pregled kataloga i pokretanje novog postavljanja modela."
    },
    {
        id: 10,
        category: 5,
        type: "multi",
        requiredCount: 3,
        question: "Koje tri tvrdnje tačno povezuju funkcije Microsoft Foundry portala sa njihovim namenama? (Izaberite tri odgovora)",
        options: [
            "Discover models — pokretanje novog postavljanja modela",
            "Deployment details page — pregled krajnjih tačaka (endpoints) i ključeva",
            "Code tab — pregled detalja i primera za programski pristup",
            "Compare models — automatsko fino podešavanje (fine-tuning) težina modela"
        ],
        correct: [0, 1, 2],
        explanation: "Discover models pokreće novo postavljanje, Deployment details page prikazuje krajnje tačke i ključeve, a Code tab daje detalje za programski pristup."
    },
    {
        id: 11,
        category: 5,
        type: "multi",
        requiredCount: 2,
        question: "Koje dve radnje Microsoft navodi nakon otvaranja postavljenog modela u playground-u? (Izaberite dva odgovora)",
        options: [
            "Unos upita (prompta) i pregled izlaza modela",
            "Izbor kartice Code za pregled detalja programskog pristupa",
            "Brisanje Azure pretplate radi uštede resursa",
            "Preuzimanje binarnih težina modela na lokalni računar"
        ],
        correct: [0, 1],
        explanation: "U playground-u možete odmah testirati model unosom upita i pregledom izlaza, ili izabrati karticu Code radi dobijanja koda i kredencijala za aplikaciju."
    },
    {
        id: 12,
        category: 5,
        type: "single",
        question: "Postavili ste model pod nazivom 'ops-assistant'. Koji deo Python koda iz primera sa kartice Code prosleđuje ovaj naziv prilikom poziva?",
        options: [
            'deployment="ops-assistant"',
            'model="ops-assistant"',
            'assistant_name="ops-assistant"',
            'target="ops-assistant"'
        ],
        correct: 1,
        explanation: "Naziv postavljenog modela prosleđuje se kroz parametar model=\"ops-assistant\"."
    },

    // --- OBLAST 7: Multimodalni audio zahtevi (Chat Completions API) ---
    {
        id: 13,
        category: 7,
        type: "single",
        question: "Koja struktura koda se koristi u Chat Completions zahtevu za slanje govornog upita direktno kao ugrađenih (inline) kodiranih audio podataka?",
        options: [
            'type: "input_audio" sa objektom input_audio koji sadrži kodirane podatke (data) i format: "wav"',
            'type: "audio_stream" sa parametrom base64_string',
            'type: "voice_blob" sa parametrom encoding: "utf-8"',
            'type: "audio_url" sa lokalnom putanjom C:\\audio.wav'
        ],
        correct: 0,
        explanation: "Za inline slanje zvuka u zahtevu koristi se stavka sadržaja type: \"input_audio\" sa objektom input_audio koji sadrži data i format (npr. \"wav\")."
    },
    {
        id: 14,
        category: 7,
        type: "multi",
        requiredCount: 2,
        question: "Koja dva elementa zahteva su potrebna da bi postavljeni multimodalni model prihvatio govorni upit i vratio govorni odgovor? (Izaberite dva odgovora)",
        options: [
            "input_audio u korisničkom sadržaju (user content)",
            'modalities: ["text", "audio"]',
            'response_type: "voice_only"',
            "enable_speech_recognition: true"
        ],
        correct: [0, 1],
        explanation: "Potrebno je proslediti input_audio u korisničkom sadržaju kao ulaz, i postaviti modalities: [\"text\", \"audio\"] da bi model vratio govorni izlaz."
    },
    {
        id: 15,
        category: 7,
        type: "single",
        question: "Koji tip stavke sadržaja se koristi u multimodalnom zahtevu kada se audio fajl nalazi na dostupnoj lokaciji u oblaku (cloud)?",
        options: [
            "input_audio",
            "audio_url",
            "cloud_audio_ref",
            "blob_audio"
        ],
        correct: 1,
        explanation: "Kada se audio fajl nalazi na dostupnoj lokaciji u oblaku, koristi se tip stavke sadržaja 'audio_url'."
    },
    {
        id: 16,
        category: 7,
        type: "matrix",
        question: "Procenite tačnost sledećih tvrdnji o audio funkcionalnostima u Microsoft Foundry-ju (Da / Ne):",
        statements: [
            "Modeli sa podrškom za zvuk uvode audio modalitet u postojeći Chat Completions API.",
            "U Chat playground-u možete snimiti i priložiti audio fajlove.",
            "Dokumentovano mesto za testiranje gpt-4o-mini-audio-preview modela je Audio playground."
        ],
        correct: [true, true, false],
        explanation: "Da, Da, Ne — Za testiranje gpt-4o-mini-audio-preview modela koristi se Chat playground, a ne nepostojeći Audio playground."
    },
    {
        id: 17,
        category: 7,
        type: "single",
        question: "Šta mora postojati u vašem Microsoft Foundry projektu pre nego što pošaljete audio u Chat Completions zahtevu?",
        options: [
            "Postavljeni Chat Completions model sa podrškom za zvuk i slike",
            "Poseban Azure Speech-to-Text resurs povezan preko webhook-a",
            "Konfigurisan Azure Cognitive Search indeks",
            "Aktivirana Azure Media Services licenca"
        ],
        correct: 0,
        explanation: "Preduslov za slanje zvuka u Chat Completions zahtevu je postojanje postavljenog Chat Completions modela koji podržava audio i slike."
    },
    {
        id: 18,
        category: 7,
        type: "multi",
        requiredCount: 2,
        question: "Koje dve radnje odgovaraju slanju govornog upita postavljenom multimodalnom modelu putem koda? (Izaberite dva odgovora)",
        options: [
            "Dodavanje stavke input_audio sa kodiranim podacima i formatom",
            "Dodavanje tekstualne stavke (text) u poruku radi usmeravanja modela",
            "Konvertovanje audio zapisa u CSV tabelu frekvencija",
            "Slanje zahteva isključivo preko FTP protokola"
        ],
        correct: [0, 1],
        explanation: "U listu sadržaja (content) korisničke poruke dodaje se stavka input_audio (sa podacima i formatom) uz tekstualnu stavku (text) koja daje instrukciju modelu."
    },
    {
        id: 19,
        category: 7,
        type: "multi",
        requiredCount: 3,
        question: "Koje tri tvrdnje tačno povezuju multimodalne audio pojmove sa njihovim ulogama? (Izaberite tri odgovora)",
        options: [
            "audio_url — prosleđivanje zvuka sa dostupne lokacije u oblaku",
            'modalities: ["text", "audio"] — zahtev za tekstualnim i govornim odgovorom',
            "input_audio — slanje kodiranih audio podataka ugrađeno (inline) u zahtev",
            "voice: 'alloy' — isključivanje tekstualnog izlaza iz odgovora"
        ],
        correct: [0, 1, 2],
        explanation: "audio_url referencira fajl u oblaku, modalities: [\"text\", \"audio\"] traži oba modaliteta u izlazu, a input_audio šalje kodirane podatke inline."
    },
    {
        id: 20,
        category: 7,
        type: "single",
        question: "Koja tvrdnja najbolje opisuje ulogu parametra audio_url u multimodalnom chat zahtevu?",
        options: [
            "Omogućava modelu da čita zvuk sa dostupne lokacije u oblaku",
            "Preuzima i trajno skladišti MP3 fajlove na lokalni disk korisnika",
            "Konvertuje tekstualni odgovor modela u javni URL link",
            "Ograničava trajanje audio zapisa na maksimalno 5 sekundi"
        ],
        correct: 0,
        explanation: "Parametar audio_url omogućava modelu da pristupi i obradi audio zapis koji se nalazi na dostupnoj lokaciji u oblaku."
    },

    // --- OBLAST 10: Content Understanding (dokumenti) ---
    {
        id: 21,
        category: 10,
        type: "single",
        question: "Koji osnovni analizator (baseAnalyzerId) u Python-u koristite pri kreiranju prilagođenog analizatora za poslovne obrasce?",
        options: [
            "prebuilt-invoice",
            "prebuilt-document",
            "prebuilt-layout",
            "prebuilt-read"
        ],
        correct: 1,
        explanation: "Prilikom kreiranja prilagođenog analizatora za dokumente i poslovne obrasce, kao baseAnalyzerId koristi se 'prebuilt-document'."
    },
    {
        id: 22,
        category: 10,
        type: "single",
        question: "Koji unapred izgrađeni analizator koristite za izdvajanje strukturiranih polja iz faktura (dobavljač, datum, ukupan iznos) uz minimalno podešavanje?",
        options: [
            "prebuilt-receipt",
            "prebuilt-invoice",
            "prebuilt-documentFieldSchema",
            "prebuilt-taxForm"
        ],
        correct: 1,
        explanation: "Analizator 'prebuilt-invoice' je specijalizovan za automatsko izdvajanje ključnih polja iz faktura uz minimalno podešavanje."
    },
    {
        id: 23,
        category: 10,
        type: "single",
        question: "Koju vrednost treba proslediti za ID analizatora u Python aplikaciji koja šalje fakturu u Azure Content Understanding?",
        options: [
            'analyzer_id="prebuilt-invoice"',
            'analyzer_id="custom-billing"',
            'analyzer_id="prebuilt-documentFields"',
            'analyzer_id="invoice-ocr-v1"'
        ],
        correct: 0,
        explanation: "U Python SDK-u prosleđuje se analyzer_id=\"prebuilt-invoice\"."
    },
    {
        id: 24,
        category: 10,
        type: "single",
        question: "Imate različite tipove obrazaca i želite da izvučete slobodne parove ključ-vrednost bez unapred definisane šeme. Koji analizator treba koristiti?",
        options: [
            "prebuilt-documentFields",
            "prebuilt-invoice",
            "prebuilt-documentFieldSchema",
            "prebuilt-businessCard"
        ],
        correct: 0,
        explanation: "Analizator 'prebuilt-documentFields' služi za izvlačenje opštih parova ključ-vrednost iz dokumenata bez unapred definisane šeme."
    },
    {
        id: 25,
        category: 10,
        type: "multi",
        requiredCount: 3,
        question: "Koje tri tvrdnje tačno povezuju analizatore i opcije Azure Content Understanding-a sa njihovim namenama? (Izaberite tri odgovora)",
        options: [
            "prebuilt-invoice — izdvajanje strukturiranih podataka iz faktura",
            "prebuilt-documentFieldSchema — predlaganje odgovarajuće šeme polja za novi obrazac",
            "enableOcr — obrada skeniranih dokumenata i PDF-ova zasnovanih na slikama",
            "prebuilt-documentFields — transkripcija govornih sastanaka u tekst"
        ],
        correct: [0, 1, 2],
        explanation: "prebuilt-invoice obrađuje fakture, prebuilt-documentFieldSchema predlaže šemu polja, a enableOcr omogućava čitanje skeniranih PDF dokumenata."
    },
    {
        id: 26,
        category: 10,
        type: "matrix",
        question: "Procenite tačnost sledećih tvrdnji o analizatorima dokumenata (Da / Ne):",
        statements: [
            "prebuilt-documentFieldSchema može da predloži šemu za novi tip dokumenta.",
            "estimateFieldSourceAndConfidence vraća broj stranice, granični okvir i pouzdanost.",
            "prebuilt-documentFields služi za transkripciju zvuka."
        ],
        correct: [true, true, false],
        explanation: "Da, Da, Ne — prebuilt-documentFields služi za izvlačenje parova ključ-vrednost iz dokumenata, a ne za transkripciju zvuka."
    },
    {
        id: 27,
        category: 10,
        type: "single",
        question: "Dobili ste novi tip poslovnog obrasca i želite da Foundry Tools automatski predloži odgovarajuću šemu polja pre nego što napravite prilagođeni analizator. Koji analizator koristite?",
        options: [
            "prebuilt-documentFieldSchema",
            "prebuilt-invoice",
            "prebuilt-layout",
            "prebuilt-schemaGenerator"
        ],
        correct: 0,
        explanation: "Analizator 'prebuilt-documentFieldSchema' analizira primer novog dokumenta i predlaže odgovarajuću šemu polja."
    },
    {
        id: 28,
        category: 10,
        type: "multi",
        requiredCount: 2,
        question: "Kreirate prilagođeni analizator koji treba da čita skenirane PDF obrasce troškova (zasnovane na slikama) i da za svako izdvojeno polje vrati lokaciju na stranici i pouzdanost. Koje dve opcije konfiguracije su potrebne? (Izaberite dva odgovora)",
        options: [
            "enableOcr",
            "estimateFieldSourceAndConfidence",
            "enableAudioTranscription",
            "disableLayoutAnalysis"
        ],
        correct: [0, 1],
        explanation: "Opcija enableOcr omogućava čitanje teksta sa skeniranih slika/PDF-ova, dok estimateFieldSourceAndConfidence vraća broj stranice, okvir i ocenu pouzdanosti."
    },
    {
        id: 29,
        category: 10,
        type: "single",
        question: "Šta programer treba da uradi nakon što preuzme i izmeni šemu unapred izgrađenog analizatora kako bi obezbedio stabilan rad u produkciji kroz različite verzije API-ja?",
        options: [
            "Napraviti kopiju unapred izgrađenog analizatora i koristiti tu kopiju",
            "Svaki dan ponovo pokretati obuku nad osnovnim modelom",
            "Isključiti proveru verzije API-ja u zaglavlju zahteva",
            "Koristiti isključivo prebuilt-documentFields bez šeme"
        ],
        correct: 0,
        explanation: "Najbolja praksa za očuvanje stabilnosti kroz različite verzije API-ja jeste pravljenje sopstvene kopije unapred izgrađenog analizatora i korišćenje te kopije."
    },
    {
        id: 30,
        category: 10,
        type: "single",
        question: "Koju metodu generisanja koristite pri definisanju prilagođenog polja za broj fakture (invoice_number) koje treba direktno izvući iz dokumenta?",
        options: [
            "method=GenerationMethod.EXTRACT",
            "method=GenerationMethod.SUMMARIZE",
            "method=GenerationMethod.TRANSLATE",
            "method=GenerationMethod.CLASSIFY"
        ],
        correct: 0,
        explanation: "Za direktno izdvajanje vrednosti polja iz teksta dokumenta koristi se method=GenerationMethod.EXTRACT."
    },

    // --- OBLAST 4: Analiza teksta (Azure Language) ---
    {
        id: 31,
        category: 4,
        type: "matrix",
        question: "Procenite tačnost sledećih tvrdnji o tehnikama analize teksta u Azure Language servisu (Da / Ne):",
        statements: [
            "Izdvajanje ključnih reči (keyword extraction) pronalazi glavne koncepte u tekstu.",
            "Detekcija entiteta (entity detection) kategoriše ljude i organizacije.",
            "Sažimanje (summarization) je najbolja tehnika za dodelu pozitivnih, neutralnih ili negativnih oznaka."
        ],
        correct: [true, true, false],
        explanation: "Da, Da, Ne — Za dodelu pozitivnih, neutralnih ili negativnih oznaka koristi se analiza sentimenta (sentiment analysis), a ne sažimanje."
    },
    {
        id: 32,
        category: 4,
        type: "single",
        question: "Koju metodu u Azure Text Analytics Python SDK-u koristite za dobijanje glavnih tema (doc.key_phrases) iz teksta?",
        options: [
            "extract_key_phrases",
            "analyze_sentiment",
            "recognize_entities",
            "extract_summary"
        ],
        correct: 0,
        explanation: "Metoda extract_key_phrases izdvaja glavne fraze i teme iz prosleđenih dokumenata."
    },
    {
        id: 33,
        category: 4,
        type: "single",
        question: "Koju tehniku analize teksta treba koristiti za klasifikaciju kratkih recenzija proizvoda kao pozitivnih, neutralnih ili negativnih?",
        options: [
            "Detekcija jezika (Language detection)",
            "Analiza sentimenta (Sentiment analysis)",
            "Prepoznavanje entiteta (Entity detection)",
            "Sažimanje (Summarization)"
        ],
        correct: 1,
        explanation: "Analiza sentimenta (Sentiment analysis) procenjuje emocionalni ton teksta i dodeljuje oznake poput pozitivnog, neutralnog ili negativnog."
    },
    {
        id: 34,
        category: 4,
        type: "single",
        question: "Koju tehniku koristite za automatsku identifikaciju ljudi, organizacija i lokacija pomenutih u imejlovima korisničke podrške?",
        options: [
            "Izdvajanje ključnih reči (Keyword extraction)",
            "Detekcija entiteta (Entity detection)",
            "Analiza sentimenta (Sentiment analysis)",
            "Sažimanje (Summarization)"
        ],
        correct: 1,
        explanation: "Detekcija entiteta (Entity detection / NER) prepoznaje i kategoriše imenovane stavke kao što su ljudi, organizacije i lokacije."
    },
    {
        id: 35,
        category: 4,
        type: "multi",
        requiredCount: 3,
        question: "Koje tri tvrdnje tačno povezuju tehnike analize teksta sa njihovim izlazima? (Izaberite tri odgovora)",
        options: [
            "Keyword extraction — izdvajanje glavnih tema i ključnih pojmova",
            "Entity detection — prepoznavanje imenovanih stavki poput organizacija i lokacija",
            "Summarization — stvaranje kratke, sažete verzije dužeg teksta",
            "Sentiment analysis — prevođenje teksta sa srpskog na engleski jezik"
        ],
        correct: [0, 1, 2],
        explanation: "Keyword extraction izvlači glavne teme, Entity detection prepoznaje organizacije/lokacije/ljude, a Summarization skraćuje duge tekstove."
    },
    {
        id: 36,
        category: 4,
        type: "single",
        question: "Koja tehnika analize teksta je najprikladnija za kreiranje kratke, sažete verzije dugog izveštaja o tehničkom incidentu?",
        options: [
            "Sažimanje (Summarization)",
            "Analiza sentimenta (Sentiment analysis)",
            "Detekcija entiteta (Entity detection)",
            "Tokenizacija reči"
        ],
        correct: 0,
        explanation: "Sažimanje (Summarization) generiše koncizan pregled najvažnijih informacija iz dugačkog dokumenta."
    },
    {
        id: 37,
        category: 4,
        type: "multi",
        requiredCount: 2,
        question: "Koja dva izlaza su uobičajeno povezana sa analizom sentimenta u Azure Language servisu? (Izaberite dva odgovora)",
        options: [
            "Oznaka sentimenta na nivou dokumenta (npr. positive, neutral, negative)",
            "Ocene pouzdanosti (confidence scores) za svaki sentiment",
            "Lista poštanskih adresa svih pomenutih korisnika",
            "Audio zapis pročitanog teksta"
        ],
        correct: [0, 1],
        explanation: "Analiza sentimenta vraća ukupnu oznaku sentimenta (npr. positive/negative/neutral) zajedno sa numeričkim ocenama pouzdanosti (confidence scores)."
    },
    {
        id: 38,
        category: 4,
        type: "single",
        question: "Koju metodu u Python SDK-u pozivate za dobijanje ukupnog sentimenta za svaku recenziju (doc.sentiment)?",
        options: [
            "analyze_sentiment",
            "get_opinion_mining",
            "extract_key_phrases",
            "detect_emotion"
        ],
        correct: 0,
        explanation: "Metoda analyze_sentiment vraća objekte dokumenata koji sadrže svojstvo doc.sentiment."
    },
    {
        id: 39,
        category: 4,
        type: "single",
        question: "Maloprodajna kompanija želi da dobije kratku listu glavnih tema o kojima kupci pišu u tiketima podrške, bez generisanja prepričanog pasusa. Koju tehniku treba da koristi?",
        options: [
            "Izdvajanje ključnih reči (Keyword extraction)",
            "Sažimanje (Summarization)",
            "Analiza sentimenta (Sentiment analysis)",
            "Mašinsko prevođenje"
        ],
        correct: 0,
        explanation: "Izdvajanje ključnih reči (Keyword extraction) vraća listu glavnih pojmova i tema bez pisanja prepričanog pasusa."
    },
    {
        id: 40,
        category: 4,
        type: "multi",
        requiredCount: 2,
        question: "Koje dve tehnike treba kombinovati da bi se odredilo da li je recenzija pozitivna ili negativna i da bi se napravila kratka sažeta verzija dugog transkripta sastanka? (Izaberite dva odgovora)",
        options: [
            "Sentiment analysis",
            "Summarization",
            "Entity linking",
            "Language detection"
        ],
        correct: [0, 1],
        explanation: "Sentiment analysis određuje da li je recenzija pozitivna ili negativna, dok Summarization pravi kratku sažetu verziju dugog transkripta."
    },

    // --- OBLAST 1: Responsible AI (odgovornost i pravičnost) ---
    {
        id: 41,
        category: 1,
        type: "single",
        question: "Koju liniju koda programer treba da upotrebi kako bi sačuvao zapis pregleda pre postavljanja AI modela radi obezbeđivanja odgovornosti (accountability)?",
        options: [
            "audit_log.append(review)",
            "model.delete_logs()",
            "review.ignore_warnings()",
            "cache.clear(review)"
        ],
        correct: 0,
        explanation: "Dodavanje zapisa pregleda u revizorski dnevnik (audit_log.append(review)) obezbeđuje sledljivost i odgovornost pre postavljanja modela."
    },
    {
        id: 42,
        category: 1,
        type: "multi",
        requiredCount: 2,
        question: "Koja dva pitanja tim treba da postavi pri proveri odgovornosti (accountability) AI rešenja? (Izaberite dva odgovora)",
        options: [
            "Ko je zadužen za reagovanje na incidente kada model napravi grešku?",
            "Ko odobrava postavljanje modela u produkciju?",
            "Koju boju dugmeta korisnici najviše vole u interfejsu?",
            "Koliko gigabajta RAM-a ima lokalni laptop programera?"
        ],
        correct: [0, 1],
        explanation: "Odgovornost (accountability) zahteva jasno definisanje vlasništva nad incidentima i ljudsko odobrenje za postavljanje modela u produkciju."
    },
    {
        id: 43,
        category: 1,
        type: "single",
        question: "Dva kandidata sa veoma sličnim finansijskim stanjem dobijaju različite odluke o odobrenju kredita zbog pripadnosti različitim demografskim grupama. Koji princip odgovorne AI je direktno pogođen?",
        options: [
            "Pravičnost (Fairness)",
            "Pouzdanost i bezbednost (Reliability and safety)",
            "Privatnost i sigurnost (Privacy and security)",
            "Transparentnost (Transparency)"
        ],
        correct: 0,
        explanation: "Princip pravičnosti (Fairness) zahteva da AI sistemi tretiraju sve ljude jednako i bez pristrasnosti prema sličnim demografskim grupama."
    },
    {
        id: 44,
        category: 1,
        type: "single",
        question: "Koja radnja je najuže povezana sa odgovornošću (accountability), a ne sa transparentnošću, privatnošću ili inkluzivnošću?",
        options: [
            "Dokumentovanje ko je izmenio model i zašto",
            "Šifrovanje ličnih podataka korisnika u bazi",
            "Dodavanje podrške za čitače ekrana za slepe osobe",
            "Prikazivanje objašnjenja korisniku kako radi algoritam"
        ],
        correct: 0,
        explanation: "Vođenje evidencije o tome ko je izmenio model i iz kog razloga direktno podržava princip odgovornosti (accountability)."
    },
    {
        id: 45,
        category: 1,
        type: "matrix",
        question: "Procenite tačnost sledećih tvrdnji o principu pravičnosti (Fairness) u odgovornoj AI (Da / Ne):",
        statements: [
            "Pravičnost znači izbegavanje različitog (pristrasnog) uticaja na slične grupe.",
            "Podaci iz stvarnog sveta pomažu u proceni pravičnosti modela.",
            "Pravičnost se prvenstveno odnosi na prikazivanje unutrašnjeg rada modela korisnicima."
        ],
        correct: [true, true, false],
        explanation: "Da, Da, Ne — Prikazivanje unutrašnjeg rada modela korisnicima pripada principu transparentnosti (Transparency), a ne pravičnosti."
    },
    {
        id: 46,
        category: 1,
        type: "multi",
        requiredCount: 2,
        question: "Koje dve prakse najbolje podržavaju odgovornost (accountability) u AI rešenju? (Izaberite dva odgovora)",
        options: [
            "Beleženje ko je odobrio svako postavljanje modela",
            "Definisanje ljudskog pregleda za odluke visokog uticaja",
            "Automatsko brisanje svih logova nakon svakog zahteva",
            "Prepuštanje AI modelu da samostalno menja sopstvena pravila bez nadzora"
        ],
        correct: [0, 1],
        explanation: "Beleženje odobrenja postavljanja i uvođenje ljudskog pregleda (human-in-the-loop) za odluke visokog uticaja su ključne prakse odgovornosti."
    },
    {
        id: 47,
        category: 1,
        type: "multi",
        requiredCount: 2,
        question: "Koje dve radnje najbolje pomažu timu da proceni da li je model za zapošljavanje pravičan (fair) pre postavljanja u produkciju? (Izaberite dva odgovora)",
        options: [
            "Testiranje modela reprezentativnim podacima iz stvarnog sveta",
            "Poređenje ishoda modela po različitim demografskim grupama",
            "Uklanjanje svih testnih podataka i oslanjanje samo na intuiciju",
            "Smanjenje broja servera na kojima se model izvršava"
        ],
        correct: [0, 1],
        explanation: "Procena pravičnosti zahteva testiranje reprezentativnim podacima iz stvarnog sveta i poređenje ishoda po demografskim grupama."
    },
    {
        id: 48,
        category: 1,
        type: "multi",
        requiredCount: 3,
        question: "Koje tri tvrdnje tačno povezuju principe odgovorne AI sa praksama upravljanja? (Izaberite tri odgovora)",
        options: [
            "Accountability — dodela vlasnika za ponašanje i pregled modela",
            "Privacy and security — kontrola pristupa zasnovana na ulogama (RBAC)",
            "Accountability — dokumentovanje odobrenja postavljanja modela",
            "Fairness — skrivanje podataka o performansama modela od revizora"
        ],
        correct: [0, 1, 2],
        explanation: "Dodela vlasnika i dokumentovanje odobrenja spadaju pod Accountability, dok kontrola pristupa zasnovana na ulogama (RBAC) pripada Privacy and security."
    },
    {
        id: 49,
        category: 1,
        type: "single",
        question: "Model za regrutaciju dosledno niže ocenjuje kandidate jedne starosne grupe uprkos tome što imaju slične kvalifikacije kao ostali kandidati. Koji je najbolji odgovor zasnovan na principu pravičnosti?",
        options: [
            "Procena rezultata modela po starosnim grupama radi otkrivanja i uklanjanja pristrasnosti",
            "Povećanje brzine obrade prijava bez promene modela",
            "Sakrivanje starosne dobi u izveštajima menadžmentu",
            "Automatsko odbijanje svih prijava iz te starosne grupe"
        ],
        correct: 0,
        explanation: "Da bi se rešio problem pristrasnosti, neophodno je izvršiti procenu i poređenje rezultata modela po starosnim grupama."
    },
    {
        id: 50,
        category: 1,
        type: "single",
        question: "Koja tvrdnja najbolje opisuje pravičnost (fairness) u AI rešenju?",
        options: [
            "Sistem tretira slične ljude pravično u svim grupama",
            "Sistem uvek daje 100% tačne predikcije bez ikakve greške",
            "Sistem radi bez prekida 24 sata dnevno",
            "Sistem koristi isključivo javno dostupne podatke sa interneta"
        ],
        correct: 0,
        explanation: "Suština principa pravičnosti (fairness) jeste da AI sistem tretira slične ljude jednako i pravično u svim demografskim grupama."
    },
    {
        id: 51,
        category: 1,
        type: "multi",
        requiredCount: 2,
        question: "Koje dve situacije su najjači pokazatelji rizika po pravičnost (fairness) u AI rešenju? (Izaberite dva odgovora)",
        options: [
            "Slični kandidati dobijaju različite ishode u zavisnosti od grupe kojoj pripadaju",
            "Jedna pogođena grupa je jedva zastupljena u testnom skupu podataka",
            "Model koristi HTTPS enkripciju za komunikaciju sa bazom",
            "Korisnički interfejs podržava tamni i svetli režim prikaza"
        ],
        correct: [0, 1],
        explanation: "Različiti ishodi za slične kandidate i nedovoljna zastupljenost neke grupe u podacima su glavni pokazatelji rizika po pravičnost."
    },
    {
        id: 52,
        category: 1,
        type: "matrix",
        question: "Procenite tačnost sledećih tvrdnji o podacima, inkluzivnosti i pravičnosti (Da / Ne):",
        statements: [
            "Problemi sa pravičnošću nastaju kada podaci za obuku nedovoljno predstavljaju deo populacije.",
            "Pravičnost (fairness) i inkluzivnost (inclusiveness) su identični pojmovi.",
            "Poređenje ponašanja modela po demografskim grupama pomaže u otkrivanju problema."
        ],
        correct: [true, false, true],
        explanation: "Da, Ne, Da — Pravičnost i inkluzivnost su dva zasebna principa odgovorne AI (inkluzivnost se fokusira na osnaživanje svih ljudi i pristupačnost)."
    },
    {
        id: 53,
        category: 1,
        type: "single",
        question: "Koji je najbolji praktični korak za unapređenje provere pravičnosti pre postavljanja modela u produkciju?",
        options: [
            "Procena rezultata korišćenjem reprezentativnih podataka iz stvarnog sveta za pogođene grupe",
            "Testiranje modela samo na sintetičkim podacima jednog korisnika",
            "Uklanjanje svih metrika evaluacije pre objavljivanja",
            "Smanjenje broja slojeva u neuronskoj mreži"
        ],
        correct: 0,
        explanation: "Procena rezultata na podacima iz stvarnog sveta za sve pogođene grupe je najvažniji praktični korak u proveri pravičnosti."
    },
    {
        id: 54,
        category: 1,
        type: "single",
        question: "Kompanija koristi AI model za određivanje prioriteta zahteva za osiguranje. Koja praksa najbolje podržava odgovornost (accountability)?",
        options: [
            "Vođenje revizorskog traga (audit trail) izmena modela i osoba koje su ih odobrile",
            "Zabrana zaposlenima da preispituju odluke AI modela",
            "Korišćenje najnovije verzije GPU hardvera",
            "Prevođenje korisničkog uputstva na više jezika"
        ],
        correct: 0,
        explanation: "Vođenje revizorskog traga (audit trail) svih izmena modela i osoba koje su ih odobrile direktno obezbeđuje odgovornost."
    },
    {
        id: 55,
        category: 1,
        type: "single",
        question: "Koji princip odgovorne veštačke inteligencije znači da ljudi ostaju odgovorni za način na koji se AI sistem dizajnira, postavlja i nadgleda?",
        options: [
            "Odgovornost (Accountability)",
            "Pravičnost (Fairness)",
            "Inkluzivnost (Inclusiveness)",
            "Transparentnost (Transparency)"
        ],
        correct: 0,
        explanation: "Princip odgovornosti (Accountability) naglašava da ljudi uvek snose konačnu odgovornost za dizajn, postavljanje i nadzor AI sistema."
    },
    {
        id: 56,
        category: 1,
        type: "single",
        question: "Kakvi podaci za obuku i procenu treba da budu u odnosu na populaciju na koju će AI sistem uticati da bi se smanjila pristrasnost?",
        options: [
            "Reprezentativni (Representative)",
            "Anonimizovani samo za jednu grupu",
            "Što manji po obimu",
            "Generisani nasumično bez provere"
        ],
        correct: 0,
        explanation: "Podaci za obuku i evaluaciju moraju biti reprezentativni (representative) za celokupnu populaciju na koju sistem utiče."
    },
    {
        id: 57,
        category: 1,
        type: "matrix",
        question: "Procenite tačnost sledećih tvrdnji o konačnom autoritetu i odgovornosti (Da / Ne):",
        statements: [
            "AI sistem treba da bude konačni autoritet za odluke koje značajno utiču na živote ljudi.",
            "Beleženje ko je objavio model i zašto se menjao podržava odgovornost.",
            "Odobrenje upravljanja (governance approval) pre postavljanja podržava odgovornost."
        ],
        correct: [false, true, true],
        explanation: "Ne, Da, Da — AI sistem nikada ne treba da bude konačni autoritet za odluke visokog uticaja na živote ljudi; ljudi moraju zadržati nadzor."
    },
    {
        id: 58,
        category: 1,
        type: "single",
        question: "Banka koristi AI za preporuku da li zahtev za kredit treba proslediti na ručni pregled. Koji izbor dizajna najbolje odražava odgovornost (accountability)?",
        options: [
            "Zahtevanje ljudskog pregleda za slučajeve visokog uticaja",
            "Automatsko odbijanje svih kredita bez mogućnosti žalbe",
            "Brisanje istorije preporuka nakon 24 sata",
            "Isključivanje obaveštenja za bankarske službenike"
        ],
        correct: 0,
        explanation: "Zahtevanje ljudskog pregleda (human oversight) za slučajeve visokog uticaja je temeljna praksa odgovornosti u finansijskim i sličnim sistemima."
    },
    {
        id: 59,
        category: 1,
        type: "single",
        question: "Šta organizacija ostaje u pogledu načina korišćenja i upravljanja AI rešenjem čak i kada koristi upravljane (managed) AI usluge u oblaku?",
        options: [
            "Odgovorna (Accountable)",
            "Oslobođena svake odgovornosti jer Microsoft upravlja infrastrukturom",
            "Odgovorna samo za plaćanje računa, ali ne i za ponašanje aplikacije",
            "Ovlašćena da ignoriše zakone o zaštiti podataka"
        ],
        correct: 0,
        explanation: "Korišćenje managed AI servisa ne prenosi odgovornost na dobavljača oblaka — organizacija i dalje ostaje odgovorna (accountable) za upravljanje i upotrebu rešenja."
    },
    {
        id: 60,
        category: 1,
        type: "multi",
        requiredCount: 3,
        question: "Koje tri tvrdnje tačno povezuju princip pravičnosti (fairness) sa odgovarajućim praksama? (Izaberite tri odgovora)",
        options: [
            "Izbegavanje različitog tretmana sličnih demografskih grupa",
            "Korišćenje reprezentativnih podataka iz stvarnog sveta za procenu modela",
            "Poređenje ishoda i performansi modela po osetljivim grupama",
            "Prenos kompletne odgovornosti na dobavljača hardvera"
        ],
        correct: [0, 1, 2],
        explanation: "Pravičnost se obezbeđuje izbegavanjem različitog tretmana sličnih grupa, korišćenjem reprezentativnih podataka i poređenjem ishoda po osetljivim grupama."
    }
];

function addQuestions(category, list) {
    list.forEach(q => {
        QUESTIONS_DB.push({ id: QUESTIONS_DB.length + 1, category, ...q });
    });
}
