/* answerr.me/pro — TR / EN dictionary and switcher */
(function () {
  'use strict';
  const D = {
    tr: {
      pageTitleIndex: 'answerr Pro · Deterministik Karar Kapısı & Sıfır Gecikmeli Refleks Motoru',
      pageTitleStudio: 'answerr Studio · Doğal Dilden Deterministik Kural Derleyicisi',
      pageTitleResearch: 'answerr Research · Formel Kanıtlar, Lean 4 & Prosedürel Dinamikler',
      pageTitlePricing: 'answerr Pricing · Şeffaf Fiyatlandırma — Yalnızca Karar Başına, GPU Yok',
      pageTitleDocs: 'answerr Docs · Geliştirici Belgeleri, API Referansı & Entegrasyon Rehberi',
      pageTitleStatus: 'answerr Status · Canlı Sistem Durumu & API Uptime Telemetrisi',
      pageTitleConsole: 'answerr Console · API Anahtarları, Karar Telemetrisi & Canlı İzleme',
      hudRight: 'ÇALIŞMA ANINDA MODEL YOK · HER KARARIN İZİ VAR',
      hudOnline: 'API ÇEVRİMİÇİ', hudOffline: 'API’YE ULAŞILAMADI · TARAYICIDAKİ ÇEKİRDEK KULLANILIYOR', hudKernel: 'çekirdek',
      navHow: 'Nasıl çalışır', navConsole: 'Kara Kutu', navStudio: 'Derleyici', navDocs: 'Geliştiriciler', navPricing: 'Fiyatlar', navEcosystem: 'Ekosistem', navResearch: 'Araştırma', navVision: 'Werr Evreni', navApi: 'API belgeleri', navAccess: 'Erken erişim',
      heroEyebrow: '◇ Olay ufku protokolü · karar kapısı',
      heroTitle: 'Ajanınız harekete geçmeden önce, son söz <em>deterministik</em>.',
      heroLead: 'Kurallarınızı Türkçe ya da İngilizce yazın. answerr onları açık, sürümlenmiş kurallara derler; aynı girdiye her seferinde aynı kararı verir ve nedenini kaydeder. Tanımadığı bir durumda tahmin etmez, insana devreder.',
      heroCta1: 'Kara Kutuyu aç', heroCta2: 'Bir politika derle',
      triadTitle: 'Üç hüküm, üçüncü yok', vAllow: 'GEÇ', vReview: 'İNSANA DEVRET', vDeny: 'DUR',
      triadAllow: 'Kural açık, sinyaller tanıdık.', triadReview: 'Bilinmeyen alan, eksik bilgi ya da eşik (Edge/Otonom modda: Güven Endeksi ile deterministik refleks).', triadDeny: 'Kural tetiklendi; gerekçe kayıtta.',
      t1t: 'Aynı girdi, aynı karar', t1d: 'Sunucu, tarayıcı ve Node aynı çekirdeği çalıştırır; testlerle eşitliği denetlenir.',
      t2t: 'Çalışma anında model yok', t2d: 'Dil yalnız politikayı yazarken taslağa çevrilir.',
      t3t: 'Bilinmeyen → insana', t3d: 'Tanınmayan tek bir alan bile kararı incelemeye gönderir.',
      t4t: 'Her kararın izi', t4d: 'Kural, aday hükümler, alan katkıları ve politika mührü (SHA-256).',
      kkEyebrow: 'Kara kutu · canlı', kkTitle: 'Bir durum gönderin, hükmü ve gerekçesini görün.',
      kkLead: 'Kararlar api.answerr.me üzerindeki yerleşik kapılardan gelir. API’ye ulaşılamazsa aynı çekirdek tarayıcıda çalışır ve bu açıkça belirtilir.',
      kkIn: '01 · Kapı ve senaryo', kkGate: 'Kapı', kkState: 'Durum vektörü (düzenlenebilir JSON)', kkRun: 'Kapıya sor',
      kkOut: '02 · Hüküm', kkConf: 'GÜVEN', kkRule: 'KURAL', kkLat: 'GECİKME',
      kkTrace: '03 · Uçuş kaydı', kkCand: 'Aday hükümler (en ağır olan kazanır)', kkContrib: 'Alan katkıları (risk puanı)',
      kkRisk: 'toplam risk puanı', kkUnk: 'TANINMAYAN ALANLAR ·', kkNone: 'yok', kkMissing: 'EKSİK ZORUNLU ALANLAR ·',
      kkPolicy: 'politika', kkSeal: 'mühür',
      kkSrcApi: 'kaynak: api.answerr.me (ağ dahil gidiş-dönüş)', kkSrvMs: 'sunucu içi', kkSrcLocal: 'kaynak: tarayıcıdaki çekirdek (API kullanılamadı ya da eski sürüm)',
      kkBadJson: 'Durum geçerli bir JSON nesnesi olmalı.', kk429: 'İstek sınırı doldu; birkaç saniye sonra yeniden deneyin.', kkNoApi: 'API’ye ulaşılamadı ve yerel çekirdek yüklenemedi.',
      evTitle: 'Üç evre. Sistem-2 yazar, Sistem-1 infaz eder.', evLead: 'Düşünme işi politikayı yazarken bir kez yapılır. Karar anında yalnızca derlenmiş, onaylanmış kurallar çalışır.',
      ev1k: 'EVRE 01', ev1s: 'YAZ', ev1t: 'Kuralı kendi dilinizde yazın', ev1c: '“Ajan silme ya da para transferi aracı çağırırsa reddet. 5.000 doları aşan işlemi insana gönder.”',
      ev2k: 'EVRE 02', ev2s: 'DERLE', ev2t: 'Her cümle bir kurala bağlanır', ev2c: 'testler ve denetimler çalıştırılır; belirsizlikler soru olarak döner',
      ev3k: 'EVRE 03', ev3s: 'İNFAZ', ev3t: 'Her yerde aynı hüküm', ev3c: 'REST API · tarayıcı · Node · Python\nhüküm + kural + iz + politika mührü',
      olTitle: 'Ölçüm, iddia değil.', olLead: 'Bu sayfadaki rakamlar ya şu an tarayıcınızda ölçülür ya da henüz yoktur ve öyle yazılır.',
      m1: 'Bu oturumda ölçülen API yanıtı (ortanca, ağ dahil)', m1n: 'Kara Kutu’yu çalıştırın',
      m2: 'Karar anında çalışan model ağırlığı (bayt)', m2n: 'kaynak kodda doğrulanabilir',
      m3: 'Çekirdek, eşitlik, derleyici ve API testi (CI)', m3n: 'Python ve JS aynı vektörlerle',
      m4b: 'Henüz yok', m4: 'Gölge mod pilotu: yakalanan / kaçan', m4n: 'tasarım ortağı pilotundan sonra yayımlanacak',
      yoTitle: 'Üç yörünge', yo1k: 'Ana yörünge', yo1t: 'AI ajan aksiyon kapısı',
      yo1d: 'Ajan bir aracı çalıştırmadan önce sorar. Silme ve yetki araçları durur, yazma ve para hareketleri insana gider, okuma geçer.',
      yo2k: 'Yörünge 2', yo2t: 'Ödeme ve sipariş riski', yo2d: 'Türkçe kurallar, mevcut kurallarınızın yanında gölge modda deneme, KVKK’ya uygun barındırma seçeneği.',
      yo3k: 'Yörünge 3', yo3t: 'API kötüye kullanım', yo3d: 'Hata, hız ve kimlik sinyallerinden gerekçeli erişim kararı.',
      erK: 'Tasarım ortaklığı · 5 koltuk', erTitle: 'Mevcut kurallarınızın yanında, gölge modda başlayalım.',
      erLead: 'Pilot ücretsizdir. Fiyatlandırma pilot sonuçlarıyla birlikte açıklanacak.', erMail: 'İş e-postası', erPh: 'ad@sirket.com', erBtn: 'Koltuk iste', erSending: 'Gönderiliyor…', erOk: 'Talebiniz alındı; onay e-postası gönderdik. İki iş günü içinde dönüş yapacağız.', erBad: 'Lütfen geçerli bir iş e-postası girin.', erFallback: 'Sunucuya ulaşılamadı; e-posta programınız açılıyor.',
      fApi: 'API belgeleri', fResearch: 'Araştırma arşivi', fClassic: 'Klasik konsol', fArchive: 'Önceki sürüm (13 Ekim)',
      fRecaptcha: 'Bu site reCAPTCHA ile korunur; Google <a href="https://policies.google.com/privacy">Gizlilik Politikası</a> ve <a href="https://policies.google.com/terms">Hizmet Şartları</a> geçerlidir.',
      stHud: 'TASLAK HİÇBİR ZAMAN OTOMATİK KAYDEDİLMEZ', stEyebrow: 'Derleyici · doğal dilden kurala', stTitle: 'Cümleden kurala. Kurala insan imzası.',
      stLead: 'Her kural hangi cümleden geldiğini gösterir. Derleyicinin tahmin etmek zorunda kaldığı her yer size soru olarak döner. Taslak kaydedilmez; kaydetmek için API anahtarı gerekir.',
      st1: '01 · Politika metni', tplAgent: 'AI ajan kapısı', tplPay: 'Ödeme riski', tplApi: 'API kötüye kullanım',
      stGate: 'Kapı kimliği', stNl: 'Politika (Türkçe ya da İngilizce)', stSample: 'Örnek durum (JSON) — alan adları buradan seçilir', stCompile: 'Derle ve sına',
      st2: '02 · Derlenen kurallar', stEmpty: 'Henüz derlenmedi.', st3: '03 · Testler, denetimler, mühür',
      stTry: 'Örnek durumla dene', stDl: 'Taslağı indir (JSON)', stCp: 'Kayıt komutunu kopyala',
      stWorking: 'Derleniyor…', stDone: 'Derlendi', stKernelMs: 'Çekirdek', stNetMs: 'Ağ', stOldApi: 'Sunucudaki API henüz derleyicinin yeni sürümünü çalıştırmıyor (1.2.0 gerekli).', stNoApi: 'Derleyici API’sine ulaşılamadı.',
      stNoRules: 'Hiçbir cümle kurala dönüşmedi.', stAsks: 'DERLEYİCİ SORUYOR', stNoQ: 'Açık soru yok.',
      thInput: 'GİRDİ', thExpect: 'BEKLENEN', thGot: 'ÇIKAN', stChecks: 'Çalıştırılan denetimler', stTestsOk: 'test geçti',
      stStatus: 'durum:', stReady: 'incelemeye hazır', stNeeds: 'yanıt bekleyen sorular var',
      stNeedSample: 'Önce bir örnek durum girin.', stTryOut: 'ÖRNEK DURUMUN HÜKMÜ ·', stCopied: 'Kayıt komutu panoya kopyalandı (API anahtarı gerekir).',
      rsHud: 'ARAŞTIRMA ARŞİVİ · ÜRÜN KARARLARINDAN AYRI', rsEyebrow: 'Araştırma arşivi', rsTitle: 'werr araştırma motoru: makaleler, veri, kıyaslamalar',
      rsLead: 'Bu çalışmalar prosedürel sınır dinamikleri üzerine kurulu werr araştırma motoruna aittir. answerr Pro’daki kapı kararları ise açık kurallardan oluşan politika çekirdeğinden gelir; ikisi ayrı tutulur.',
      rsPapers: 'Ön baskılar', rsP1: 'Heterojen alanlarda gerçek zamanlı karar sınıflandırması.',
      rsP2: 'Karmaşık kuadratik sınıra (∂M) yakın 24 baytlık bir koordinat tohumundan karar sınırı üretimi; 865 Lean 4 teoremi (0 sorry) ve CPU sunucuda ölçümler.',
      rsP3: 'Sabit noktalı aritmetikle zincir üstü karar kâhini; Uniswap v4 ücret ayarı örneği.',
      rsP4: 'GAP permütasyon grubu algoritmalarının (Schreier-Sims, BSGS, bölüntü inceltme) Lean 4 ile doğrulanması.',
      rsP5: 'Ağ ağırlıklarının saklanmak yerine karmaşık ikinci derece dönüşümden üretilmesi; Two-Moons’ta %77,7 (gradyanla eğitilen temel model %85,7).',
      rsData: 'Veri ve kıyaslamalar', rsD1: '3.747+ karar kaydı ve 3.200’den fazla değerlendirme sorusu (JSONL).', rsOpen: 'Veri setini aç',
      rsD2: 'Topluluk kıyaslamasına gönderilen sonuç kaydı.', rsOpen2: 'Kaydı aç', rsD3t: 'Karşılaştırmalı çalıştırma', rsD3: 'Bağımsız depoda açılan karşılaştırma kaydı.',
      rsP6: 'Tamsayı çarpımı sınırları üzerine tensör taşıyıcı sıkıştırması (W = 176M); CrocSwap/integer-mult-bounds deposuna katkı olarak eklendi.', rsD4: 'Araştırma motorunun Python paketi: <code>pip install werr</code>.', rsOpen3: 'Paketi aç', rsCorpus: 'Kümülatif külliyat', rsIp: 'Fikri mülkiyet başvuruları', rsPending: 'tescilli başvuru', rsIp1: 'Prosedürel ve matematiksel sentez algoritmaları (werr; werracle ve WerreduR kayıtlarında öncelik olarak anılır).', rsIp2: 'Konnektom entegrasyonu (WerrSoma).', rsOrg: 'Kuruluş', rcTitle: 'Araştırma kayıtları', rcNote: 'werr araştırma motoruna ait; ürün kararları politika çekirdeğinden gelir.',
      rsNote: 'Formel kanıtlarımız ve akademik çalışmalarımız CERN Zenodo, arXiv ve Elsevier SSRN üzerinde arşivlenmiştir. answerr karar motoru, Lean 4 ile makine kontrollü doğrulanmış matematiksel temellerle üretimde çalışır.',
      // Footer & Ecosystem keys (TR)
      fWerrIo: 'werr.io · Motor',
      fWerracleIo: 'werracle.io · Web3',
      fRadarApi: 'radar.werracle.com · DeFi Risk DaaS',
      fWerracleCom: 'werracle.com · Kurumsal',
      fWerrRepo: 'werr çekirdeği (GitHub)',
      fClassic: 'Klasik konsol',
      fLicense: 'Lisans (BSL 1.1)',
      fCompanyShort: 'ITouch Bilişim Sistemleri',
      fPortal: 'Araştırma Portalı · v4.1',
      fArchive12: 'Arşiv · v1.2',
      fArchive06: 'Arşiv · v0.6',
      fcProduct: 'Ürün',
      fcDev: 'Geliştiriciler',
      fcCompany: 'Kurumsal ve yasal',
      fcEcosystem: 'Ekosistem ve araştırma',
      fVision: 'Werr Evreni',
      fcLegal: 'Yasal',
      fStatus: 'Hizmet durumu',
      fPilot: 'Tasarım ortaklığı',
      fDocs: 'Belgeler',
      fApiRef: 'API referansı',
      fWebhooks: "Webhook'lar",
      navEcosystem: 'Ekosistem',
      navVision: 'Werr Evreni',
      footTag: 'Doğal dilde yazılan, deterministik çalışan karar politikaları. Çalışma anında model yok; her kararın izi var.',
      footOrg: 'ITouch Bilişim Sistemleri · Çukurova Üniversitesi Teknokent',
      fRecaptcha: 'Bu site reCAPTCHA ile korunur; Google <a href="https://policies.google.com/privacy">Gizlilik Politikası</a> ve <a href="https://policies.google.com/terms">Hizmet Şartları</a> geçerlidir.',
      lgTerms: 'Kullanım şartları',
      lgKvkk: 'KVKK aydınlatma metni',
      navMenu: 'Menü', navMain: 'Ana gezinme', navHome: 'answerr Pro ana sayfa',
      a11yToc: 'İçindekiler', a11yFeatures: 'Temel özellikler', a11yTriad: 'Üç hüküm', a11yTele: 'Canlı ufuk telemetrisi', a11yBill: 'Faturalama dönemi', a11yTpl: 'Şablonlar',
      rsOrgP: 'Çukurova Üniversitesi Teknokent, Adana. Werr&trade;, Werracle&trade; ve Answerr&trade; teknolojilerinin geliştiricisi.',
      lgPrivacy: 'Gizlilik politikası',
      lgPre: 'Ön bilgilendirme formu',
      lgSales: 'Mesafeli satış sözleşmesi',
      lgRefund: 'İptal ve iade',
      lgCookies: 'Çerez politikası',
      lgDpa: 'Veri işleme sözleşmesi',

    },
    en: {
      pageTitleIndex: 'answerr Pro · Deterministic Decision Gate & Zero-Latency Reflex Engine',
      pageTitleStudio: 'answerr Studio · Natural Language to Deterministic Policy Compiler',
      pageTitleResearch: 'answerr Research · Formal Proofs, Lean 4 & Procedural Dynamics',
      pageTitlePricing: 'answerr Pricing · Transparent Pricing — Pay per Decision, No GPU Fees',
      pageTitleDocs: 'answerr Docs · Developer Docs, API Reference & Integration Guide',
      pageTitleStatus: 'answerr Status · Live System Status & API Uptime Telemetry',
      pageTitleConsole: 'answerr Console · API Keys, Decision Telemetry & Live Governance',
      hudRight: 'NO MODEL AT DECISION TIME · EVERY DECISION HAS A TRACE',
      hudOnline: 'API ONLINE', hudOffline: 'API UNREACHABLE · USING THE IN-BROWSER KERNEL', hudKernel: 'kernel',
      navHow: 'How it works', navConsole: 'Black Box', navStudio: 'Compiler', navDocs: 'Developers', navPricing: 'Pricing', navEcosystem: 'Ecosystem', navResearch: 'Research', navVision: 'Werr Universe', navApi: 'API docs', navAccess: 'Early access',
      heroEyebrow: '◇ Event horizon protocol · decision gate',
      heroTitle: 'Before your agent acts, the last word is <em>deterministic</em>.',
      heroLead: 'Write your rules in Turkish or English. answerr compiles them into explicit, versioned rules; the same input always gets the same decision, with its reason recorded. When it does not recognise a situation it does not guess — it hands it to a human.',
      heroCta1: 'Open the Black Box', heroCta2: 'Compile a policy',
      triadTitle: 'Three verdicts, no fourth', vAllow: 'ALLOW', vReview: 'HAND TO HUMAN', vDeny: 'DENY',
      triadAllow: 'Explicit rule, familiar signals.', triadReview: 'Unknown field, missing data or a threshold (In Edge/Autonomous mode: deterministic reflex with Confidence Index).', triadDeny: 'A rule fired; the reason is recorded.',
      t1t: 'Same input, same decision', t1d: 'Server, browser and Node run the same kernel; parity is enforced by tests.',
      t2t: 'No model at decision time', t2d: 'Language is only used to draft the policy.',
      t3t: 'Unknown → human', t3d: 'A single unrecognised field sends the decision to review.',
      t4t: 'A trace for every decision', t4d: 'Rule, candidate verdicts, field contributions and policy seal (SHA-256).',
      kkEyebrow: 'Black box · live', kkTitle: 'Send a state, see the verdict and its reason.',
      kkLead: 'Decisions come from the built-in gates on api.answerr.me. If the API is unreachable, the same kernel runs in your browser and the page says so.',
      kkIn: '01 · Gate and scenario', kkGate: 'Gate', kkState: 'State vector (editable JSON)', kkRun: 'Ask the gate',
      kkOut: '02 · Verdict', kkConf: 'CONFIDENCE', kkRule: 'RULE', kkLat: 'LATENCY',
      kkTrace: '03 · Flight record', kkCand: 'Candidate verdicts (most severe wins)', kkContrib: 'Field contributions (risk score)',
      kkRisk: 'total risk score', kkUnk: 'UNRECOGNISED FIELDS ·', kkNone: 'none', kkMissing: 'MISSING REQUIRED FIELDS ·',
      kkPolicy: 'policy', kkSeal: 'seal',
      kkSrcApi: 'source: api.answerr.me (network round trip)', kkSrvMs: 'server-side', kkSrcLocal: 'source: in-browser kernel (API unavailable or older version)',
      kkBadJson: 'The state must be a valid JSON object.', kk429: 'Rate limit reached; try again in a few seconds.', kkNoApi: 'The API is unreachable and the local kernel could not load.',
      evTitle: 'Three phases. System 2 writes, System 1 executes.', evLead: 'The thinking happens once, while the policy is written. At decision time only compiled, approved rules run.',
      ev1k: 'PHASE 01', ev1s: 'WRITE', ev1t: 'Write the rule in your own words', ev1c: '“Deny the agent any delete or money-transfer tool. Send anything above 5,000 dollars to a human.”',
      ev2k: 'PHASE 02', ev2s: 'COMPILE', ev2t: 'Every sentence maps to a rule', ev2c: 'tests and checks run; anything ambiguous comes back as a question',
      ev3k: 'PHASE 03', ev3s: 'EXECUTE', ev3t: 'The same verdict everywhere', ev3c: 'REST API · browser · Node · Python\nverdict + rule + trace + policy seal',
      olTitle: 'Measurements, not claims.', olLead: 'Numbers on this page are either measured in your browser right now, or they do not exist yet and say so.',
      m1: 'API response measured this session (median, network included)', m1n: 'Run the Black Box',
      m2: 'Model weights running at decision time (bytes)', m2n: 'verifiable in the source',
      m3: 'Kernel, parity, compiler and API tests (CI)', m3n: 'Python and JS on the same vectors',
      m4b: 'Not yet', m4: 'Shadow-mode pilot: caught / missed', m4n: 'published after the design-partner pilot',
      yoTitle: 'Three orbits', yo1k: 'Main orbit', yo1t: 'AI agent action gate',
      yo1d: 'The agent asks before it runs a tool. Delete and privilege tools stop, writes and money movements go to a human, reads pass.',
      yo2k: 'Orbit 2', yo2t: 'Payment and order risk', yo2d: 'Rules in Turkish, shadow-mode trials next to your current rules, GDPR- and KVKK-compliant hosting options.',
      yo3k: 'Orbit 3', yo3t: 'API abuse', yo3d: 'Access decisions with reasons, from error, rate and identity signals.',
      erK: 'Design partnership · 5 seats', erTitle: 'Let’s start in shadow mode, next to your current rules.',
      erLead: 'The pilot is free. Pricing will be announced with the pilot results.', erMail: 'Work e-mail', erPh: 'name@company.com', erBtn: 'Request a seat', erSending: 'Sending…', erOk: 'Request received; a confirmation is on its way. We will reply within two working days.', erBad: 'Please enter a valid work e-mail address.', erFallback: 'The server is unreachable; opening your mail client.',
      fApi: 'API docs', fResearch: 'Research archive', fClassic: 'Classic console', fArchive: 'Previous version (13 Oct)',
      fRecaptcha: 'This site is protected by reCAPTCHA and the Google <a href="https://policies.google.com/privacy">Privacy Policy</a> and <a href="https://policies.google.com/terms">Terms of Service</a> apply.',
      stHud: 'DRAFTS ARE NEVER SAVED AUTOMATICALLY', stEyebrow: 'Compiler · from language to rules', stTitle: 'From sentence to rule. A human signs the rule.',
      stLead: 'Every rule shows the sentence it came from. Wherever the compiler had to guess, you get a question. Drafts are not stored; registering a gate needs an API key.',
      st1: '01 · Policy text', tplAgent: 'AI agent gate', tplPay: 'Payment risk', tplApi: 'API abuse',
      stGate: 'Gate id', stNl: 'Policy (Turkish or English)', stSample: 'Sample state (JSON) — field names are taken from here', stCompile: 'Compile and test',
      st2: '02 · Compiled rules', stEmpty: 'Nothing compiled yet.', st3: '03 · Tests, checks, seal',
      stTry: 'Try with the sample state', stDl: 'Download draft (JSON)', stCp: 'Copy register command',
      stWorking: 'Compiling…', stDone: 'Compiled', stKernelMs: 'Kernel', stNetMs: 'Net', stOldApi: 'The server API does not run the new compiler yet (needs 1.2.0).', stNoApi: 'The compiler API is unreachable.',
      stNoRules: 'No sentence became a rule.', stAsks: 'THE COMPILER ASKS', stNoQ: 'No open questions.',
      thInput: 'INPUT', thExpect: 'EXPECTED', thGot: 'GOT', stChecks: 'Executed checks', stTestsOk: 'tests passed',
      stStatus: 'status:', stReady: 'ready for review', stNeeds: 'questions need answers',
      stNeedSample: 'Enter a sample state first.', stTryOut: 'VERDICT FOR THE SAMPLE ·', stCopied: 'Register command copied (needs an API key).',
      rsHud: 'RESEARCH ARCHIVE · SEPARATE FROM PRODUCT DECISIONS', rsEyebrow: 'Research archive', rsTitle: 'The werr research engine: papers, data, benchmarks',
      rsLead: 'These works belong to the werr research engine built on procedural boundary dynamics. Gate decisions in answerr Pro come from the policy kernel of explicit rules; the two are kept apart.',
      rsPapers: 'Preprints', rsP1: 'Real-time decision triage across heterogeneous domains.',
      rsP2: 'Decision boundaries derived from a 24-byte coordinate seed near the complex quadratic boundary (∂M); 865 Lean 4 theorems (0 sorry) and CPU server benchmarks.',
      rsP3: 'Fixed-point on-chain decision oracle; Uniswap v4 fee adjustment example.',
      rsP4: 'Lean 4 verification of GAP permutation-group algorithms (Schreier-Sims, BSGS, partition refinement).',
      rsP5: 'Network weights generated from a complex quadratic map instead of stored; 77.7% on Two-Moons (gradient-trained baseline 85.7%).',
      rsData: 'Data and benchmarks', rsD1: '3,747+ decision records and more than 3,200 evaluation questions (JSONL).', rsOpen: 'Open the dataset',
      rsD2: 'Result record submitted to a community benchmark.', rsOpen2: 'Open the record', rsD3t: 'Comparative run', rsD3: 'Comparison record opened in an independent repository.',
      rsP6: 'Tensor carrier compression for integer-multiplication bounds (W = 176M); incorporated into CrocSwap/integer-mult-bounds.', rsD4: 'Python package of the research engine: <code>pip install werr</code>.', rsOpen3: 'Open the package', rsCorpus: 'Cumulative corpus', rsIp: 'Intellectual-property applications', rsPending: 'registered filing', rsIp1: 'Procedural and mathematical synthesis algorithms (werr; cited as priority in the werracle and WerreduR records).', rsIp2: 'Connectome integration (WerrSoma).', rsOrg: 'Organisation', rcTitle: 'Research records', rcNote: 'These belong to the werr research engine; product decisions come from the policy kernel.',
      rsNote: 'Our formal proofs and scientific corpus are archived on CERN Zenodo, arXiv, and Elsevier SSRN. The answerr decision engine operates in live production on Lean 4 machine-verified mathematical foundations.',
      // Footer & Ecosystem keys (EN)
      fWerrIo: 'werr.io · Engine',
      fWerracleIo: 'werracle.io · Web3',
      fRadarApi: 'radar.werracle.com · DeFi Risk DaaS',
      fWerracleCom: 'werracle.com · Enterprise',
      fWerrRepo: 'werr kernel (GitHub)',
      fClassic: 'Classic console',
      fLicense: 'Licence (BSL 1.1)',
      fCompanyShort: 'ITouch Systems',
      fPortal: 'Research Portal · v4.1',
      fArchive12: 'Archive · v1.2',
      fArchive06: 'Archive · v0.6',
      fcProduct: 'Product',
      fcDev: 'Developers',
      fcCompany: 'Company & legal',
      fcEcosystem: 'Ecosystem & research',
      fVision: 'Werr Universe',
      fcLegal: 'Legal',
      fStatus: 'Service status',
      fPilot: 'Design partnership',
      fDocs: 'Docs',
      fApiRef: 'API reference',
      fWebhooks: 'Webhooks',
      navEcosystem: 'Ecosystem',
      navVision: 'Werr Universe',
      footTag: 'Decision policies written in natural language, executed deterministically. No model at decision time; every decision leaves a trace.',
      footOrg: 'ITouch Systems · Cukurova University Technopark',
      fRecaptcha: 'This site is protected by reCAPTCHA; Google <a href="https://policies.google.com/privacy">Privacy Policy</a> and <a href="https://policies.google.com/terms">Terms of Service</a> apply.',
      lgTerms: 'Terms of service',
      lgKvkk: 'GDPR privacy notice',
      navMenu: 'Menu', navMain: 'Main navigation', navHome: 'answerr Pro home',
      a11yToc: 'Contents', a11yFeatures: 'Key features', a11yTriad: 'Three verdicts', a11yTele: 'Live horizon telemetry', a11yBill: 'Billing period', a11yTpl: 'Templates',
      rsOrgP: 'Cukurova University Technopark, Adana. Developer of the Werr&trade;, Werracle&trade; and Answerr&trade; technologies.',
      lgPrivacy: 'Privacy policy',
      lgPre: 'Pre-contract information',
      lgSales: 'Distance sales agreement',
      lgRefund: 'Cancellation & refund',
      lgCookies: 'Cookie policy',
      lgDpa: 'Data processing agreement',

    }
  };

  class ProI18n {
    constructor() {
      this.lang = this.detectLanguage();
    }
    detectLanguage() {
      // 1. Explicit URL parameter: ?lang=tr or ?lang=en
      try {
        if (typeof location !== 'undefined' && location.search) {
          const p = new URLSearchParams(location.search).get('lang');
          if (p === 'tr' || p === 'en') return p;
        }
      } catch (e) {}

      // 2. Explicit user selection saved in localStorage
      try {
        if (typeof localStorage !== 'undefined') {
          const saved = localStorage.getItem('answerr_pro_lang') || localStorage.getItem('answerr_lang');
          if (saved === 'tr' || saved === 'en') return saved;
        }
      } catch (e) {}

      // 3. User browser language check: Turkish browser -> tr
      try {
        if (typeof navigator !== 'undefined') {
          const nav = (navigator.language || '').toLowerCase();
          const navs = Array.isArray(navigator.languages) ? navigator.languages.map(l => (l || '').toLowerCase()) : [];
          if (nav.startsWith('tr') || navs.some(l => l.startsWith('tr'))) {
            return 'tr';
          }
        }
      } catch (e) {}

      // 4. User location check: Turkey timezone / locale -> tr
      try {
        if (typeof Intl !== 'undefined' && Intl.DateTimeFormat) {
          const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || '').toLowerCase();
          if (tz.includes('istanbul') || tz === 'turkey' || tz.includes('ankara')) {
            return 'tr';
          }
        }
      } catch (e) {}

      // 5. Otherwise default to English
      return 'en';
    }
    extend(dict) {
      Object.keys(dict).forEach(l => { D[l] = Object.assign(D[l] || {}, dict[l]); });
      this.apply();
    }
    t(key) { return (D[this.lang] && D[this.lang][key]) || D.tr[key] || key; }
    setLanguage(l) {
      if (l !== 'tr' && l !== 'en') return;
      this.lang = l;
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem('answerr_pro_lang', l);
          localStorage.setItem('answerr_lang', l);
        }
      } catch (e) { /* private mode */ }
      this.apply();
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('proLanguageChanged', { detail: { lang: l } }));
      }
    }
    apply() {
      if (typeof document === 'undefined') return;
      document.documentElement.lang = this.lang;

      // Translate document.title
      const titleEl = document.querySelector('title');
      if (titleEl) {
        const k = titleEl.getAttribute('data-i18n');
        if (k && this.t(k) && this.t(k) !== k) {
          document.title = this.t(k);
        } else {
          const p = (location.pathname || '').toLowerCase();
          let key = 'pageTitleIndex';
          if (p.includes('studio')) key = 'pageTitleStudio';
          else if (p.includes('research')) key = 'pageTitleResearch';
          else if (p.includes('pricing')) key = 'pageTitlePricing';
          else if (p.includes('docs')) key = 'pageTitleDocs';
          else if (p.includes('status')) key = 'pageTitleStatus';
          else if (p.includes('console')) key = 'pageTitleConsole';
          else if (document.title.includes('Karar Gözlemevi') || document.title.includes('Decision Observatory') || document.title.includes('Deterministik') || document.title.includes('Deterministic')) key = 'pageTitleIndex';
          
          const val = this.t(key);
          if (val) document.title = val;
        }
      }

      document.querySelectorAll('[data-i18n]').forEach(el => {
        if (el.tagName === 'TITLE') return;
        const k = el.getAttribute('data-i18n');
        const v = this.t(k);
        if (v && v !== k) {
          if (v.indexOf('<') >= 0) el.innerHTML = v; else el.textContent = v;
        }
      });
      document.querySelectorAll('[data-i18n-placeholder]').forEach(el => el.setAttribute('placeholder', this.t(el.getAttribute('data-i18n-placeholder'))));
      ['aria-label', 'title'].forEach(a => document.querySelectorAll('[data-i18n-' + a + ']').forEach(el => {
        const k = el.getAttribute('data-i18n-' + a); const v = this.t(k); if (v && v !== k) el.setAttribute(a, v);
      }));
      document.querySelectorAll('.lang-switch-btn').forEach(btn => {
        btn.innerHTML = this.lang === 'tr' ? '<span class="lang-active">TR</span> <span>EN</span>' : '<span>TR</span> <span class="lang-active">EN</span>';
        btn.setAttribute('title', this.lang === 'tr' ? 'Switch to English' : 'Türkçeye geç');
        btn.setAttribute('aria-label', this.lang === 'tr' ? 'Switch to English' : 'Türkçeye geç');
      });
    }
    init() {
      this.apply();
      document.querySelectorAll('.lang-switch-btn').forEach(btn => {
        if (!btn.__boundLangSwitch) {
          btn.__boundLangSwitch = true;
          btn.addEventListener('click', (e) => {
            e.preventDefault();
            this.setLanguage(this.lang === 'tr' ? 'en' : 'tr');
          });
        }
      });
    }
  }

  window.ProI18n = new ProI18n();
  window.ProI18n.init();
  if (typeof document !== 'undefined' && document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => window.ProI18n.init());
  }
})();