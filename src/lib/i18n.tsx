'use client'

import { createContext, useContext, useEffect, useSyncExternalStore } from 'react'

export type Lang = 'en' | 'tr'

const en = {
  nav: {
    translate: 'Translate',
    demo: 'Pages',
    features: 'Features',
    why: 'Why Pulse',
    download: 'Download',
    faq: 'FAQ',
    githubBtn: 'See on GitHub',
    downloadBtn: 'Get it from Microsoft Store',
    home: 'Pulse Diagnostics home',
    sections: 'Primary',
    language: 'Language',
  },
  hero: {
    kicker: 'Windows diagnostics',
    slogan: 'See what Windows is really doing.',
    tagline:
      'Read-only Windows diagnostics with a local AI Assistant — Ollama or LM Studio on this PC. No cloud AI required.',
    primaryBtn: 'See on GitHub',
    secondaryBtn: 'Get it from Microsoft Store',
    downloadBtn: 'Get it from Microsoft Store',
    promise: 'Observation only. Local AI Assistant. No telemetry cloud. Read-only tools.',
    whatsNew: 'New in 1.7: see what your PC was doing when it happened',
    featured: 'Featured on GitHub Trending (Dart), Trendshift and Upstar',
  },
  shields: {
    label: 'Project status',
    platform: 'platform',
    release: 'release',
    interface: 'UI',
    service: 'service',
    license: 'license',
    privacy: 'privacy',
    localFirst: 'local-first',
  },
  assistantDemo: {
    label: 'The Assistant page of Pulse, with sample data',
    watching: 'Watching',
    thinking: 'Thinking…',
    answered: 'Answered on this PC at 09:45.',
    newConversation: 'New conversation',
    askNext: 'Ask next',
    read: 'What it read for this',
    nothingRead: 'Nothing yet.',
    canBeWrong:
      'A local AI can be wrong. This is what Pulse read for it, so you can check the answer.',
    hint: 'Ask about this PC',
    staysHere: 'Runs on this PC, sends nothing',
  },
  translate: {
    eyebrow: 'The Pulse idea',
    title: 'Windows already knows. Pulse explains.',
    description: 'Same events. Different language. Technical detail stays one click away.',
    badLabel: 'Event Viewer',
    goodLabel: 'Pulse',
    rows: [
      {
        bad: 'Application Error · Event ID 1000',
        good: 'Explorer unexpectedly closed. Windows restarted Explorer.',
      },
      {
        bad: 'Service Control Manager · 7036',
        good: 'Windows Update service entered the running state.',
      },
      {
        bad: 'Kernel-Power · 41',
        good: 'The system restarted without a clean shutdown.',
      },
    ],
  },
  productDemo: {
    eyebrow: 'Inside Pulse',
    title: 'Every page starts with a sentence',
    description: 'What matters first, the details below it. The real app, shown with sample data.',
    pages: {
      timeline: {
        title: 'Timeline',
        description:
          'What Windows reported, next to what the PC was doing and which apps used the most at that moment.',
      },
      crashes: {
        title: 'Crashes',
        description:
          'Every cause on one line, with a mark for each time it happened, what is behind it and what helps.',
      },
      health: {
        title: 'System Health',
        description:
          'Processor, memory, disk, network and graphics card, each with its last minute and the apps that use it.',
      },
      history: {
        title: 'History',
        description: 'The last seven days, one row each, with the day’s chart and its problems.',
      },
      inventory: {
        title: 'Inventory',
        description:
          'The whole PC on one page: what is built in, connected and installed, and whether every device works.',
      },
      reports: {
        title: 'Reports',
        description:
          'See the file before you save it, as PDF, HTML, CSV or JSON. Everything stays on this PC.',
      },
      diagnostics: {
        title: 'Diagnostics',
        description: 'Whether Pulse itself works: the way of an event from Windows to the window.',
      },
      assistant: {
        title: 'Assistant',
        description:
          'Ask a local AI about this PC, and check its answer against what Pulse read for it.',
      },
      settings: {
        title: 'Settings',
        description:
          'Theme, color, text size, language and alerts. Every change of the look shows at once.',
      },
    },
  },
  features: {
    eyebrow: 'Features',
    title: 'Everything you need to understand Windows.',
    description:
      'Built as a professional observability tool — not another cleaner, optimizer, or antivirus.',
    items: [
      {
        title: 'Local AI Assistant',
        description:
          'Ask about this PC in-app via Ollama or LM Studio — read-only diagnostics, streaming replies, no cloud AI required.',
      },
      {
        title: 'Human Timeline',
        description:
          'What Windows reported in plain language, next to what the PC was doing — technical detail and raw XML when you ask.',
      },
      {
        title: 'Crash Explainer',
        description:
          'Blue screens, app crashes and sudden restarts grouped by cause — with the stop code, the file an app crashed in and what to check next.',
      },
      {
        title: 'System Health',
        description:
          'A sentence that says what the PC is doing, live charts, and the apps that use the most — now or at any moment of the last 24 hours.',
      },
      {
        title: 'Hardware Inventory',
        description:
          'Built-in parts, connected devices, apps, services and drivers — and whether every device works.',
      },
      {
        title: 'Local Reports',
        description:
          'Export health, timeline, diagnostics, or inventory as JSON, CSV, HTML, or PDF — with user and computer names, IPs and serial numbers hidden by default. Look through the file before you share it.',
      },
      {
        title: 'Background & tray',
        description:
          'Keep Pulse in the system tray with background monitoring and local Windows alerts for critical conditions.',
      },
      {
        title: 'Deep Diagnostics',
        description:
          'Whether Pulse itself works, from the Windows logs to the window, with developer tools for the details.',
      },
      {
        title: 'Appearance Control',
        description:
          'Same as Windows, light or dark, your own color, text size, closer rows and calmer movement.',
      },
      {
        title: 'Read-only',
        description:
          'Never modifies OS behavior. Assistant cannot run commands or change the system.',
      },
      {
        title: 'Local-first',
        description:
          'No account, no sync, no telemetry. Preferences, exports, and local AI stay on-device.',
      },
      {
        title: 'Logs From Other PCs',
        description:
          'Open an .evtx exported from another computer and read it in plain language — handy for IT support.',
      },
    ],
  },
  why: {
    eyebrow: 'Why Pulse',
    title: 'Stop decoding Event Viewer',
    description:
      'Windows already knows everything about itself. Pulse reveals it — to you and to a local AI on this PC.',
    withoutTitle: 'Without Pulse',
    withoutItems: [
      'Opaque Event IDs and XML',
      'Tool sprawl across Event Viewer, Device Manager, and PerfMon',
      'Cloud AI guesses without real Windows context',
      'Hard to export a clean support package',
    ],
    withTitle: 'With Pulse',
    withItems: [
      'Plain-language timeline + live health',
      'Built-in local AI Assistant (Ollama / LM Studio)',
      'Inventory, reports, and tray monitoring in one workspace',
      'Observation only — nothing leaves the PC',
    ],
  },
  download: {
    eyebrow: 'Download',
    title: 'Get Pulse for Windows',
    description:
      'Install from the Microsoft Store. No account for Pulse itself, no telemetry cloud — local-first on your PC.',
    latestVersion: 'Latest version',
    win10Badge: 'Windows 10 compatible',
    downloadBtn: 'Get it from Microsoft Store',
    githubBtn: 'See on GitHub',
    releasesBtn: 'Release notes',
    sourcePrefix: 'Source and installer',
    comingSoon:
      'Preferred install path is Microsoft Store — source and release notes stay on GitHub.',
    signingPolicy: 'Code signing policy',
    signing: 'Free code signing provided by SignPath.io, certificate by SignPath Foundation.',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Straight answers',
    description: 'The short version: read-only, local-first, open source.',
    items: [
      {
        q: 'Does Pulse change Windows?',
        a: 'No. Pulse is observation only — no injection, hooks, patches, or OS behavior changes.',
      },
      {
        q: 'Does it upload data?',
        a: 'No. The Pulse app has no cloud, no telemetry, and no analytics. Data never leaves the machine unless you export a local report. This website counts its visits, as the Privacy page explains.',
      },
      {
        q: 'Does it require an account?',
        a: 'No account, no sign-in. Install the service, launch the app, and open Timeline or System Health.',
      },
      {
        q: 'Is it open source?',
        a: 'Yes. Pulse is MIT-licensed and developed on GitHub.',
      },
      {
        q: 'Does it support Windows 10?',
        a: 'Yes. Pulse runs on Windows 10 and 11, in a light and a dark theme.',
      },
      {
        q: 'Is this a cleaner or antivirus?',
        a: 'No. Pulse never adds cleaner, optimizer, or antivirus features — only observability.',
      },
      {
        q: 'Can Pulse explain a blue screen or a random restart?',
        a: 'Yes. Pulse reads the stop code and the restart event and says what happened in one sentence — a blue screen (with its usual cause), a forced power-off, or a power loss or hardware fault — plus what to check next.',
      },
      {
        q: 'Does Pulse include AI?',
        a: 'Yes — Pulse Assistant runs locally through Ollama or LM Studio. It can analyze CPU, memory, GPU, storage, network, processes, and events with read-only tools. No cloud AI is required, and it cannot execute commands or modify the system.',
      },
    ],
  },
  footer: {
    github: 'GitHub',
    releases: 'Releases',
    license: 'License',
    privacy: 'Privacy',
  },
  privacyPage: {
    skip: 'Skip to privacy policy content',
    back: 'Back to home',
    legal: 'Legal',
    updated: 'Last updated',
    contents: 'Privacy policy table of contents',
    onThisPage: 'On this page',
    copyLink: 'Copy link to',
    copiedLink: 'Copied link to',
    website: 'Website',
    email: 'Email',
    closing: 'Pulse Diagnostics is local-first and observation-only.',
  },
  floating: {
    hint: 'Live timeline peek',
    note: 'Demo preview — events stay in this browser tab',
    open: 'Open Pulse demo',
    close: 'Close',
  },
  press: {
    label: 'In the press',
    by: 'by',
    read: 'Read the article',
  },
  whatsNew: {
    eyebrow: 'New in 1.7',
    title: 'See what your PC was doing when it happened.',
    description:
      'Pick a crash, and Pulse shows how busy the PC was at that moment and which apps used the most.',
    screenAlt:
      'The Timeline of Pulse 1.7: Discord crashed while blender used most of the graphics card',
    items: [
      {
        title: 'Events with their chart',
        description:
          'The Timeline shows processor, memory, disk, network and graphics card beside the events.',
      },
      {
        title: 'The last 24 hours',
        description:
          'Click any moment on the time bar to see the PC as it was, also on System Health.',
      },
      {
        title: 'Seven days of history',
        description:
          'One row for each day. Recorded on this PC only, without window titles, files or websites.',
      },
      {
        title: 'Pulse in Turkish',
        description:
          'Same as Windows, English or Türkçe. Change it in Settings, it applies at once.',
      },
    ],
    previousTitle: 'New in 1.6',
    previousItems: [
      {
        title: 'Crashes page',
        description:
          'Blue screens, app crashes, hangs and sudden restarts of the last 7, 30 or 90 days, grouped by cause.',
      },
      {
        title: 'Why it crashed',
        description:
          'The file an app crashed in, and whether it belongs to the app, Windows or a driver.',
      },
      {
        title: 'Named in the Timeline',
        description:
          '“Discord Crashed” instead of “Application Crashed”, with the error and the file.',
      },
      {
        title: 'Crash history report',
        description:
          'Export it as PDF, HTML, CSV or JSON, or ask the local Assistant what crashed.',
      },
    ],
    earlierTitle: 'New in 1.5',
    earlierItems: [
      {
        title: 'Every GPU',
        description: 'Integrated and dedicated GPUs side by side, each with its load and memory.',
      },
      {
        title: 'GPU load like Task Manager',
        description: 'Worked out the same way as Task Manager, so the numbers match.',
      },
      {
        title: 'Hide events you expect',
        description: 'Take a known event type out of the Timeline. Reports still keep every event.',
      },
      {
        title: 'Quieter notifications',
        description: 'A critical event of a type you hid no longer pops up on your desktop.',
      },
    ],
  },
  productHunt: {
    live: 'Live',
    title: 'Pulse is live on Product Hunt',
    subtitle: 'take a look and share your feedback',
  },
}

export type Dict = typeof en

const tr: Dict = {
  nav: {
    translate: 'Çeviri',
    demo: 'Sayfalar',
    features: 'Özellikler',
    why: 'Neden Pulse',
    download: 'İndir',
    faq: 'SSS',
    githubBtn: 'GitHub’da gör',
    downloadBtn: 'Microsoft Store’dan edinin',
    home: 'Pulse Diagnostics ana sayfası',
    sections: 'Bölümler',
    language: 'Dil',
  },
  hero: {
    kicker: 'Windows tanılama',
    slogan: 'Windows’un gerçekte ne yaptığını görün.',
    tagline:
      'Windows’u yalnızca izleyen bir tanılama uygulaması ve bu bilgisayarda Ollama veya LM Studio ile çalışan yerel bir Asistan. Buluttaki yapay zekâya gerek yok.',
    primaryBtn: 'GitHub’da gör',
    secondaryBtn: 'Microsoft Store’dan edinin',
    downloadBtn: 'Microsoft Store’dan edinin',
    promise: 'Yalnızca izler. Yerel Asistan da yalnızca okuyabilir. Telemetri yok, bulut yok.',
    whatsNew: '1.7’de yeni: sorun çıktığında bilgisayarın ne yaptığını görün',
    featured: 'GitHub Trending (Dart), Trendshift ve Upstar’da öne çıktı',
  },
  shields: {
    label: 'Proje durumu',
    platform: 'platform',
    release: 'sürüm',
    interface: 'arayüz',
    service: 'hizmet',
    license: 'lisans',
    privacy: 'gizlilik',
    localFirst: 'yerel',
  },
  assistantDemo: {
    label: 'Pulse’ın Asistan sayfası, örnek verilerle',
    watching: 'İzliyor',
    thinking: 'Düşünüyor…',
    answered: 'Bu bilgisayarda yanıtlandı: 09:45.',
    newConversation: 'Yeni sohbet',
    askNext: 'Sırada ne sorabilirsiniz',
    read: 'Bunun için okudukları',
    nothingRead: 'Henüz bir şey yok.',
    canBeWrong:
      'Yerel yapay zekâ yanılabilir. Yanıtı denetleyebilmeniz için Pulse’ın okudukları burada.',
    hint: 'Bu bilgisayar hakkında sorun',
    staysHere: 'Burada çalışır, veri göndermez',
  },
  translate: {
    eyebrow: 'Pulse’ın fikri',
    title: 'Windows zaten biliyor. Pulse anlatıyor.',
    description: 'Aynı olaylar, farklı bir dil. Teknik ayrıntı bir tık uzağınızda.',
    badLabel: 'Olay Görüntüleyicisi',
    goodLabel: 'Pulse',
    rows: [
      {
        bad: 'Application Error · Olay Kimliği 1000',
        good: 'Windows Gezgini beklenmedik şekilde kapandı. Windows onu yeniden başlattı.',
      },
      {
        bad: 'Service Control Manager · 7036',
        good: 'Windows Update hizmeti çalışmaya başladı.',
      },
      {
        bad: 'Kernel-Power · 41',
        good: 'Bilgisayar düzgün kapatılmadan yeniden başladı.',
      },
    ],
  },
  productDemo: {
    eyebrow: 'Pulse’ın içi',
    title: 'Her sayfa bir cümleyle başlıyor',
    description: 'Önce önemli olan, altında ayrıntılar. Uygulamanın kendisi, örnek verilerle.',
    pages: {
      timeline: {
        title: 'Zaman çizelgesi',
        description:
          'Windows’un bildirdikleri, bilgisayarın o sırada ne yaptığı ve onu en çok hangi uygulamaların kullandığıyla yan yana.',
      },
      crashes: {
        title: 'Çökmeler',
        description:
          'Her neden tek satırda: kaç kez olduğu, arkasında ne olduğu ve neyin işe yarayacağı.',
      },
      health: {
        title: 'Sistem sağlığı',
        description:
          'İşlemci, bellek, disk, ağ ve ekran kartı; her biri son bir dakikası ve onu kullanan uygulamalarla.',
      },
      history: {
        title: 'Geçmiş',
        description: 'Son yedi gün, her güne bir satır; günün grafiği ve sorunlarıyla.',
      },
      inventory: {
        title: 'Envanter',
        description:
          'Bütün bilgisayar tek sayfada: içindekiler, bağlı olanlar, yüklü olanlar ve her aygıtın çalışıp çalışmadığı.',
      },
      reports: {
        title: 'Raporlar',
        description:
          'Dosyayı kaydetmeden önce görün: PDF, HTML, CSV ya da JSON. Her şey bu bilgisayarda kalır.',
      },
      diagnostics: {
        title: 'Tanılama',
        description:
          'Pulse’ın kendisi çalışıyor mu: bir olayın Windows’tan pencereye kadarki yolu.',
      },
      assistant: {
        title: 'Asistan',
        description:
          'Yerel bir yapay zekâya bu bilgisayarı sorun, yanıtını Pulse’ın okuduklarıyla karşılaştırın.',
      },
      settings: {
        title: 'Ayarlar',
        description:
          'Tema, renk, yazı boyutu, dil ve bildirimler. Görünümdeki her değişiklik hemen görünür.',
      },
    },
  },
  features: {
    eyebrow: 'Özellikler',
    title: 'Windows’u anlamak için gereken her şey.',
    description:
      'Windows’u izleyip anlatan profesyonel bir araç. Yeni bir temizleyici, hızlandırıcı ya da antivirüs değil.',
    items: [
      {
        title: 'Yerel Asistan',
        description:
          'Uygulamanın içinde bu bilgisayar hakkında soru sorun. Ollama veya LM Studio ile burada çalışır, yalnızca okur, yanıtı yazarken gösterir. Buluttaki yapay zekâya gerek yok.',
      },
      {
        title: 'Anlaşılır zaman çizelgesi',
        description:
          'Windows’un bildirdikleri sade bir dille ve bilgisayarın o sırada ne yaptığıyla yan yana. Teknik ayrıntı ve ham XML yalnızca istediğinizde.',
      },
      {
        title: 'Çökme açıklayıcı',
        description:
          'Mavi ekranlar, uygulama çökmeleri ve ani yeniden başlatmalar nedenine göre gruplanır: durdurma kodu, uygulamanın çöktüğü dosya ve neye bakmanız gerektiğiyle.',
      },
      {
        title: 'Sistem sağlığı',
        description:
          'Bilgisayarın ne yaptığını söyleyen bir cümle, canlı grafikler ve onu en çok kullanan uygulamalar; şimdi ya da son 24 saatin herhangi bir anında.',
      },
      {
        title: 'Donanım envanteri',
        description:
          'Yerleşik parçalar, bağlı aygıtlar, uygulamalar, hizmetler ve sürücüler; ayrıca her aygıtın çalışıp çalışmadığı.',
      },
      {
        title: 'Yerel raporlar',
        description:
          'Sistem sağlığını, zaman çizelgesini, tanılamayı ya da envanteri JSON, CSV, HTML veya PDF olarak dışa aktarın. Kullanıcı ve bilgisayar adları, IP adresleri ve seri numaraları varsayılan olarak gizlenir. Paylaşmadan önce dosyaya göz atın.',
      },
      {
        title: 'Arka planda izleme',
        description:
          'Pulse’ı saatin yanındaki simgesiyle açık tutun; arka planda izler ve kritik durumları Windows bildirimiyle haber verir.',
      },
      {
        title: 'Derin tanılama',
        description:
          'Windows günlüklerinden pencereye kadar Pulse’ın kendisi çalışıyor mu; ayrıntılar için geliştirici araçlarıyla.',
      },
      {
        title: 'Görünüm ayarları',
        description:
          'Windows ile aynı, açık ya da koyu tema; kendi renginiz, yazı boyutu, daha sık satırlar ve daha sakin hareketler.',
      },
      {
        title: 'Yalnızca izler',
        description:
          'Windows’un çalışmasını asla değiştirmez. Asistan komut çalıştıramaz, sistemi değiştiremez.',
      },
      {
        title: 'Her şey bilgisayarınızda',
        description:
          'Hesap yok, eşitleme yok, telemetri yok. Tercihleriniz, dışa aktardıklarınız ve yerel yapay zekâ bu bilgisayarda kalır.',
      },
      {
        title: 'Başka bilgisayarların günlükleri',
        description:
          'Başka bir bilgisayardan dışa aktarılan .evtx dosyasını açın ve sade bir dille okuyun. Teknik destek verenler için kullanışlıdır.',
      },
    ],
  },
  why: {
    eyebrow: 'Neden Pulse',
    title: 'Olay Görüntüleyicisi’ni çözmekle uğraşmayın',
    description:
      'Windows kendisi hakkında her şeyi zaten biliyor. Pulse bunu size ve bu bilgisayardaki yerel yapay zekâya gösterir.',
    withoutTitle: 'Pulse olmadan',
    withoutItems: [
      'Anlaşılması zor olay kimlikleri ve XML',
      'Olay Görüntüleyicisi, Aygıt Yöneticisi ve Performans İzleyicisi arasında gidip gelmek',
      'Buluttaki yapay zekâ, Windows’ta ne olduğunu bilmeden tahmin yürütür',
      'Destek için düzenli bir dosya hazırlamak zor',
    ],
    withTitle: 'Pulse ile',
    withItems: [
      'Sade bir dille zaman çizelgesi ve canlı sistem sağlığı',
      'Uygulamanın içinde yerel Asistan (Ollama / LM Studio)',
      'Envanter, raporlar ve arka planda izleme tek uygulamada',
      'Yalnızca izler, hiçbir şey bilgisayardan çıkmaz',
    ],
  },
  download: {
    eyebrow: 'İndir',
    title: 'Windows için Pulse’ı edinin',
    description:
      'Microsoft Store’dan kurun. Pulse için hesap gerekmez, telemetri ve bulut yoktur. Her şey bilgisayarınızda kalır.',
    latestVersion: 'En son sürüm',
    win10Badge: 'Windows 10 uyumlu',
    downloadBtn: 'Microsoft Store’dan edinin',
    githubBtn: 'GitHub’da gör',
    releasesBtn: 'Sürüm notları',
    sourcePrefix: 'Kaynak kod ve kurulum dosyası',
    comingSoon: 'Önerilen kurulum yolu Microsoft Store. Kaynak kod ve sürüm notları GitHub’da.',
    signingPolicy: 'Kod imzalama politikası',
    signing:
      'Ücretsiz kod imzalama SignPath.io, sertifika SignPath Foundation tarafından sağlanır.',
  },
  faq: {
    eyebrow: 'SSS',
    title: 'Net cevaplar',
    description: 'Kısaca: yalnızca izler, veriler bilgisayarınızda kalır, açık kaynaklıdır.',
    items: [
      {
        q: 'Pulse Windows’u değiştirir mi?',
        a: 'Hayır. Pulse yalnızca izler: başka programların içine girmez, onlara kod eklemez, Windows dosyalarını ve Windows’un çalışmasını değiştirmez.',
      },
      {
        q: 'Verilerimi bir yere yüklüyor mu?',
        a: 'Hayır. Pulse uygulamasında bulut, telemetri ve kullanım istatistiği yok. Siz bir raporu dışa aktarmadıkça veriler bilgisayardan çıkmaz. Bu web sitesi ise ziyaretlerini sayar, ayrıntısı Gizlilik sayfasında.',
      },
      {
        q: 'Hesap gerektiriyor mu?',
        a: 'Hesap yok, oturum açma yok. Hizmeti kurun, uygulamayı açın, Zaman çizelgesi’ne veya Sistem sağlığı’na bakın.',
      },
      {
        q: 'Açık kaynak mı?',
        a: 'Evet. Pulse MIT lisanslıdır ve GitHub’da geliştirilir.',
      },
      {
        q: 'Windows 10’u destekliyor mu?',
        a: 'Evet. Pulse, Windows 10 ve 11’de açık ve koyu temayla çalışır.',
      },
      {
        q: 'Bu bir temizleyici veya antivirüs mü?',
        a: 'Hayır. Pulse’a temizleme, hızlandırma veya antivirüs özelliği asla eklenmez. Pulse yalnızca izler ve gösterir.',
      },
      {
        q: 'Pulse mavi ekranı veya ani bir yeniden başlatmayı açıklayabilir mi?',
        a: 'Evet. Pulse durdurma kodunu ve yeniden başlatma olayını okuyup ne olduğunu tek cümleyle söyler: mavi ekran (çoğunlukla neden olduğuyla), zorla kapatma ya da elektrik kesintisi veya donanım arızası. Ayrıca neye bakmanız gerektiğini gösterir.',
      },
      {
        q: 'Pulse yapay zekâ içeriyor mu?',
        a: 'Evet. Asistan, Ollama veya LM Studio ile bu bilgisayarda çalışır. İşlemciyi, belleği, ekran kartını, diskleri, ağı, işlemleri ve olayları yalnızca okuyan araçlarla inceler. Buluttaki yapay zekâya gerek yok. Komut çalıştıramaz, sistemi değiştiremez.',
      },
    ],
  },
  footer: {
    github: 'GitHub',
    releases: 'Sürümler',
    license: 'Lisans',
    privacy: 'Gizlilik',
  },
  privacyPage: {
    skip: 'Gizlilik politikası metnine geç',
    back: 'Ana sayfaya dön',
    legal: 'Yasal',
    updated: 'Son güncelleme',
    contents: 'Gizlilik politikasının bölümleri',
    onThisPage: 'Bu sayfada',
    copyLink: 'Bağlantıyı kopyala:',
    copiedLink: 'Bağlantı kopyalandı:',
    website: 'Web sitesi',
    email: 'E-posta',
    closing: 'Pulse Diagnostics verileri bilgisayarınızda tutar ve yalnızca izler.',
  },
  floating: {
    hint: 'Canlı zaman çizelgesi önizlemesi',
    note: 'Örnek önizleme, olaylar yalnızca bu sekmede kalır',
    open: 'Pulse örneğini aç',
    close: 'Kapat',
  },
  press: {
    label: 'Basında',
    by: 'Yazar:',
    read: 'Makaleyi oku',
  },
  whatsNew: {
    eyebrow: '1.7’de yeni',
    title: 'Sorun çıktığında bilgisayarınız ne yapıyordu, görün.',
    description:
      'Bir çökme seçin; Pulse o anda bilgisayarın ne kadar yoğun olduğunu ve onu en çok hangi uygulamaların kullandığını gösterir.',
    screenAlt:
      'Pulse 1.7’nin zaman çizelgesi: Discord çöktü, o sırada ekran kartını en çok blender kullanıyordu',
    items: [
      {
        title: 'Olaylar grafiğiyle birlikte',
        description:
          'Zaman çizelgesi işlemci, bellek, disk, ağ ve ekran kartını olayların yanında gösterir.',
      },
      {
        title: 'Son 24 saat',
        description:
          'Zaman çubuğunda bir ana tıklayın, bilgisayarın o andaki hâlini görün; Sistem sağlığı’nda da.',
      },
      {
        title: 'Yedi günlük geçmiş',
        description:
          'Her güne bir satır. Yalnızca bu bilgisayara kaydedilir; pencere başlıkları, dosyalar ve web siteleri kaydedilmez.',
      },
      {
        title: 'Pulse artık Türkçe',
        description:
          'Windows ile aynı, English ya da Türkçe. Ayarlar’dan değiştirin, hemen uygulanır.',
      },
    ],
    previousTitle: '1.6’da yeni',
    previousItems: [
      {
        title: 'Çökmeler sayfası',
        description:
          'Son 7, 30 ya da 90 günün mavi ekranları, uygulama çökmeleri, donmaları ve ani yeniden başlatmaları; nedenine göre gruplanmış.',
      },
      {
        title: 'Neden çöktü?',
        description:
          'Uygulamanın hangi dosyada çöktüğü ve o dosyanın uygulamaya mı, Windows’a mı yoksa bir sürücüye mi ait olduğu.',
      },
      {
        title: 'Zaman çizelgesinde adıyla',
        description: '“Uygulama çöktü” yerine “Discord çöktü”; hata ve dosyayla birlikte.',
      },
      {
        title: 'Çökme geçmişi raporu',
        description:
          'PDF, HTML, CSV ya da JSON olarak dışa aktarın veya yerel Asistan’a neyin çöktüğünü sorun.',
      },
    ],
    earlierTitle: '1.5’te yeni',
    earlierItems: [
      {
        title: 'Tüm ekran kartları',
        description: 'Tümleşik ve harici ekran kartları yan yana; her birinin yükü ve belleğiyle.',
      },
      {
        title: 'Görev Yöneticisi gibi ekran kartı yükü',
        description: 'Görev Yöneticisi ile aynı yöntemle hesaplanır, sayılar örtüşür.',
      },
      {
        title: 'Beklediğiniz olayları gizleyin',
        description:
          'Bildiğiniz bir olay türünü zaman çizelgesinden kaldırın. Raporlar yine her olayı içerir.',
      },
      {
        title: 'Daha sakin bildirimler',
        description: 'Gizlediğiniz türden kritik bir olay artık masaüstünde bildirim göstermez.',
      },
    ],
  },
  productHunt: {
    live: 'Yayında',
    title: 'Pulse Product Hunt’ta yayında',
    subtitle: 'göz atın, yorumunuzu paylaşın',
  },
}

export const COPY: Record<Lang, Dict> = { en, tr }

const STORAGE_KEY = 'pulse-lang'

type LangContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  t: Dict
}

const LangContext = createContext<LangContextValue>({
  lang: 'en',
  setLang: () => undefined,
  t: en,
})

// The language lives outside React, so that every page of a visit shares it. The
// server does not know it and always renders English.
let chosenLang: Lang | null = null
const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function savedLang(): Lang | null {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return saved === 'tr' || saved === 'en' ? saved : null
  } catch {
    return null // The browser blocks storage.
  }
}

/** The first language of the browser that this site has, or English. */
function browserLang(): Lang {
  for (const tag of window.navigator.languages) {
    const lang = tag.toLowerCase().split('-')[0]
    if (lang === 'tr' || lang === 'en') return lang
  }
  return 'en'
}

/** What the visitor chose comes first, then the language of the browser. */
function currentLang(): Lang {
  chosenLang ??= savedLang() ?? browserLang()
  return chosenLang
}

function setLang(lang: Lang) {
  chosenLang = lang
  try {
    window.localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    // The browser blocks storage. The choice then lasts until the page closes.
  }
  listeners.forEach((listener) => listener())
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore<Lang>(subscribe, currentLang, () => 'en')

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return (
    <LangContext.Provider value={{ lang, setLang, t: COPY[lang] }}>{children}</LangContext.Provider>
  )
}

export function useLang() {
  return useContext(LangContext)
}
