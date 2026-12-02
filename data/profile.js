/**
 * ============================================================================
 * FAHRI AWALUDIN — WEB CV CONFIGURATION & BILINGUAL CONTENT (EN / ID)
 * ============================================================================
 * Panduan update berkala:
 * 1. Foto profil: Taruh foto Anda di folder `assets/profile.jpg` (atau ubah
 *    path `photoLocal` di bawah). Jika file lokal belum ada, website otomatis
 *    menggunakan avatar GitHub Anda, lalu fallback ke monogram "FA".
 * 2. Username GitHub: Ubah `githubUsername` jika repo Anda memakai akun lain.
 * 3. Pengalaman, sertifikat, atau skill baru: Tambahkan langsung di objek
 *    `en` dan `id` di bawah ini, lalu `git push` ke GitHub.
 */

window.CV_PROFILE = {
  meta: {
    name: "Fahri Awaludin",
    initials: "FA",
    githubUsername: "Fcupl",
    // Taruh foto profil Anda di assets/profile.jpg agar langsung tampil otomatis.
    // Jika file lokal belum ada, website memakai monogram "FA" yang profesional
    // (ubah useGitHubAvatarFallback ke true jika ingin memakai avatar GitHub).
    photoLocal: "./assets/profile.jpg",
    useGitHubAvatarFallback: false,
    location: "Jakarta, Indonesia",
    email: "fahricupl@gmail.com",
    // Hanya nomor utama yang digunakan untuk tombol WhatsApp (privasi terjaga)
    whatsappNumber: "6287880868503",
    whatsappDisplay: "+62 878-8086-8503",
    linkedinUrl: "https://www.linkedin.com/in/FahriLink",
    linkedinDisplay: "linkedin.com/in/FahriLink",
    githubUrl: "https://github.com/Fcupl",
    githubDisplay: "github.com/Fcupl",
    certificationUrl: "https://bit.ly/Cert-Fahri",
    certificationDisplay: "bit.ly/Cert-Fahri",
  },

  content: {
    en: {
      pageTitle: "Fahri Awaludin — Cybersecurity Analyst & Penetration Tester",
      nav: {
        overview: "Overview",
        experience: "Experience",
        achievements: "Achievements",
        skills: "Skills",
        education: "Education",
        contact: "Contact",
        printPdf: "Print / PDF",
      },
      hero: {
        statusBadge: "Banking & Financial Security • Jakarta, ID",
        roles: [
          "Cybersecurity Analyst",
          "Penetration Tester",
          "Vulnerability Assessment",
          "Vulnerability Management",
        ],
        lead: "Cybersecurity professional with 7+ years of experience securing mission-critical banking and financial services infrastructure through end-to-end VAPT, DevSecOps automation, and enterprise vulnerability management.",
        ctaWhatsApp: "Chat on WhatsApp",
        ctaEmail: "Email Me",
        ctaCopyEmail: "Copy Email",
        copiedToast: "Email copied to clipboard",
        ctaCredentials: "View Credentials",
        whatsappPrefill:
          "Hello Fahri, I saw your Web CV and would like to connect regarding a cybersecurity opportunity.",
        dossierLabel: "SECURITY OPERATOR PROFILE",
        focusLabel: "PRIMARY DOMAINS",
        focusTags: ["VAPT", "DevSecOps", "ISO 27001", "PCI DSS", "RTGS Security"],
        metrics: [
          { value: "7+", label: "Years Experience" },
          { value: "150+", label: "Enterprise Assets" },
          { value: "3", label: "Audit Standards" },
          { value: "3.58", label: "Master's GPA" },
        ],
      },
      sections: {
        summaryEyebrow: "// 01. EXECUTIVE PROFILE",
        summaryTitle: "Professional Summary & Core Competencies",
        summaryText:
          "Cybersecurity professional with 7+ years of experience in vulnerability assessment, penetration testing, vulnerability management, and incident response within the banking and financial services sector. Proven track record conducting security assessments across enterprise applications, developing Proof-of-Concept (PoC) exploits to validate critical findings, and investigating security breaches, while supporting ISO 27001, ISO 9001, and PCI DSS audit programs. Experienced in building automated DevSecOps security pipelines and maintaining dedicated security testing lab environments, with a strong ability to translate technical findings into clear, actionable reports for both technical and executive stakeholders. Holds a Master's degree in Information Systems.",
        competenciesSubtitle: "Core Competencies",

        experienceEyebrow: "// 02. CAREER TRAJECTORY",
        experienceTitle: "Professional Experience",
        experienceFilterLabel: "Filter responsibilities:",
        filters: [
          { id: "all", label: "All Highlights" },
          { id: "vapt", label: "VAPT & Offensive" },
          { id: "vm", label: "Vulnerability Mgmt" },
          { id: "devsecops", label: "DevSecOps & Lab" },
          { id: "grc", label: "GRC & Infrastructure" },
        ],

        achievementsEyebrow: "// 03. MEASURABLE IMPACT",
        achievementsTitle: "Key Achievements",

        skillsEyebrow: "// 04. TECHNICAL ARSENAL",
        skillsTitle: "Technical Proficiencies",
        skillsSearchPlaceholder: "Search tools or skills (e.g. Burp, PCI DSS, GitLab)...",
        skillsNoMatch: "No matching technical skills found for your filter.",

        educationEyebrow: "// 05. CREDENTIALS & BACKGROUND",
        educationTitle: "Education, Certifications & GitHub",
        educationSub: "Academic Background",
        certificationsSub: "Certifications",
        additionalSub: "Additional Information",
        githubSub: "GitHub Activity & Profile",
        githubViewProfile: "Open GitHub Profile",
        githubLoading: "Fetching public GitHub repositories...",
        githubEmpty: "Connected to GitHub profile. Public repositories will appear here automatically once published.",
        githubOffline: "Visit GitHub to explore repositories, security scripts, and project updates.",

        contactEyebrow: "// 06. GET IN TOUCH",
        contactTitle: "Let's Secure Your Next Initiative",
        contactSubtitle:
          "Available for discussions on enterprise application security, penetration testing engagements, DevSecOps pipelines, and security governance.",
        footerNote: "Built for fast, accessible web viewing & clean PDF export.",
      },
      competencies: [
        {
          icon: "shield",
          title: "Vulnerability Assessment & Management",
          desc: "End-to-end lifecycle tracking, CVSS prioritization, and SLA-driven remediation across 150+ enterprise assets.",
        },
        {
          icon: "crosshair",
          title: "Penetration Testing (Web, Network, Infra)",
          desc: "Offensive security engagements covering enterprise applications, network infrastructure, and post-exploitation.",
        },
        {
          icon: "bug",
          title: "PoC Development & Exploit Validation",
          desc: "Crafting actionable Proof-of-Concept exploits to confirm critical vulnerabilities and demonstrate real business risk.",
        },
        {
          icon: "activity",
          title: "Incident Response & Threat Investigation",
          desc: "Investigating security breaches and anomalies to determine root cause, blast radius, and containment actions.",
        },
        {
          icon: "globe",
          title: "Web Application & API Security Testing",
          desc: "Deep manual and automated assessment aligned with OWASP Top 10 across modern web apps and APIs.",
        },
        {
          icon: "radar",
          title: "Threat Assessment & Risk Analysis",
          desc: "Daily CVE & advisory correlation mapped to internal asset inventories for proactive risk prioritization.",
        },
        {
          icon: "file-text",
          title: "Security Policy, SOP & Documentation",
          desc: "Authoring company-wide IT security policies, operational SOPs, job descriptions, and executive risk reports.",
        },
        {
          icon: "git-branch",
          title: "DevSecOps & CI/CD Security Integration",
          desc: "Automated GitLab CI/CD pipelines combining SAST, DAST, and SCA quality gates to enforce shift-left security.",
        },
        {
          icon: "check-circle",
          title: "ISO 27001, ISO 9001 & PCI DSS Support",
          desc: "Preparing audit-ready evidence packages and technical controls for international security certifications.",
        },
        {
          icon: "terminal",
          title: "Linux & Windows Administration",
          desc: "System hardening and dedicated security lab engineering across Kali Linux, Parrot OS, Linux, and Windows Server.",
        },
      ],
      experience: [
        {
          role: "Cybersecurity Analyst – Vulnerability Assessment & Penetration Testing",
          company: "PT. Finnet Indonesia",
          sector: "Banking & Financial Services",
          period: "2019 – Present",
          current: true,
          filterable: true,
          highlights: [
            {
              category: "vapt",
              tag: "VAPT",
              text: "Conduct end-to-end vulnerability assessments across all company applications, delivering comprehensive reports that drive remediation and reduce organizational risk exposure.",
            },
            {
              category: "vapt",
              tag: "Pentest & IR",
              text: "Perform professional penetration testing (Burp Suite, DirBuster, OWASP ZAP, Nmap, SQLMap) and investigate security breaches and incidents to identify root cause and impact.",
            },
            {
              category: "vm",
              tag: "Vuln Mgmt",
              text: "Manage the end-to-end vulnerability management lifecycle across 150+ enterprise assets — including applications, servers, and network infrastructure — covering identification, risk assessment, prioritization, remediation, and verification.",
            },
            {
              category: "devsecops",
              tag: "DevSecOps",
              text: "Design and configure an automated GitLab CI/CD security scanning pipeline integrating SonarQube (SAST), AppScan (DAST), and SCA, collaborating with development teams to automatically fail or flag builds based on scan results — enforcing a shift-left security approach.",
            },
            {
              category: "vapt",
              tag: "Post-Exploitation",
              text: "Conduct post-exploitation testing to demonstrate concrete business impact beyond initial vulnerability discovery.",
            },
            {
              category: "vm",
              tag: "CVE Intelligence",
              text: "Monitor emerging CVEs and vendor security advisories daily, assessing applicability and urgency against the organization's asset inventory.",
            },
            {
              category: "devsecops",
              tag: "Security Lab",
              text: "Design, build, and maintain a dedicated lab environment (Kali Linux, Parrot OS) for ongoing vulnerability research and security tool validation.",
            },
            {
              category: "grc",
              tag: "Audits & GRC",
              text: "Prepare audit documentation and evidence packages supporting ISO 27001, ISO 9001, and PCI DSS certification audits.",
            },
            {
              category: "grc",
              tag: "Critical Infra",
              text: "Monitor RTGS (Real-Time Gross Settlement) services to safeguard mission-critical financial transaction infrastructure.",
            },
            {
              category: "grc",
              tag: "Governance",
              text: "Act as security project sprinter, contributing to the development of IT security policies, job descriptions, and SOPs adopted company-wide.",
            },
            {
              category: "vm",
              tag: "Reporting",
              text: "Present security vulnerability findings and risk reports clearly to internal leadership as well as external stakeholders and clients.",
            },
            {
              category: "grc",
              tag: "Awareness",
              text: "Deliver internal security awareness sessions and phishing simulation campaigns to strengthen the organization's human security layer.",
            },
          ],
        },
        {
          role: "Project & Event Operations – Expert Team",
          company: "PT. Ratumas Globalindo",
          sector: "Large-Scale Event Operations",
          period: "2018",
          current: false,
          filterable: false,
          highlights: [
            {
              category: "all",
              tag: "Reporting",
              text: "Produced official reporting for the Asian Games event, ensuring accurate documentation for key stakeholders.",
            },
            {
              category: "all",
              tag: "Operations",
              text: "Managed freelancer scheduling and operational reporting for large-scale event operations.",
            },
            {
              category: "all",
              tag: "Leadership",
              text: "Led project meetings and drove critical decision-making to keep deliverables on track and ensure project success.",
            },
          ],
        },
      ],
      achievements: [
        {
          badge: "Application Security",
          metric: "Recurring VA Cycle",
          title: "Enterprise AppSec Posture Strengthening",
          desc: "Strengthened application security posture at PT. Finnet Indonesia by establishing a recurring vulnerability assessment cycle across all company applications, systematically reducing unresolved critical findings.",
        },
        {
          badge: "MTTR & SLA Tracking",
          metric: "150+ Assets",
          title: "Faster Critical Vulnerability Remediation",
          desc: "Improved Mean Time to Remediate (MTTR) for critical vulnerabilities across 150+ enterprise assets through structured SLA tracking and tight cross-team coordination.",
        },
        {
          badge: "Compliance & Audits",
          metric: "ISO & PCI DSS",
          title: "Successful International Certification Audits",
          desc: "Contributed directly to successful ISO 27001, ISO 9001, and PCI DSS certification audits by preparing complete, audit-ready documentation and evidence packages.",
        },
        {
          badge: "Critical Infrastructure",
          metric: "RTGS Monitoring",
          title: "National Financial Transaction Protection",
          desc: "Supported the secure operation of RTGS (Real-Time Gross Settlement) services, safeguarding a mission-critical national financial infrastructure system.",
        },
        {
          badge: "Security Engineering",
          metric: "In-House Lab",
          title: "Dedicated Penetration Testing Lab",
          desc: "Built a dedicated in-house penetration testing lab from the ground up, enabling faster, lower-cost security research, exploit verification, and tool validation.",
        },
      ],
      skills: [
        {
          category: "Security Tools",
          icon: "wrench",
          items: [
            "Burp Suite",
            "OWASP ZAP",
            "Nmap",
            "SQLMap",
            "DirBuster",
            "SonarQube",
            "HCL AppScan",
            "Trivy",
          ],
        },
        {
          category: "Vulnerability Management",
          icon: "shield",
          items: [
            "CVE Monitoring & Correlation",
            "CVSS-based Risk Scoring & Prioritization",
            "Proof-of-Concept (PoC) Development",
            "Exploit Validation",
            "SLA-based Remediation Tracking",
          ],
        },
        {
          category: "DevSecOps",
          icon: "git-branch",
          items: [
            "GitLab CI/CD Pipeline Configuration",
            "SAST Integration",
            "DAST Integration",
            "SCA Integration",
            "Shift-Left Security Implementation",
          ],
        },
        {
          category: "Operating Systems",
          icon: "terminal",
          items: [
            "Kali Linux",
            "Parrot OS",
            "Windows Server",
            "Linux (General Administration)",
          ],
        },
        {
          category: "Standards & Frameworks",
          icon: "check-circle",
          items: ["ISO 27001", "ISO 9001", "PCI DSS", "OWASP Top 10"],
        },
        {
          category: "Other Proficiencies",
          icon: "layers",
          items: [
            "Computer Programming",
            "Incident Response",
            "Security Reporting & Documentation",
          ],
        },
      ],
      education: [
        {
          degree: "M.M. – Business of Information System",
          institution: "Universitas Gunadarma",
          period: "2014 – 2017",
          detail: "GPA 3.58 / 4.00",
        },
        {
          degree: "B.Sc. – Information System",
          institution: "Universitas Gunadarma",
          period: "2009 – 2014",
          detail: "GPA 3.02 / 4.00",
        },
        {
          degree: "Senior High School",
          institution: "SMA Islam Nurul Fikri Boarding School",
          period: "2006 – 2009",
          detail: "Organizational Experience: OSIS (Student Council)",
        },
      ],
      certifications: [
        {
          title: "Professional Cybersecurity Credentials",
          issuer: "Verified Credential Portfolio",
          linkLabel: "View Credentials (bit.ly/Cert-Fahri)",
          url: "https://bit.ly/Cert-Fahri",
        },
      ],
      additionalInfo: [
        { label: "Languages", value: "Indonesian (Native), English (Professional Working Proficiency)" },
        { label: "Nationality", value: "Indonesian" },
        { label: "Location", value: "Jakarta, Indonesia" },
      ],
    },

    id: {
      pageTitle: "Fahri Awaludin — Cybersecurity Analyst & Penetration Tester",
      nav: {
        overview: "Ringkasan",
        experience: "Pengalaman",
        achievements: "Pencapaian",
        skills: "Keahlian",
        education: "Pendidikan",
        contact: "Kontak",
        printPdf: "Cetak / PDF",
      },
      hero: {
        statusBadge: "Keamanan Perbankan & Finansial • Jakarta, ID",
        roles: [
          "Cybersecurity Analyst",
          "Penetration Tester",
          "Vulnerability Assessment",
          "Vulnerability Management",
        ],
        lead: "Profesional keamanan siber dengan pengalaman 7+ tahun melindungi infrastruktur perbankan dan layanan finansial melalui VAPT menyeluruh, otomasi DevSecOps, serta manajemen kerentanan tingkat enterprise.",
        ctaWhatsApp: "Hubungi via WhatsApp",
        ctaEmail: "Kirim Email",
        ctaCopyEmail: "Salin Email",
        copiedToast: "Alamat email berhasil disalin",
        ctaCredentials: "Lihat Sertifikat",
        whatsappPrefill:
          "Halo Fahri, saya melihat Website CV Anda dan ingin berdiskusi terkait peluang di bidang keamanan siber.",
        dossierLabel: "PROFIL OPERATOR KEAMANAN",
        focusLabel: "BIDANG UTAMA",
        focusTags: ["VAPT", "DevSecOps", "ISO 27001", "PCI DSS", "Keamanan RTGS"],
        metrics: [
          { value: "7+", label: "Tahun Pengalaman" },
          { value: "150+", label: "Aset Enterprise" },
          { value: "3", label: "Standar Audit" },
          { value: "3.58", label: "IPK Magister" },
        ],
      },
      sections: {
        summaryEyebrow: "// 01. PROFIL EKSEKUTIF",
        summaryTitle: "Ringkasan Profesional & Kompetensi Utama",
        summaryText:
          "Profesional keamanan siber dengan pengalaman lebih dari 7 tahun di bidang vulnerability assessment, penetration testing, vulnerability management, dan incident response pada sektor perbankan dan jasa keuangan. Berpengalaman melakukan pengujian keamanan pada aplikasi enterprise, mengembangkan exploit Proof-of-Concept (PoC) untuk memvalidasi temuan kritikal, dan menginvestigasi insiden keamanan, sekaligus mendukung program audit ISO 27001, ISO 9001, dan PCI DSS. Terampil membangun pipeline keamanan DevSecOps terotomasi serta mengelola lingkungan lab pengujian keamanan khusus, dengan kemampuan kuat menerjemahkan temuan teknis menjadi laporan yang jelas dan dapat ditindaklanjuti bagi tim teknis maupun eksekutif. Lulusan Magister Sistem Informasi.",
        competenciesSubtitle: "Kompetensi Utama",

        experienceEyebrow: "// 02. PERJALANAN KARIER",
        experienceTitle: "Pengalaman Profesional",
        experienceFilterLabel: "Filter fokus kerja:",
        filters: [
          { id: "all", label: "Semua Tanggung Jawab" },
          { id: "vapt", label: "VAPT & Ofensif" },
          { id: "vm", label: "Manajemen Kerentanan" },
          { id: "devsecops", label: "DevSecOps & Lab" },
          { id: "grc", label: "Audit & Infrastruktur" },
        ],

        achievementsEyebrow: "// 03. DAMPAK TERUKUR",
        achievementsTitle: "Pencapaian Utama",

        skillsEyebrow: "// 04. KEAHLIAN TEKNIS",
        skillsTitle: "Kemampuan & Perangkat Teknis",
        skillsSearchPlaceholder: "Cari tools atau keahlian (mis. Burp, PCI DSS, GitLab)...",
        skillsNoMatch: "Tidak ada keahlian teknis yang cocok dengan kata kunci tersebut.",

        educationEyebrow: "// 05. KREDENSIAL & LATAR BELAKANG",
        educationTitle: "Pendidikan, Sertifikasi & GitHub",
        educationSub: "Riwayat Pendidikan",
        certificationsSub: "Sertifikasi",
        additionalSub: "Informasi Tambahan",
        githubSub: "Aktivitas & Profil GitHub",
        githubViewProfile: "Buka Profil GitHub",
        githubLoading: "Memuat repositori publik GitHub...",
        githubEmpty: "Terhubung ke profil GitHub. Repositori publik akan tampil otomatis di sini saat dipublikasikan.",
        githubOffline: "Kunjungi GitHub untuk melihat repositori, skrip keamanan, dan pembaruan proyek.",

        contactEyebrow: "// 06. HUBUNGI SAYA",
        contactTitle: "Mari Amankan Inisiatif Anda Berikutnya",
        contactSubtitle:
          "Terbuka untuk diskusi terkait keamanan aplikasi enterprise, penetration testing, implementasi pipeline DevSecOps, serta tata kelola keamanan informasi.",
        footerNote: "Dirancang untuk akses web cepat lintas perangkat & ekspor PDF yang rapi.",
      },
      competencies: [
        {
          icon: "shield",
          title: "Vulnerability Assessment & Management",
          desc: "Pengelolaan siklus hidup kerentanan menyeluruh, prioritas CVSS, dan remediasi berbasis SLA pada 150+ aset enterprise.",
        },
        {
          icon: "crosshair",
          title: "Penetration Testing (Web, Jaringan, Infra)",
          desc: "Pengujian keamanan ofensif pada aplikasi enterprise, jaringan, infrastruktur, hingga tahap post-exploitation.",
        },
        {
          icon: "bug",
          title: "Pengembangan PoC & Validasi Exploit",
          desc: "Membuat Proof-of-Concept (PoC) untuk memvalidasi kerentanan kritikal dan menunjukkan dampak bisnis secara nyata.",
        },
        {
          icon: "activity",
          title: "Incident Response & Investigasi Ancaman",
          desc: "Investigasi pelanggaran dan insiden keamanan untuk menemukan akar masalah, dampak, dan langkah mitigasi.",
        },
        {
          icon: "globe",
          title: "Pengujian Keamanan Web & API",
          desc: "Pengujian mendalam secara manual dan terotomasi mengacu pada OWASP Top 10 untuk aplikasi web dan API.",
        },
        {
          icon: "radar",
          title: "Threat Assessment & Analisis Risiko",
          desc: "Pemantauan harian CVE dan advisory vendor yang dikorelasikan langsung terhadap inventaris aset organisasi.",
        },
        {
          icon: "file-text",
          title: "Kebijakan Keamanan, SOP & Dokumentasi",
          desc: "Penyusunan kebijakan keamanan TI, SOP operasional, deskripsi pekerjaan, serta laporan risiko tingkat eksekutif.",
        },
        {
          icon: "git-branch",
          title: "Integrasi DevSecOps & Keamanan CI/CD",
          desc: "Pipeline GitLab CI/CD terotomasi yang mengintegrasikan SAST, DAST, dan SCA untuk pendekatan shift-left security.",
        },
        {
          icon: "check-circle",
          title: "Dukungan Audit ISO 27001, ISO 9001 & PCI DSS",
          desc: "Menyiapkan dokumentasi dan bukti audit lengkap untuk mendukung keberhasilan sertifikasi keamanan internasional.",
        },
        {
          icon: "terminal",
          title: "Administrasi Linux & Windows",
          desc: "Pengelolaan sistem dan lab pengujian keamanan berbasis Kali Linux, Parrot OS, Linux, dan Windows Server.",
        },
      ],
      experience: [
        {
          role: "Cybersecurity Analyst – Vulnerability Assessment & Penetration Testing",
          company: "PT. Finnet Indonesia",
          sector: "Perbankan & Jasa Keuangan",
          period: "2019 – Sekarang",
          current: true,
          filterable: true,
          highlights: [
            {
              category: "vapt",
              tag: "VAPT",
              text: "Melaksanakan vulnerability assessment end-to-end di seluruh aplikasi perusahaan dan menyusun laporan komprehensif untuk mendorong remediasi serta menurunkan eksposur risiko organisasi.",
            },
            {
              category: "vapt",
              tag: "Pentest & IR",
              text: "Melakukan penetration testing profesional (Burp Suite, DirBuster, OWASP ZAP, Nmap, SQLMap) serta menginvestigasi insiden dan pelanggaran keamanan untuk mengidentifikasi akar masalah dan dampaknya.",
            },
            {
              category: "vm",
              tag: "Vuln Mgmt",
              text: "Mengelola siklus hidup vulnerability management menyeluruh pada 150+ aset enterprise — mencakup aplikasi, server, dan infrastruktur jaringan — mulai dari identifikasi, penilaian risiko, prioritas, remediasi, hingga verifikasi.",
            },
            {
              category: "devsecops",
              tag: "DevSecOps",
              text: "Merancang dan mengonfigurasi pipeline pemindaian keamanan GitLab CI/CD otomatis yang mengintegrasikan SonarQube (SAST), AppScan (DAST), dan SCA, bekerja sama dengan tim pengembang untuk otomatis menggagalkan atau menandai build berdasarkan hasil pemindaian (shift-left security).",
            },
            {
              category: "vapt",
              tag: "Post-Exploitation",
              text: "Melakukan pengujian post-exploitation untuk membuktikan dampak bisnis nyata di luar temuan kerentanan awal.",
            },
            {
              category: "vm",
              tag: "Intelijen CVE",
              text: "Memantau CVE terbaru dan security advisory vendor setiap hari untuk menilai relevansi serta urgensinya terhadap inventaris aset organisasi.",
            },
            {
              category: "devsecops",
              tag: "Lab Keamanan",
              text: "Merancang, membangun, dan memelihara lingkungan lab khusus (Kali Linux, Parrot OS) untuk riset kerentanan dan pengujian perangkat keamanan secara berkelanjutan.",
            },
            {
              category: "grc",
              tag: "Audit & GRC",
              text: "Menyiapkan dokumentasi serta paket bukti audit untuk mendukung sertifikasi ISO 27001, ISO 9001, dan PCI DSS.",
            },
            {
              category: "grc",
              tag: "Infra Kritikal",
              text: "Memantau layanan RTGS (Real-Time Gross Settlement) guna menjaga keamanan infrastruktur transaksi keuangan yang bersifat kritikal.",
            },
            {
              category: "grc",
              tag: "Tata Kelola",
              text: "Berperan sebagai security project sprinter dalam penyusunan kebijakan keamanan TI, deskripsi tugas, dan SOP yang diadopsi di seluruh perusahaan.",
            },
            {
              category: "vm",
              tag: "Pelaporan",
              text: "Mempresentasikan temuan kerentanan keamanan dan laporan risiko kepada jajaran pimpinan internal maupun pemangku kepentingan/klien eksternal.",
            },
            {
              category: "grc",
              tag: "Edukasi",
              text: "Menyelenggarakan sesi Security Awareness internal dan kampanye simulasi phishing untuk memperkuat lapisan keamanan manusia di organisasi.",
            },
          ],
        },
        {
          role: "Project & Event Operations – Expert Team",
          company: "PT. Ratumas Globalindo",
          sector: "Operasional Event Skala Besar",
          period: "2018",
          current: false,
          filterable: false,
          highlights: [
            {
              category: "all",
              tag: "Pelaporan",
              text: "Menyusun pelaporan resmi untuk ajang Asian Games dengan dokumentasi yang akurat bagi para pemangku kepentingan.",
            },
            {
              category: "all",
              tag: "Operasional",
              text: "Mengelola penjadwalan tenaga lepas (freelancer) serta pelaporan operasional untuk penyelenggaraan acara berskala besar.",
            },
            {
              category: "all",
              tag: "Kepemimpinan",
              text: "Memimpin rapat proyek dan mengarahkan pengambilan keputusan krusial agar target pekerjaan tercapai tepat waktu.",
            },
          ],
        },
      ],
      achievements: [
        {
          badge: "Keamanan Aplikasi",
          metric: "Siklus VA Rutin",
          title: "Penguatan Postur Keamanan Aplikasi",
          desc: "Memperkuat postur keamanan aplikasi di PT. Finnet Indonesia dengan membangun siklus vulnerability assessment berkala di seluruh aplikasi perusahaan sehingga menurunkan temuan kritikal yang belum terselesaikan.",
        },
        {
          badge: "MTTR & Pelacakan SLA",
          metric: "150+ Aset",
          title: "Percepatan Remediasi Kerentanan Kritikal",
          desc: "Meningkatkan Mean Time to Remediate (MTTR) untuk kerentanan kritikal pada 150+ aset enterprise melalui pelacakan SLA yang terstruktur dan koordinasi lintas tim.",
        },
        {
          badge: "Kepatuhan & Audit",
          metric: "ISO & PCI DSS",
          title: "Keberhasilan Audit Sertifikasi Internasional",
          desc: "Berkontribusi langsung pada keberhasilan audit sertifikasi ISO 27001, ISO 9001, dan PCI DSS melalui penyusunan dokumentasi dan paket bukti siap audit yang lengkap.",
        },
        {
          badge: "Infrastruktur Kritikal",
          metric: "Pemantauan RTGS",
          title: "Pengamanan Transaksi Keuangan Nasional",
          desc: "Mendukung operasional aman layanan RTGS (Real-Time Gross Settlement), sistem infrastruktur transaksi keuangan nasional yang sangat kritikal.",
        },
        {
          badge: "Rekayasa Keamanan",
          metric: "Lab In-House",
          title: "Pembangunan Lab Penetration Testing Mandiri",
          desc: "Membangun lab penetration testing in-house dari nol yang memungkinkan riset keamanan, verifikasi exploit, dan validasi perangkat secara lebih cepat dan hemat biaya.",
        },
      ],
      skills: [
        {
          category: "Perangkat Keamanan (Security Tools)",
          icon: "wrench",
          items: [
            "Burp Suite",
            "OWASP ZAP",
            "Nmap",
            "SQLMap",
            "DirBuster",
            "SonarQube",
            "HCL AppScan",
            "Trivy",
          ],
        },
        {
          category: "Manajemen Kerentanan",
          icon: "shield",
          items: [
            "CVE Monitoring & Correlation",
            "CVSS-based Risk Scoring & Prioritization",
            "Proof-of-Concept (PoC) Development",
            "Exploit Validation",
            "SLA-based Remediation Tracking",
          ],
        },
        {
          category: "DevSecOps",
          icon: "git-branch",
          items: [
            "GitLab CI/CD Pipeline Configuration",
            "SAST Integration",
            "DAST Integration",
            "SCA Integration",
            "Shift-Left Security Implementation",
          ],
        },
        {
          category: "Sistem Operasi",
          icon: "terminal",
          items: [
            "Kali Linux",
            "Parrot OS",
            "Windows Server",
            "Linux (Administrasi Umum)",
          ],
        },
        {
          category: "Standar & Kerangka Kerja",
          icon: "check-circle",
          items: ["ISO 27001", "ISO 9001", "PCI DSS", "OWASP Top 10"],
        },
        {
          category: "Keahlian Lainnya",
          icon: "layers",
          items: [
            "Computer Programming",
            "Incident Response",
            "Security Reporting & Documentation",
          ],
        },
      ],
      education: [
        {
          degree: "M.M. – Magister Manajemen Sistem Informasi",
          institution: "Universitas Gunadarma",
          period: "2014 – 2017",
          detail: "IPK 3.58 / 4.00",
        },
        {
          degree: "S.Kom. (B.Sc.) – Sistem Informasi",
          institution: "Universitas Gunadarma",
          period: "2009 – 2014",
          detail: "IPK 3.02 / 4.00",
        },
        {
          degree: "Sekolah Menengah Atas (SMA)",
          institution: "SMA Islam Nurul Fikri Boarding School",
          period: "2006 – 2009",
          detail: "Pengalaman Organisasi: OSIS (Student Council)",
        },
      ],
      certifications: [
        {
          title: "Sertifikasi Profesional Keamanan Siber",
          issuer: "Portofolio Kredensial Terverifikasi",
          linkLabel: "Lihat Kredensial (bit.ly/Cert-Fahri)",
          url: "https://bit.ly/Cert-Fahri",
        },
      ],
      additionalInfo: [
        { label: "Bahasa", value: "Indonesia (Aktif / Penutur Asli), Inggris (Profesional)" },
        { label: "Kewarganegaraan", value: "Indonesia" },
        { label: "Domisili", value: "Jakarta, Indonesia" },
      ],
    },
  },
};
