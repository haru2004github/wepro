// Update this rate (MMK per 1 USD) whenever the exchange rate changes.
const USD_TO_MMK = 5180;
// Used only for legacy prices where the source workbook has no USD price.
const BASE_USD_TO_MMK = 5180;
function priceInMMK(plan) {
  const amount = plan.usd !== undefined
    ? Math.round(plan.usd * 100) * USD_TO_MMK / 100
    : plan.referenceMmk * USD_TO_MMK / BASE_USD_TO_MMK;
  return Math.ceil(amount / 500) * 500;
}
const catalog = [
  {
    "id": "bitdefender-antivirus-plus",
    "name": "Bitdefender Antivirus Plus",
    "brand": "Bitdefender",
    "devices": "1, 3, 5 or 10",
    "img": "catalog/transparent/bitdefender-antivirus-plus.png",
    "sections": {
      "Windows only": [
        "Complete Real-Time Data Protection",
        "Network Threat Prevention",
        "Advanced Threat Defense",
        "Multi-Layer Ransomware Protection",
        "Vulnerability Assessment",
        "Web Attack Prevention",
        "Anti-Phishing",
        "Anti-Fraud",
        "Rescue Environment",
        "Autopilot",
        "Bitdefender Photon™",
        "Global Protective Network",
        "Game, Movie & Work Modes",
        "Battery Mode",
        "Bitdefender VPN",
        "Anti-tracker",
        "Safe Online Banking",
        "Wi-Fi Security Advisor",
        "Social Network Protection",
        "File Shredder"
      ]
    },
    "note": "",
    "prices": [
      {
        "devices": 1,
        "usd": 10.5
      },
      {
        "devices": 3,
        "usd": 15.8
      },
      {
        "devices": 5,
        "usd": 21.1
      },
      {
        "devices": 10,
        "usd": 24.3
      }
    ]
  },
  {
    "id": "bitdefender-internet-security",
    "name": "Bitdefender Internet Security",
    "brand": "Bitdefender",
    "devices": "1, 3, 5 or 10",
    "img": "catalog/Products/Bitdefender/internet security.png",
    "sections": {
      "Windows 7/8/10/11": [
        "Complete Real-Time Data Protection",
        "Network Threat Prevention",
        "Advanced Threat Defense",
        "Multi-Layer Ransomware Protection",
        "Vulnerability Assessment",
        "Web Attack Prevention",
        "Anti-Phishing",
        "Anti-Fraud",
        "Antispam",
        "Rescue Environment",
        "Autopilot",
        "Bitdefender Photon™",
        "Global Protective Network",
        "Game, Movie & Work Modes",
        "Battery Mode",
        "Bitdefender VPN",
        "Anti-tracker",
        "Microphone Monitor",
        "Webcam Protection",
        "Safe Online Banking",
        "Parental Control",
        "Privacy Firewall",
        "Wi-Fi Security Advisor",
        "Social Network Protection",
        "File Shredder"
      ]
    },
    "note": "",
    "prices": [
      {
        "devices": 1,
        "usd": 15.7
      },
      {
        "devices": 3,
        "usd": 21
      },
      {
        "devices": 5,
        "usd": 26.3
      },
      {
        "devices": 10,
        "usd": 28.4
      }
    ]
  },
  {
    "id": "bitdefender-mac",
    "name": "Bitdefender Antivirus for Mac",
    "brand": "Bitdefender",
    "devices": "1 or 3",
    "img": "catalog/transparent/bitdefender-antivirus-mac.png",
    "sections": {
      "Mac": [
        "Safe Files",
        "Time Machine Protection",
        "Adware Blocker",
        "Cross-Platform Malware Detection",
        "Traffic Light (browser extension)",
        "Anti-Phishing",
        "Bitdefender Shield",
        "Ultra-Fast Scanning",
        "Autopilot",
        "24/7 Cloud-Based Guard Duty",
        "Bitdefender VPN",
        "Anti-tracker",
        "Parental Control"
      ]
    },
    "note": "",
    "prices": [
      {
        "devices": 1,
        "usd": 11.9
      },
      {
        "devices": 3,
        "usd": 18.4
      }
    ]
  },
  {
    "id": "bitdefender-total-security",
    "name": "Bitdefender Total Security",
    "brand": "Bitdefender",
    "devices": "5 or 10",
    "img": "catalog/Products/Bitdefender/total security.png",
    "sections": {
      "Windows": [
        "Complete Real-Time Data Protection",
        "Network Threat Prevention",
        "Advanced Threat Defense",
        "Multi-Layer Ransomware Protection",
        "Vulnerability Assessment",
        "Web Attack Prevention",
        "Anti-Phishing",
        "Anti-Fraud",
        "Antispam",
        "Rescue Environment",
        "Autopilot",
        "Bitdefender Photon™",
        "Global Protective Network",
        "Game, Movie & Work Modes",
        "Battery Mode",
        "Speed Up Your Devices",
        "Bitdefender VPN",
        "Anti-tracker",
        "Microphone Monitor",
        "Webcam Protection",
        "Safe Online Banking",
        "Parental Control",
        "Privacy Firewall",
        "Wi-Fi Security Advisor",
        "Social Network Protection",
        "File Shredder",
        "Anti-Theft"
      ],
      "Mac": [
        "Safe Files",
        "Time Machine Protection",
        "Adware Blocker",
        "Cross-Platform Malware Detection",
        "Traffic Light (browser extension)",
        "Anti-Phishing",
        "Bitdefender Shield",
        "Ultra-Fast Scanning",
        "Autopilot",
        "24/7 Cloud-Based Guard Duty",
        "Bitdefender VPN",
        "Anti-tracker",
        "Parental Control"
      ],
      "iOS": [
        "Web Protection",
        "Scan",
        "Bitdefender VPN",
        "Account Privacy",
        "Parental Control"
      ],
      "Android": [
        "App Anomaly Detection",
        "On-Demand & On-Install Scan",
        "Web Protection",
        "Scam Alert",
        "WearON",
        "Anti-Theft"
      ]
    },
    "note": "",
    "prices": [
      {
        "devices": 5,
        "usd": 26.3
      },
      {
        "devices": 10,
        "usd": 28.9
      }
    ]
  },
  {
    "id": "bitdefender-premium",
    "name": "Bitdefender Premium Security",
    "brand": "Bitdefender",
    "devices": "On request",
    "img": "catalog/Products/Bitdefender/Premium Security.jpg",
    "sections": {},
    "note": "Available upon special request.",
    "prices": []
  },
  {
    "id": "bitdefender-ultimate",
    "name": "Bitdefender Ultimate Security",
    "brand": "Bitdefender",
    "devices": "On request",
    "img": "catalog/transparent/bitdefender-ultimate-security.png",
    "sections": {},
    "note": "Available upon special request.",
    "prices": []
  },
  {
    "id": "drweb-pc",
    "name": "Dr.Web Security Space (PC)",
    "brand": "Dr.Web",
    "devices": "1 or 3",
    "img": "catalog/Products/Dr.web/security space.png",
    "sections": {
      "Windows": [
        "Antivirus",
        "HTTP monitor SpIDer Gate",
        "Anti-spam",
        "Parental Control",
        "Firewall",
        "Anti-exploit",
        "Protection from encryption ransomware",
        "Data Loss Prevention",
        "Privacy Protection",
        "Removable media access control",
        "Dr.Web Cloud",
        "Preventive Protection",
        "Antivirus network"
      ],
      "macOS": [
        "Antivirus",
        "HTTP monitor SpIDer Gate",
        "Firewall",
        "Dr.Web Cloud"
      ],
      "Linux": [
        "Antivirus",
        "HTTP monitor SpIDer Gate",
        "Anti-spam",
        "Parental Control",
        "Dr.Web Cloud"
      ]
    },
    "note": "",
    "prices": [
      {
        "devices": 1,
        "usd": 8
      },
      {
        "devices": 3,
        "usd": 10
      }
    ]
  },
  {
    "id": "drweb-android",
    "name": "Dr.Web Security Space (Android)",
    "brand": "Dr.Web",
    "devices": "1 or 5",
    "img": "catalog/Products/Dr.web/security space.png",
    "sections": {
      "Android": [
        "Real-Time System Protection",
        "On-Demand Device Scanning",
        "Anti-Theft Device Locator",
        "Ransomware Screen Unlocker",
        "Web And Network Security",
        "Call And SMS Filter",
        "App Lock For Android",
        "Family Safe Search",
        "Security Vulnerability Scanner",
        "Automatic Threat Quarantine"
      ]
    },
    "note": "",
    "prices": [
      {
        "devices": 1,
        "usd": 5
      },
      {
        "devices": 5,
        "usd": 8
      }
    ]
  },
  {
    "id": "kaspersky-standard",
    "name": "Kaspersky Standard",
    "brand": "Kaspersky",
    "devices": "1, 3 or 5",
    "img": "catalog/transparent/kaspersky-standard.png",
    "sections": {
      "Private and Uninterrupted Browsing": [
        "Stalkerware Detection",
        "Private Browsing",
        "Ad Blocker",
        "Webcam & Mic Protection"
      ],
      "Online Banking Protection": [
        "Payment Protection",
        "App Lock For Android",
        "Keylogger Protection"
      ],
      "Hard Disk Cleaner": [
        "Duplicate & Large Files Cleanup",
        "Unused Apps Cleanup"
      ],
      "Performance Optimization": [
        "Quick Startup",
        "PC Speed-Up",
        "App and Software Updater"
      ],
      "Uninterrupted Entertainment": [
        "Entertainment Mode",
        "Activity Manager",
        "Battery Saver"
      ],
      "Antivirus": [
        "Real-Time Antivirus",
        "Instant Threat Detection",
        "Safe Web Browsing",
        "Malicious Link Detector"
      ],
      "Existing Threat Removal": [
        "Microsoft Windows Troubleshooting",
        "Emergency Recovery",
        "Application Vulnerability Scan",
        "Rootkit Scan"
      ],
      "Anti-Hacking": [
        "Anti-Ransomware",
        "Network Attack Blocker",
        "Two-Way Firewall",
        "Anti-Phishing"
      ]
    },
    "note": "",
    "prices": [
      {
        "devices": 1,
        "usd": 9.8
      },
      {
        "devices": 3,
        "usd": 17.8
      },
      {
        "devices": 5,
        "usd": 24.2
      }
    ]
  },
  {
    "id": "kaspersky-plus",
    "name": "Kaspersky Plus",
    "brand": "Kaspersky",
    "devices": "1, 3, 5 or 10",
    "img": "catalog/transparent/kaspersky-plus.png",
    "sections": {
      "Private and Uninterrupted Browsing": [
        "Stalkerware Detection",
        "Private Browsing",
        "Ad Blocker",
        "Webcam & Mic Protection"
      ],
      "Personal & Payment Info Protection": [
        "Online Payment Protection",
        "Password Manager",
        "Anti-Phishing",
        "Data Leaks Checker"
      ],
      "Unlimited & Fast VPN": [
        "Data protection on Public Wi-Fi",
        "IP Masking",
        "Kill Switch",
        "Access to Global Content"
      ],
      "Hard Disk Cleaner": [
        "Duplicate & Large Files Cleanup",
        "Unused Apps Cleanup",
        "Hard Drive Health Monitor",
        "Backup & Restore"
      ],
      "Performance Optimization": [
        "Quick Startup",
        "PC Speed-Up",
        "App and Software Updater"
      ],
      "Uninterrupted Entertainment": [
        "Entertainment Mode",
        "Activity Manager",
        "Battery Saver"
      ],
      "Antivirus": [
        "Real-Time Antivirus",
        "Instant Threat Detection",
        "Safe Web Browsing",
        "Malicious Link Detector"
      ],
      "Existing Threat Removal": [
        "Microsoft Windows Troubleshooting",
        "Emergency Recovery",
        "Application Vulnerability Scan",
        "Rootkit Scan"
      ],
      "Anti-Hacking": [
        "Anti-Ransomware",
        "Network Attack Blocker",
        "Two-Way Firewall",
        "Cryptojacking Protection"
      ]
    },
    "note": "",
    "prices": [
      {
        "devices": 1,
        "usd": 18.4
      },
      {
        "devices": 3,
        "usd": 29.9
      },
      {
        "devices": 5,
        "usd": 42.6
      },
      {
        "devices": 10,
        "usd": 63.3
      }
    ]
  },
  {
    "id": "kaspersky-premium",
    "name": "Kaspersky Premium",
    "brand": "Kaspersky",
    "devices": "1, 3 or 5",
    "img": "catalog/Products/Kaspersky/kaspersky premium.webp",
    "sections": {
      "Identity Protection": [
        "Remote Access Detection",
        "Identity Protection Wallet",
        "Identity Theft Check"
      ],
      "24/7 Remote IT Support": [
        "Expert Virus Check & Removal",
        "Expert PC Health Check",
        "Remote Admin Support",
        "Dedicated Priority Support Line"
      ],
      "Smart Home Protection": [
        "Smart Home Monitor",
        "Wi-Fi Security Check",
        "Wi-Fi Analyzer"
      ],
      "Private and Uninterrupted Browsing": [
        "Stalkerware Detection",
        "Private Browsing",
        "Webcam & Mic Protection"
      ],
      "Personal & Payment Info Protection": [
        "Online Payment Protection",
        "Password Manager",
        "Anti-Phishing",
        "Data Leaks Checker"
      ],
      "Unlimited & Fast VPN": [
        "Data protection on Public Wi-Fi",
        "IP Masking",
        "Kill Switch",
        "Access to Global Content"
      ],
      "Hard Disk Cleaner": [
        "Duplicate & Large Files Cleanup",
        "Unused Apps Cleanup",
        "Hard Drive Health Monitor",
        "Backup & Restore"
      ],
      "Performance Optimization": [
        "Quick Startup",
        "PC Speed-Up",
        "App and Software Updater"
      ],
      "Uninterrupted Entertainment": [
        "Entertainment Mode",
        "Activity Manager",
        "Battery Saver"
      ],
      "Antivirus": [
        "Real-Time Antivirus",
        "Instant Threat Detection",
        "Safe Web Browsing",
        "Malicious Link Detector"
      ],
      "Existing Threat Removal": [
        "Microsoft Windows Troubleshooting",
        "Emergency Recovery",
        "Application Vulnerability Scan",
        "Rootkit Scan"
      ],
      "Anti-Hacking": [
        "Anti-Ransomware",
        "Network Attack Blocker",
        "Two-Way Firewall",
        "Cryptojacking Protection"
      ]
    },
    "note": "",
    "prices": [
      {
        "devices": 1,
        "usd": 20.7
      },
      {
        "devices": 3,
        "usd": 33.4
      },
      {
        "devices": 5,
        "usd": 51.8
      }
    ]
  },
  {
    "id": "mcafee-total",
    "name": "McAfee Total Protection",
    "brand": "McAfee",
    "devices": "1, 3, 5 or 10",
    "img": "catalog/transparent/mcafee-total-protection.png",
    "sections": {
      "Features": [
        "Scam Detector",
        "Antivirus",
        "Secure VPN",
        "Identity Monitoring",
        "Web Protection",
        "Password Manager",
        "File Shredder",
        "Tracker Remover",
        "Advanced Firewall",
        "Virus Protection Pledge"
      ]
    },
    "note": "",
    "prices": [
      {
        "devices": 1,
        "referenceMmk": 75500
      },
      {
        "devices": 3,
        "referenceMmk": 113500
      },
      {
        "devices": 5,
        "referenceMmk": 165000
      },
      {
        "devices": 10,
        "referenceMmk": 221000
      }
    ]
  }
];
