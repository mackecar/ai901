// =========================================================================
// GRUPA 2: Implementacija AI rešenja u Microsoft Foundry-ju (55–60%)
// Dodatna pitanja za oblasti 5–10.
// =========================================================================

// --- OBLAST 5: Foundry portal i Foundry SDK (dodatno) ---
addQuestions(5, [
    {
        type: "single",
        question: "Koji Python paket se koristi za rad sa Microsoft Foundry projektom (modeli, agenti, konekcije) preko Foundry SDK-a?",
        options: [
            "azure-ai-projects",
            "azure-cognitiveservices-speech",
            "azure-ai-vision-imageanalysis",
            "azure-storage-blob"
        ],
        correct: 0,
        explanation: "Foundry SDK za Python je paket azure-ai-projects (klasa AIProjectClient). Autentifikacija se obično radi preko DefaultAzureCredential iz paketa azure-identity."
    },
    {
        type: "single",
        question: "Kog je oblika endpoint Foundry projekta koji prosleđujete klijentu AIProjectClient?",
        options: [
            "https://<resurs>.services.ai.azure.com/api/projects/<projekat>",
            "https://<region>.stt.speech.microsoft.com",
            "https://portal.azure.com/<projekat>",
            "https://<resurs>.blob.core.windows.net"
        ],
        correct: 0,
        explanation: "Endpoint projekta ima oblik https://<resurs>.services.ai.azure.com/api/projects/<projekat> i nalazi se na Overview stranici projekta u portalu."
    },
    {
        type: "single",
        question: "Programer želi da iz Foundry SDK-a dobije klijent kompatibilan sa OpenAI API-jem da bi pozvao postavljeni model. Koju metodu poziva na AIProjectClient objektu?",
        options: [
            "project.get_openai_client()",
            "project.create_model()",
            "project.speech_config()",
            "project.analyze_document()"
        ],
        correct: 0,
        explanation: "get_openai_client() vraća OpenAI-kompatibilan klijent povezan sa projektom. Zatim se poziva npr. openai.responses.create(model=\"<deployment>\", input=\"...\")."
    },
    {
        type: "single",
        question: "U kodu openai.responses.create(model=\"gpt-5-mini\", input=\"...\"), šta mora biti vrednost parametra model?",
        options: [
            "Naziv postavljenog modela (deployment name) u projektu",
            "ID Azure pretplate",
            "Naziv resursne grupe",
            "Ključ API-ja"
        ],
        correct: 0,
        explanation: "Parametar model sadrži naziv deployment-a u vašem projektu. On može, ali ne mora, biti isti kao naziv osnovnog modela."
    },
    {
        type: "single",
        question: "Koja klasa iz paketa azure-identity se u Foundry quickstart primerima koristi za autentifikaciju bez ključa u kodu (npr. nakon komande az login)?",
        options: [
            "DefaultAzureCredential",
            "AzureKeyCredential",
            "SpeechConfig",
            "BasicAuth"
        ],
        correct: 0,
        explanation: "DefaultAzureCredential redom pokušava više izvora identiteta (Azure CLI prijava, managed identity, promenljive okruženja). Tako se izbegava čuvanje ključeva u kodu."
    },
    {
        type: "single",
        question: "Koja ugrađena RBAC uloga je minimalno potrebna programeru da u Foundry projektu pravi i testira agente i poziva modele?",
        options: [
            "Foundry User (ranije Azure AI User)",
            "Reader",
            "Storage Blob Data Reader",
            "Cognitive Services Usages Reader"
        ],
        correct: 0,
        explanation: "Foundry User (ranije Azure AI User) je minimalna uloga za programere koji grade i testiraju agente. Reader ne dozvoljava pozive podataka, a Usages Reader služi samo za pregled kvota."
    },
    {
        type: "matrix",
        question: "Za svaku tvrdnju o radu u Foundry portalu izaberite Da ako je tačna, a Ne ako nije.",
        statements: [
            "Playground omogućava testiranje modela i promptova bez pisanja koda.",
            "U playground-u možete izmeniti sistemsku poruku i parametre (npr. temperature) pre testiranja.",
            "Za svaki poziv modela iz playground-a morate ručno napisati Python kod."
        ],
        correct: [true, true, false],
        explanation: "Playground je okruženje bez koda: unosite promptove, menjate sistemske instrukcije i parametre i odmah vidite odgovor. Kod je potreban tek kada pravite sopstvenu aplikaciju."
    },
    {
        type: "single",
        question: "Kako u Responses API-ju nastavljate višekoračni razgovor tako da model pamti prethodne poruke?",
        options: [
            "Kreirate conversation (openai.conversations.create()) i prosleđujete njegov id u svakom pozivu responses.create",
            "Povećate max_tokens",
            "Postavite temperature na 0",
            "Svaki put kreirate novi deployment"
        ],
        correct: 0,
        explanation: "Objekat conversation čuva istoriju razgovora. Prosleđivanjem conversation=conversation.id svaki naredni poziv ima kontekst prethodnih poruka."
    }
]);

// --- OBLAST 6: Agenti u Foundry-ju ---
addQuestions(6, [
    {
        type: "single",
        question: "Šta je AI agent u Foundry Agent Service?",
        options: [
            "Aplikacija koja koristi model, instrukcije i alate da bi rasuđivala i preduzimala akcije u ime korisnika",
            "Virtuelna mašina sa instaliranim Python-om",
            "Statička HTML stranica sa odgovorima",
            "Zadatak za noćno pravljenje rezervnih kopija"
        ],
        correct: 0,
        explanation: "Agent kombinuje model (iz kataloga), instrukcije (ponašanje i cilj) i alate (npr. pretraga fajlova, code interpreter, funkcije) da bi samostalno rešavao zadatke."
    },
    {
        type: "multi",
        requiredCount: 3,
        question: "Koje tri komponente definišu prompt agenta u Foundry-ju? (Izaberite tri odgovora)",
        options: [
            "Model",
            "Instrukcije (instructions)",
            "Alati (tools)",
            "Fizički server u data centru"
        ],
        correct: [0, 1, 2],
        explanation: "Prompt agent je deklarativno definisan modelom, instrukcijama i alatima. Foundry ga pokreće bez dodatne infrastrukture."
    },
    {
        type: "single",
        question: "Agent treba da odgovara na pitanja na osnovu PDF priručnika koje ste otpremili. Koji ugrađeni alat dodajete agentu?",
        options: [
            "File search",
            "Code interpreter",
            "Image generation",
            "Speech to text"
        ],
        correct: 0,
        explanation: "File search indeksira otpremljene dokumente i omogućava agentu da pronađe relevantne delove i utemelji odgovore u njima (RAG)."
    },
    {
        type: "single",
        question: "Agent treba da izračuna statistiku iz otpremljenog CSV fajla i nacrta grafikon. Koji alat mu je potreban?",
        options: [
            "Code interpreter",
            "File search",
            "Web search",
            "OpenAPI"
        ],
        correct: 0,
        explanation: "Code interpreter omogućava agentu da piše i izvršava Python kod u bezbednom okruženju: analiza podataka, računanje i pravljenje grafikona."
    },
    {
        type: "single",
        question: "Agent treba da pozove funkciju get_order_status(order_id) koja postoji u vašoj aplikaciji. Koji tip alata koristite?",
        options: [
            "Function calling (funkcija se izvršava na strani klijenta)",
            "File search",
            "Image generation",
            "Code interpreter"
        ],
        correct: 0,
        explanation: "Kod function calling-a model vraća naziv funkcije i argumente, a vaša aplikacija izvršava funkciju i rezultat vraća agentu."
    },
    {
        type: "single",
        question: "Agent treba da odgovara na pitanja o aktuelnim događajima sa interneta. Koji alat dodajete?",
        options: [
            "Web search (ili Grounding with Bing)",
            "Code interpreter",
            "File search nad starim PDF-ovima",
            "Text analytics"
        ],
        correct: 0,
        explanation: "Web search, odnosno Grounding with Bing, daje agentu pristup aktuelnim informacijama sa interneta, uz navođenje izvora."
    },
    {
        type: "single",
        question: "Kako se agent povezuje sa spoljnim REST API-jem koji ima OpenAPI specifikaciju, bez pisanja posebnog koda za svaki poziv?",
        options: [
            "Preko OpenAPI alata",
            "Preko alata za generisanje slika",
            "Preko Speech SDK-a",
            "Nije moguće"
        ],
        correct: 0,
        explanation: "OpenAPI alat koristi OpenAPI specifikaciju da bi agent znao koje operacije API-ja postoje i kako da ih pozove."
    },
    {
        type: "single",
        question: "Koji otvoreni protokol omogućava agentu da koristi alate sa udaljenih servera kroz standardizovan interfejs?",
        options: [
            "Model Context Protocol (MCP)",
            "SMTP",
            "FTP",
            "SSML"
        ],
        correct: 0,
        explanation: "MCP je otvoreni standard za izlaganje alata i podataka modelima i agentima. Foundry agenti mogu da koriste alate sa MCP servera."
    },
    {
        type: "single",
        question: "Kojom metodom Foundry SDK-a (azure-ai-projects 2.x) kreirate agenta ili novu verziju postojećeg agenta?",
        options: [
            "project.agents.create_version(agent_name=..., definition=PromptAgentDefinition(...))",
            "project.deployments.create_agent_vm()",
            "speechsdk.AgentRecognizer()",
            "client.begin_analyze(analyzer_id=\"agent\")"
        ],
        correct: 0,
        explanation: "U aktuelnom SDK-u agenti imaju verzije. create_version sa PromptAgentDefinition (model i instructions) pravi agenta, odnosno njegovu novu verziju."
    },
    {
        type: "single",
        question: "Nakon kreiranja agenta, kako klijentska aplikacija razgovara sa njim preko Foundry SDK-a?",
        options: [
            "openai = project.get_openai_client(agent_name=...), pa openai.responses.create(conversation=..., input=...)",
            "Šalje imejl agentu",
            "Poziva speech_synthesizer.speak_text_async()",
            "Kreira novi deployment modela za svaku poruku"
        ],
        correct: 0,
        explanation: "get_openai_client(agent_name=...) vraća OpenAI-kompatibilan klijent vezan za agenta. Pozivi responses.create šalju poruke, a conversation čuva istoriju razgovora."
    },
    {
        type: "single",
        question: "Kod agenta treba da proveri šta je agent odgovorio. Koje svojstvo odgovora sadrži tekst odgovora u Responses API-ju?",
        options: [
            "response.output_text",
            "response.audio_data",
            "response.key_phrases",
            "response.bounding_box"
        ],
        correct: 0,
        explanation: "response.output_text sadrži objedinjen tekstualni odgovor modela, odnosno agenta."
    },
    {
        type: "matrix",
        question: "Za svaku tvrdnju o agentima u Foundry-ju izaberite Da ako je tačna, a Ne ako nije.",
        statements: [
            "Svaka izmena definicije agenta pravi novu verziju agenta.",
            "Conversation čuva istoriju poruka, pa agent može da odgovori na dodatno pitanje u istom razgovoru.",
            "Agent može da ima samo jedan alat."
        ],
        correct: [true, true, false],
        explanation: "Agenti imaju verzije, a conversation čuva kontekst razgovora. Agent može da koristi više alata istovremeno (npr. file search i code interpreter)."
    },
    {
        type: "single",
        question: "Gde u novom Foundry portalu pravite i testirate agenta bez pisanja koda?",
        options: [
            "U sekciji Build → Agents: Create agent, pa testiranje u playground-u agenta",
            "U Azure Cost Management-u",
            "U Content Understanding Studiju",
            "U Speech Studiju"
        ],
        correct: 0,
        explanation: "U portalu birate Build → Agents → Create agent, zadajete naziv, model i instrukcije, dodajete alate i odmah testirate agenta u playground-u."
    },
    {
        type: "single",
        question: "Testirate agenta u playground-u. Pitate \"Koliko stanovnika ima Francuska?\", a zatim \"A koji joj je glavni grad?\". Šta potvrđuje tačan drugi odgovor?",
        options: [
            "Da agent čuva kontekst razgovora (istoriju poruka)",
            "Da je temperature postavljen na 2",
            "Da agent koristi code interpreter",
            "Da je model fine-tunovan"
        ],
        correct: 0,
        explanation: "Drugo pitanje ne pominje Francusku, pa tačan odgovor znači da agent koristi istoriju razgovora (conversation)."
    },
    {
        type: "single",
        question: "Šta piše u instrukcijama (instructions) agenta?",
        options: [
            "Ulogu, cilj, pravila ponašanja i ograničenja agenta, slično sistemskoj poruci",
            "Ključ API-ja i lozinku baze",
            "Listu Azure regiona",
            "Binarni kod modela"
        ],
        correct: 0,
        explanation: "Instrukcije su za agenta isto što i sistemska poruka za model: definišu šta agent radi, kako se ponaša, kada koristi alate i šta ne sme da radi."
    },
    {
        type: "single",
        question: "Klasični Agents API (threads, messages, runs) u Foundry-ju je:",
        options: [
            "Zastareo (deprecated) i biće povučen; nova rešenja koriste agente sa verzijama, conversations i Responses API",
            "Jedini podržani način za rad sa agentima",
            "Namenjen samo za generisanje slika",
            "Zamena za Speech SDK"
        ],
        correct: 0,
        explanation: "Dokumentacija navodi da su Agents (classic) zastareli i da se povlače 31. marta 2027. Novi pristup koristi create_version, conversations i responses."
    },
    {
        type: "single",
        question: "Kada se kreira \"hosted agent\" umesto prompt agenta?",
        options: [
            "Kada imate sopstveni kod ili kontejner (npr. Agent Framework, LangGraph) koji Foundry treba da hostuje",
            "Kada agentu ne treba nijedan model",
            "Kada agent služi samo za OCR",
            "Hosted agent ne postoji"
        ],
        correct: 0,
        explanation: "Prompt agent je deklarativan (model, instrukcije, alati). Hosted agent pokreće vaš sopstveni kod ili kontejner na Foundry infrastrukturi."
    },
    {
        type: "single",
        question: "Kojom metodom SDK-a brišete agenta zajedno sa svim njegovim verzijama?",
        options: [
            "project.agents.delete(agent_name=...)",
            "openai.responses.delete_all()",
            "project.deployments.reset()",
            "speech_recognizer.stop()"
        ],
        correct: 0,
        explanation: "project.agents.delete(agent_name=...) briše agenta. Brisanje agenta briše i sve njegove verzije."
    }
]);

// --- OBLAST 7: Multimodalni audio (dodatno) ---
addQuestions(7, [
    {
        type: "single",
        question: "Aplikacija šalje snimljeno govorno pitanje direktno multimodalnom modelu, bez prethodne transkripcije. Šta je prednost ovog pristupa u odnosu na kombinaciju STT → LLM?",
        options: [
            "Model direktno razume audio (ton, kontekst) i ne treba posebna transkripcija",
            "Ne troše se tokeni",
            "Radi bez postavljenog modela",
            "Automatski generiše sliku"
        ],
        correct: 0,
        explanation: "Multimodalni audio model prima zvuk kao ulaz i odgovara direktno, bez posebnog koraka transkripcije. Za to mora biti postavljen model koji podržava audio."
    },
    {
        type: "single",
        question: "Model sa audio izlazom vratio je govorni odgovor. U kom obliku stižu audio podaci u odgovoru Chat Completions API-ja?",
        options: [
            "Kao base64 kodirani podaci u message.audio (uz transkript odgovora)",
            "Kao link ka YouTube videu",
            "Kao SSML dokument",
            "Kao PNG slika"
        ],
        correct: 0,
        explanation: "Audio odgovor stiže kao base64 kodirani podaci (message.audio.data), zajedno sa tekstualnim transkriptom. Aplikacija ih dekodira i snima u npr. WAV fajl."
    },
    {
        type: "matrix",
        question: "Za svaku tvrdnju o multimodalnim audio zahtevima izaberite Da ako je tačna, a Ne ako nije.",
        statements: [
            "Za govorni odgovor zahtev mora da sadrži modalities sa vrednostima text i audio.",
            "Objekat audio u zahtevu određuje glas i format izlaza.",
            "input_audio se koristi za audio fajl koji se nalazi na URL-u u oblaku."
        ],
        correct: [true, true, false],
        explanation: "modalities [\"text\", \"audio\"] i objekat audio (voice, format) traže govorni odgovor. input_audio služi za inline base64 podatke, a za fajl u oblaku koristi se audio_url."
    }
]);

// --- OBLAST 8: Azure Speech ---
addQuestions(8, [
    {
        type: "single",
        question: "Koji Python paket se koristi za Azure Speech SDK?",
        options: [
            "azure-cognitiveservices-speech",
            "azure-ai-projects",
            "azure-ai-textanalytics",
            "openai"
        ],
        correct: 0,
        explanation: "Speech SDK za Python je paket azure-cognitiveservices-speech, koji se obično uvozi kao: import azure.cognitiveservices.speech as speechsdk."
    },
    {
        type: "single",
        question: "Koja klasa Speech SDK-a sadrži ključ, endpoint (ili region) i podešavanja kao što su jezik prepoznavanja i glas sinteze?",
        options: [
            "SpeechConfig",
            "AudioConfig",
            "ResultReason",
            "TranslationRecognizer"
        ],
        correct: 0,
        explanation: "SpeechConfig(subscription=..., endpoint=...) ili SpeechConfig(subscription=..., region=...) sadrži podatke o resursu i podešavanja kao što su speech_recognition_language i speech_synthesis_voice_name."
    },
    {
        type: "single",
        question: "Želite da aplikacija prepoznaje govor sa podrazumevanog mikrofona. Kako pravite AudioConfig?",
        options: [
            "speechsdk.audio.AudioConfig(use_default_microphone=True)",
            "speechsdk.audio.AudioOutputConfig(use_default_speaker=True)",
            "speechsdk.audio.AudioConfig(filename=\"output.png\")",
            "speechsdk.SpeechConfig(microphone=True)"
        ],
        correct: 0,
        explanation: "AudioConfig(use_default_microphone=True) koristi mikrofon kao ulaz. Za fajl se koristi AudioConfig(filename=\"fajl.wav\"). AudioOutputConfig služi za izlaz sinteze."
    },
    {
        type: "single",
        question: "Kod poziva speech_recognizer.recognize_once_async().get(). Koja vrednost result.reason znači da je govor uspešno prepoznat?",
        options: [
            "ResultReason.RecognizedSpeech",
            "ResultReason.SynthesizingAudioCompleted",
            "ResultReason.NoMatch",
            "ResultReason.TranslatedSpeech"
        ],
        correct: 0,
        explanation: "RecognizedSpeech znači uspešno prepoznavanje, a tekst je u result.text. NoMatch znači da govor nije prepoznat, a Canceled da je došlo do greške ili otkazivanja."
    },
    {
        type: "single",
        question: "Koliko govora obrađuje metoda recognize_once_async()?",
        options: [
            "Jedan iskaz: do pauze (tišine) ili najviše oko 30 sekundi",
            "Neograničeno, dok se aplikacija ne zatvori",
            "Tačno jedan znak",
            "Ceo audio fajl bilo koje dužine"
        ],
        correct: 0,
        explanation: "recognize_once_async prepoznaje jedan iskaz, do tišine ili najviše oko 30 sekundi. Za duže snimke koristi se kontinuirano prepoznavanje (start_continuous_recognition_async)."
    },
    {
        type: "single",
        question: "Koju metodu SpeechSynthesizer-a pozivate da biste pretvorili običan tekst u govor?",
        options: [
            "speak_text_async(text)",
            "recognize_once_async()",
            "begin_analyze(text)",
            "extract_key_phrases(text)"
        ],
        correct: 0,
        explanation: "speak_text_async(text).get() sintetizuje tekst. Za SSML se koristi speak_ssml_async(ssml). Uspeh se proverava sa ResultReason.SynthesizingAudioCompleted."
    },
    {
        type: "single",
        question: "Kako u Speech SDK-u birate glas za sintezu govora bez SSML-a?",
        options: [
            "speech_config.speech_synthesis_voice_name = \"en-US-Ava:DragonHDLatestNeural\"",
            "speech_config.speech_recognition_language = \"Ava\"",
            "audio_config.voice = \"Ava\"",
            "speechsdk.Voice(\"Ava\")"
        ],
        correct: 0,
        explanation: "Svojstvo speech_synthesis_voice_name na SpeechConfig objektu bira neuralni glas, npr. en-US-Ava:DragonHDLatestNeural ili sr-RS-SophieNeural."
    },
    {
        type: "single",
        question: "Želite da sintetizovani govor sačuvate u fajl umesto da ga reprodukujete na zvučniku. Šta prosleđujete SpeechSynthesizer-u?",
        options: [
            "audio_config=speechsdk.audio.AudioOutputConfig(filename=\"output.wav\")",
            "audio_config=speechsdk.audio.AudioConfig(use_default_microphone=True)",
            "speech_config.output = \"wav\"",
            "Nije moguće sačuvati u fajl"
        ],
        correct: 0,
        explanation: "AudioOutputConfig(filename=...) upisuje rezultat u fajl. Sa audio_config=None audio se ne reprodukuje, a bajtovi su dostupni u result.audio_data."
    },
    {
        type: "single",
        question: "Čemu služi SSML (Speech Synthesis Markup Language)?",
        options: [
            "Precizna kontrola sinteze govora: izbor glasa, brzina, visina tona, pauze i izgovor",
            "Definisanje šeme za Content Understanding",
            "Opis REST API-ja za agente",
            "Kompresija audio fajlova"
        ],
        correct: 0,
        explanation: "SSML je XML jezik za podešavanje sinteze govora: <voice> bira glas, <prosody> menja brzinu, visinu i jačinu, a <break> ubacuje pauze."
    },
    {
        type: "single",
        question: "Koji SSML element ubacuje pauzu od 750 ms u govor?",
        options: [
            "<break time=\"750ms\" />",
            "<prosody rate=\"750ms\">",
            "<voice pause=\"750\">",
            "<silence>750</silence>"
        ],
        correct: 0,
        explanation: "<break> ubacuje pauzu, preko atributa time (npr. 750ms, 2s) ili strength (x-weak do x-strong). Ako je zadat time, strength se ignoriše."
    },
    {
        type: "single",
        question: "Koji SSML element i atribut usporavaju ili ubrzavaju govor?",
        options: [
            "<prosody rate=\"...\">",
            "<voice name=\"...\">",
            "<speak version=\"...\">",
            "<break strength=\"...\">"
        ],
        correct: 0,
        explanation: "<prosody> sa atributom rate (npr. slow, fast, +30.00%) menja brzinu govora. Atributi pitch i volume menjaju visinu i jačinu."
    },
    {
        type: "single",
        question: "Kojom klasom i metodom podešavate prevod govora sa engleskog na italijanski?",
        options: [
            "SpeechTranslationConfig i add_target_language(\"it\"), zatim TranslationRecognizer",
            "SpeechConfig i speak_text_async(\"it\")",
            "TextAnalyticsClient i detect_language(\"it\")",
            "AudioOutputConfig(language=\"it\")"
        ],
        correct: 0,
        explanation: "speechsdk.translation.SpeechTranslationConfig određuje jezik izvora (speech_recognition_language = \"en-US\") i ciljne jezike (add_target_language(\"it\")). TranslationRecognizer zatim prepoznaje govor, a prevod je u result.translations[\"it\"]."
    },
    {
        type: "single",
        question: "Treba da transkribujete hiljade snimljenih poziva iz Blob storage-a, a rezultati ne moraju da stignu odmah. Koju opciju Azure Speech koristite?",
        options: [
            "Batch transcription",
            "Real-time recognize_once_async",
            "Text to speech",
            "Custom voice"
        ],
        correct: 0,
        explanation: "Batch transcription asinhrono obrađuje velike količine snimljenog zvuka. Real-time prepoznavanje je za strim uživo, a fast transcription za brzu obradu pojedinačnih fajlova."
    },
    {
        type: "single",
        question: "Prepoznavanje govora pravi greške kod stručnih medicinskih termina i u bučnom okruženju. Šta možete da uradite?",
        options: [
            "Napravite Custom Speech model obučen na sopstvenim audio i tekstualnim podacima",
            "Povećate temperature",
            "Koristite SSML <prosody>",
            "Pređete na Image Analysis"
        ],
        correct: 0,
        explanation: "Custom Speech prilagođava model prepoznavanja vašem rečniku, akcentima i akustičnim uslovima."
    },
    {
        type: "single",
        question: "Transkript sastanka treba da označi koji govornik je šta rekao (Govornik 1, Govornik 2). Koja funkcija je potrebna?",
        options: [
            "Speaker diarization",
            "Language detection",
            "Pronunciation assessment",
            "Key phrase extraction"
        ],
        correct: 0,
        explanation: "Diarizacija razdvaja i označava govornike u snimku. Podržana je npr. u fast transcription i u transkripciji razgovora."
    },
    {
        type: "matrix",
        question: "Za svaku tvrdnju o Azure Speech izaberite Da ako je tačna, a Ne ako nije.",
        statements: [
            "Za autentifikaciju Speech SDK-a možete koristiti ključ resursa i endpoint ili region.",
            "ResultReason.SynthesizingAudioCompleted označava uspešno prepoznavanje govora.",
            "SSML dokument mora imati koreni element <speak>."
        ],
        correct: [true, false, true],
        explanation: "SpeechConfig prima ključ i endpoint ili region. SynthesizingAudioCompleted označava uspešnu sintezu, a ne prepoznavanje (to je RecognizedSpeech). SSML uvek počinje elementom <speak>."
    }
]);
