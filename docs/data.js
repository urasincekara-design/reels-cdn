// taktik.ai rehberi: araç listesi. EN YENİ EN ÜSTTE. Her yeni videoda en üste bir kayıt ekle.
window.TOOLS = [
  {
    kw: "LİMİT", alt: ["LIMIT", "LİMIT", "LIMİT"], n: 10, date: "2026-12-13",
    title: "Claude Code limitini yakan 3 hata",
    tag: "Claude Code",
    what: "Anthropic'in kendi yazısına göre limitini en çok şunlar yiyor: sohbetin ortasında model değiştirmek (önbellek boşa gider, uzun sohbet tam fiyatla baştan okunur), kullanmadığın MCP sunucularını açık bırakmak (araç tanımları her istekte gider) ve iş bitince sohbeti temizlememek (eski sohbetin tamamı her mesajda yeniden gönderilir).",
    link: "https://claude.com/blog/maximizing-the-value-of-your-claude-code-sessions",
    steps: [
      { t: "Modeli sohbetin başında seç, ortada değiştirme. Değiştireceksen önce /clear yaz:", c: "/model" },
      { t: "O oturumda kullanmadığın MCP sunucularını kapat:", c: "/mcp" },
      { t: "Bir iş bitip yenisine geçerken sohbeti temizle:", c: "/clear" },
      { t: "Yeni bir oturumda her mesajda neyin yüklendiğini tek ekranda gör:", c: "/context" }
    ],
    tip: "Aynı işe devam edeceksen /clear yerine /compact yaz: sohbeti özetler, gerisini atar. Mola vermeden önce yapmak daha ucuzdur."
  },
  {
    kw: "DOSYA", n: 9, date: "2026-12-13",
    title: "MarkItDown: dosyayı yapay zekânın diline çevir",
    tag: "Terminal aracı + MCP",
    what: "Microsoft'un ücretsiz, açık kaynak aracı. PDF, Word, Excel ve PowerPoint dosyalarını Markdown'a çevirir; başlıklar, listeler ve tablolar düzgün kalır. Yapay zekâ Markdown'ı rahat okur, sen de daha az token harcarsın.",
    link: "https://github.com/microsoft/markitdown",
    steps: [
      { t: "Kur (Python 3.10+ gerekir):", c: "pip install 'markitdown[all]'" },
      { t: "Dosyayı çevir:", c: "markitdown rapor.pdf > rapor.md" },
      { t: "Claude'a MCP olarak bağla, dosyaları kendisi çevirsin:", c: "pip install markitdown-mcp" },
      { t: "", c: "claude mcp add markitdown -- markitdown-mcp" }
    ],
    tip: "Taranmış (resim) PDF'lerde metin çıkmayabilir; önce OCR'dan geçir."
  },
  {
    kw: "REPO", n: 8, date: "2026-12-13",
    title: "Gitingest: GitHub projesini tek metne çevir",
    tag: "Web + terminal aracı",
    what: "GitHub adresindeki \"hub\" kelimesini \"ingest\" yap: proje klasör yapısıyla birlikte tek bir metne dönüşür. Kopyala, Claude'a ya da ChatGPT'ye yapıştır, \"Bu proje nasıl çalışıyor?\" diye sor. Kaç token tuttuğunu da gösterir, modelin bağlam penceresine sığıp sığmayacağını görürsün. Açık kaynak ve ücretsiz.",
    link: "https://github.com/coderamp-labs/gitingest",
    steps: [
      { t: "Tarayıcıda: adres çubuğunda github.com'u gitingest.com yap.", c: "https://gitingest.com/kullanici/proje" },
      { t: "Terminalde kullanmak için kur:", c: "pip install gitingest" },
      { t: "Bir depoyu ya da bulunduğun klasörü digest.txt dosyasına çevir:", c: "gitingest https://github.com/kullanici/proje" },
      { t: "", c: "gitingest ." }
    ],
    tip: "Büyük projelerde token sayısına bak; sığmıyorsa sadece ilgili klasörün adresini ver."
  },
  {
    kw: "TARAYICI", n: 7, date: "2026-12-12",
    title: "Playwright MCP: Claude Code'a kendi tarayıcısı",
    tag: "MCP sunucusu",
    what: "Microsoft'un resmî MCP sunucusu. Claude Code gerçek bir tarayıcı açar; sayfaya girer, tıklar, form doldurur, sonucu okur. Ekran görüntüsüne değil sayfanın yapısına (erişilebilirlik ağacı) baktığı için hızlı ve isabetli çalışır. Açık kaynak ve ücretsiz.",
    link: "https://github.com/microsoft/playwright-mcp",
    steps: [
      { t: "Claude Code'a ekle (Node.js 18+ gerekir):", c: "claude mcp add playwright npx @playwright/mcp@latest" },
      { t: "Claude Code'u aç ve eklendiğini kontrol et:", c: "/mcp" },
      { t: "Dene, örnek istek:", c: "Playwright ile localhost:3000'i aç, kayıt formunu test et, hata varsa düzelt." }
    ],
    tip: "Tarayıcı varsayılan olarak görünür açılır. Arka planda çalışsın istersen komutun sonuna --headless ekle."
  },
  {
    kw: "TOKEN", n: 6, date: "2026-12-12",
    title: "ccusage: Claude Code'a ne kadar harcıyorsun?",
    tag: "Terminal aracı",
    what: "Bilgisayarındaki Claude Code kayıtlarını okuyup günlük, aylık ve oturum bazında token kullanımını ve dolar karşılığını tablo halinde gösterir. blocks komutu 5 saatlik kullanım pencerelerini gösterir.",
    link: "https://github.com/ryoppippi/ccusage",
    steps: [
      { t: "Günlük rapor (kurulum gerekmez, Node.js yeterli):", c: "npx ccusage@latest" },
      { t: "Aylık rapor:", c: "npx ccusage@latest monthly" },
      { t: "Oturum (sohbet) bazında:", c: "npx ccusage@latest session" },
      { t: "5 saatlik pencereler, canlı takip:", c: "npx ccusage@latest blocks --live" }
    ],
    tip: "İnternetsiz çalıştırmak için sona --offline ekle; fiyatları önbellekten hesaplar."
  },
  {
    kw: "CONTEXT", n: 5, date: "2026-12-12",
    title: "Context7: Claude'a güncel doküman",
    tag: "MCP sunucusu",
    what: "Claude kod yazarken kullandığın kütüphanenin en güncel, sürüme özel dokümanını ve örneklerini anında getirir. Uydurma fonksiyon ve eski kod azalır.",
    link: "https://github.com/upstash/context7",
    steps: [
      { t: "Otomatik kurulum (Node.js 22.13+ gerekir), sihirbazda Claude Code'u seç:", c: "npx ctx7 setup" },
      { t: "Ya da elle MCP olarak ekle:", c: "claude mcp add --transport http context7 https://mcp.context7.com/mcp" },
      { t: "Kullanım: isteğinin sonuna ekle", c: "use context7" }
    ],
    tip: "Daha yüksek limit için context7.com/dashboard'dan ücretsiz anahtar alabilirsin. CLAUDE.md'ye 'kütüphane sorularında Context7 kullan' kuralı yazarsan her seferinde yazmana gerek kalmaz."
  },
  {
    kw: "AJAN", n: 4, date: "2026-12-11",
    title: "100+ hazır Claude ajanı",
    tag: "Claude Code",
    what: "Claude Code'a kod incelemeci, test yazarı, DevOps uzmanı, veri bilimci gibi 100'den fazla hazır uzman ajan ekler. Görev geldiğinde ilgili ajan kendi bağlamında devreye girer.",
    link: "https://github.com/VoltAgent/awesome-claude-code-subagents",
    steps: [
      { t: "Ajan kataloğunu Claude Code'a ekle (terminalde):", c: "claude plugin marketplace add VoltAgent/awesome-claude-code-subagents" },
      { t: "İstediğin paketi kur, örneğin dil uzmanları:", c: "claude plugin install voltagent-lang" },
      { t: "Ya da altyapı / DevOps ajanları:", c: "claude plugin install voltagent-infra" },
      { t: "Elle kurmak istersen: depoyu indir, istediğin .md dosyalarını ~/.claude/agents/ klasörüne kopyala.", c: "git clone https://github.com/VoltAgent/awesome-claude-code-subagents.git" }
    ],
    tip: "Hepsini birden kurma. İşine yarayan 3-5 ajan yeter; gereksiz ajan token harcamaz ama listeyi kalabalıklaştırır."
  },
  {
    kw: "SÜPER", alt: ["SUPER"], n: 3, date: "2026-12-11",
    title: "Superpowers: Claude'a iş disiplini",
    tag: "Claude Code eklentisi",
    what: "Claude Code'a önce planlayıp sonra kodlama, önce test yazma ve sistemli hata ayıklama gibi alışkanlıklar kazandıran popüler eklenti.",
    link: "https://github.com/obra/superpowers",
    steps: [
      { t: "Claude Code içinde tek komutla kur (resmi marketplace):", c: "/plugin install superpowers@claude-plugins-official" },
      { t: "Alternatif: kendi marketplace'inden kur.", c: "/plugin marketplace add obra/superpowers-marketplace" },
      { t: "", c: "/plugin install superpowers@superpowers-marketplace" }
    ],
    tip: "Kurduktan sonra Claude Code'u yeniden başlat; büyük bir işe başlarken \"önce plan yap\" demen yeterli."
  },
  {
    kw: "SKILL", n: 2, date: "2026-12-11",
    title: "Anthropic'in resmi Skill deposu",
    tag: "Claude Code + Claude.ai",
    what: "Excel, Word, PDF, sunum, tasarım gibi işler için Anthropic'in hazırladığı resmi skill'ler. Kurunca Claude bu işleri çok daha iyi yapıyor.",
    link: "https://github.com/anthropics/skills",
    steps: [
      { t: "Claude Code içinde depoyu marketplace olarak ekle:", c: "/plugin marketplace add anthropics/skills" },
      { t: "Belge skill'lerini kur (Excel, Word, PDF, PowerPoint):", c: "/plugin install document-skills@anthropic-agent-skills" },
      { t: "Örnek skill'leri kur (tasarım, test, MCP vb.):", c: "/plugin install example-skills@anthropic-agent-skills" },
      { t: "Claude.ai'da: ücretli planlarda bu skill'ler hazır gelir; kendi skill'ini Ayarlar'dan yükleyebilirsin.", c: "" }
    ],
    tip: "Kullanırken skill'in adını an: \"PDF skill'ini kullanarak bu formdaki alanları çıkar\"."
  },
  {
    kw: "PROMPT", n: 1, date: "2026-12-10",
    title: "İlk mesajına ekleyeceğin 4 şey",
    tag: "Her yapay zekâ",
    what: "Vasat cevaplardan kurtulmak için isteğine rol, bağlam, örnek ve \"önce bana 3 soru sor\" ekle. Aşağıdaki şablonu kopyala, köşeli parantezleri doldur.",
    link: "",
    steps: [
      { t: "Kopyala ve doldur:", c: "Sen [alanında deneyimli bir uzman]sın. Durumum şu: [bağlam: kim için, ne amaçla, kısıtlar]. Örnek olarak şuna benzer bir sonuç istiyorum: [örnek]. Başlamadan önce bana en önemli 3 soruyu sor." }
    ],
    tip: "En çok fark yaratan kısım son cümle: soruları cevapladıktan sonra çıkan sonuç çok daha isabetli olur."
  }
];
