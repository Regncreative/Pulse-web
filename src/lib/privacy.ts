import type { Lang } from '@/lib/i18n'

type PrivacyBlock = { type: 'p'; text: string } | { type: 'ul'; items: readonly string[] }

type PrivacyDraft = { title: string; blocks: readonly PrivacyBlock[] }

export type PrivacySection = PrivacyDraft & {
  /** From the English title, so that a link to a section works in both languages. */
  id: string
}

export type PrivacyPolicyText = {
  title: string
  subtitle: string
  sections: PrivacySection[]
}

/** The same sections, blocks and lists in another language: a missing one is a type error. */
type Translated<T> = T extends 'p' | 'ul'
  ? T
  : T extends string
    ? string
    : { [K in keyof T]: Translated<T[K]> }

export const PRIVACY_META = {
  lastUpdatedIso: '2026-12-25',
  canonical: 'https://pulsediagnostics.regncreative.com/privacy',
  contactEmail: 'support@regncreative.com',
  contactWebsite: 'https://pulsediagnostics.regncreative.com',
} as const

function slugify(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

const ENGLISH = [
  {
    title: 'Introduction',
    blocks: [
      {
        type: 'p',
        text: 'Thank you for using Pulse Diagnostics ("Pulse", "the Application", "we", "our", or "us").',
      },
      {
        type: 'p',
        text: 'Pulse Diagnostics is a native Windows desktop application that helps users monitor system health, inspect Windows Event Logs, analyze hardware information, and diagnose Windows issues. We are committed to protecting user privacy and being transparent about how the application accesses and uses system information.',
      },
    ],
  },
  {
    title: 'Information We Access',
    blocks: [
      {
        type: 'p',
        text: 'To provide its diagnostic features, Pulse Diagnostics may access information exposed by Windows, including:',
      },
      {
        type: 'ul',
        items: [
          'Windows Event Logs',
          'Operating system version and build',
          'Computer name',
          'CPU information',
          'GPU information',
          'Memory information',
          'Storage devices',
          'Motherboard and BIOS information',
          'Installed hardware',
          'Running apps, processes and Windows services, and how much of the PC they use',
          'Performance counters',
          'System uptime',
          'Device configuration information',
          'Hardware inventory',
        ],
      },
      {
        type: 'p',
        text: 'This information is accessed only to provide diagnostics, monitoring, and troubleshooting features.',
      },
    ],
  },
  {
    title: 'Local Processing',
    blocks: [
      {
        type: 'p',
        text: 'All diagnostic processing is performed locally on your device.',
      },
      {
        type: 'p',
        text: 'Pulse Diagnostics does not upload Windows Event Logs, hardware information, or diagnostic data to our servers.',
      },
      {
        type: 'p',
        text: 'Unless you explicitly export information yourself, all accessed data remains on your computer.',
      },
    ],
  },
  {
    title: 'History on This PC',
    blocks: [
      {
        type: 'p',
        text: 'From version 1.7, Pulse Diagnostics keeps a short history, so that it can show what was going on when a problem happened. A background service records once a minute, also while the Pulse window is closed:',
      },
      {
        type: 'ul',
        items: [
          'How much of the processor, memory, disk, network and graphics card was in use',
          'The file names of the apps that used the most, such as chrome.exe, and how much they used',
          'Which Windows account an app ran under, so that your apps are shown only to you',
        ],
      },
      {
        type: 'p',
        text: 'It never records window titles, the names or paths of your files, command lines, websites, network addresses, or anything you type.',
      },
      {
        type: 'p',
        text: 'The history stays on your PC. It is never sent anywhere, and everything older than 7 days is deleted automatically.',
      },
      {
        type: 'p',
        text: 'Everyone who uses the PC can see the totals and the apps that belong to Windows. Your own apps are named only to you; other users see their sum. The file itself can be opened only by the Pulse service, Windows and administrators of the PC.',
      },
      {
        type: 'p',
        text: 'The history is on by default, and Pulse tells you about it once. In Settings, under Privacy and history, you can see its size, turn it off and delete it at any time. Uninstalling Pulse deletes it too. With the Microsoft Store version, delete it in Settings before you uninstall, because the Store does not remove it.',
      },
    ],
  },
  {
    title: 'Personal Information',
    blocks: [
      {
        type: 'p',
        text: 'Pulse Diagnostics does not require user accounts.',
      },
      {
        type: 'p',
        text: 'The application does not collect or store:',
      },
      {
        type: 'ul',
        items: [
          'Name',
          'Email address',
          'Phone number',
          'Payment information',
          'Contacts',
          'Photos',
          'Messages',
          'Browser history',
          'Precise location',
          'Advertising identifiers',
        ],
      },
    ],
  },
  {
    title: 'Internet Connectivity',
    blocks: [
      {
        type: 'p',
        text: 'Pulse Diagnostics may access the internet only for optional features, including:',
      },
      {
        type: 'ul',
        items: [
          'Checking for application updates',
          'Opening official documentation',
          'Opening links requested by the user',
        ],
      },
      {
        type: 'p',
        text: 'Diagnostic information is never transmitted as part of these operations.',
      },
    ],
  },
  {
    title: 'Data Sharing',
    blocks: [
      {
        type: 'p',
        text: 'Pulse Diagnostics does not sell, rent, or share user information.',
      },
      {
        type: 'p',
        text: 'The application does not include:',
      },
      {
        type: 'ul',
        items: [
          'Advertising SDKs',
          'Analytics SDKs',
          'User tracking',
          'Behavioral profiling',
          'Third-party marketing tools',
        ],
      },
    ],
  },
  {
    title: 'Data Storage',
    blocks: [
      {
        type: 'p',
        text: "Application settings are stored locally on the user's computer.",
      },
      {
        type: 'p',
        text: "Exported reports are created only when initiated by the user and remain under the user's control.",
      },
      {
        type: 'p',
        text: 'Pulse writes log files about its own work, to help find faults in it. They stay on the computer and are deleted after 14 days.',
      },
      {
        type: 'p',
        text: 'The history of the last 7 days is described under “History on This PC”.',
      },
    ],
  },
  {
    title: 'Security',
    blocks: [
      {
        type: 'p',
        text: 'Pulse Diagnostics uses native Windows APIs and Windows security mechanisms to retrieve diagnostic information.',
      },
      {
        type: 'p',
        text: 'The application uses the minimum permissions necessary to provide its features.',
      },
      {
        type: 'p',
        text: 'It does not modify system settings, execute arbitrary code, or access information unrelated to diagnostics.',
      },
    ],
  },
  {
    title: 'Third-Party Components',
    blocks: [
      {
        type: 'p',
        text: 'Pulse Diagnostics relies on Windows system APIs and open-source software components where applicable.',
      },
      {
        type: 'p',
        text: 'Each third-party component remains subject to its respective license.',
      },
    ],
  },
  {
    title: 'Microsoft Store Version',
    blocks: [
      {
        type: 'p',
        text: 'The Microsoft Store version uses the Windows runFullTrust capability to access Windows Event Logs, retrieve hardware information, and monitor system events through native Windows APIs.',
      },
      {
        type: 'p',
        text: 'This capability is used exclusively to provide diagnostic and monitoring features.',
      },
    ],
  },
  {
    title: 'This Website',
    blocks: [
      {
        type: 'p',
        text: 'This section is about the website pulsediagnostics.regncreative.com, not about the application. What is described here belongs to the website only. The application has no such counting and sends us nothing.',
      },
      {
        type: 'p',
        text: 'The website uses Vercel Web Analytics to count visits and Vercel Speed Insights to measure how fast its pages load. Both send their data to Vercel, the company that hosts the website. The data stored with a visit includes:',
      },
      {
        type: 'ul',
        items: [
          'The page that was opened, and when',
          'The website you came from',
          'Country, region and city',
          'Operating system, browser and type of device',
          'Speed of the network and loading times of the page',
        ],
      },
      {
        type: 'p',
        text: 'Vercel Web Analytics does not use cookies. Both services tell visitors apart by a code that is computed from the request of the browser and changes every day. According to Vercel, the data is not tied to your identity or IP address.',
      },
      {
        type: 'p',
        text: 'Some badges on the site load from the servers of Product Hunt, Trendshift, Upstar and Microsoft; these companies can see your IP address when they send the badge.',
      },
      {
        type: 'p',
        text: 'If you choose a language on this website, only your browser remembers it.',
      },
    ],
  },
  {
    title: "Children's Privacy",
    blocks: [
      {
        type: 'p',
        text: 'Pulse Diagnostics is not intended for children under 13 years of age and does not knowingly collect personal information from children.',
      },
    ],
  },
  {
    title: 'Changes to this Privacy Policy',
    blocks: [
      {
        type: 'p',
        text: 'We may update this Privacy Policy periodically.',
      },
      {
        type: 'p',
        text: 'Any changes will be published on this page together with the updated effective date.',
      },
    ],
  },
  {
    title: 'Contact',
    blocks: [
      {
        type: 'p',
        text: 'If you have questions regarding this Privacy Policy or Pulse Diagnostics, please contact us.',
      },
    ],
  },
] as const satisfies readonly PrivacyDraft[]

const TURKISH: Translated<typeof ENGLISH> = [
  {
    title: 'Giriş',
    blocks: [
      {
        type: 'p',
        text: 'Pulse Diagnostics (“Pulse”, “Uygulama”, “biz”, “bizim” veya “bizi”) uygulamasını kullandığınız için teşekkür ederiz.',
      },
      {
        type: 'p',
        text: 'Pulse Diagnostics; kullanıcıların sistem sağlığını izlemesine, Windows olay günlüklerini incelemesine, donanım bilgilerini çözümlemesine ve Windows sorunlarını teşhis etmesine yardımcı olan, doğrudan Windows için yazılmış bir masaüstü uygulamasıdır. Kullanıcıların gizliliğini korumaya ve uygulamanın sistem bilgilerine nasıl eriştiği ve onları nasıl kullandığı konusunda açık olmaya kararlıyız.',
      },
    ],
  },
  {
    title: 'Eriştiğimiz Bilgiler',
    blocks: [
      {
        type: 'p',
        text: 'Pulse Diagnostics, tanılama özelliklerini sunmak için Windows’un sağladığı bilgilere erişebilir. Bunlar arasında şunlar vardır:',
      },
      {
        type: 'ul',
        items: [
          'Windows olay günlükleri',
          'İşletim sistemi sürümü ve derlemesi',
          'Bilgisayar adı',
          'İşlemci bilgileri',
          'Ekran kartı bilgileri',
          'Bellek bilgileri',
          'Depolama aygıtları',
          'Anakart ve BIOS bilgileri',
          'Yüklü donanım',
          'Çalışan uygulamalar, işlemler ve Windows hizmetleri ve bunların bilgisayarı ne kadar kullandığı',
          'Performans sayaçları',
          'Sistemin çalışma süresi',
          'Aygıt yapılandırma bilgileri',
          'Donanım envanteri',
        ],
      },
      {
        type: 'p',
        text: 'Bu bilgilere yalnızca tanılama, izleme ve sorun giderme özelliklerini sunmak için erişilir.',
      },
    ],
  },
  {
    title: 'Yerel İşleme',
    blocks: [
      {
        type: 'p',
        text: 'Tüm tanılama işlemleri cihazınızda, yerel olarak yapılır.',
      },
      {
        type: 'p',
        text: 'Pulse Diagnostics; Windows olay günlüklerini, donanım bilgilerini veya tanılama verilerini sunucularımıza yüklemez.',
      },
      {
        type: 'p',
        text: 'Siz bilgileri kendiniz dışa aktarmadığınız sürece, erişilen tüm veriler bilgisayarınızda kalır.',
      },
    ],
  },
  {
    title: 'Bu Bilgisayardaki Geçmiş',
    blocks: [
      {
        type: 'p',
        text: 'Pulse Diagnostics, 1.7 sürümünden itibaren kısa bir geçmiş tutar; böylece bir sorun çıktığında o sırada neler olduğunu gösterebilir. Bir arka plan hizmeti, Pulse penceresi kapalıyken de dakikada bir şunları kaydeder:',
      },
      {
        type: 'ul',
        items: [
          'İşlemcinin, belleğin, diskin, ağın ve ekran kartının ne kadarının kullanıldığı',
          'En çok kullanan uygulamaların chrome.exe gibi dosya adları ve ne kadar kullandıkları',
          'Bir uygulamanın hangi Windows hesabıyla çalıştığı; böylece uygulamalarınız yalnızca size gösterilir',
        ],
      },
      {
        type: 'p',
        text: 'Pencere başlıklarını, dosyalarınızın adlarını veya yollarını, komut satırlarını, web sitelerini, ağ adreslerini ve yazdıklarınızı asla kaydetmez.',
      },
      {
        type: 'p',
        text: 'Geçmiş bilgisayarınızda kalır. Asla hiçbir yere gönderilmez ve 7 günden eski olan her şey kendiliğinden silinir.',
      },
      {
        type: 'p',
        text: 'Bilgisayarı kullanan herkes toplamları ve Windows’a ait uygulamaları görebilir. Kendi uygulamalarınızın adları yalnızca size gösterilir; diğer kullanıcılar bunların toplamını görür. Dosyanın kendisini yalnızca Pulse hizmeti, Windows ve bilgisayarın yöneticileri açabilir.',
      },
      {
        type: 'p',
        text: 'Geçmiş varsayılan olarak açıktır ve Pulse bunu size bir kez bildirir. Ayarlar’daki “Gizlilik ve geçmiş” bölümünde istediğiniz zaman geçmişin boyutunu görebilir, geçmişi kapatabilir ve silebilirsiniz. Pulse’ı kaldırmak da geçmişi siler. Microsoft Store sürümünde ise geçmişi, Pulse’ı kaldırmadan önce Ayarlar’dan silin, çünkü Store onu silmez.',
      },
    ],
  },
  {
    title: 'Kişisel Bilgiler',
    blocks: [
      {
        type: 'p',
        text: 'Pulse Diagnostics kullanıcı hesabı gerektirmez.',
      },
      {
        type: 'p',
        text: 'Uygulama şunları toplamaz ve saklamaz:',
      },
      {
        type: 'ul',
        items: [
          'Ad',
          'E-posta adresi',
          'Telefon numarası',
          'Ödeme bilgileri',
          'Kişiler',
          'Fotoğraflar',
          'Mesajlar',
          'Tarayıcı geçmişi',
          'Kesin konum',
          'Reklam kimlikleri',
        ],
      },
    ],
  },
  {
    title: 'İnternet Bağlantısı',
    blocks: [
      {
        type: 'p',
        text: 'Pulse Diagnostics internete yalnızca isteğe bağlı özellikler için erişebilir. Bunlar arasında şunlar vardır:',
      },
      {
        type: 'ul',
        items: [
          'Uygulama güncellemelerini denetleme',
          'Resmî belgeleri açma',
          'Kullanıcının istediği bağlantıları açma',
        ],
      },
      {
        type: 'p',
        text: 'Tanılama bilgileri bu işlemlerin parçası olarak asla iletilmez.',
      },
    ],
  },
  {
    title: 'Veri Paylaşımı',
    blocks: [
      {
        type: 'p',
        text: 'Pulse Diagnostics kullanıcı bilgilerini satmaz, kiralamaz veya paylaşmaz.',
      },
      {
        type: 'p',
        text: 'Uygulamada şunlar yoktur:',
      },
      {
        type: 'ul',
        items: [
          'Reklam yazılım paketleri (SDK)',
          'Analitik yazılım paketleri (SDK)',
          'Kullanıcı takibi',
          'Davranış profili çıkarma',
          'Üçüncü taraf pazarlama araçları',
        ],
      },
    ],
  },
  {
    title: 'Verilerin Saklanması',
    blocks: [
      {
        type: 'p',
        text: 'Uygulama ayarları kullanıcının bilgisayarında yerel olarak saklanır.',
      },
      {
        type: 'p',
        text: 'Dışa aktarılan raporlar yalnızca kullanıcı başlattığında oluşturulur ve kullanıcının denetiminde kalır.',
      },
      {
        type: 'p',
        text: 'Pulse, kendi hatalarının bulunmasına yardımcı olmak için kendi çalışması hakkında günlük dosyaları yazar. Bunlar bilgisayarda kalır ve 14 gün sonra silinir.',
      },
      {
        type: 'p',
        text: 'Son 7 günün geçmişi “Bu Bilgisayardaki Geçmiş” bölümünde anlatılır.',
      },
    ],
  },
  {
    title: 'Güvenlik',
    blocks: [
      {
        type: 'p',
        text: 'Pulse Diagnostics, tanılama bilgilerini almak için Windows’un kendi API’lerini ve güvenlik mekanizmalarını kullanır.',
      },
      {
        type: 'p',
        text: 'Uygulama, özelliklerini sunmak için gereken en az izni kullanır.',
      },
      {
        type: 'p',
        text: 'Sistem ayarlarını değiştirmez, rastgele kod çalıştırmaz ve tanılamayla ilgisi olmayan bilgilere erişmez.',
      },
    ],
  },
  {
    title: 'Üçüncü Taraf Bileşenler',
    blocks: [
      {
        type: 'p',
        text: 'Pulse Diagnostics, Windows sistem API’lerine ve geçerli olduğu yerlerde açık kaynaklı yazılım bileşenlerine dayanır.',
      },
      {
        type: 'p',
        text: 'Her üçüncü taraf bileşen kendi lisansına tabidir.',
      },
    ],
  },
  {
    title: 'Microsoft Store Sürümü',
    blocks: [
      {
        type: 'p',
        text: 'Microsoft Store sürümü; Windows olay günlüklerine erişmek, donanım bilgilerini almak ve sistem olaylarını Windows’un kendi API’leriyle izlemek için Windows’un runFullTrust özelliğini kullanır.',
      },
      {
        type: 'p',
        text: 'Bu özellik yalnızca tanılama ve izleme işlevlerini sunmak için kullanılır.',
      },
    ],
  },
  {
    title: 'Bu Web Sitesi',
    blocks: [
      {
        type: 'p',
        text: 'Bu bölüm uygulamayla değil, pulsediagnostics.regncreative.com web sitesiyle ilgilidir. Burada anlatılanlar yalnızca web sitesine aittir. Uygulamada böyle bir sayım yoktur ve uygulama bize hiçbir şey göndermez.',
      },
      {
        type: 'p',
        text: 'Web sitesi, ziyaretleri saymak için Vercel Web Analytics, sayfaların ne kadar hızlı açıldığını ölçmek için Vercel Speed Insights kullanır. İkisi de verilerini web sitesini barındıran Vercel şirketine gönderir. Bir ziyaretle birlikte saklanan veriler arasında şunlar vardır:',
      },
      {
        type: 'ul',
        items: [
          'Hangi sayfanın ne zaman açıldığı',
          'Hangi web sitesinden geldiğiniz',
          'Ülke, bölge ve şehir',
          'İşletim sistemi, tarayıcı ve cihaz türü',
          'Ağın hızı ve sayfanın yüklenme süreleri',
        ],
      },
      {
        type: 'p',
        text: 'Vercel Web Analytics çerez kullanmaz. İki hizmet de ziyaretçileri, tarayıcının isteğinden hesaplanan ve her gün değişen bir kodla birbirinden ayırır. Vercel’in açıklamasına göre veriler kimliğinizle veya IP adresinizle ilişkilendirilmez.',
      },
      {
        type: 'p',
        text: 'Sitedeki bazı rozetler Product Hunt, Trendshift, Upstar ve Microsoft sunucularından yüklenir; bu şirketler rozeti gönderirken IP adresinizi görebilir.',
      },
      {
        type: 'p',
        text: 'Bu web sitesinde bir dil seçerseniz bunu yalnızca tarayıcınız hatırlar.',
      },
    ],
  },
  {
    title: 'Çocukların Gizliliği',
    blocks: [
      {
        type: 'p',
        text: 'Pulse Diagnostics 13 yaşından küçük çocuklara yönelik değildir ve çocuklardan bilerek kişisel bilgi toplamaz.',
      },
    ],
  },
  {
    title: 'Bu Gizlilik Politikasındaki Değişiklikler',
    blocks: [
      {
        type: 'p',
        text: 'Bu Gizlilik Politikasını zaman zaman güncelleyebiliriz.',
      },
      {
        type: 'p',
        text: 'Tüm değişiklikler, güncellenen yürürlük tarihiyle birlikte bu sayfada yayımlanır.',
      },
    ],
  },
  {
    title: 'İletişim',
    blocks: [
      {
        type: 'p',
        text: 'Bu Gizlilik Politikası veya Pulse Diagnostics hakkında sorularınız varsa lütfen bizimle iletişime geçin.',
      },
    ],
  },
]

const withIds = (sections: readonly PrivacyDraft[]): PrivacySection[] =>
  sections.map((section, index) => ({ ...section, id: slugify(ENGLISH[index].title) }))

export const PRIVACY: Record<Lang, PrivacyPolicyText> = {
  en: {
    title: 'Privacy Policy',
    subtitle:
      'How Pulse Diagnostics accesses system information, what stays on your device, and what never leaves your PC.',
    sections: withIds(ENGLISH),
  },
  tr: {
    title: 'Gizlilik Politikası',
    subtitle:
      'Pulse Diagnostics uygulamasının sistem bilgilerine nasıl eriştiği, cihazınızda nelerin kaldığı ve bilgisayarınızdan nelerin asla çıkmadığı.',
    sections: withIds(TURKISH),
  },
}
