// Borsa Kahoot Game Engine

// --- ŞİRKET BİLGİLERİ VERİ TABANI ---
const sirketBilgileri = {
    "ASELS": { ad: "ASELSAN", sektor: "Savunma Sanayii", risk: "Düşük-Orta", ozet: "Askeri haberleşme ve savunma sistemleri üretir. Küresel krizlerde güvenli limandır." },
    "TUPRS": { ad: "TÜPRAŞ", sektor: "Enerji & Petrol", risk: "Orta", ozet: "Ham petrol rafinajı ve akaryakıt dağıtımı yapar. Petrol fiyatlarına ve dövize duyarlıdır." },
    "BIMAS": { ad: "BİM Mağazalar", sektor: "Organize Perakende", risk: "Düşük", ozet: "Temel tüketim ve gıda perakendecisidir. Enflasyonist dönemlerde son derece defansiftir." },
    "PGSUS": { ad: "Pegasus Havayolları", sektor: "Ulaştırma & Havacılık", risk: "Yüksek", ozet: "Düşük maliyetli havayolu taşımacılığı yapar. Petrol fiyatlarına ve turizme duyarlıdır." },
    "ISGYO": { ad: "İş GYO", sektor: "Gayrimenkul Yatırım", risk: "Orta-Yüksek", ozet: "Konut ve ticari gayrimenkul projeleri geliştirir. Faiz indirimlerinden olumlu etkilenir." },
    "AKBNK": { ad: "Akbank", sektor: "Bankacılık & Finans", risk: "Orta", ozet: "Özel bankacılık ve kredi hizmetleri sunar. Faiz ve makroekonomik politikalara duyarlıdır." },
    "AKCNS": { ad: "Akçansa Çimento", sektor: "İnşaat & Çimento", risk: "Orta", ozet: "Çimento ve hazır beton üretimi yapar. Kentsel dönüşüm ve inşaat sektöründen beslenir." },
    "LOGO": { ad: "Logo Yazılım", sektor: "Bilişim & Yazılım", risk: "Orta", ozet: "Kurumsal ERP ve iş yazılımları geliştirir. Ar-Ge teşvikleri ve teknoloji yatırımlarıyla büyür." },
    "TCELL": { ad: "Turkcell", sektor: "Telekomünikasyon", risk: "Düşük-Orta", ozet: "Mobil iletişim ve dijital servis sağlayıcısıdır. Her koşulda düzenli nakit akışı üretir." },
    "SELEC": { ad: "Selçuk Ecza Deposu", sektor: "Sağlık & İlaç Dağıtım", risk: "Düşük", ozet: "Ülke genelinde ilaç dağıtım ağı yönetir. Sağlık krizleri ve salgın dönemlerinde korunaklıdır." },
    "GARAN": { ad: "Garanti BBVA", sektor: "Bankacılık & Finans", risk: "Orta", ozet: "Kredi hacmi yüksek özel bankadır. Sıcak para girişlerinde ilk tercih edilen hisselerdendir." },
    "X_HOLDING": { ad: "X Holding", sektor: "Holding & Yatırım", risk: "Çok Yüksek", ozet: "CEO'sunun kaybıyla yönetimsel kriz yaşayan hayali holding şirketi." },
    "FENER": { ad: "Fenerbahçe Sportif", sektor: "Spor Ekonomisi", risk: "Çok Yüksek", ozet: "Futbol kulübü iştirakidir. Lisanslı ürün satışları ve sportif başarılarla hareket eder." },
    "GSRAY": { ad: "Galatasaray Sportif", sektor: "Spor Ekonomisi", risk: "Çok Yüksek", ozet: "Sportif kulüp ve yayın gelirleri ortaklığıdır. Başarılara göre hissesi sert dalgalanır." },
    "BJKAS": { ad: "Beşiktaş Sportif", sektor: "Spor Ekonomisi", risk: "Çok Yüksek", ozet: "Spor kulübü iştirakidir. Sponsorluklar ve taraftar taleplerinden etkilenir." },
    "TSPOR": { ad: "Trabzonspor Sportif", sektor: "Spor Ekonomisi", risk: "Çok Yüksek", ozet: "Karadeniz temsilcisi spor iştirakidir. Duygusal fiyatlamalara ve sportif başarılara açıktır." },
    "ARDYZ": { ad: "ARD Bilişim", sektor: "Teknoloji & Yazılım", risk: "Orta", ozet: "Bulut bilişim ve sistem entegrasyonu yapar. Çip veya fiziksel parça krizlerinden etkilenmez." },
    "SISE": { ad: "Şişecam", sektor: "Cam Sanayii", risk: "Orta", ozet: "Düz cam ve cam ambalaj üreticisidir. Yüksek ihracat kapasitesi ve döviz geliri bulunur." },
    "FROTO": { ad: "Ford Otosan", sektor: "Otomotiv Sanayii", risk: "Orta", ozet: "Ticari araç ve motor üretimi yapar. ÖTV indirimleri ve ihracat teşvikleri ana yakıtıdır." },
    "VESTL": { ad: "Vestel Elektronik", sektor: "Dayanıklı Tüketim", risk: "Orta-Yüksek", ozet: "Beyaz eşya ve tüketici elektroniği üretir. Taksit sınırlandırmaları satışlarını baskılar." },
    "THYAO": { ad: "Türk Hava Yolları", sektor: "Ulaştırma & Havacılık", risk: "Orta-Yüksek", ozet: "Ulusal bayrak taşıyıcı havayolu şirketidir. Turizm ve kargo gelirlerinden beslenir." },
    "MGROS": { ad: "Migros", sektor: "Organize Perakende", risk: "Düşük-Orta", ozet: "Gıda ve hızlı tüketim perakendecisidir. Eve kapanma dönemlerinde online siparişle büyür." },
    "KCHOL": { ad: "Koç Holding", sektor: "Holding & Konglomerat", risk: "Düşük-Orta", ozet: "Otomotiv, enerji ve finans iştirakleri yöneten ülkenin en büyük holdingidir." },
    "HEKTS": { ad: "Hektaş", sektor: "Tarım İlaçları & Gübre", risk: "Yüksek", ozet: "Tarım ilacı ve gübre üretir. Kuraklık ve tarımsal rekolte düşüşlerinde talep görür." },
    "TATGD": { ad: "Tat Gıda", sektor: "Gıda Sanayii", risk: "Orta", ozet: "Konserve, salça ve hazır gıda üretir. Tarım rekoltesi hammadde maliyetini doğrudan etkiler." },
    "AEFES": { ad: "Anadolu Efes", sektor: "İçecek Sanayii", risk: "Orta", ozet: "Alkollü ve alkolsüz içecek üretimi yapar. Vergi artışları ve su kaynaklarından etkilenir." },
    "ASTOR": { ad: "Astor Enerji", sektor: "Elektromekanik Sanayi", risk: "Orta-Yüksek", ozet: "Transformatör üretimi yapar. Elektrikli araç şarj altyapısı kurar." },
    "GWIND": { ad: "Galata Wind", sektor: "Yenilenebilir Enerji", risk: "Orta", ozet: "Rüzgar ve güneş enerjisinden elektrik üretir. Karbon vergisi muafiyetleri kazanımıdır." },
    "ENJSA": { ad: "Enerjisa", sektor: "Elektrik Dağıtım", risk: "Düşük-Orta", ozet: "Bölgelerin elektrik dağıtımını ve satışını üstlenir. Regüle edilmiş güvenli gelir yapısı vardır." },
    "ODAS": { ad: "Odaş Elektrik", sektor: "Enerji & Madencilik", risk: "Yüksek", ozet: "Termik santral işletmeciliği ve kıymetli maden madenciliği yapar." },
    "MIAK": { ad: "Mia Teknoloji", sektor: "Yazılım & Bilişim", risk: "Yüksek", ozet: "Yapay zeka, siber güvenlik ve akıllı şehir yazılımları geliştirir." },
    "TTKOM": { ad: "Türk Telekom", sektor: "Telekomünikasyon", risk: "Düşük-Orta", ozet: "Sabit internet ve mobil operatördür. Fiber altyapı yatırımlarından beslenir." },
    "SOKM": { ad: "Şok Marketler", sektor: "Organize Perakende", risk: "Düşük-Orta", ozet: "İndirimli gıda ve tüketim perakendecisidir. Yaygın mağaza ağı ve defansif yapıya sahiptir." },
    "KOZAL": { ad: "Koza Altın", sektor: "Madencilik", risk: "Orta-Yüksek", ozet: "Değerli maden arama ve altın üretimi yapar. Altın fiyatlarına karşı doğrudan duyarlıdır." },
    "KONTROL": { ad: "Kontrolmatik", sektor: "Teknoloji & Mühendislik", risk: "Yüksek", ozet: "Enerji depolama ve batarya teknolojileri üretir. Teşvikler ve yerli üretim uydularla büyür." },
    "HALKB": { ad: "Halkbank", sektor: "Bankacılık & Finans", risk: "Orta-Yüksek", ozet: "Kredi portföyü yüksek kamu bankasıdır. Devlet teşvikli kredi kampanyalarından etkilenir." },
    "KARYE": { ad: "Kartal Yenilenebilir", sektor: "Yenilenebilir Enerji", risk: "Yüksek", ozet: "Güneş enerjisi santralleri yönetir. Siber saldırılarda korunma hisselerine dahil edilebilir." },
    "TOASO": { ad: "Tofaş Otomotiv", sektor: "Otomotiv Sanayii", risk: "Orta", ozet: "Binek ve hafif ticari araç üreticisidir. İhracat hacmi ve kur hareketleri hisseyi etkiler." },
    "YKBNK": { ad: "Yapı Kredi", sektor: "Bankacılık & Finans", risk: "Orta", ozet: "Özel bankadır. KKM tasfiyesi ve kredi kartı taksit sınırlamalarından etkilenir." },
    "EGEEN": { ad: "Ege Endüstri", sektor: "Otomotiv Yan Sanayi", risk: "Orta-Yüksek", ozet: "Dingil ve otomotiv parçası üretir. Küresel otomotiv talebine ve döviz kuruna duyarlıdır." },
    "EREGL": { ad: "Ereğli Demir Çelik", sektor: "Demir & Çelik Sanayii", risk: "Orta", ozet: "Türkiye'nin en büyük yassı çelik üreticisidir. İhracat ve iç inşaat talebinden beslenir." },
    "DOCO": { ad: "DO & CO", sektor: "Havacılık İkram & Catering", risk: "Orta-Yüksek", ozet: "Havayolları ve otel ikram hizmetleri sağlar. Havacılık ve turizm sektörüyle doğrudan ilişkilidir." },
    "YATAS": { ad: "Yataş", sektor: "Ev Eşyası & Mobilya", risk: "Orta", ozet: "Yatak, ev tekstili ve mobilya üretimi yapar. İç piyasa tüketimi ve konut satışlarıyla hareket eder." }
};

// --- YATIRIMCI SÖZLERİ ---
const yatirimciSozleri = [
    {
        yazar: "Warren Buffett",
        soz: "Borsada herkes açgözlüyken kork, herkes korkarken açgözlü ol.",
        felsefe: "Kitlelerin panik veya aşırı coşku anlarında mantıksız davrandığını, akıllı yatırımcının ise kitlelerin tersine hareket etmesi gerektiğini savunur.",
        ipucu: "Son soruda, piyasanın panik halinde olduğu bir duruma denk gelirseniz, en ucuz kalmış ve güvenli liman olanı seçmek kazandırabilir!",
        emoji: "🧙‍♂️"
    },
    {
        yazar: "Benjamin Graham",
        soz: "Borsa kısa vadede bir oylama makinesidir; uzun vadede ise bir tartı makinesidir.",
        felsefe: "Kısa vadede hisse fiyatlarını popülarite belirlerken, uzun vadede şirketin gerçek değeri (öz sermaye, kazançlar) belirleyici olur.",
        ipucu: "Spekülasyonlara kapılmayın; şirketin ürettiği gerçek değere odaklanın.",
        emoji: "📚"
    },
    {
        yazar: "Peter Lynch",
        soz: "Ne aldığınızı bilin ve onu neden aldığınızı bir çocuğa anlatabilecek kadar basit açıklayabilin.",
        felsefe: "Karmaşık finansal formüller yerine, iş modelini ve büyüme potansiyelini bizzat anladığınız şirketlere yatırım yapmalısınız.",
        ipucu: "Son olayda mantık silsilesi en basit ve en somut olan şirketi seçmeye özen gösterin.",
        emoji: "🛍️"
    },
    {
        yazar: "George Soros",
        soz: "Haklı ya da haksız olmanız önemli değil; haklıyken ne kadar kazandığınız, haksızken ne kadar kaybettiğiniz önemlidir.",
        felsefe: "Yatırımda %100 başarı imkansızdır. Önemli olan risk/ödül oranını yönetip kayıpları kesmek ve karları büyütmektir.",
        ipucu: "Kaybetme riski yüksek olaylarda temkinli davranarak portföy korumasını önceliklendirin.",
        emoji: "🌐"
    },
    {
        yazar: "Charlie Munger",
        soz: "Büyük para satın alırken ya da satarken değil, beklerken kazanılır.",
        felsefe: "Piyasada sürekli işlem yapmak komisyonları artırır ve hata yaptırır. Sabırlı olup doğru fırsatı beklemek en büyük kazancı getirir.",
        ipucu: "Harekete geçmek için en doğru ve mantıklı anı kollayın, acele kararlar vermeyin.",
        emoji: "👴"
    },
    {
        yazar: "Ray Dalio",
        soz: "Eğer öğrenmek istiyorsan, hata yapmaya ve hatalarından ders almaya hazır olmalısın.",
        felsefe: "Piyasalar sürekli değişir. Hataları kabullenip bunlardan ders çıkararak stratejimizi güncellemek başarının anahtarıdır.",
        ipucu: "Önceki sorularda yaptığınız hataları düşünerek son soruda aynı tuzağa düşmemeye çalışın.",
        emoji: "🌊"
    },
    {
        yazar: "John Templeton",
        soz: "En yüksek karamsarlık anı, satın almak için en iyi zamandır; en yüksek iyimserlik anı ise satmak için en iyi zamandır.",
        felsefe: "Maksimum karamsarlıkta fiyatlar dip yapar ve büyük fırsatlar sunar. Herkesin çılgınca alım yaptığı tepe noktası ise en riskli andır.",
        ipucu: "Kriz anlarında herkes kaçarken, krizden en az etkilenecek veya krizden faydalanacak sektörü seçin.",
        emoji: "🏔️"
    },
    {
        yazar: "Jesse Livermore",
        soz: "Borsada yeni hiçbir şey yoktur. Bugün olanlar geçmişte de oldu, gelecekte de tekrar edecek.",
        felsefe: "İnsan psikolojisi (korku, açgözlülük, umut) değişmediği için piyasa döngüleri ve fiyat hareketleri zaman içinde tekrarlanır.",
        ipucu: "Tarihsel döngülere ve kriz mantıklarına güvenin.",
        emoji: "📈"
    },
    {
        yazar: "Nassim Nicholas Taleb",
        soz: "Beklenmeyen olayların (Siyah Kuğular) piyasayı şekillendirdiğini asla unutmayın.",
        felsefe: "Hesap kitap dışı, düşük ihtimalli ancak devasa etkiye sahip krizler (pandemi, maden kazası, savaş) tüm dengeleri saniyeler içinde değiştirir.",
        ipucu: "Risk oranı çok yüksek olan hisselerden ani şoklar sırasında uzak durun.",
        emoji: "🦢"
    },
    {
        yazar: "Paul Tudor Jones",
        soz: "Parayı kaybetmemeye odaklanın, kazanmaya değil. Savunma, en iyi hücumdur.",
        felsefe: "Sermayenizi korumak birinci önceliktir. Sermaye yok olursa oyunda kalamazsınız; karlar ise doğru risk yönetimiyle kendiliğinden gelir.",
        ipucu: "Son soruda çok agresif bir getiri vaadinden ziyade portföyü koruyacak seçeneğe yönelebilirsiniz.",
        emoji: "🛡️"
    }
];

// --- YEDEK SORULAR ---
const yedekSorular = [
    {
        olay: "Sınır komşumuzda savaş çıktı. Küresel gerilim tırmanıyor!",
        secenekler: ["🪖 ASELS", "🛢️ TUPRS", "🛒 BIMAS", "✈️ PGSUS"],
        oranlar: [10, 5, 0, -10],
        mantik: "Savunma sanayi öne çıkar, havacılık riskten dolayı çakılır."
    },
    {
        olay: "ŞOK: Merkez Bankası sürpriz bir kararla faizleri %15 indirdi!",
        secenekler: ["🏢 ISGYO", "🏦 AKBNK", "🏗️ AKCNS", "💻 LOGO"],
        oranlar: [30, 10, 5, -10],
        mantik: "Faiz düşünce gayrimenkul ve bankacılık %30 rallisi yapar!"
    },
    {
        olay: "HUKUKİ KRİZ: X Şirketi CEO'sunun uçağı kayboldu, hakkında gaiplik kararı bekleniyor!",
        secenekler: ["📱 TCELL", "💊 SELEC", "🏦 GARAN", "🏢 X_HOLDING"],
        oranlar: [5, 10, 0, -30],
        mantik: "Gaiplik gibi büyük bir belirsizlik ve yönetim boşluğu, ilgili şirketi %30 aşağı çeker."
    },
    {
        olay: "SPOR EKONOMİSİ: Fenerbahçe ezeli rakibini yenerek şampiyonluğunu garantiledi!",
        secenekler: ["⚽ FENER", "⚽ GSRAY", "⚽ BJKAS", "⚽ TSPOR"],
        oranlar: [30, -30, 0, -10],
        mantik: "Şampiyonluk garantilendiğinde forma satışı ve yayın gelirleri tavan yapar (+%30)."
    },
    {
        olay: "Küresel çip krizi! Tayvan'daki fabrikalar üretimi durdurdu.",
        secenekler: ["💾 ARDYZ", "🪖 ASELS", "🪟 SISE", "🚗 FROTO"],
        oranlar: [10, 5, 0, -10],
        mantik: "Yazılım şirketleri (ARDYZ) çip gerektirmez, otomotiv (FROTO) üretimi durdurur."
    },
    {
        olay: "Hükümet enflasyonu düşürmek için kredi kartına taksiti tamamen kaldırdı!",
        secenekler: ["🛒 BIMAS", "🏦 AKBNK", "🛢️ TUPRS", "📺 VESTL"],
        oranlar: [10, 5, 0, -10],
        mantik: "Taksit bitince peşin parayla beyaz eşya alınmaz, zorunlu gıdaya yönelim başlar."
    },
    {
        olay: "Pandemi alarmı: Yeni virüs varyantı sebebiyle sokağa çıkma yasağı geldi.",
        secenekler: ["📱 TCELL", "🛵 MGROS", "🏭 KCHOL", "✈️ THYAO"],
        oranlar: [10, 5, 0, -30],
        mantik: "Herkes eve kapanıp internet kullanır. Uçaklar yerde kalacağı için havacılık çöker (-%30)."
    },
    {
        olay: "Kuraklık tehlikesi! Yaz çok sıcak geçiyor ve tarımsal rekolte düşüyor.",
        secenekler: ["🌱 HEKTS", "🥫 TATGD", "🏦 GARAN", "🍺 AEFES"],
        oranlar: [10, 5, 0, -10],
        mantik: "Verim için tarım ilacı ve tohuma (HEKTS) hücum edilir, su sıkıntısı içeceği vurur."
    },
    {
        olay: "Elektrikli Araç (EV) Patlaması: Benzinli araçlar şehir merkezinde yasaklandı!",
        secenekler: ["⚡ ASTOR", "🚗 FROTO", "🛒 BIMAS", "🛢️ TUPRS"],
        oranlar: [30, 10, 0, -10],
        mantik: "Şarj altyapısı kuranlar (ASTOR +%30) köşeyi döner, petrol rafineleri değer kaybeder."
    },
    {
        olay: "Yeşil Enerji: Avrupa Birliği kömür kullananlara 'Karbon Vergisi' getirdi.",
        secenekler: ["🌬️ GWIND", "⚡ ENJSA", "✈️ THYAO", "⛏️ ODAS"],
        oranlar: [10, 5, 0, -10],
        mantik: "Yenilenebilir rüzgar enerjisi kazanırken, kömür santralleri ağır vergi yükü altına girer."
    },
    {
        olay: "Yapay Zeka Devrimi: Dünyadaki büyük şirketler yapay zeka entegrasyonuna geçiyor.",
        secenekler: ["🤖 MIAK", "💻 LOGO", "🛒 BIMAS", "🏭 TOASO"],
        oranlar: [30, 10, 0, -10],
        mantik: "Geleceğin teknolojisini üretenler %30 uçar, yoğun işgücü gerektiren ağır sanayi baskılanır."
    },
    {
        olay: "Döviz Kuru Şoku: Dolar bir gecede %15 değer kazandı!",
        secenekler: ["🪟 SISE", "⚙️ EREGL", "🛒 MGROS", "☎️ TTKOM"],
        oranlar: [10, 5, 0, -10],
        mantik: "İhracat yapan ve döviz geliri olanlar (SISE) kazanır, döviz borcu olanlar (TTKOM) eksi yazar."
    },
    {
        olay: "Turizm Rekoru: Ülkeye tarihin en büyük turist akını başlıyor!",
        secenekler: ["✈️ THYAO", "🍽️ DOCO", "🪖 ASELS", "🛏️ YATAS"],
        oranlar: [10, 5, 0, -10],
        mantik: "Havayolları ve otel ikram hizmetleri ful çeker, ev eşyası yenileme ertelenir."
    },
    {
        olay: "Yabancı Yatırımcı: Ülkenin kredi notu arttı, milyarlarca dolar sıcak para giriyor.",
        secenekler: ["🏦 AKBNK", "🏭 KCHOL", "🛒 SOKM", "🥇 KOZAL"],
        oranlar: [10, 5, 0, -10],
        mantik: "Yabancı önce büyük bankalara girer. Güvenli liman olan altından (KOZAL) para çıkar."
    },
    {
        olay: "Maden Kazası: Ülkenin en büyük madenlerinden birinde faaliyet durduruldu.",
        secenekler: ["⚡ ENJSA", "📱 TCELL", "🛒 BIMAS", "⛏️ KOZAL"],
        oranlar: [10, 5, 0, -30],
        mantik: "Kaza yapan maden şirketi güven ve üretim kaybından dolayı -%30 çakılır."
    }
];

// --- ULTRA-REALISTIC WEB AUDIO SYNTHESIZER ---
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;
let isMuted = false;

function getAudioContext() {
    if (!audioCtx) {
        audioCtx = new AudioCtx();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    return audioCtx;
}

// Helper to play synthesized metal sound / noise
function playMetalNoise(ctx, now, duration, volume) {
    const bufferSize = ctx.sampleRate * duration;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
    }
    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(2000, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noiseSource.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noiseSource.start(now);
    noiseSource.stop(now + duration);
}

// Helper to play realistic brass synthesizer sound
function playBrassNote(ctx, now, freq, start, duration, volume) {
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    
    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(freq, start);
    
    osc2.type = 'sawtooth';
    osc2.frequency.setValueAtTime(freq + 1.5, start); // detune for chorus/brassy width
    
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(350, start);
    filter.frequency.exponentialRampToValueAtTime(1800, start + 0.08); // brass envelope sweep
    filter.frequency.exponentialRampToValueAtTime(650, start + duration);
    filter.Q.setValueAtTime(2.5, start);
    
    gain.gain.setValueAtTime(0, now);
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(volume * 0.15, start + 0.025); // slow soft attack
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    
    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    
    osc1.start(start);
    osc2.start(start);
    osc1.stop(start + duration + 0.1);
    osc2.stop(start + duration + 0.1);
}

const SoundManager = {
    play(type) {
        if (isMuted) return;
        try {
            const ctx = getAudioContext();
            const now = ctx.currentTime;

            if (type === 'tick') {
                // Organic clock sound: snappy high woodblock click
                const osc = ctx.createOscillator();
                const filter = ctx.createBiquadFilter();
                const gain = ctx.createGain();
                
                osc.type = 'sine';
                osc.frequency.setValueAtTime(1800, now);
                osc.frequency.exponentialRampToValueAtTime(1200, now + 0.012);
                
                filter.type = 'bandpass';
                filter.frequency.setValueAtTime(1500, now);
                
                gain.gain.setValueAtTime(0.12, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.012);
                
                osc.connect(filter);
                filter.connect(gain);
                gain.connect(ctx.destination);
                
                osc.start(now);
                osc.stop(now + 0.02);
            } 
            else if (type === 'coin') {
                // Cash register "Cha-Ching"
                // Part 1: Metallic jingle of coins clinking
                const clinkFreqs = [2200, 3300, 4100, 5200];
                clinkFreqs.forEach((f, idx) => {
                    const osc = ctx.createOscillator();
                    const gain = ctx.createGain();
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(f, now);
                    const amp = idx === 3 ? 0.04 : (idx === 2 ? 0.08 : 0.12);
                    gain.gain.setValueAtTime(amp * 0.4, now);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
                    osc.connect(gain);
                    gain.connect(ctx.destination);
                    osc.start(now);
                    osc.stop(now + 0.14);
                });
                
                // Add tiny burst of high-pass filtered white noise for coin scrape sound
                playMetalNoise(ctx, now, 0.08, 0.05);

                // Part 2: Long resonant dome bell with 8Hz tremolo
                const lfo = ctx.createOscillator();
                const lfoGain = ctx.createGain();
                const tremoloGain = ctx.createGain();
                const bellOsc = ctx.createOscillator();
                const envelope = ctx.createGain();
                
                lfo.frequency.setValueAtTime(8, now); // 8Hz Tremolo
                lfoGain.gain.setValueAtTime(0.2, now); // tremolo depth
                
                lfo.connect(lfoGain);
                lfoGain.connect(tremoloGain.gain);
                
                bellOsc.type = 'sine';
                bellOsc.frequency.setValueAtTime(1760, now);
                
                envelope.gain.setValueAtTime(0, now);
                envelope.gain.linearRampToValueAtTime(0.25, now + 0.04); // quick attack
                envelope.gain.exponentialRampToValueAtTime(0.001, now + 1.2); // long decay
                
                bellOsc.connect(tremoloGain);
                tremoloGain.connect(envelope);
                envelope.connect(ctx.destination);
                
                lfo.start(now);
                bellOsc.start(now);
                lfo.stop(now + 1.3);
                bellOsc.stop(now + 1.3);
            } 
            else if (type === 'success') {
                // Sparkling arpeggio of C-major 9th (C5, E5, G5, B5, C6)
                const notes = [523.25, 659.25, 783.99, 987.77, 1046.50];
                notes.forEach((freq, idx) => {
                    const noteTime = now + idx * 0.08;
                    const osc = ctx.createOscillator();
                    const gain = ctx.createGain();
                    
                    osc.type = 'triangle'; // pleasant glass-like chime tone
                    osc.frequency.setValueAtTime(freq, noteTime);
                    
                    gain.gain.setValueAtTime(0, now);
                    gain.gain.setValueAtTime(0, noteTime);
                    gain.gain.linearRampToValueAtTime(0.18, noteTime + 0.015);
                    gain.gain.exponentialRampToValueAtTime(0.001, noteTime + 0.65);
                    
                    osc.connect(gain);
                    gain.connect(ctx.destination);
                    
                    osc.start(noteTime);
                    osc.stop(noteTime + 0.7);
                });
            } 
            else if (type === 'failure') {
                // Deep fat digital alarm buzzer: dual detuned sawtooth + lowpass sweeping + 20Hz gate
                const osc1 = ctx.createOscillator();
                const osc2 = ctx.createOscillator();
                const filter = ctx.createBiquadFilter();
                const mainGain = ctx.createGain();
                const lfo = ctx.createOscillator();
                const lfoGain = ctx.createGain();
                const gateGain = ctx.createGain();
                
                osc1.type = 'sawtooth';
                osc1.frequency.setValueAtTime(110, now);
                
                osc2.type = 'sawtooth';
                osc2.frequency.setValueAtTime(111.6, now); // detune for phasing
                
                filter.type = 'lowpass';
                filter.frequency.setValueAtTime(900, now);
                filter.frequency.exponentialRampToValueAtTime(160, now + 0.5);
                filter.Q.setValueAtTime(3.0, now);
                
                // 20Hz stutter LFO
                lfo.frequency.setValueAtTime(20, now);
                lfoGain.gain.setValueAtTime(0.35, now);
                lfo.connect(lfoGain);
                
                gateGain.gain.setValueAtTime(0.55, now);
                lfoGain.connect(gateGain.gain);
                
                mainGain.gain.setValueAtTime(0.32, now);
                mainGain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
                
                osc1.connect(filter);
                osc2.connect(filter);
                filter.connect(gateGain);
                gateGain.connect(mainGain);
                mainGain.connect(ctx.destination);
                
                lfo.start(now);
                osc1.start(now);
                osc2.start(now);
                
                lfo.stop(now + 0.6);
                osc1.stop(now + 0.6);
                osc2.stop(now + 0.6);
            } 
            else if (type === 'victory') {
                // Brassy fanfare chord progression
                playBrassNote(ctx, now, 261.63, now, 0.22, 0.45); // C4
                playBrassNote(ctx, now, 392.00, now, 0.22, 0.45); // G4
                
                playBrassNote(ctx, now, 349.23, now + 0.15, 0.22, 0.45); // F4
                playBrassNote(ctx, now, 440.00, now + 0.15, 0.22, 0.45); // A4
                
                playBrassNote(ctx, now, 392.00, now + 0.30, 0.22, 0.45); // G4
                playBrassNote(ctx, now, 493.88, now + 0.30, 0.22, 0.45); // B4
                
                // Final full Cmaj9 chord at 0.45s
                playBrassNote(ctx, now, 261.63, now + 0.45, 0.95, 0.32); // C4
                playBrassNote(ctx, now, 392.00, now + 0.45, 0.95, 0.32); // G4
                playBrassNote(ctx, now, 659.25, now + 0.45, 0.95, 0.28); // E5
                playBrassNote(ctx, now, 987.77, now + 0.45, 0.95, 0.24); // B5
            }
        } catch (e) {
            console.warn("Audio Context error:", e);
        }
    }
};

// --- GAME CONFIG & STATE ---
const config = {
    baslangicParasi: 10000.0,
    toplamSoru: 15,
    sureLimit: 30
};

let state = {
    oyuncuIsim: "",
    oyuncuPara: config.baslangicParasi,
    mevcutSoruIndex: 0,
    cevapVerildi: false,
    sure: config.sureLimit,
    timerId: null,
    soruHavuzu: [],
    oyuncuParaGecmisi: [config.baslangicParasi],
    rakipler: [
        { isim: "EkoBros", para: config.baslangicParasi, paraGecmisi: [config.baslangicParasi] },
        { isim: "KriptoKral", para: config.baslangicParasi, paraGecmisi: [config.baslangicParasi] },
        { isim: "BorsaKurdu", para: config.baslangicParasi, paraGecmisi: [config.baslangicParasi] },
        { isim: "PanikSatici", para: config.baslangicParasi, paraGecmisi: [config.baslangicParasi] }
    ]
};

// --- DOM ELEMENTS ---
const screens = {
    login: document.getElementById('login-screen'),
    transition: document.getElementById('transition-screen'),
    question: document.getElementById('question-screen'),
    leaderboard: document.getElementById('leaderboard-screen'),
    quote: document.getElementById('quote-screen'),
    gameover: document.getElementById('gameover-screen')
};

const elements = {
    usernameInput: document.getElementById('username'),
    startGameBtn: document.getElementById('start-game-btn'),
    mobileUrl: document.getElementById('mobile-url'),
    qrcodeImg: document.getElementById('qrcode-img'),
    qrcodeContainer: document.getElementById('connection-info'),
    transitionTitle: document.getElementById('transition-title'),
    transitionSubtitle: document.getElementById('transition-subtitle'),
    countdownNumber: document.getElementById('countdown-number'),
    portfolioVal: document.getElementById('portfolio-val'),
    timerVal: document.getElementById('timer-val'),
    timerProgressBar: document.getElementById('timer-progress-bar'),
    questionText: document.getElementById('question-text'),
    questionEmoji: document.getElementById('question-emoji'),
    questionEmojiBadge: document.getElementById('question-emoji-badge'),
    optionsContainer: document.getElementById('options-container'),
    feedbackPanel: document.getElementById('feedback-panel'),
    feedbackResultText: document.getElementById('feedback-result-text'),
    feedbackLogicText: document.getElementById('feedback-logic-text'),
    nextActionBtn: document.getElementById('next-action-btn'),
    leaderboardTitle: document.getElementById('leaderboard-title'),
    leaderboardRows: document.getElementById('leaderboard-rows'),
    performanceChart: document.getElementById('performance-chart'),
    nextQuestionBtn: document.getElementById('next-question-btn'),
    quoteEmoji: document.getElementById('quote-emoji'),
    quoteAuthor: document.getElementById('quote-author'),
    quoteText: document.getElementById('quote-text'),
    quotePhilosophy: document.getElementById('quote-philosophy'),
    quoteHint: document.getElementById('quote-hint'),
    startFinalBtn: document.getElementById('start-final-btn'),
    gameoverTitle: document.getElementById('gameover-title'),
    finalPortfolioVal: document.getElementById('final-portfolio-val'),
    roiVal: document.getElementById('roi-val'),
    finalLeaderboardRows: document.getElementById('final-leaderboard-rows'),
    finalPerformanceChart: document.getElementById('final-performance-chart'),
    restartGameBtn: document.getElementById('restart-game-btn'),
    stockTooltip: document.getElementById('stock-tooltip'),
    stockFullName: document.getElementById('stock-full-name'),
    stockSector: document.getElementById('stock-sector'),
    stockRiskVal: document.getElementById('stock-risk-val'),
    stockSummary: document.getElementById('stock-summary'),
    closeTooltipBtn: document.getElementById('close-tooltip-btn'),
    muteBtn: document.getElementById('mute-btn'),
    audioControl: document.getElementById('audio-control')
};

// --- EMOJI TO COLOR MAPPING ---
const badgeBorderColors = {
    "🪖": "#f38ba8", "🏦": "#89b4fa", "🔍": "#a6adc8", "🏆": "#f9e2af",
    "💾": "#eed49f", "💳": "#f5a97f", "🦠": "#a6e3a1", "☀️": "#eed49f",
    "⚡": "#f9e2af", "🍃": "#a6e3a1", "🤖": "#cba6f7", "💵": "#a6e3a1",
    "✈️": "#89b4fa", "📈": "#a6e3a1", "⛏️": "#f38ba8", "📢": "#89b4fa"
};

// --- INITIALIZE APP ---
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    checkLocalIP();
});

// --- NETWORKING (IP FOR MOBILE QR CODE) ---
function checkLocalIP() {
    fetch('/api/ip')
        .then(res => res.json())
        .then(data => {
            if (data.ip && data.ip !== '127.0.0.1') {
                const url = `http://${data.ip}:${data.port}`;
                elements.mobileUrl.textContent = url;
                // Generate QR Code dynamically using free api
                elements.qrcodeImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(url)}`;
                elements.qrcodeContainer.classList.remove('hidden');
            }
        })
        .catch(err => console.log("Can't load host IP for QR code:", err));
}

// --- EVENT LISTENERS ---
function setupEventListeners() {
    // Start game trigger
    elements.startGameBtn.addEventListener('click', startLobby);
    elements.usernameInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') startLobby();
    });

    // Mute/Unmute toggle
    elements.muteBtn.addEventListener('click', () => {
        isMuted = !isMuted;
        elements.muteBtn.textContent = isMuted ? '🔇' : '🔊';
    });

    // Next actions in loops
    elements.nextActionBtn.addEventListener('click', showLeaderboard);
    elements.nextQuestionBtn.addEventListener('click', startNextSoruSequence);
    elements.startFinalBtn.addEventListener('click', startTransitionScreen);
    elements.restartGameBtn.addEventListener('click', restartGame);

    // Tooltip close (mobile)
    elements.closeTooltipBtn.addEventListener('click', hideTooltip);

    // Hide tooltip when clicking anywhere outside
    document.addEventListener('click', (e) => {
        if (!elements.stockTooltip.classList.contains('hidden') && 
            !elements.stockTooltip.contains(e.target) && 
            !e.target.classList.contains('info-trigger')) {
            hideTooltip();
        }
    });
}

// --- NAVIGATION & SCREENS ---
function showScreen(screenKey) {
    Object.keys(screens).forEach(key => {
        if (key === screenKey) {
            screens[key].classList.add('active');
        } else {
            screens[key].classList.remove('active');
        }
    });

    // Show audio controller after login screen
    if (screenKey !== 'login') {
        elements.audioControl.classList.remove('hidden');
    } else {
        elements.audioControl.classList.add('hidden');
    }
}

// --- GAME LOGIC FLOW ---

// 1. Enter Name & Load questions
function startLobby() {
    const name = elements.usernameInput.value.trim();
    if (!name) {
        alert("Lütfen yatırımcı adınızı giriniz!");
        return;
    }
    state.oyuncuIsim = name;
    
    // Load questions from JSON
    fetch('sorular.json')
        .then(res => res.json())
        .then(data => {
            initGame(data);
        })
        .catch(err => {
            console.warn("sorular.json loading failed, using backup pool.", err);
            initGame(yedekSorular);
        });
}

function initGame(questionsPool) {
    // Shuffle and pick 15
    const shuffled = [...questionsPool].sort(() => 0.5 - Math.random());
    state.soruHavuzu = shuffled.slice(0, config.toplamSoru);
    
    state.mevcutSoruIndex = 0;
    state.oyuncuPara = config.baslangicParasi;
    state.oyuncuParaGecmisi = [config.baslangicParasi];
    
    state.rakipler.forEach(bot => {
        bot.para = config.baslangicParasi;
        bot.paraGecmisi = [config.baslangicParasi];
    });

    startNextSoruSequence();
}

// 2. Next Soru Selector (Checks if Quote Screen needed)
function startNextSoruSequence() {
    // Hide tooltips
    hideTooltip();

    if (state.mevcutSoruIndex === config.toplamSoru - 1) {
        // Show Warren Buffett advice screen before final question (Soru 15)
        showQuoteScreen();
    } else if (state.mevcutSoruIndex >= config.toplamSoru) {
        showGameOverScreen();
    } else {
        startTransitionScreen();
    }
}

// 3. Show Warren Buffett Quote
function showQuoteScreen() {
    const randomQuote = yatirimciSozleri[Math.floor(Math.random() * yatirimciSozleri.length)];
    
    elements.quoteEmoji.textContent = randomQuote.emoji;
    elements.quoteAuthor.textContent = randomQuote.yazar;
    elements.quoteText.textContent = `"${randomQuote.soz}"`;
    elements.quotePhilosophy.textContent = randomQuote.felsefe;
    elements.quoteHint.textContent = randomQuote.ipucu;
    
    showScreen('quote');
}

// 4. Cinematic Countdown Transition Screen
function startTransitionScreen() {
    const isFinal = (state.mevcutSoruIndex === config.toplamSoru - 1);
    
    elements.transitionTitle.textContent = isFinal ? "BÜYÜK FİNAL" : `SORU ${state.mevcutSoruIndex + 1}`;
    elements.transitionSubtitle.textContent = isFinal ? "Son Soru Geliyor!" : "Hazır Mısınız?";
    
    showScreen('transition');
    
    let countdownVal = 3;
    elements.countdownNumber.textContent = countdownVal;
    elements.countdownNumber.style.color = "#f38ba8";
    elements.countdownNumber.classList.add('zoom-pulse');
    
    SoundManager.play('tick');

    const interval = setInterval(() => {
        countdownVal--;
        if (countdownVal > 0) {
            elements.countdownNumber.textContent = countdownVal;
            // Colors: 3 (Red), 2 (Orange), 1 (Yellow)
            elements.countdownNumber.style.color = countdownVal === 2 ? "#f5a97f" : "#eed49f";
            SoundManager.play('tick');
        } else if (countdownVal === 0) {
            elements.countdownNumber.textContent = "BAŞLA! 🚀";
            elements.countdownNumber.style.color = "#a6e3a1";
        } else {
            clearInterval(interval);
            elements.countdownNumber.classList.remove('zoom-pulse');
            showQuestionScreen();
        }
    }, 800);
}

// 5. Question Screen
function showQuestionScreen() {
    state.cevapVerildi = false;
    state.sure = config.sureLimit;
    
    const soru = state.soruHavuzu[state.mevcutSoruIndex];
    
    // UI Values
    elements.portfolioVal.textContent = formatCurrency(state.oyuncuPara);
    elements.timerVal.textContent = state.sure;
    elements.timerVal.style.color = "#f5a97f";
    elements.timerProgressBar.style.width = "100%";
    elements.timerProgressBar.style.backgroundColor = "var(--accent-orange)";
    
    // Determine Theme Emojis
    const questionLower = soru.olay.toLowerCase();
    let emojiChar = "📢";
    if (questionLower.includes("savaş") || questionLower.includes("gerilim")) emojiChar = "🪖";
    else if (questionLower.includes("faiz") || questionLower.includes("merkez")) emojiChar = "🏦";
    else if (questionLower.includes("gaiplik") || questionLower.includes("kayboldu")) emojiChar = "🔍";
    else if (questionLower.includes("fenerbahçe") || questionLower.includes("şampiyonluk") || questionLower.includes("spor")) emojiChar = "🏆";
    else if (questionLower.includes("çip")) emojiChar = "💾";
    else if (questionLower.includes("enflasyon") || questionLower.includes("taksit")) emojiChar = "💳";
    else if (questionLower.includes("pandemi") || questionLower.includes("virüs")) emojiChar = "🦠";
    else if (questionLower.includes("kuraklık") || questionLower.includes("sıcak")) emojiChar = "☀️";
    else if (questionLower.includes("elektrikli") || questionLower.includes("şarj")) emojiChar = "⚡";
    else if (questionLower.includes("yeşil") || questionLower.includes("karbon")) emojiChar = "🍃";
    else if (questionLower.includes("yapay zeka")) emojiChar = "🤖";
    else if (questionLower.includes("döviz") || questionLower.includes("dolar")) emojiChar = "💵";
    else if (questionLower.includes("turizm") || questionLower.includes("turist")) emojiChar = "✈️";
    else if (questionLower.includes("yatırımcı") || questionLower.includes("notu")) emojiChar = "📈";
    else if (questionLower.includes("maden") || questionLower.includes("kaza")) emojiChar = "⛏️";

    elements.questionEmoji.textContent = emojiChar;
    elements.questionEmojiBadge.style.borderColor = badgeBorderColors[emojiChar] || "#89b4fa";
    elements.questionText.textContent = `Soru ${state.mevcutSoruIndex + 1}: ${soru.olay}`;

    // Render options
    elements.optionsContainer.innerHTML = "";
    const letters = ["A) ", "B) ", "C) ", "D) "];
    
    soru.secenekler.forEach((opt, idx) => {
        const button = document.createElement('button');
        button.className = "option-btn";
        button.setAttribute('data-idx', idx);
        
        const textSpan = document.createElement('span');
        textSpan.className = "text";
        textSpan.textContent = letters[idx] + opt;
        button.appendChild(textSpan);
        
        // Info helper (i)
        const infoBtn = document.createElement('button');
        infoBtn.className = "info-trigger";
        infoBtn.innerHTML = "ℹ️";
        infoBtn.title = "Hisse Bilgisi";
        
        // Handle tooltip trigger on hover (desktop) & click (mobile)
        infoBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Avoid triggering option click
            showTooltipForStock(opt, e);
        });
        
        button.appendChild(infoBtn);
        
        // Option click trigger
        button.addEventListener('click', () => submitAnswer(idx));
        
        // Desktop hover tooltip fallback (pure JS for hover styling)
        button.addEventListener('mouseenter', (e) => {
            if (!state.cevapVerildi && window.innerWidth > 768) {
                showTooltipForStock(opt, e);
            }
        });
        button.addEventListener('mouseleave', () => {
            if (window.innerWidth > 768) {
                hideTooltip();
            }
        });

        elements.optionsContainer.appendChild(button);
    });

    elements.feedbackPanel.classList.add('hidden');
    showScreen('question');
    
    // Start countdown timer
    startQuestionTimer();
}

// Timer Loop
function startQuestionTimer() {
    if (state.timerId) clearInterval(state.timerId);
    
    state.timerId = setInterval(() => {
        if (state.cevapVerildi) {
            clearInterval(state.timerId);
            return;
        }
        
        state.sure--;
        elements.timerVal.textContent = state.sure;
        
        // Progress bar width
        const pct = (state.sure / config.sureLimit) * 100;
        elements.timerProgressBar.style.width = `${pct}%`;
        
        if (state.sure <= 10) {
            elements.timerVal.style.color = "#f38ba8";
            elements.timerProgressBar.style.backgroundColor = "var(--accent-red)";
            SoundManager.play('tick');
        } else {
            elements.timerVal.style.color = "#f5a97f";
        }
        
        if (state.sure <= 0) {
            clearInterval(state.timerId);
            submitAnswer(-1); // Timeout
        }
    }, 1000);
}

// 6. Submit Answer (Processes result for User & Bots)
function submitAnswer(secimIndex) {
    if (state.cevapVerildi) return;
    state.cevapVerildi = true;
    
    clearInterval(state.timerId);
    hideTooltip();
    
    const soru = state.soruHavuzu[state.mevcutSoruIndex];
    const buttons = elements.optionsContainer.querySelectorAll('.option-btn');
    
    // Highlight choices
    buttons.forEach((btn, idx) => {
        if (idx === secimIndex) {
            btn.classList.add('selected');
        } else {
            btn.classList.add('faded');
        }
        btn.disabled = true;
    });

    let neticeMetni = "";
    let neticeSınıfı = "neutral";
    
    if (secimIndex !== -1) {
        const oran = soru.oranlar[secimIndex];
        const degisim = state.oyuncuPara * (oran / 100);
        state.oyuncuPara += degisim;
        
        if (oran > 0) {
            SoundManager.play('coin');
            neticeMetni = `Seçiminiz: ${soru.secenekler[secimIndex]} | Netice: +%${oran} 📈`;
            neticeSınıfı = "profit";
        } else if (oran < 0) {
            SoundManager.play('failure');
            neticeMetni = `Seçiminiz: ${soru.secenekler[secimIndex]} | Netice: %${oran} 📉`;
            neticeSınıfı = "loss";
        } else {
            neticeMetni = `Seçiminiz: ${soru.secenekler[secimIndex]} | Netice: %0 ⚖️`;
            neticeSınıfı = "neutral";
        }
    } else {
        SoundManager.play('failure');
        neticeMetni = "⏱️ Süre bittiği için işlem yapılamadı.";
        neticeSınıfı = "loss";
    }

    // Play bots turns
    simuleEtBotlari(soru.oranlar);

    state.oyuncuParaGecmisi.push(state.oyuncuPara);
    elements.portfolioVal.textContent = formatCurrency(state.oyuncuPara);

    // Show feedback panel
    elements.feedbackPanel.className = `card feedback-card ${neticeSınıfı}`;
    elements.feedbackResultText.textContent = neticeMetni;
    elements.feedbackLogicText.innerHTML = `<strong>💡 Mantık:</strong> ${soru.mantik}`;
    
    // Setup button text for next step
    state.mevcutSoruIndex++;
    if (state.mevcutSoruIndex < config.toplamSoru) {
        elements.nextActionBtn.textContent = "Ara Tabloyu Göster";
    } else {
        elements.nextActionBtn.textContent = "Sonuçları Göster";
    }
    
    elements.feedbackPanel.classList.remove('hidden');
    
    // Auto-scroll on mobile to see feedback
    setTimeout(() => {
        elements.feedbackPanel.scrollIntoView({ behavior: 'smooth' });
    }, 100);
}

// Simulate Bot picks
function simuleEtBotlari(soruOranlari) {
    state.rakipler.forEach(bot => {
        const botSecim = Math.floor(Math.random() * 4);
        const oran = soruOranlari[botSecim];
        bot.para += bot.para * (oran / 100);
        bot.paraGecmisi.push(bot.para);
    });
}

// 7. Show Leaderboard (Ara Skor Tablosu)
function showLeaderboard() {
    // Render list
    const tumOyuncular = [
        { isim: state.oyuncuIsim, para: state.oyuncuPara, isUser: true },
        ...state.rakipler.map(b => ({ isim: b.isim, para: b.para, isUser: false }))
    ];
    
    tumOyuncular.sort((a, b) => b.para - a.para);
    
    elements.leaderboardTitle.textContent = `📊 CANLI SKOR TABLOSU (Soru ${state.mevcutSoruIndex}/${config.toplamSoru})`;
    elements.leaderboardRows.innerHTML = "";
    
    const medals = ["🥇", "🥈", "🥉", "🏅", "🏅"];
    tumOyuncular.forEach((oyuncu, idx) => {
        const medal = medals[idx] || "🏅";
        const row = document.createElement('div');
        row.className = `leaderboard-row ${oyuncu.isUser ? 'user-row' : ''}`;
        
        row.innerHTML = `
            <span class="leaderboard-rank-name">${medal} ${idx + 1}. ${oyuncu.isim}</span>
            <span class="leaderboard-score">${formatCurrency(oyuncu.para)} TL</span>
        `;
        elements.leaderboardRows.appendChild(row);
    });

    showScreen('leaderboard');
    
    // Draw canvas chart
    setTimeout(() => {
        drawPerformanceChart('performance-chart');
    }, 150);
    
    // Next question buttons configuration
    if (state.mevcutSoruIndex < config.toplamSoru) {
        elements.nextQuestionBtn.textContent = "Sıradaki Soruyu Başlat";
    } else {
        elements.nextQuestionBtn.textContent = "Büyük Final Sonuçları";
    }
}

// 8. Game Over Screen
let confettiAnimationId = null;
function showGameOverScreen() {
    SoundManager.play('victory');
    
    const tumOyuncular = [
        { isim: state.oyuncuIsim, para: state.oyuncuPara, isUser: true },
        ...state.rakipler.map(b => ({ isim: b.isim, para: b.para, isUser: false }))
    ];
    tumOyuncular.sort((a, b) => b.para - a.para);
    
    const userRank = tumOyuncular.findIndex(o => o.isUser) + 1;
    const roi = ((state.oyuncuPara - config.baslangicParasi) / config.baslangicParasi) * 100;
    
    let title = "⚖️ Temkinli Yatırımcı";
    let confettiEmojis = ["✨", "⚖️", "💰"];
    let roiClass = roi >= 0 ? "gain" : "loss";
    let roiSign = roi >= 0 ? "+" : "";

    if (userRank === 1) {
        title = "👑 Efsanevi Portföy Yöneticisi";
        confettiEmojis = ["🎉", "✨", "💸", "🏆", "💰"];
    } else if (userRank <= 3) {
        title = "📈 Başarılı Borsa Brokerı";
        confettiEmojis = ["🎉", "✨", "💸", "📈"];
    } else if (roi < 0) {
        title = "🤦 Panik Satıcı";
        confettiEmojis = ["📉", "😢", "💸"];
    }

    elements.gameoverTitle.textContent = title;
    elements.finalPortfolioVal.className = roiClass;
    elements.finalPortfolioVal.textContent = `${formatCurrency(state.oyuncuPara)} TL`;
    elements.roiVal.className = roiClass;
    elements.roiVal.textContent = `${roiSign}${roi.toFixed(2)}%`;
    
    // Render final scoreboard rows
    elements.finalLeaderboardRows.innerHTML = "";
    const medals = ["🥇", "🥈", "🥉", "🏅", "🏅"];
    tumOyuncular.forEach((oyuncu, idx) => {
        const medal = medals[idx] || "🏅";
        const row = document.createElement('div');
        row.className = `leaderboard-row ${oyuncu.isUser ? 'user-row' : ''}`;
        row.innerHTML = `
            <span class="leaderboard-rank-name">${medal} ${idx + 1}. ${oyuncu.isim}</span>
            <span class="leaderboard-score">${formatCurrency(oyuncu.para)} TL</span>
        `;
        elements.finalLeaderboardRows.appendChild(row);
    });

    showScreen('gameover');
    
    // Render chart
    setTimeout(() => {
        drawPerformanceChart('final-performance-chart');
    }, 150);
    
    // Start confetti
    startConfetti(confettiEmojis);
}

// 9. Restart Game
function restartGame() {
    stopConfetti();
    state.oyuncuIsim = "";
    elements.usernameInput.value = "";
    showScreen('login');
}

// --- HELPERS ---
function formatCurrency(val) {
    return new Intl.NumberFormat('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(val);
}

// Tooltip Details display for Stock Hover/Click
function showTooltipForStock(stockOptionText, event) {
    // Strip emojis
    const cleanStock = stockOptionText.replace(/[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF]/g, "").trim();
    
    const info = sirketBilgileri[cleanStock];
    if (!info) return;
    
    elements.stockFullName.textContent = info.ad;
    elements.stockSector.textContent = info.sektor;
    elements.stockSummary.textContent = info.ozet;
    elements.stockRiskVal.textContent = info.risk;
    
    // Color code risk level
    elements.stockRiskVal.className = "";
    if (info.risk.includes("Düşük")) elements.stockRiskVal.classList.add('low');
    else if (info.risk.includes("Yüksek")) elements.stockRiskVal.classList.add('high');
    else elements.stockRiskVal.classList.add('medium');
    
    elements.stockTooltip.classList.remove('hidden');
    
    // Position
    if (window.innerWidth > 768) {
        // Desktop positioning: near the hover event target
        const btnRect = event.currentTarget.getBoundingClientRect();
        const tooltipX = btnRect.left + (btnRect.width / 2) - 160; // half of tooltip width
        const tooltipY = window.scrollY + btnRect.top - 140; // slightly above button
        
        elements.stockTooltip.style.top = `${tooltipY}px`;
        elements.stockTooltip.style.left = `${tooltipX}px`;
    } else {
        // Mobile layout: centered modal, css coordinates are fixed in media query
        elements.stockTooltip.style.top = "";
        elements.stockTooltip.style.left = "";
    }
}

function hideTooltip() {
    elements.stockTooltip.classList.add('hidden');
}

// --- LINE CHART RENDERER WITH NEON GLOW (HTML5 CANVAS) ---
function drawPerformanceChart(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    // Fix DPI scaling for clear canvas rendering
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    
    const width = rect.width;
    const height = rect.height;
    
    // Chart geometry
    const padding = { top: 25, right: 110, bottom: 30, left: 60 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;
    
    // Collect all values to get global bounds
    const series = [
        { label: state.oyuncuIsim, data: state.oyuncuParaGecmisi, color: '#a6e3a1', width: 3.5, glow: true },
        { label: "EkoBros", data: state.rakipler[0].paraGecmisi, color: '#1e90ff', width: 1.5, glow: false },
        { label: "KriptoKral", data: state.rakipler[1].paraGecmisi, color: '#cba6f7', width: 1.5, glow: false },
        { label: "BorsaKurdu", data: state.rakipler[2].paraGecmisi, color: '#eed49f', width: 1.5, glow: false },
        { label: "PanikSatici", data: state.rakipler[3].paraGecmisi, color: '#f38ba8', width: 1.5, glow: false }
    ];
    
    let allVals = [];
    series.forEach(s => allVals = allVals.concat(s.data));
    let minVal = Math.min(...allVals);
    let maxVal = Math.max(...allVals);
    
    // Buffer margins
    if (maxVal === minVal) {
        maxVal += 1000;
        minVal -= 1000;
        if (minVal < 0) minVal = 0;
    } else {
        const paddingBuffer = (maxVal - minVal) * 0.10;
        maxVal += paddingBuffer;
        minVal -= paddingBuffer;
        if (minVal < 0) minVal = 0;
    }
    
    const totalPoints = state.oyuncuParaGecmisi.length;
    const stepX = chartWidth / (totalPoints - 1);
    
    // Clear background
    ctx.fillStyle = '#0b0c10';
    ctx.fillRect(0, 0, width, height);
    
    // Reset shadow values for grid and text
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    
    // Y-Axis grid lines & labels
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 10px var(--font-primary)';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    
    const yGridLines = 3;
    for (let i = 0; i < yGridLines; i++) {
        const ratio = i / (yGridLines - 1);
        const val = minVal + (maxVal - minVal) * ratio;
        const y = padding.top + chartHeight - (ratio * chartHeight);
        
        // Grid Line
        ctx.beginPath();
        ctx.setLineDash([3, 5]);
        ctx.moveTo(padding.left, y);
        ctx.lineTo(padding.left + chartWidth, y);
        ctx.stroke();
        
        // Label
        ctx.fillText(Math.round(val).toLocaleString('tr-TR'), padding.left - 10, y);
    }
    
    // X-Axis Labels (Step index)
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.setLineDash([]);
    
    const xStepSkip = Math.max(1, Math.floor(totalPoints / 5));
    for (let i = 0; i < totalPoints; i += xStepSkip) {
        const x = padding.left + (i * stepX);
        ctx.fillText(`S.${i}`, x, padding.top + chartHeight + 8);
    }
    
    // Draw lines
    series.forEach(s => {
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.width;
        
        // Add neon glow to lines if highlighted
        if (s.glow) {
            ctx.shadowColor = s.color;
            ctx.shadowBlur = 8;
        } else {
            ctx.shadowColor = 'transparent';
            ctx.shadowBlur = 0;
        }
        
        ctx.beginPath();
        
        s.data.forEach((val, idx) => {
            const x = padding.left + (idx * stepX);
            const ratio = (val - minVal) / (maxVal - minVal);
            const y = padding.top + chartHeight - (ratio * chartHeight);
            
            if (idx === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });
        ctx.stroke();
    });
    
    // Reset shadow values for Legend
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    
    // Draw Legend
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    
    series.forEach((s, idx) => {
        const legX = width - padding.right + 15;
        const legY = padding.top + (idx * 20) + 12;
        
        // Color block with border radius simulation
        ctx.fillStyle = s.color;
        ctx.fillRect(legX, legY - 5, 12, 10);
        
        // Label name
        ctx.fillStyle = s.label === state.oyuncuIsim ? '#a6e3a1' : '#e2e8f0';
        ctx.font = s.label === state.oyuncuIsim ? 'bold 11px var(--font-primary)' : '500 11px var(--font-primary)';
        
        // Truncate player name if too long for legend
        let name = s.label;
        if (name.length > 12) name = name.substring(0, 10) + "..";
        ctx.fillText(name, legX + 18, legY);
    });
}

// --- CONFETTI ANIMATION SYSTEM ---
let confettiParticles = [];
function startConfetti(emojis) {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    // Resize handler
    function resizeCanvas() {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.parentElement.clientHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    confettiParticles = [];
    const count = 35;
    
    for (let i = 0; i < count; i++) {
        confettiParticles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * -canvas.height - 20,
            emoji: emojis[Math.floor(Math.random() * emojis.length)],
            size: Math.floor(Math.random() * 14) + 14,
            speedY: Math.random() * 3 + 2,
            speedX: Math.random() * 2 - 1,
            spin: Math.random() * 360,
            spinSpeed: Math.random() * 4 - 2
        });
    }
    
    function updateConfetti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        confettiParticles.forEach(p => {
            p.y += p.speedY;
            p.x += p.speedX + Math.sin(p.y / 30) * 0.5;
            p.spin += p.spinSpeed;
            
            if (p.y > canvas.height + 30) {
                p.y = -30;
                p.x = Math.random() * canvas.width;
                p.speedY = Math.random() * 3 + 2;
            }
            
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate((p.spin * Math.PI) / 180);
            ctx.font = `${p.size}px Arial`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(p.emoji, 0, 0);
            ctx.restore();
        });
        
        confettiAnimationId = requestAnimationFrame(updateConfetti);
    }
    
    updateConfetti();
}

function stopConfetti() {
    if (confettiAnimationId) {
        cancelAnimationFrame(confettiAnimationId);
        confettiAnimationId = null;
    }
    const canvas = document.getElementById('confetti-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
}
