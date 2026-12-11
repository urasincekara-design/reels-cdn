// taktik.ai rehberi: araç listesi. EN YENİ EN ÜSTTE. Her yeni videoda en üste bir kayıt ekle.
window.TOOLS = [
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
