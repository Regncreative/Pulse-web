export type PrivacyBlock =
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }

export type PrivacySection = {
  id: string
  title: string
  blocks: PrivacyBlock[]
}

export const PRIVACY_META = {
  title: 'Privacy Policy',
  lastUpdated: 'December 24, 2026',
  lastUpdatedIso: '2026-12-24',
  subtitle:
    'How Pulse Diagnostics accesses system information, what stays on your device, and what never leaves your PC.',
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

const RAW: Array<{ title: string; blocks: PrivacyBlock[] }> = [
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
]

export const PRIVACY_SECTIONS: PrivacySection[] = RAW.map((section) => ({
  id: slugify(section.title),
  title: section.title,
  blocks: section.blocks,
}))
