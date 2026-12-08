// =========================================================================
// GRUPA 2 (nastavak): Vizija, generisanje slika i Content Understanding
// =========================================================================

// --- OBLAST 9: Vizija i generisanje slika ---
addQuestions(9, [
    {
        type: "single",
        question: "Kako u Chat Completions zahtevu multimodalnom modelu šaljete sliku zajedno sa pitanjem?",
        options: [
            "Kao deo content niza korisničke poruke, sa stavkom {\"type\": \"image_url\", \"image_url\": {\"url\": ...}}",
            "Kao parametar temperature",
            "Kao SSML element <image>",
            "Slike se ne mogu slati modelu"
        ],
        correct: 0,
        explanation: "Korisnička poruka ima content niz koji kombinuje stavke tipa text i image_url. URL može biti javni link ili base64 data URL."
    },
    {
        type: "single",
        question: "Slika je na lokalnom disku, a ne na javnom URL-u. Kako je šaljete modelu?",
        options: [
            "Kodirate je u base64 i šaljete kao data URL: \"data:image/jpeg;base64,<podaci>\"",
            "Šaljete putanju C:\\slike\\foto.jpg",
            "Morate je prvo pretvoriti u tekst",
            "Lokalne slike nisu podržane"
        ],
        correct: 0,
        explanation: "Lokalna slika se kodira u base64 i šalje u polju url kao data URL sa MIME tipom (npr. data:image/png;base64,...)."
    },
    {
        type: "single",
        question: "Šta određuje parametar detail (low, high, auto) za sliku u vision zahtevu?",
        options: [
            "Rezoluciju u kojoj model obrađuje sliku: low je brže i troši manje tokena, high daje detaljniju analizu",
            "Boju odgovora",
            "Broj generisanih slika",
            "Jezik odgovora"
        ],
        correct: 0,
        explanation: "detail: low obrađuje umanjenu sliku (brže i jeftinije), high analizira detalje u više delova (više tokena), a auto (podrazumevano) bira automatski."
    },
    {
        type: "single",
        question: "Koji model za generisanje slika je povučen (retired) i više se ne može koristiti u Foundry-ju?",
        options: [
            "DALL-E 3",
            "GPT-image-2",
            "GPT-image-1",
            "GPT-image-1-mini"
        ],
        correct: 0,
        explanation: "DALL-E 3 je povučen 4. marta 2026. Za generisanje slika koriste se modeli GPT-image serije."
    },
    {
        type: "single",
        question: "Koju metodu OpenAI / AzureOpenAI klijenta pozivate za generisanje slike iz teksta?",
        options: [
            "client.images.generate(model=..., prompt=..., size=..., n=...)",
            "client.chat.completions.create(modalities=[\"image\"])",
            "client.audio.speech.create()",
            "client.embeddings.create()"
        ],
        correct: 0,
        explanation: "images.generate prima naziv deployment-a GPT-image modela, prompt i parametre kao što su size, quality, n i output_format."
    },
    {
        type: "single",
        question: "U kom obliku GPT-image modeli vraćaju generisanu sliku?",
        options: [
            "Kao base64 kodirane podatke u polju b64_json",
            "Kao link na Bing pretragu",
            "Kao SVG kod",
            "Kao tekstualni opis slike"
        ],
        correct: 0,
        explanation: "GPT-image modeli uvek vraćaju base64 podatke u result.data[0].b64_json. Aplikacija ih dekodira (base64.b64decode) i snima kao PNG ili JPEG."
    },
    {
        type: "matrix",
        question: "Za svaku tvrdnju o parametrima generisanja slika izaberite Da ako je tačna, a Ne ako nije.",
        statements: [
            "Parametar n određuje broj slika koje se generišu.",
            "Parametar size određuje dimenzije slike, npr. 1024x1024.",
            "Parametar quality određuje jezik prompta."
        ],
        correct: [true, true, false],
        explanation: "n je broj slika, a size dimenzije (npr. 1024x1024, 1024x1536, 1536x1024). quality (low, medium, high) utiče na kvalitet i cenu, a ne na jezik."
    },
    {
        type: "single",
        question: "Želite da izmenite samo deo postojeće slike (npr. da zamenite pozadinu). Koju funkciju koristite?",
        options: [
            "Image edits sa maskom (inpainting): transparentni delovi maske označavaju šta se menja",
            "Image Analysis OCR",
            "Speech to text",
            "Image captioning"
        ],
        correct: 0,
        explanation: "Endpoint images/edits prima originalnu sliku i masku (PNG istih dimenzija). Model menja samo potpuno transparentne delove maske."
    },
    {
        type: "single",
        question: "Prompt za generisanje slike traži nasilan sadržaj. Šta se dešava?",
        options: [
            "Filter sadržaja blokira zahtev i vraća grešku (npr. contentFilter / content_policy_violation)",
            "Slika se generiše bez provere",
            "Model automatski menja prompt u nasumičan",
            "Generiše se crno-bela slika"
        ],
        correct: 0,
        explanation: "I prompt i generisana slika prolaze kroz filtere sadržaja. Zahtev koji krši pravila se blokira i vraća grešku o filteru sadržaja."
    },
    {
        type: "single",
        question: "Koja funkcija Azure Image Analysis 4.0 vraća jednu rečenicu koja opisuje celu sliku?",
        options: [
            "Caption",
            "Dense captions",
            "Smart crop",
            "Read"
        ],
        correct: 0,
        explanation: "Caption generiše jednu opisnu rečenicu za celu sliku. Dense captions daju opise za više regiona slike, a Read izvlači tekst (OCR)."
    },
    {
        type: "single",
        question: "Koja funkcija Image Analysis 4.0 izvlači štampani i rukom pisani tekst sa slike?",
        options: [
            "Read (OCR)",
            "Tags",
            "People detection",
            "Smart crop"
        ],
        correct: 0,
        explanation: "Read (OCR) vraća tekst organizovan u blokove, linije i reči, sa graničnim poligonima i ocenom pouzdanosti."
    },
    {
        type: "single",
        question: "Koja funkcija Image Analysis-a pronalazi najvažniji deo slike za pravljenje sličice (thumbnail) zadatog odnosa stranica?",
        options: [
            "Smart crop",
            "Caption",
            "Read",
            "Tags"
        ],
        correct: 0,
        explanation: "Smart crop pronalazi oblast od interesa i predlaže isečak za zadati odnos stranica (aspect ratio)."
    },
    {
        type: "single",
        question: "U Python SDK-u za Image Analysis, šta prosleđujete metodi analyze_from_url da biste dobili opis slike i tekst sa nje?",
        options: [
            "visual_features=[VisualFeatures.CAPTION, VisualFeatures.READ]",
            "features=\"all\"",
            "modalities=[\"text\", \"image\"]",
            "analyzer_id=\"prebuilt-read\""
        ],
        correct: 0,
        explanation: "ImageAnalysisClient.analyze_from_url(image_url=..., visual_features=[...]) vraća rezultate samo za tražene funkcije, npr. result.caption i result.read."
    },
    {
        type: "single",
        question: "Kakav je status servisa Azure Image Analysis 4.0 prema aktuelnoj dokumentaciji?",
        options: [
            "Zastareo (deprecated), sa najavljenim povlačenjem; preporučene alternative su multimodalni GPT modeli i Content Understanding",
            "Potpuno nov servis bez planova za promenu",
            "Dostupan samo za generisanje slika",
            "Zamena za Speech servis"
        ],
        correct: 0,
        explanation: "Image Analysis 4.0 je označen kao zastareo, sa najavljenim povlačenjem. Za nova rešenja Microsoft preporučuje multimodalne GPT modele u Foundry-ju i Content Understanding."
    },
    {
        type: "single",
        question: "Koja je razlika između klasifikacije slike i detekcije objekata?",
        options: [
            "Klasifikacija dodeljuje oznaku celoj slici, a detekcija pronalazi više objekata i vraća njihove lokacije (bounding box)",
            "Nema razlike",
            "Detekcija radi samo sa tekstom",
            "Klasifikacija generiše novu sliku"
        ],
        correct: 0,
        explanation: "Klasifikacija odgovara na pitanje šta je na slici. Detekcija objekata odgovara na pitanje šta je na slici i gde se nalazi."
    },
    {
        type: "multi",
        requiredCount: 2,
        question: "Koja dva zadatka multimodalni model sa vizijom može da uradi na osnovu slike u promptu? (Izaberite dva odgovora)",
        options: [
            "Opiše sadržaj fotografije i odgovori na pitanja o njoj",
            "Pročita i protumači tekst i grafikon sa slike",
            "Reprodukuje zvuk sa slike",
            "Izmeni Azure RBAC dozvole"
        ],
        correct: [0, 1],
        explanation: "Vision modeli razumeju sadržaj slike: opisuju je, odgovaraju na pitanja i tumače tekst, tabele i grafikone na njoj."
    },
    {
        type: "single",
        question: "Koja funkcija Face servisa poredi jedno lice sa jednim drugim licem (1:1) i proverava da li pripadaju istoj osobi?",
        options: [
            "Verification",
            "Identification",
            "Find similar",
            "Group"
        ],
        correct: 0,
        explanation: "Verification je poređenje 1:1. Identification je 1:N, odnosno traženje osobe u grupi poznatih osoba. Obe funkcije su pod politikom Limited Access."
    },
    {
        type: "single",
        question: "Kako aplikacija vraća generisanu sliku korisniku nakon poziva images.generate sa GPT-image modelom?",
        options: [
            "Dekodira result.data[0].b64_json pomoću base64.b64decode i snima bajtove u .png fajl",
            "Otvara result.data[0].url u browseru",
            "Čita result.output_text",
            "Poziva speak_text_async"
        ],
        correct: 0,
        explanation: "GPT-image modeli vraćaju base64. Aplikacija ga dekodira i upisuje u fajl (npr. generated_image.png) ili ga prikazuje direktno."
    }
]);

// --- OBLAST 10: Content Understanding (slike, audio, video i aplikacija) ---
addQuestions(10, [
    {
        type: "single",
        question: "Koje vrste sadržaja (modalitete) obrađuje Azure Content Understanding?",
        options: [
            "Dokumente, slike, audio i video",
            "Samo PDF dokumente",
            "Samo audio",
            "Samo tekst u JSON formatu"
        ],
        correct: 0,
        explanation: "Content Understanding obrađuje dokumente, slike, audio i video i pretvara ih u Markdown ili JSON po zadatoj šemi."
    },
    {
        type: "single",
        question: "Koji prebuilt analizator vraća transkript i sažetak audio snimka, pogodan za pretragu i RAG?",
        options: [
            "prebuilt-audioSearch",
            "prebuilt-invoice",
            "prebuilt-layout",
            "prebuilt-imageSearch"
        ],
        correct: 0,
        explanation: "prebuilt-audioSearch transkribuje audio (uz razdvajanje govornika i vremenske oznake) i vraća sažetak od jednog pasusa."
    },
    {
        type: "single",
        question: "Koji prebuilt analizator deli video na segmente i za svaki vraća transkript, opis i ključne kadrove?",
        options: [
            "prebuilt-videoSearch",
            "prebuilt-read",
            "prebuilt-receipt",
            "prebuilt-documentFields"
        ],
        correct: 0,
        explanation: "prebuilt-videoSearch automatski segmentira video (po temi, sceni ili vizuelnim signalima) i za svaki segment vraća transkript, opis i ključne kadrove."
    },
    {
        type: "single",
        question: "Koji prebuilt analizator vraća opis slike od jednog pasusa?",
        options: [
            "prebuilt-imageSearch",
            "prebuilt-audioSearch",
            "prebuilt-callCenter",
            "prebuilt-invoice"
        ],
        correct: 0,
        explanation: "prebuilt-imageSearch analizira sliku i vraća opis u polju Summary."
    },
    {
        type: "single",
        question: "Koji su dozvoljeni osnovni analizatori (baseAnalyzerId) za pravljenje prilagođenog analizatora?",
        options: [
            "prebuilt-document, prebuilt-image, prebuilt-audio i prebuilt-video",
            "prebuilt-invoice i prebuilt-receipt",
            "gpt-5 i text-embedding-3-large",
            "Bilo koji naziv koji izmislite"
        ],
        correct: 0,
        explanation: "Prilagođeni analizator nasleđuje jedan od četiri osnovna analizatora, po modalitetu: document, image, audio ili video."
    },
    {
        type: "matrix",
        question: "Za svaku tvrdnju o metodama polja (field method) u Content Understanding-u izaberite Da ako je tačna, a Ne ako nije.",
        statements: [
            "Metoda extract vraća vrednost tačno onako kako se pojavljuje u dokumentu.",
            "Metoda classify bira vrednost iz unapred zadatog skupa (enum).",
            "Metoda generate može samo da kopira tekst, bez ikakvog zaključivanja."
        ],
        correct: [true, true, false],
        explanation: "extract izvlači postojeću vrednost, classify bira iz zadatih kategorija, a generate stvara vrednost (npr. sažetak ili zaključak) na osnovu sadržaja."
    },
    {
        type: "single",
        question: "Šta je potrebno da bi generativni analizatori Content Understanding-a (npr. prebuilt-documentSearch, prebuilt-invoice) radili?",
        options: [
            "Postavljen chat completion model i embedding model povezani sa resursom",
            "Samo Speech resurs",
            "Instaliran Python na serveru",
            "Ništa, rade bez modela"
        ],
        correct: 0,
        explanation: "Generativni analizatori koriste vaše deployment-e: chat model (npr. GPT-5.2) i embedding model (npr. text-embedding-3-large). Samo prebuilt-read, prebuilt-layout i prebuilt-digitalParse ne traže model."
    },
    {
        type: "single",
        question: "REST poziv za analizu (POST .../analyzers/{id}:analyze) vraća 202 Accepted. Kako dobijate rezultat?",
        options: [
            "Periodično šaljete GET na URL iz zaglavlja Operation-Location dok status ne bude Succeeded",
            "Rezultat je odmah u telu odgovora 202",
            "Rezultat stiže imejlom",
            "Ponovo šaljete POST zahtev"
        ],
        correct: 0,
        explanation: "Analiza je asinhrona. U Python SDK-u isto radi poller: client.begin_analyze(...) pa poller.result()."
    },
    {
        type: "single",
        question: "Kako izgleda poziv analizatora u Python SDK-u azure-ai-contentunderstanding?",
        options: [
            "poller = client.begin_analyze(analyzer_id=\"prebuilt-invoice\", inputs=[AnalysisInput(url=...)]); result = poller.result()",
            "client.analyze_sentiment(documents)",
            "speech_recognizer.recognize_once_async()",
            "openai.images.generate(prompt=...)"
        ],
        correct: 0,
        explanation: "ContentUnderstandingClient.begin_analyze pokreće dugotrajnu operaciju, a poller.result() čeka i vraća rezultat sa contents i fields."
    },
    {
        type: "single",
        question: "U rezultatu analize audio snimka, kako su označeni različiti govornici u transkriptu?",
        options: [
            "Kao Speaker 1, Speaker 2, sa vremenskim oznakama (startTimeMs, endTimeMs)",
            "Kao bounding box koordinate",
            "Kao ključne reči",
            "Govornici se ne razlikuju"
        ],
        correct: 0,
        explanation: "Audio rezultat sadrži transkript (WEBVTT u markdown-u i transcriptPhrases) sa oznakama govornika i vremenskim oznakama u milisekundama."
    }
]);
