// Change USD_TO_MMK when the exchange rate changes. Existing prices are based on 5,180 MMK per USD.
const USD_TO_MMK = 5180;
const BASE_USD_TO_MMK = 5180;
function priceInMMK(baseAmount) {
  return Math.round(baseAmount / BASE_USD_TO_MMK * USD_TO_MMK);
}
const catalog = [
  {
    "id": "bitdefender-antivirus-plus",
    "name": "Bitdefender Antivirus Plus",
    "brand": "Bitdefender",
    "devices": "1 or 3",
    "img": "catalog/Products/Bitdefender/antivirus plus.jpg",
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
        "amount": 54900
      },
      {
        "devices": 3,
        "amount": 82500
      }
    ]
  },
  {
    "id": "bitdefender-internet-security",
    "name": "Bitdefender Internet Security",
    "brand": "Bitdefender",
    "devices": "1 or 3",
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
        "amount": 82500
      },
      {
        "devices": 3,
        "amount": 109000
      }
    ]
  },
  {
    "id": "bitdefender-mac",
    "name": "Bitdefender Antivirus for Mac",
    "brand": "Bitdefender",
    "devices": "1 or 3",
    "img": "catalog/Products/Bitdefender/antivirus-for-mac.png",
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
        "amount": 61900
      },
      {
        "devices": 3,
        "amount": 96000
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
        "amount": 137000
      },
      {
        "devices": 10,
        "amount": 150000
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
    "img": "catalog/Products/Bitdefender/ultimate security.jpg",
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
        "amount": 44000
      },
      {
        "devices": 3,
        "amount": 55000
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
        "amount": 27500
      },
      {
        "devices": 5,
        "amount": 44000
      }
    ]
  },
  {
    "id": "kaspersky-standard",
    "name": "Kaspersky Standard",
    "brand": "Kaspersky",
    "devices": "1, 3 or 5",
    "img": "catalog/Products/Kaspersky/kaspersky standard.webp",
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
        "amount": 53000
      },
      {
        "devices": 3,
        "amount": 98000
      },
      {
        "devices": 5,
        "amount": 132000
      }
    ]
  },
  {
    "id": "kaspersky-plus",
    "name": "Kaspersky Plus",
    "brand": "Kaspersky",
    "devices": "1, 3, 5 or 10",
    "img": "catalog/Products/Kaspersky/kaspersky plus.webp",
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
        "amount": 101200
      },
      {
        "devices": 3,
        "amount": 164400
      },
      {
        "devices": 5,
        "amount": 234400
      },
      {
        "devices": 10,
        "amount": 347800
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
        "amount": 113900
      },
      {
        "devices": 3,
        "amount": 183500
      },
      {
        "devices": 5,
        "amount": 284500
      }
    ]
  },
  {
    "id": "mcafee-total",
    "name": "McAfee Total Protection",
    "brand": "McAfee",
    "devices": "1, 3, 5 or 10",
    "img": "catalog/Products/McAfee/total security.jpg",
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
        "amount": 75500
      },
      {
        "devices": 3,
        "amount": 113500
      },
      {
        "devices": 5,
        "amount": 165000
      },
      {
        "devices": 10,
        "amount": 221000
      }
    ]
  }
];
