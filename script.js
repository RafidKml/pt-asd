/* ==========================================================================
   KONFIGURASI KONTAK DUMMY PT. ARINA SOLUSI DIGITAL
   --> Edit 1 blok ini saja, seluruh tombol & informasi kontak langsung terupdate.
   ========================================================================== */
const ASD_CONFIG = {
    companyName: "PT. Arina Solusi Digital",
    whatsappNumber: "6281234567890", // Ganti nomor WA asli (format 628xxx tanpa +)
    phoneDisplay: "+62 812-3456-7890 (Dummy)",
    email: "hello@arinasolusidigital.co.id",
    addressFull:
        "Grand Nusa Indah Blok A4 No. 20, Cileungsi, Kab. Bogor, Jawa Barat",
    addressShort: {
        id: "CILEUNGSI, BOGOR — MELAYANI SELURUH INDONESIA",
        en: "CILEUNGSI, BOGOR — SERVING ALL OF INDONESIA",
    },
    defaultWaGreeting: {
        id: "Halo tim PT. Arina Solusi Digital, saya ingin berdiskusi mengenai pembuatan website atau sistem untuk perusahaan saya.",
        en: "Hello PT. Arina Solusi Digital team, I would like to discuss building a website or custom web system for my business.",
    },
};

let currentLang = localStorage.getItem("asd_lang") || "id";
let currentTheme = localStorage.getItem("asd_theme") || "dark";
let scopeBuilderApi = null;
let openModalFn = null;

/* ==========================================================================
   BILINGUAL DICTIONARY (ID & EN)
   ========================================================================== */
const I18N = {
    id: {
        "nav.services": "Layanan",
        "nav.sim": "Simulasi",
        "nav.standards": "Standar",
        "nav.process": "Alur Kerja",
        "nav.builder": "Rancang Proyek",
        "nav.faq": "FAQ",
        "nav.contact": "Identitas & Kontak",
        "nav.cta": "Mulai Diskusi",
        "nav.toggleTheme": "Ganti Tema",
        "nav.drawerCta": "Konsultasi Proyek Sekarang ↗",

        "hero.badge": "TERSEDIA UNTUK PROYEK BARU • CUSTOM ENGINEERING",
        "hero.title": `<span class="mask-line"><span class="mask-text">Kami merancang</span></span>
      <span class="mask-line"><span class="mask-text">website &amp; <em class="serif-accent">sistem web</em></span></span>
      <span class="mask-line"><span class="mask-text">sesuai skala bisnis Anda.</span></span>`,
        "hero.desc":
            "Dari Company Profile yang berwibawa, sistem reservasi otomatis, aplikasi operasional multi-cabang (ERP), hingga migrasi aplikasi desktop lama ke web cloud. Dibangun dari nol—tanpa template massal, responsif di mobile, dan siap bertumbuh.",
        "hero.cta1": "Rancang Proyek dengan AI",
        "hero.cta2": "Coba Simulasi Antarmuka",
        "hero.p1Title": "100% Custom Architecture",
        "hero.p1Desc":
            "Kode bersih & terstruktur sesuai alur kerja internal Anda.",
        "hero.p2Title": "Mobile-First Precision",
        "hero.p2Desc":
            "Nyaman dipakai dari HP owner, tablet kasir, hingga layar kantor.",
        "hero.p3Title": "Full Source Ownership",
        "hero.p3Desc":
            "Serah terima penuh kode, dokumentasi, dan akses server.",
        "hero.schFoot1": "STATUS: SIAP DIKUSTOMISASI",

        "srv.eyebrow": "[ 01 — KAPABILITAS ]",
        "srv.title": `Setiap bisnis punya alur kerja sendiri. <em class="serif-accent">Sistemnya</em> harus mengikuti Anda.`,
        "srv.sub":
            "Klik salah satu kartu layanan di bawah untuk melihat rincian modul, masalah yang diselesaikan, contoh penerapan nyata, hingga estimasi durasi pengembangannya.",

        "sim.eyebrow": "[ 02 — SIMULASI ANTARMUKA ]",
        "sim.title": `Rasakan langsung kualitas <em class="serif-accent">UI &amp; alur sistem</em> yang kami bangun.`,
        "sim.sub":
            "Seluruh angka dan jadwal di bawah adalah <strong>data simulasi interaktif (dummy)</strong> lengkap dengan penjelasan fungsi bisnis di tiap bagiannya, sehingga Anda langsung mendapat gambaran cara kerjanya di perusahaan Anda.",
        "sim.flag": "DATA SIMULASI // CONTOH ANTARMUKA",
        "sim.tab1": "Simulasi ERP Multi-Cabang",
        "sim.tab2": "Simulasi Booking & Jadwal",
        "sim.tab3": "Migrasi Desktop → Web",
        "sim.erpGuideTag": "CARA MEMBACA SIMULASI INI",
        "sim.erpGuide":
            "Ini adalah gambaran <strong>Dashboard Owner &amp; Manajemen</strong>. Coba ubah pilihan cabang pada kotak dropdown di kanan atas: perhatikan bagaimana angka transaksi, okupansi ruang/kapasitas, dan grafik mingguan berubah seketika tanpa menunggu laporan manual.",
        "sim.erpKicker": "CONTOH DASHBOARD OPERASIONAL (DATA DUMMY)",
        "sim.erpHeading": "Ringkasan Operasional Lintas Cabang",
        "sim.kpi1Label": "SIMULASI TRANSAKSI HARIAN",
        "sim.kpi2Label": "UTILISASI RUANG / KAPASITAS",
        "sim.kpi3Label": "REKONSILIASI LAPORAN",
        "sim.chartTitle":
            "Grafik Aktivitas Mingguan (Ganti dropdown cabang di atas untuk melihat transisi data)",
        "sim.bookGuideTag": "CARA MENCOBA SIMULASI BOOKING",
        "sim.bookGuide":
            "Bayangkan ini adalah halaman yang dibuka pelanggan Anda lewat HP (dari Instagram, Google Maps, atau WhatsApp). <strong>Klik salah satu jam yang tersedia</strong>, pilih jenis layanan, lalu tekan tombol konfirmasi untuk melihat alur penguncian jadwal otomatis.",
        "sim.bookKicker": "CONTOH SISTEM RESERVASI ONLINE",
        "sim.bookHeading": "Simulasi Pemilihan Jam & Penguncian Slot",
        "sim.legAvail": "Tersedia",
        "sim.legPick": "Dipilih",
        "sim.legFull": "Penuh",
        "sim.bookStep1": "1. PILIH SLOT JAM SIMULASI",
        "sim.bookStep2": "2. PILIH CONTOH LAYANAN",
        "sim.ticketTitle": "RINGKASAN TIKET SIMULASI",
        "sim.tService": "Layanan",
        "sim.tTime": "Jam Dipilih",
        "sim.tRoom": "Ruang & Petugas",
        "sim.tRoomVal": "Terkunci Otomatis di Sistem",
        "sim.tNotif": "Konfirmasi",
        "sim.tNotifVal": "Otomatis Terhubung ke WhatsApp",
        "sim.bookBtn": "Simulasikan Konfirmasi Booking",
        "sim.legGuideTag": "PENJELASAN MIGRASI SISTEM LAMA",
        "sim.legGuide":
            'Khusus untuk perusahaan yang saat ini sudah memiliki software lama berbasis Desktop (seperti <strong>Delphi, Visual Basic, atau aplikasi lokal kantor</strong>). Klik tombol <strong>"Sebelum"</strong> dan <strong>"Sesudah"</strong> untuk membandingkan kondisi operasional.',
        "sim.legKicker": "PERBANDINGAN ARSITEKTUR SISTEM",
        "sim.legHeading":
            "Transformasi Aplikasi Desktop Lama (Legacy/Delphi) ke Web Cloud",
        "sim.modeBefore": "Sebelum (Desktop Lama)",
        "sim.modeAfter": "Sesudah (Web Modern)",

        "std.eyebrow": "[ 03 — PRINSIP KERJA ]",
        "std.title": `Tanpa janji kosong. Kami menjual <em class="serif-accent">ketepatan teknis</em> dan transparansi penuh.`,
        "std.sub":
            "Sebagai studio teknologi yang bertumbuh, setiap proyek yang masuk mendapat perhatian penuh langsung dari tim engineer—bukan dilempar ke tim junior atau template seadanya.",

        "wf.eyebrow": "[ 04 — ALUR PROYEK ]",
        "wf.title": `Proses terstruktur dari <em class="serif-accent">bedah kebutuhan</em> sampai go-live.`,
        "wf.sub":
            "Klik setiap tahapan di bawah untuk melihat rincian aktivitas dan dokumen output (deliverable) yang akan Anda terima di tiap fase pengerjaan.",

        "ai.eyebrow": "[ 05 — AI ARCHITECT CONFIGURATOR ]",
        "ai.title": `Rancang proyek Anda, biar <em class="serif-accent">AI kami</em> menyusun rekomendasinya.`,
        "ai.sub":
            "Pilih kategori, modul, dan ceritakan singkat kondisi bisnis Anda. AI Solutions Architect kami akan menghasilkan rekomendasi tech stack, strategi arsitektur, roadmap 3 fase, dan draf konsultasi WhatsApp secara dinamis.",
        "ai.step1": "01 // KATEGORI UTAMA",
        "ai.step2": "02 // MODUL PENDUKUNG (PILIH SESUAI KEBUTUHAN)",
        "ai.step3":
            "03 // CERITAKAN SINGKAT BISNIS / KENDALA ANDA (DIPROSES AI)",
        "ai.step4": "04 // NAMA ANDA / PERUSAHAAN (OPSIONAL)",
        "ai.genBtn": "Generate Rekomendasi Arsitektur AI",
        "ai.outHeader": "HASIL ANALISIS ARSITEKTUR",
        "ai.outCat": "KATEGORI PROYEK",
        "ai.outStack": "REKOMENDASI TECH STACK",
        "ai.outWeeks": "ESTIMASI DURASI",
        "ai.outSummary": "ANALISIS & SARAN ARSITEKTUR (AI)",
        "ai.outRoadmap": "ROADMAP PRIORITAS PENGERJAAN",
        "ai.outMods": "MODUL TERPILIH",
        "ai.outBriefLabel": "DRAF PESAN KONSULTASI WHATSAPP:",
        "ai.waBtn": "Kirim Hasil Analisis via WhatsApp",
        "ai.copyBtn": "Salin Draf Brief",
        "ai.notesPh":
            "Contoh: Bisnis layanan 2 cabang di Jakarta Utara dengan 20+ ruangan, saat ini masih pakai software desktop lama dan booking manual lewat WhatsApp.",
        "ai.namePh": "Contoh: Hendra — Manajemen Perusahaan",

        "faq.eyebrow": "[ 06 — PERTANYAAN UMUM / FAQ ]",
        "faq.title": `Jawaban jujur atas hal yang <em class="serif-accent">paling sering</em> ditanyakan klien.`,
        "faq.sub":
            "Transparansi sejak awal membantu Anda mengambil keputusan dengan tenang. Pilih kategori di bawah atau klik pertanyaan untuk membaca detailnya.",

        "cnt.eyebrow": "[ 07 — IDENTITAS RESMI ]",
        "cnt.about":
            "Perusahaan pengembangan teknologi web dan perdagangan digital yang berfokus pada ketepatan arsitektur sistem, kemudahan penggunaan bagi tim operasional, serta kualitas visual yang meyakinkan di setiap perangkat.",
        "cnt.entityLabel": "ENTITAS HUKUM",
        "cnt.entityVal": "Perseroan Terbatas (PT Perorangan)",
        "cnt.fieldLabel": "BIDANG USAHA",
        "cnt.fieldVal":
            "Pengembangan Software, Web Engineering & Perdagangan Umum",
        "cnt.addrLabel": "ALAMAT OPERASIONAL",
        "cnt.areaLabel": "AREA LAYANAN",
        "cnt.areaVal":
            "Jabodetabek (Meeting Langsung) & Seluruh Indonesia (Remote)",
        "cnt.contactEyebrow": "[ KONTAK — EDIT DATA DUMMY DI SCRIPT.JS ]",
        "cnt.contactTitle":
            "Mari jadwalkan presentasi & bedah kebutuhan sistem Anda.",
        "cnt.contactDesc":
            "Kami terbuka untuk sesi konsultasi awal tanpa biaya maupun kunjungan presentasi proposal langsung ke kantor Anda.",
        "cnt.waLabel": "WHATSAPP BISNIS",
        "cnt.emLabel": "EMAIL PERUSAHAAN",
        "cnt.hrLabel": "JAM OPERASIONAL",
        "cnt.hrVal": "Senin – Sabtu, 09.00 – 18.00 WIB",

        "footer.wmHint": "KLIK TULISAN DI ATAS UNTUK MEMICU ANIMASI INTERAKTIF",
        "footer.top": "KEMBALI KE ATAS ↑",

        "modal.target": "COCOK UNTUK",
        "modal.duration": "ESTIMASI DURASI",
        "modal.stack": "REKOMENDASI STACK",
        "modal.problems": "MASALAH YANG DISELESAIKAN",
        "modal.features": "MODUL & FITUR YANG DIDAPAT",
        "modal.scenario": "CONTOH PENERAPAN NYATA",
        "modal.close": "Tutup",
        "modal.useBtn": "Gunakan Layanan Ini di Konfigurator AI",
    },
    en: {
        "nav.services": "Services",
        "nav.sim": "Simulation",
        "nav.standards": "Standards",
        "nav.process": "Workflow",
        "nav.builder": "AI Planner",
        "nav.faq": "FAQ",
        "nav.contact": "Company & Contact",
        "nav.cta": "Start a Project",
        "nav.toggleTheme": "Switch Theme",
        "nav.drawerCta": "Consult Your Project Now ↗",

        "hero.badge": "OPEN FOR NEW PROJECTS • CUSTOM ENGINEERING",
        "hero.title": `<span class="mask-line"><span class="mask-text">We engineer</span></span>
      <span class="mask-line"><span class="mask-text">websites &amp; <em class="serif-accent">web systems</em></span></span>
      <span class="mask-line"><span class="mask-text">built for your scale.</span></span>`,
        "hero.desc":
            "From authoritative corporate websites and automated booking platforms to multi-branch ERP systems and legacy desktop-to-cloud migrations. Built from scratch—no generic templates, mobile-first, and ready to scale.",
        "hero.cta1": "Plan Project with AI",
        "hero.cta2": "Try Live UI Simulation",
        "hero.p1Title": "100% Custom Architecture",
        "hero.p1Desc":
            "Clean, maintainable code structured around your real operations.",
        "hero.p2Title": "Mobile-First Precision",
        "hero.p2Desc":
            "Smooth across owners' smartphones, front-desk tablets, and office monitors.",
        "hero.p3Title": "Full Source Ownership",
        "hero.p3Desc":
            "Complete handover of source code, documentation, and server access.",
        "hero.schFoot1": "STATUS: READY TO CUSTOMIZE",

        "srv.eyebrow": "[ 01 — CAPABILITIES ]",
        "srv.title": `Every business runs differently. Your <em class="serif-accent">system</em> should adapt to you.`,
        "srv.sub":
            "Click any service card below to inspect included modules, business pain points solved, real-world use cases, and estimated timelines.",

        "sim.eyebrow": "[ 02 — INTERACTIVE UI SANDBOX ]",
        "sim.title": `Experience the <em class="serif-accent">interface &amp; flow</em> we engineer firsthand.`,
        "sim.sub":
            "All figures and schedules below are <strong>interactive dummy simulation data</strong> paired with clear business explanations so you immediately understand how each module works.",
        "sim.flag": "SIMULATION DATA // INTERACTIVE UI DEMO",
        "sim.tab1": "Multi-Branch ERP Demo",
        "sim.tab2": "Booking & Schedule Demo",
        "sim.tab3": "Desktop → Web Migration",
        "sim.erpGuideTag": "HOW TO READ THIS DEMO",
        "sim.erpGuide":
            "This previews an <strong>Owner &amp; Management Dashboard</strong>. Switch the branch dropdown on the top right to see how daily transactions, room/capacity utilization, and weekly activity update instantly without waiting for manual branch recaps.",
        "sim.erpKicker": "OPERATIONAL DASHBOARD SAMPLE (DUMMY DATA)",
        "sim.erpHeading": "Cross-Branch Operations Summary",
        "sim.kpi1Label": "SIMULATED DAILY TRANSACTIONS",
        "sim.kpi2Label": "SPACE / CAPACITY UTILIZATION",
        "sim.kpi3Label": "REPORT RECONCILIATION",
        "sim.chartTitle":
            "Weekly Activity Chart (Switch branch dropdown above to animate data)",
        "sim.bookGuideTag": "HOW TO TEST THIS BOOKING DEMO",
        "sim.bookGuide":
            "Imagine a customer opening this link on their smartphone (from Instagram, Google Maps, or WhatsApp). <strong>Click any available time slot</strong>, pick a service, then hit confirm to see how automatic slot locking prevents double-booking.",
        "sim.bookKicker": "ONLINE RESERVATION SYSTEM SAMPLE",
        "sim.bookHeading": "Time Slot Selection & Auto-Locking",
        "sim.legAvail": "Available",
        "sim.legPick": "Selected",
        "sim.legFull": "Full",
        "sim.bookStep1": "1. PICK A SIMULATED TIME SLOT",
        "sim.bookStep2": "2. CHOOSE A SAMPLE SERVICE",
        "sim.ticketTitle": "SIMULATED BOOKING SUMMARY",
        "sim.tService": "Service",
        "sim.tTime": "Selected Time",
        "sim.tRoom": "Room & Staff",
        "sim.tRoomVal": "Auto-Locked in System",
        "sim.tNotif": "Confirmation",
        "sim.tNotifVal": "Auto-Routed to WhatsApp",
        "sim.bookBtn": "Simulate Booking Confirmation",
        "sim.legGuideTag": "LEGACY SYSTEM MODERNIZATION",
        "sim.legGuide":
            'Built for companies currently relying on older Desktop software (such as <strong>Delphi, Visual Basic, or local office apps</strong>). Toggle <strong>"Before"</strong> and <strong>"After"</strong> to compare day-to-day operational impact.',
        "sim.legKicker": "SYSTEM ARCHITECTURE COMPARISON",
        "sim.legHeading": "Legacy Desktop (Delphi) to Cloud Web Transformation",
        "sim.modeBefore": "Before (Legacy Desktop)",
        "sim.modeAfter": "After (Modern Cloud Web)",

        "std.eyebrow": "[ 03 — ENGINEERING PRINCIPLES ]",
        "std.title": `No empty hype. We deliver <em class="serif-accent">engineering precision</em> and full transparency.`,
        "std.sub":
            "As a focused engineering studio, every project gets direct attention from the engineers building your code—never outsourced to generic templates.",

        "wf.eyebrow": "[ 04 — PROJECT WORKFLOW ]",
        "wf.title": `A structured journey from <em class="serif-accent">discovery</em> to production launch.`,
        "wf.sub":
            "Click each stage below to review the concrete deliverables you receive throughout development.",

        "ai.eyebrow": "[ 05 — AI ARCHITECT CONFIGURATOR ]",
        "ai.title": `Define your goals, let <em class="serif-accent">our AI</em> architect the blueprint.`,
        "ai.sub":
            "Pick your project category, select modules, and briefly describe your business. Our AI Solutions Architect dynamically generates your recommended stack, architecture strategy, 3-phase roadmap, and WhatsApp brief.",
        "ai.step1": "01 // PRIMARY CATEGORY",
        "ai.step2": "02 // SUPPORTING MODULES (MULTI-SELECT)",
        "ai.step3": "03 // DESCRIBE YOUR BUSINESS / PAIN POINTS (AI ANALYZED)",
        "ai.step4": "04 // YOUR NAME / COMPANY (OPTIONAL)",
        "ai.genBtn": "Generate AI Architecture Recommendation",
        "ai.outHeader": "ARCHITECTURE ANALYSIS OUTPUT",
        "ai.outCat": "PROJECT CATEGORY",
        "ai.outStack": "RECOMMENDED TECH STACK",
        "ai.outWeeks": "ESTIMATED TIMELINE",
        "ai.outSummary": "AI ARCHITECTURAL STRATEGY",
        "ai.outRoadmap": "PRIORITY EXECUTION ROADMAP",
        "ai.outMods": "SELECTED MODULES",
        "ai.outBriefLabel": "WHATSAPP CONSULTATION DRAFT:",
        "ai.waBtn": "Send Analysis via WhatsApp",
        "ai.copyBtn": "Copy Brief Draft",
        "ai.notesPh":
            "Example: Multi-branch wellness studio with 20+ rooms, currently using a legacy desktop app and manual WhatsApp booking.",
        "ai.namePh": "Example: Alex — Operations Director",

        "faq.eyebrow": "[ 06 — FREQUENTLY ASKED QUESTIONS ]",
        "faq.title": `Direct answers to what business owners <em class="serif-accent">ask most.</em>`,
        "faq.sub":
            "Clarity upfront helps you make confident decisions. Filter by topic or expand any question below.",

        "cnt.eyebrow": "[ 07 — OFFICIAL IDENTITY ]",
        "cnt.about":
            "An officially registered Indonesian software engineering and digital trade company focused on clean system architecture, effortless day-to-day usability, and refined digital presentation.",
        "cnt.entityLabel": "LEGAL ENTITY",
        "cnt.entityVal": "Limited Liability Company (PT Perorangan)",
        "cnt.fieldLabel": "CORE BUSINESS",
        "cnt.fieldVal": "Custom Software, Web Engineering & General Trade",
        "cnt.addrLabel": "OPERATIONAL ADDRESS",
        "cnt.areaLabel": "SERVICE COVERAGE",
        "cnt.areaVal":
            "Greater Jakarta (On-site Meetings) & Nationwide / Global (Remote)",
        "cnt.contactEyebrow": "[ CONTACT — EDIT DUMMY DATA IN SCRIPT.JS ]",
        "cnt.contactTitle":
            "Let's schedule a discovery call or live proposal presentation.",
        "cnt.contactDesc":
            "We welcome complimentary initial consultations as well as on-site proposal walk-throughs at your office.",
        "cnt.waLabel": "BUSINESS WHATSAPP",
        "cnt.emLabel": "OFFICIAL EMAIL",
        "cnt.hrLabel": "OPERATING HOURS",
        "cnt.hrVal": "Monday – Saturday, 09:00 – 18:00 WIB",

        "footer.wmHint":
            "CLICK THE WORDMARK ABOVE TO TRIGGER INTERACTIVE STUDIO FX",
        "footer.top": "BACK TO TOP ↑",

        "modal.target": "BEST FOR",
        "modal.duration": "ESTIMATED TIMELINE",
        "modal.stack": "RECOMMENDED STACK",
        "modal.problems": "PAIN POINTS SOLVED",
        "modal.features": "INCLUDED MODULES & FEATURES",
        "modal.scenario": "REAL-WORLD SCENARIO",
        "modal.close": "Close",
        "modal.useBtn": "Use This Service in AI Planner",
    },
};

/* ==========================================================================
   BILINGUAL DYNAMIC CONTENT DATA
   ========================================================================== */
const SERVICES_DATA = [
    {
        id: "erp",
        cls: "service-featured",
        builderKey: "erp",
        num: { id: "01 / ENTERPRISE SYSTEM", en: "01 / ENTERPRISE SYSTEM" },
        title: {
            id: "Aplikasi Web Custom & ERP Multi-Cabang",
            en: "Custom Web Apps & Multi-Branch ERP",
        },
        short: {
            id: "Satukan operasional kasir (POS), master data, kontrol stok, rekap omzet, hingga manajemen hak akses (Owner, Admin, Kasir, Staff) dalam satu sistem web terpusat.",
            en: "Unify POS billing, master data, inventory control, revenue recaps, and role-based permissions (Owner, Admin, Cashier, Staff) inside one centralized cloud dashboard.",
        },
        tags: {
            id: [
                "Multi-Cabang",
                "Export PDF & Excel",
                "Role Security",
                "Audit Log",
            ],
            en: [
                "Multi-Branch",
                "PDF & Excel Export",
                "Role Security",
                "Audit Log",
            ],
        },
        target: {
            id: "Perusahaan Multi-Cabang, Jasa, Retail & Trading",
            en: "Multi-Branch, Service, Retail & Trading Businesses",
        },
        duration: { id: "5–8 Minggu (Modular)", en: "5–8 Weeks (Modular)" },
        stack: "Next.js + Laravel / Golang + MySQL",
        lead: {
            id: "Sistem manajemen operasional terpusat yang menghubungkan kasir, admin cabang, gudang, hingga laporan owner secara real-time dalam satu aplikasi web yang aman.",
            en: "A centralized operational platform linking front-desk cashiers, branch admins, inventory, and executive reporting in real time.",
        },
        problems: {
            id: [
                "Laporan omzet tiap cabang masih dikirim manual dan rawan salah hitung.",
                "Owner tidak bisa memantau transaksi harian saat berada di luar kantor.",
                "Tidak ada jejak audit jelas siapa yang mengubah transaksi atau stok.",
                "Sulit menggabungkan performa banyak cabang ke satu laporan keuangan.",
            ],
            en: [
                "Branch revenue recaps are sent manually and prone to calculation errors.",
                "Owners cannot track daily operations live while away from the office.",
                "No clear audit log showing who modified transactions or stock levels.",
                "Hard to consolidate multiple branches into a single financial report.",
            ],
        },
        features: {
            id: [
                "Dashboard terpusat dengan filter per cabang atau gabungan semua lokasi.",
                "Modul Kasir (POS), Master Data, Inventory, dan Pengeluaran Operasional.",
                "Hak akses bertingkat (Owner, Manajer, Admin, Kasir).",
                "Rekap laporan otomatis siap ekspor ke PDF maupun Excel.",
                "Audit Trail untuk meminimalkan kebocoran dan kesalahan input.",
            ],
            en: [
                "Centralized dashboard with per-branch or consolidated views.",
                "POS Billing, Master Data, Inventory, and Expense Tracking modules.",
                "Granular Role-Based Access Control (Owner, Manager, Admin, Staff).",
                "Automated financial reports exportable to PDF & Excel.",
                "Activity Audit Trail to prevent discrepancies and leakage.",
            ],
        },
        scenario: {
            id: "Contoh nyata: Bisnis dengan 2+ cabang mencatat transaksi kasir di web. Setiap transaksi langsung memperbarui laporan omzet harian yang bisa dipantau owner secara live dari HP.",
            en: "Example: A 2+ branch business logs cashier entries on the web app. Every transaction immediately updates live daily revenue and branch performance viewable from the owner's phone.",
        },
    },
    {
        id: "legacy",
        cls: "",
        builderKey: "legacy",
        num: { id: "02 / MODERNISASI", en: "02 / MODERNIZATION" },
        title: {
            id: "Migrasi Sistem Legacy (Desktop / Delphi) ke Web",
            en: "Legacy Desktop (Delphi) to Cloud Web Migration",
        },
        short: {
            id: "Ubah aplikasi desktop lama yang terikat di satu komputer kantor menjadi aplikasi web cloud modern secara modular tanpa menghentikan operasional.",
            en: "Transform aging desktop software tied to a single office PC into a modern cloud web app—migrated modularly with zero operational downtime.",
        },
        tags: {
            id: ["Zero Data Loss", "Konversi Modular", "Akses Cloud 24/7"],
            en: ["Zero Data Loss", "Modular Cutover", "24/7 Cloud Access"],
        },
        target: {
            id: "Bisnis dengan Software Lokal (Delphi / VB / Excel)",
            en: "Businesses on Local Desktop Software (Delphi / VB)",
        },
        duration: { id: "4–8 Minggu (Bertahap)", en: "4–8 Weeks (Phased)" },
        stack: "Next.js + Laravel API + DB Migration",
        lead: {
            id: "Transformasi aplikasi desktop lama menjadi aplikasi web cloud modern yang dapat diakses aman dari browser HP maupun laptop lintas cabang.",
            en: "Modernize legacy office desktop applications into fast, secure cloud web apps accessible from any browser across all branches.",
        },
        problems: {
            id: [
                "Aplikasi lama hanya berjalan di 1 komputer tertentu dan tidak sinkron antar cabang.",
                "Risiko kehilangan data tinggi jika harddisk komputer kantor rusak.",
                "Tidak bisa disambungkan dengan booking online maupun WhatsApp.",
                "Sulit dirawat atau ditambah fitur baru.",
            ],
            en: [
                "Locked to a single office PC with no cross-branch synchronization.",
                "High risk of permanent data loss if the local office computer fails.",
                "Cannot integrate with online customer booking or WhatsApp.",
                "Difficult and costly to maintain or extend with new features.",
            ],
        },
        features: {
            id: [
                "Pemetaan database lama agar data historis penting tetap aman.",
                "Konversi bertahap: Autentikasi → Master Data → Transaksi & Laporan.",
                "UI web modern yang akrab dengan alur kerja tim Anda.",
                "Akses aman 24/7 via HTTPS + Backup cloud otomatis.",
            ],
            en: [
                "Careful legacy schema mapping to preserve historical business records.",
                "Phased modular build: Auth → Master Data → Transactions & Reports.",
                "Modern web UI designed to match your staff's familiar workflow.",
                "24/7 encrypted HTTPS access with scheduled cloud backups.",
            ],
        },
        scenario: {
            id: "Contoh nyata: Operasional bisnis yang sebelumnya bergantung pada aplikasi Delphi di meja kasir dimigrasi bertahap ke Web App sementara sistem lama tetap berjalan aman selama transisi.",
            en: "Example: Operations running on an older Delphi desktop app are migrated module-by-module to Next.js + Laravel while the legacy system stays online during staff onboarding.",
        },
    },
    {
        id: "booking",
        cls: "",
        builderKey: "booking",
        num: { id: "03 / RESERVASI", en: "03 / RESERVATIONS" },
        title: {
            id: "Sistem Booking, Jadwal & Manajemen Antrean",
            en: "Online Booking, Scheduling & Queue System",
        },
        short: {
            id: "Dirancang untuk bisnis layanan terjadwal (klinik, sport massage, studio, bengkel). Pelanggan pilih cabang, jam, dan staf langsung dari HP tanpa bentrok.",
            en: "Built for appointment-based businesses (clinics, sport massage, studios, workshops). Customers pick branch, time, and staff from mobile with zero double-booking.",
        },
        tags: {
            id: ["Anti-Double Booking", "Pilih Cabang & Staf", "Notifikasi WA"],
            en: ["Anti-Double Booking", "Branch & Staff Pick", "WA Alerts"],
        },
        target: {
            id: "Sport Massage, Klinik, Salon, Studio & Bengkel",
            en: "Sport Massage, Clinics, Salons, Studios & Auto Shops",
        },
        duration: { id: "3–5 Minggu", en: "3–5 Weeks" },
        stack: "Next.js + Laravel API + MySQL + WA",
        lead: {
            id: "Platform reservasi online yang memudahkan pelanggan memesan jadwal langsung dari HP sekaligus menertibkan alokasi ruangan dan staf di sisi admin.",
            en: "An online booking engine that lets customers reserve slots from their phone while keeping room and staff allocation perfectly synced.",
        },
        problems: {
            id: [
                "Admin kewalahan membalas chat WhatsApp berulang menanyakan jam kosong.",
                "Sering terjadi jadwal bentrok (double booking) di akhir pekan.",
                "Sulit mengatur request pelanggan untuk staf/terapis favorit.",
                "Tidak ada pengingat otomatis bagi pelanggan sebelum jam kedatangan.",
            ],
            en: [
                "Front-desk staff overwhelmed answering repetitive availability chats.",
                "Frequent double-booking conflicts during peak hours and weekends.",
                "Hard to coordinate customer requests for specific therapists or staff.",
                "Higher no-show rates without automated reminders.",
            ],
        },
        features: {
            id: [
                "Cek ketersediaan cabang, ruangan, dan jam real-time 24 jam.",
                "Penguncian slot otomatis sinkron dengan tamu walk-in di kasir.",
                "Opsi pilih layanan, durasi, cabang, dan staf/terapis.",
                "Notifikasi konfirmasi booking otomatis terhubung ke WhatsApp.",
            ],
            en: [
                "24/7 real-time branch, room, and time-slot availability check.",
                "Automatic slot locking synced with walk-in front-desk entries.",
                "Service, duration, branch, and preferred staff selection.",
                "Automated WhatsApp booking confirmation & reminders.",
            ],
        },
        scenario: {
            id: "Contoh nyata: Pelanggan klik link dari Instagram/Google Maps, pilih cabang & jam 13:00. Slot otomatis terkunci di sistem admin tanpa perlu chat manual bolak-balik.",
            en: "Example: Customers tap your Instagram or Google Maps link, pick a branch and 13:00 slot. The slot locks immediately at the front desk with zero back-and-forth messaging.",
        },
    },
    {
        id: "compro",
        cls: "",
        builderKey: "compro",
        num: { id: "04 / KORPORAT", en: "04 / CORPORATE" },
        title: {
            id: "Company Profile & Landing Page Berkelas",
            en: "High-Trust Corporate & Landing Websites",
        },
        short: {
            id: "Bangun kepercayaan instan di hadapan calon klien dan mitra bisnis. Tampilan editorial modern, loading super cepat, SEO bersih, dan rapi di layar HP.",
            en: "Establish instant credibility with corporate clients and partners. Editorial design, blazing-fast loads, clean technical SEO, and mobile perfection.",
        },
        tags: {
            id: ["SEO-Ready", "Desain Eksklusif", "Performa Tinggi"],
            en: ["SEO-Ready", "Bespoke Design", "High Speed"],
        },
        target: {
            id: "PT, CV, Brand Jasa, Klinik & Perusahaan B2B",
            en: "Enterprises, Agencies, Clinics & B2B Brands",
        },
        duration: { id: "2–3 Minggu", en: "2–3 Weeks" },
        stack: "Next.js / Static Edge Web + Technical SEO",
        lead: {
            id: "Website resmi perusahaan yang dirancang eksklusif untuk memperkuat wibawa brand, memudahkan pencarian di Google, dan mengonversi pengunjung menjadi prospek.",
            en: "An official company website engineered to elevate brand authority, rank cleanly on Google, and turn visitors into qualified inquiries.",
        },
        problems: {
            id: [
                "Calon klien ragu karena perusahaan hanya mengandalkan media sosial / Linktree.",
                "Informasi layanan dan lokasi cabang sulit ditemukan di Google.",
                "Website lama lambat dibuka dan berantakan di smartphone.",
            ],
            en: [
                "Prospects hesitate when a business only relies on social links or Linktree.",
                "Services and branch locations fail to appear cleanly on Google Search.",
                "Outdated websites feel sluggish and broken on mobile screens.",
            ],
        },
        features: {
            id: [
                "Desain kustom non-template selaras identitas visual brand Anda.",
                "Struktur SEO On-Page, performa cepat, dan responsif penuh di mobile.",
                "Katalog layanan interaktif, FAQ, Google Maps, dan tombol WA terarah.",
                "Dukungan multi-bahasa (ID/EN) dan tema terang/gelap bila dibutuhkan.",
            ],
            en: [
                "Bespoke non-template visual system aligned with your brand identity.",
                "On-page technical SEO, fast load scores, and full mobile responsiveness.",
                "Interactive service catalog, FAQ, Google Maps, and guided WA CTAs.",
                "Optional bilingual (ID/EN) and dark/light theme support.",
            ],
        },
        scenario: {
            id: "Contoh nyata: Perusahaan jasa yang sebelumnya hanya memakai link bio kini memiliki website resmi berdomain sendiri sehingga posisi tawar saat mengajukan proposal bisnis meningkat tajam.",
            en: "Example: A growing service company upgrades from a link-in-bio to an official custom domain website, immediately strengthening trust during B2B proposal pitches.",
        },
    },
    {
        id: "commerce",
        cls: "",
        builderKey: "erp",
        num: { id: "05 / COMMERCE", en: "05 / COMMERCE" },
        title: {
            id: "Katalog Digital, E-Commerce & Portal B2B",
            en: "Digital Catalog, E-Commerce & B2B Portal",
        },
        short: {
            id: "Website pemesanan produk dengan harga bertingkat (retail/grosir), invoice otomatis, pelacakan order, dan integrasi payment gateway (QRIS, VA, E-Wallet).",
            en: "Product ordering platforms featuring tiered retail/wholesale pricing, automated invoicing, order tracking, and QRIS/VA payment gateway integration.",
        },
        tags: {
            id: ["Payment Gateway", "Invoice Otomatis", "Katalog Dinamis"],
            en: ["Payment Gateway", "Auto Invoice", "Dynamic Catalog"],
        },
        target: {
            id: "Distributor, Supplier B2B, Brand Retail & Grosir",
            en: "Distributors, B2B Suppliers & Retail Brands",
        },
        duration: { id: "4–6 Minggu", en: "4–6 Weeks" },
        stack: "Next.js + Laravel / Golang + Payment Gateway",
        lead: {
            id: "Platform pemesanan produk dan pengadaan barang berbasis web dengan katalog dinamis, harga khusus mitra, serta penerbitan invoice otomatis.",
            en: "A web-based ordering and procurement portal with live product catalogs, tiered partner pricing, and automated PDF invoicing.",
        },
        problems: {
            id: [
                "Daftar harga masih berupa file PDF statis yang cepat kedaluwarsa.",
                "Rekap order manual via chat rawan salah jumlah dan salah harga.",
                "Pengecekan bukti transfer manual menyita waktu tim keuangan.",
            ],
            en: [
                "Price lists trapped in static PDFs that quickly go out of date.",
                "Manual chat order recaps cause quantity and pricing mistakes.",
                "Manual bank transfer verification wastes finance team hours.",
            ],
        },
        features: {
            id: [
                "Katalog produk dinamis dengan varian, stok, dan harga retail/grosir.",
                "Checkout mobile-friendly dengan QRIS, Virtual Account, & E-Wallet.",
                "Invoice PDF otomatis dan pelacakan status pengiriman real-time.",
                "Dashboard admin untuk kelola pesanan dan laporan penjualan.",
            ],
            en: [
                "Dynamic catalog with variants, stock sync, and tiered pricing.",
                "Mobile-ready checkout supporting QRIS, Virtual Account & E-Wallets.",
                "Automated PDF invoices and real-time order status tracking.",
                "Admin dashboard for order fulfillment and sales analytics.",
            ],
        },
        scenario: {
            id: "Contoh nyata: Supplier B2B menyediakan portal katalog online tempat klien login, memesan barang sesuai harga kontrak, dan langsung menerima PO & Invoice otomatis.",
            en: "Example: A B2B distributor launches a partner portal where clients log in, order at contracted pricing, and receive instant automated POs and invoices.",
        },
    },
    {
        id: "integration",
        cls: "service-wide",
        builderKey: "erp",
        num: { id: "06 / INTEGRASI & PARTNER IT", en: "06 / API & IT PARTNER" },
        title: {
            id: "Integrasi API, Otomatisasi Laporan & Maintenance Berkelanjutan",
            en: "API Integrations, Workflow Automation & Ongoing Support",
        },
        short: {
            id: "Butuh menyambungkan sistem ke WhatsApp Gateway, Google Maps, mesin absensi, atau perawatan server berkala? Klik untuk melihat cakupan dukungan teknis kami.",
            en: "Need to connect your systems to WhatsApp Gateway, Google Maps, payment APIs, or ongoing server maintenance? Click to inspect our long-term technical support.",
        },
        tags: {
            id: ["REST API", "WhatsApp Gateway", "Server Ops"],
            en: ["REST API", "WhatsApp Gateway", "Server Ops"],
        },
        target: {
            id: "Perusahaan yang Butuh Partner Teknis Jangka Panjang",
            en: "Companies Seeking a Dedicated Long-Term Tech Partner",
        },
        duration: {
            id: "Fleksibel (Per Proyek / Bulanan)",
            en: "Flexible (Project / Retainer)",
        },
        stack: "REST API · Webhooks · Cloud Ops · Security",
        lead: {
            id: "Layanan teknis untuk menyambungkan aplikasi yang sudah berjalan, mengotomatisasi pelaporan rutin, dan menjaga keamanan serta kecepatan server Anda.",
            en: "Technical engineering services to bridge separate apps, automate repetitive reporting, and keep your production infrastructure fast and secure.",
        },
        problems: {
            id: [
                "Data antar-aplikasi terpisah sehingga staf harus input ulang dua kali.",
                "Website existing lambat, sering down, atau belum memiliki backup rutin.",
                "Belum ada tim IT internal khusus untuk menangani perawatan sistem.",
            ],
            en: [
                "Disconnected tools forcing staff to re-enter the same data twice.",
                "Existing websites feel slow, go down, or lack automated backups.",
                "No dedicated in-house IT engineer to handle system upkeep.",
            ],
        },
        features: {
            id: [
                "Integrasi REST API & Webhook (WhatsApp, Maps, Payment, Akuntansi).",
                "Audit kecepatan, optimasi database, dan penguatan keamanan SSL.",
                "Monitoring uptime server dan jadwal backup cloud otomatis.",
                "Dukungan perbaikan cepat (SLA) saat terjadi kendala operasional.",
            ],
            en: [
                "REST API & Webhook bridges (WhatsApp, Maps, Payments, Accounting).",
                "Speed audits, database query tuning, and SSL security hardening.",
                "Server uptime monitoring and scheduled cloud snapshots.",
                "Priority bug resolution and technical support SLA.",
            ],
        },
        scenario: {
            id: "Contoh nyata: Setiap transaksi baru dari website otomatis mengirim ringkasan ke WhatsApp manajemen dan memperbarui rekap laporan bulanan tanpa pekerjaan manual.",
            en: "Example: Every new web order automatically dispatches a summary to management's WhatsApp and updates monthly reporting sheets with zero manual copy-pasting.",
        },
    },
];

const STANDARDS_DATA = {
    id: [
        {
            num: "01",
            title: "Diskusi Langsung Bersama Engineer",
            desc: "Tanpa perantara sales yang bikin miskomunikasi. Anda berbicara langsung dengan arsitek sistem dan developer yang membangun website Anda dari hari pertama.",
        },
        {
            num: "02",
            title: "Kepemilikan Penuh Source Code",
            desc: "Setelah serah terima proyek, seluruh kode sumber, struktur database, domain, dan akses server sepenuhnya menjadi aset milik perusahaan Anda tanpa ketergantungan vendor.",
        },
        {
            num: "03",
            title: "Keamanan Data & Kerahasiaan (NDA)",
            desc: "Data operasional bisnis Anda dilindungi komitmen kerahasiaan, proteksi autentikasi modern, enkripsi HTTPS, serta jadwal backup database otomatis.",
        },
        {
            num: "04",
            title: "Pengembangan Modular & Terukur",
            desc: "Anda bisa mulai dari modul paling mendesak dulu—misalnya Company Profile atau Master Data—lalu ekspansi ke transaksi dan multi-cabang tanpa bongkar ulang sistem.",
        },
    ],
    en: [
        {
            num: "01",
            title: "Direct Access to Engineers",
            desc: "No middlemen creating technical misunderstandings. You collaborate directly with the architects and developers writing your code from day one.",
        },
        {
            num: "02",
            title: "100% Source Code Ownership",
            desc: "Upon handover, the entire codebase, database schema, domain, and cloud access belong strictly to your company—zero vendor lock-in.",
        },
        {
            num: "03",
            title: "Data Security & Confidentiality (NDA)",
            desc: "Your operational records are protected by strict confidentiality, modern authentication, HTTPS encryption, and scheduled database snapshots.",
        },
        {
            num: "04",
            title: "Modular & Scalable Growth",
            desc: "Start with your highest-priority module—like a Corporate Site or Master Data—then expand into full transactions and multi-branch control without rebuilding.",
        },
    ],
};

const WORKFLOW_DATA = {
    id: [
        {
            label: "Audit & Discovery",
            code: "FASE 01 // AUDIT & DISCOVERY",
            title: "Bedah Alur Bisnis & Pemetaan Sistem",
            desc: "Kami mempelajari alur kerja tim Anda, kendala operasional, serta struktur data lama (termasuk jika migrasi dari aplikasi desktop).",
            items: [
                "Dokumen Ruang Lingkup (Scope)",
                "Pemetaan Role & Alur Pengguna",
                "Estimasi Jadwal & Biaya Transparan",
            ],
        },
        {
            label: "UI/UX & Skema",
            code: "FASE 02 // UI/UX & SKEMA DATABASE",
            title: "Desain Antarmuka & Arsitektur Data",
            desc: "Sebelum coding dimulai, kami menyusun desain tampilan responsif dan rancangan skema database agar sistem tetap kencang saat data membesar.",
            items: [
                "Desain UI Desktop & Mobile",
                "Rancangan ERD Database & API",
                "Persetujuan Desain Bersama Klien",
            ],
        },
        {
            label: "Modular Coding",
            code: "FASE 03 // MODULAR CODING",
            title: "Pengembangan Bertahap (Sprint Mingguan)",
            desc: "Sistem dibangun secara modular mulai dari Autentikasi, Master Data, hingga modul Transaksi. Anda mendapat link preview untuk memantau progres tiap pekan.",
            items: [
                "Kode Bersih (Next.js / Laravel / Golang)",
                "Demo Progres Berkala",
                "Keamanan API & Role Access",
            ],
        },
        {
            label: "QA & UAT",
            code: "FASE 04 // QA & UAT TESTING",
            title: "Pengujian Menyeluruh & Simulasi Staf",
            desc: "Setiap fitur diuji di berbagai ukuran layar (HP & desktop), validasi input, kecepatan muat halaman, hingga uji coba langsung oleh staf operasional Anda.",
            items: [
                "Cross-Device & Mobile Testing",
                "Perbaikan Bug & Optimasi Speed",
                "User Acceptance Testing (UAT)",
            ],
        },
        {
            label: "Go-Live & Support",
            code: "FASE 05 // GO-LIVE & SUPPORT",
            title: "Peluncuran, Pelatihan & Serah Terima",
            desc: "Aplikasi diluncurkan ke domain resmi dengan SSL (HTTPS), disertai pelatihan singkat untuk admin/staf serta dukungan teknis pasca-rilis.",
            items: [
                "Deployment Server & Domain",
                "Sesi Pelatihan Admin/Staf",
                "Serah Terima Source Code & Garansi",
            ],
        },
    ],
    en: [
        {
            label: "Discovery",
            code: "PHASE 01 // AUDIT & DISCOVERY",
            title: "Business Flow Audit & System Mapping",
            desc: "We study your team's daily workflow, operational bottlenecks, and existing data schemas (including legacy desktop databases).",
            items: [
                "Written Project Scope Document",
                "User Roles & Journey Map",
                "Transparent Timeline & Costing",
            ],
        },
        {
            label: "UI/UX & Schema",
            code: "PHASE 02 // UI/UX & ARCHITECTURE",
            title: "Interface Design & Database Blueprint",
            desc: "Before coding starts, we craft mobile-first layouts and normalized database schemas so the app stays fast as volume scales.",
            items: [
                "Desktop & Mobile UI Prototypes",
                "Database ERD & API Specification",
                "Client Design Sign-Off",
            ],
        },
        {
            label: "Modular Build",
            code: "PHASE 03 // MODULAR ENGINEERING",
            title: "Iterative Weekly Sprint Development",
            desc: "We ship modularly—starting with Auth, Master Data, and core Transactions—giving you a live staging link every week.",
            items: [
                "Clean Code (Next.js / Laravel / Go)",
                "Weekly Staging Demos",
                "API Security & Access Control",
            ],
        },
        {
            label: "QA & UAT",
            code: "PHASE 04 // QA & UAT TESTING",
            title: "Rigorous QA & Staff Trial Runs",
            desc: "Every module is stress-tested across mobile & desktop screens, input validation, and real user-acceptance testing with your staff.",
            items: [
                "Cross-Device Responsiveness QA",
                "Bug Fixes & Speed Tuning",
                "User Acceptance Testing (UAT)",
            ],
        },
        {
            label: "Go-Live",
            code: "PHASE 05 // LAUNCH & SUPPORT",
            title: "Production Deployment & Handover",
            desc: "Your system launches on your official domain with SSL, paired with staff training and post-launch technical warranty.",
            items: [
                "Cloud Server & Domain Setup",
                "Admin & Staff Onboarding",
                "Full Source Handover & Warranty",
            ],
        },
    ],
};

const FAQ_DATA = {
    id: {
        filters: [
            { cat: "all", label: "Semua" },
            { cat: "layanan", label: "Layanan & Biaya" },
            { cat: "teknis", label: "Proses & Teknis" },
            { cat: "migrasi", label: "Migrasi Sistem" },
            { cat: "garansi", label: "Kepemilikan & Garansi" },
        ],
        items: [
            {
                cat: "layanan",
                q: "Apakah PT. Arina Solusi Digital bisa membuat website di luar contoh di halaman ini?",
                a: "Bisa sepenuhnya. Karena kami mengerjakan <strong>custom software engineering</strong> dari nol (bukan template kaku), kami dapat membangun portal perusahaan, sistem HR/absensi, logistik, manajemen klinik/wellness, kasir multi-cabang, katalog B2B, hingga aplikasi web khusus sesuai SOP perusahaan Anda.",
            },
            {
                cat: "layanan",
                q: "Bagaimana sistem penentuan biaya dan pembayaran proyek?",
                a: "Biaya dihitung transparan berdasarkan <strong>ruang lingkup fitur (scope)</strong> dan kompleksitas integrasi. Setelah konsultasi awal (gratis), kami mengirimkan proposal tertulis berisi rincian modul, jadwal, dan total investasi dengan pembayaran bertahap sesuai progres (termin/milestone).",
            },
            {
                cat: "migrasi",
                q: "Perusahaan kami masih memakai software desktop lama (misal Delphi / Excel). Bisa dimigrasi tanpa menghentikan operasional?",
                a: "Ya, itu salah satu fokus kami. Migrasi dilakukan secara <strong>modular dan paralel</strong>: memetakan database lama, memindahkan Master Data, membangun modul Transaksi, lalu mengujinya bersama staf Anda sementara sistem lama tetap berjalan sampai tim 100% siap berpindah.",
            },
            {
                cat: "teknis",
                q: "Apakah website dan dashboard-nya pasti rapi jika dibuka lewat HP (Mobile)?",
                a: "Wajib. Seluruh proyek dibangun dengan pendekatan <strong>Mobile-First Responsive Design</strong> sehingga nyaman digunakan baik oleh pelanggan di smartphone maupun owner yang memantau cabang dari HP.",
            },
            {
                cat: "teknis",
                q: "Berapa lama waktu pengerjaan dari awal sampai Go-Live?",
                a: "<strong>Company Profile &amp; Landing Page</strong> berkisar <strong>2–3 minggu</strong>. Untuk <strong>Sistem Booking / Web App Custom / Migrasi ERP</strong> umumnya <strong>4–8 minggu</strong> tergantung jumlah modul. Setiap pekan Anda mendapat link preview untuk memantau progres nyata.",
            },
            {
                cat: "teknis",
                q: "Apakah Company Profile harus pakai backend/server mahal?",
                a: "Tidak selalu. Company Profile informatif paling optimal menggunakan arsitektur frontend modern yang super cepat, aman, dan hemat biaya server. Backend &amp; database baru kami rekomendasikan jika butuh CMS mandiri, login, booking, atau pencatatan transaksi.",
            },
            {
                cat: "garansi",
                q: "Setelah selesai, apakah source code dan domain menjadi milik kami sepenuhnya?",
                a: "<strong>100% milik perusahaan Anda.</strong> Setelah serah terima, seluruh repository source code, akses domain, cloud server, dan dokumentasi diserahkan sepenuhnya tanpa biaya sewa kode tersembunyi.",
            },
            {
                cat: "garansi",
                q: "Bagaimana dengan garansi bug, pelatihan tim, dan pengembangan lanjutan?",
                a: "Setiap proyek mencakup <strong>pelatihan admin/staf</strong> serta <strong>garansi perbaikan bug gratis</strong> pasca-peluncuran. Struktur kode modular memudahkan penambahan cabang atau fitur baru di masa depan tanpa bongkar ulang sistem.",
            },
        ],
    },
    en: {
        filters: [
            { cat: "all", label: "All" },
            { cat: "layanan", label: "Services & Pricing" },
            { cat: "teknis", label: "Process & Tech" },
            { cat: "migrasi", label: "System Migration" },
            { cat: "garansi", label: "Ownership & Warranty" },
        ],
        items: [
            {
                cat: "layanan",
                q: "Can PT. Arina Solusi Digital build web systems outside the examples shown here?",
                a: "Absolutely. Because we deliver <strong>custom software engineering</strong> from scratch, we build tailored portals, HR/attendance apps, logistics platforms, wellness/clinic booking, multi-branch POS, B2B catalogs, or any specialized web workflow your business needs.",
            },
            {
                cat: "layanan",
                q: "How are project pricing and payment schedules structured?",
                a: "Pricing is transparently calculated based on <strong>agreed feature scope</strong> and integration depth. After a free discovery session, you receive a written proposal detailing modules, timeline, and milestone-based payments.",
            },
            {
                cat: "migrasi",
                q: "We currently run legacy desktop software (e.g., Delphi / Excel). Can we migrate without halting operations?",
                a: "Yes—this is a core specialty. We migrate <strong>modularly and in parallel</strong>: mapping your legacy schema, moving Master Data first, building Transactions, and testing with your staff while your existing software stays live until full cutover.",
            },
            {
                cat: "teknis",
                q: "Will both the public website and admin dashboards work smoothly on mobile?",
                a: "Always. Every project follows a <strong>Mobile-First Responsive</strong> standard so customers booking on smartphones and owners monitoring branch performance on the go get a seamless experience.",
            },
            {
                cat: "teknis",
                q: "How long does development take from kickoff to Go-Live?",
                a: "<strong>Corporate Websites &amp; Landing Pages</strong> typically take <strong>2–3 weeks</strong>. <strong>Booking Systems, Custom ERPs, or Legacy Migrations</strong> take <strong>4–8 weeks</strong> depending on module count, with weekly staging demos.",
            },
            {
                cat: "teknis",
                q: "Does a Company Profile require an expensive backend server?",
                a: "Not necessarily. High-speed static/edge frontend architecture is faster, more secure, and far more cost-effective for corporate sites. A dedicated backend/database is only added when you need CMS editing, logins, bookings, or transactions.",
            },
            {
                cat: "garansi",
                q: "Do we own the full source code and domain after completion?",
                a: "<strong>100% yours.</strong> Upon final handover, all source code repositories, domain control, server access, and technical documentation belong completely to your organization with zero vendor lock-in.",
            },
            {
                cat: "garansi",
                q: "What about post-launch bug warranty, team training, and future upgrades?",
                a: "Every engagement includes <strong>admin/staff onboarding</strong> and a <strong>complimentary post-launch bug warranty</strong>. Because the architecture is modular, adding branches or new features later never requires starting over.",
            },
        ],
    },
};

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    applyTheme(currentTheme, false);
    initPreloader();
    initAmbientFieldCanvas();
    initCustomCursor();
    initScrollChoreography();
    initKineticMarquee();
    initMobileDrawer();
    initThemeAndLangControls();
    initServiceModal();
    initSandboxTabs();
    initKineticFooterWordmark();

    // Render language-dependent sections
    applyLanguage(currentLang, false);
    initScrollReveal();
});

/* 1. Theme & Language Switchers */
function initThemeAndLangControls() {
    const themeBtn = document.getElementById("themeToggle");
    const mobThemeBtn = document.getElementById("mobileThemeToggle");

    const toggleTheme = () => {
        const next = currentTheme === "dark" ? "light" : "dark";
        applyTheme(next, true);
    };

    if (themeBtn) themeBtn.addEventListener("click", toggleTheme);
    if (mobThemeBtn) mobThemeBtn.addEventListener("click", toggleTheme);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const lang = btn.getAttribute("data-lang");
            if (lang && lang !== currentLang) applyLanguage(lang, true);
        });
    });
}

function applyTheme(theme, save = true) {
    currentTheme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    if (save) localStorage.setItem("asd_theme", theme);
}

function applyLanguage(lang, save = true) {
    currentLang = lang;
    document.documentElement.lang = lang;
    if (save) localStorage.setItem("asd_lang", lang);

    document.querySelectorAll(".lang-btn").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-lang") === lang);
    });

    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
        const key = el.getAttribute("data-i18n-html");
        if (dict[key]) el.innerHTML = dict[key];
    });

    const notesInput = document.getElementById("clientNotesInput");
    const nameInput = document.getElementById("clientNameInput");
    if (notesInput) notesInput.placeholder = dict["ai.notesPh"];
    if (nameInput) nameInput.placeholder = dict["ai.namePh"];

    initConfigBindings();
    renderServicesGrid();
    renderSandboxContent();
    renderStandards();
    renderWorkflow();
    scopeBuilderApi = initScopeBuilder();
    renderFaq();
    initTiltAndMagnetic();
}

/* 2. Bind Kontak Dummy & Tahun */
function initConfigBindings() {
    const yearEl = document.getElementById("yearNow");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    const greeting = ASD_CONFIG.defaultWaGreeting[currentLang];
    const waUrl = `https://wa.me/${ASD_CONFIG.whatsappNumber}?text=${encodeURIComponent(greeting)}`;

    document.querySelectorAll("[data-bind]").forEach((el) => {
        const key = el.getAttribute("data-bind");
        if (key === "phoneDisplay") el.textContent = ASD_CONFIG.phoneDisplay;
        if (key === "emailDisplay") el.textContent = ASD_CONFIG.email;
        if (key === "addressFull") el.textContent = ASD_CONFIG.addressFull;
        if (key === "addressShort")
            el.textContent = ASD_CONFIG.addressShort[currentLang];
    });

    document.querySelectorAll("[data-bind-href]").forEach((el) => {
        const key = el.getAttribute("data-bind-href");
        if (key === "waLink") el.setAttribute("href", waUrl);
        if (key === "emailLink")
            el.setAttribute("href", `mailto:${ASD_CONFIG.email}`);
    });
}

/* 3. Snappy Studio Preloader Curtain */
function initPreloader() {
    const preloader = document.getElementById("preloader");
    const countEl = document.getElementById("preloaderCount");
    const barEl = document.getElementById("preloaderBar");
    if (!preloader) {
        document.body.classList.add("hero-ready");
        return;
    }

    let progress = 0;
    const tick = () => {
        progress += Math.floor(Math.random() * 14) + 12;
        if (progress >= 100) {
            if (countEl) countEl.textContent = "100";
            if (barEl) barEl.style.width = "100%";
            setTimeout(() => {
                preloader.classList.add("done");
                document.body.classList.add("hero-ready");
            }, 150);
            return;
        }
        if (countEl) countEl.textContent = String(progress).padStart(2, "0");
        if (barEl) barEl.style.width = `${progress}%`;
        requestAnimationFrame(() => setTimeout(tick, 34));
    };
    tick();
}

/* 4. Full-Page Continuous Animated Canvas (Theme-Aware!) */
function initAmbientFieldCanvas() {
    const canvas = document.getElementById("ambientCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let w = 0,
        h = 0,
        time = 0,
        scrollY = 0,
        smoothScroll = 0;
    const pointer = { x: -999, y: -999, tx: -999, ty: -999 };
    const isMobile = window.innerWidth < 768;

    function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = window.innerWidth;
        h = window.innerHeight;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    window.addEventListener("resize", resize);
    window.addEventListener(
        "scroll",
        () => {
            scrollY = window.scrollY;
        },
        { passive: true },
    );

    if (!isMobile) {
        window.addEventListener(
            "mousemove",
            (e) => {
                pointer.tx = e.clientX;
                pointer.ty = e.clientY;
            },
            { passive: true },
        );
    }

    const markers = Array.from({ length: isMobile ? 10 : 18 }, () => ({
        x: Math.random(),
        y: Math.random(),
        speed: 0.00012 + Math.random() * 0.00022,
        phase: Math.random() * Math.PI * 2,
    }));

    function render() {
        time += 0.0085;
        smoothScroll += (scrollY - smoothScroll) * 0.08;
        pointer.x += (pointer.tx - pointer.x) * 0.08;
        pointer.y += (pointer.ty - pointer.y) * 0.08;

        const isLight = currentTheme === "light";
        const baseRgb = isLight ? "18, 18, 22" : "243, 242, 238";
        const cobaltRgb = isLight ? "34, 78, 240" : "43, 89, 255";

        ctx.clearRect(0, 0, w, h);

        const gridSize = isMobile ? 64 : 84;
        const offsetY = -(smoothScroll * 0.18) % gridSize;

        ctx.strokeStyle = `rgba(${baseRgb}, ${isLight ? 0.045 : 0.032})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = gridSize; x < w; x += gridSize) {
            ctx.moveTo(x, 0);
            ctx.lineTo(x, h);
        }
        for (let y = offsetY; y < h; y += gridSize) {
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
        }
        ctx.stroke();

        const ribbonCount = isMobile ? 7 : 12;
        const stepX = isMobile ? 36 : 26;

        for (let r = 0; r < ribbonCount; r++) {
            const ratio = r / (ribbonCount - 1);
            const baseY = h * (0.1 + ratio * 0.82);
            const isCobalt =
                r === Math.floor(ribbonCount / 2) || r === ribbonCount - 3;

            ctx.beginPath();
            for (let x = 0; x <= w + stepX; x += stepX) {
                const wave1 =
                    Math.sin(
                        x * 0.0026 +
                            time * 1.15 +
                            r * 0.55 +
                            smoothScroll * 0.0014,
                    ) * 28;
                const wave2 = Math.cos(x * 0.0052 - time * 0.7 + r * 0.9) * 14;

                let warp = 0;
                if (!isMobile && pointer.x > 0) {
                    const dist = Math.hypot(x - pointer.x, baseY - pointer.y);
                    if (dist < 220)
                        warp =
                            (1 - dist / 220) *
                            Math.sin((1 - dist / 220) * Math.PI) *
                            32;
                }

                const y = baseY + wave1 + wave2 + warp;
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }

            ctx.strokeStyle = isCobalt
                ? `rgba(${cobaltRgb}, ${isLight ? 0.24 : 0.24})`
                : `rgba(${baseRgb}, ${isLight ? 0.055 : 0.035 + (r % 3) * 0.012})`;
            ctx.lineWidth = isCobalt ? 1.25 : 1;
            ctx.stroke();
        }

        ctx.strokeStyle = `rgba(${baseRgb}, ${isLight ? 0.16 : 0.14})`;
        ctx.lineWidth = 1;
        markers.forEach((m) => {
            m.y -= m.speed;
            if (m.y < -0.05) m.y = 1.05;
            const mx = m.x * w + Math.sin(time + m.phase) * 14;
            const my = (((m.y * h - smoothScroll * 0.12) % h) + h) % h;
            const s = 4;
            ctx.beginPath();
            ctx.moveTo(mx - s, my);
            ctx.lineTo(mx + s, my);
            ctx.moveTo(mx, my - s);
            ctx.lineTo(mx, my + s);
            ctx.stroke();
        });

        requestAnimationFrame(render);
    }

    resize();
    render();
}

/* 5. Custom Cursor */
function initCustomCursor() {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const dot = document.getElementById("cursorDot");
    const ring = document.getElementById("cursorRing");
    const label = document.getElementById("cursorLabel");
    if (!dot || !ring) return;

    let mx = -100,
        my = -100,
        rx = -100,
        ry = -100;

    window.addEventListener("mousemove", (e) => {
        mx = e.clientX;
        my = e.clientY;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
        dot.style.left = `${mx}px`;
        dot.style.top = `${my}px`;

        const target = e.target.closest("[data-cursor]");
        if (target) {
            ring.classList.add("active");
            if (label) label.textContent = target.getAttribute("data-cursor");
        } else {
            ring.classList.remove("active");
            if (label) label.textContent = "";
        }
    });

    function loop() {
        rx += (mx - rx) * 0.18;
        ry += (my - ry) * 0.18;
        ring.style.left = `${rx}px`;
        ring.style.top = `${ry}px`;
        requestAnimationFrame(loop);
    }
    loop();
}

/* 6. Scroll Choreography & Kinetic Marquee */
function initScrollChoreography() {
    const navbar = document.getElementById("navbar");
    const progress = document.getElementById("scrollProgress");
    const parallaxEls = document.querySelectorAll("[data-parallax]");
    const allowParallax = window.innerWidth > 1024;

    const onScroll = () => {
        const sy = window.scrollY;
        const maxScroll =
            document.documentElement.scrollHeight - window.innerHeight;
        if (progress)
            progress.style.width = `${maxScroll > 0 ? (sy / maxScroll) * 100 : 0}%`;
        if (navbar) navbar.classList.toggle("scrolled", sy > 24);

        if (allowParallax) {
            parallaxEls.forEach((el) => {
                const rect = el.getBoundingClientRect();
                const centerOffset =
                    (rect.top + rect.height / 2 - window.innerHeight / 2) /
                    window.innerHeight;
                const speed = parseFloat(el.getAttribute("data-parallax")) || 0;
                el.style.transform = `translate3d(0, ${centerOffset * speed}px, 0)`;
            });
        }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
}

function initKineticMarquee() {
    const rows = document.querySelectorAll(".marquee-row");
    if (!rows.length) return;
    let lastScroll = window.scrollY;
    let scrollBoost = 0;

    window.addEventListener(
        "scroll",
        () => {
            scrollBoost = Math.max(
                -12,
                Math.min(12, (window.scrollY - lastScroll) * 0.35),
            );
            lastScroll = window.scrollY;
        },
        { passive: true },
    );

    const state = Array.from(rows).map((row) => ({
        el: row.querySelector(".marquee-inner"),
        dir: parseFloat(row.getAttribute("data-speed")) || 1,
        x: 0,
    }));

    function tick() {
        scrollBoost *= 0.92;
        state.forEach((item) => {
            if (!item.el) return;
            const halfWidth = item.el.scrollWidth / 2;
            item.x -= (0.65 + Math.abs(scrollBoost) * 0.45) * item.dir;
            if (item.dir > 0 && item.x <= -halfWidth) item.x += halfWidth;
            if (item.dir < 0 && item.x >= 0) item.x -= halfWidth;
            item.el.style.transform = `translate3d(${item.x}px, 0, 0)`;
        });
        requestAnimationFrame(tick);
    }
    tick();
}

/* 7. Mobile Drawer, Tilt & Scroll Reveal */
function initMobileDrawer() {
    const btn = document.getElementById("hamburgerBtn");
    const drawer = document.getElementById("mobileDrawer");
    if (!btn || !drawer) return;

    const toggle = (forceClose = false) => {
        const open = forceClose ? false : !drawer.classList.contains("open");
        drawer.classList.toggle("open", open);
        btn.classList.toggle("active", open);
        document.body.classList.toggle("locked", open);
        btn.setAttribute("aria-expanded", String(open));
        drawer.setAttribute("aria-hidden", String(!open));
    };

    btn.addEventListener("click", () => toggle());
    drawer
        .querySelectorAll("a")
        .forEach((a) => a.addEventListener("click", () => toggle(true)));
}

function initTiltAndMagnetic() {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    document.querySelectorAll(".magnetic").forEach((btn) => {
        if (btn.dataset.magBound) return;
        btn.dataset.magBound = "1";
        btn.addEventListener("mousemove", (e) => {
            const r = btn.getBoundingClientRect();
            btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.16}px, ${(e.clientY - r.top - r.height / 2) * 0.16}px)`;
        });
        btn.addEventListener("mouseleave", () => {
            btn.style.transform = "translate(0, 0)";
        });
    });

    document.querySelectorAll(".tilt-card").forEach((card) => {
        if (card.dataset.tiltBound) return;
        card.dataset.tiltBound = "1";
        card.addEventListener("mousemove", (e) => {
            const r = card.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width - 0.5;
            const py = (e.clientY - r.top) / r.height - 0.5;
            card.style.transform = `perspective(900px) rotateX(${py * -4}deg) rotateY(${px * 4}deg) translateY(-3px)`;
        });
        card.addEventListener("mouseleave", () => {
            card.style.transform =
                "perspective(900px) rotateX(0) rotateY(0) translateY(0)";
        });
    });
}

function initScrollReveal() {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

/* 8. Dynamic Services Grid + Clickable Modal */
function renderServicesGrid() {
    const grid = document.getElementById("servicesGrid");
    if (!grid) return;
    const L = currentLang;
    const ctaHint = L === "id" ? "Lihat Rincian →" : "View Details →";
    const wideBtn =
        L === "id" ? "Lihat Detail Layanan" : "View Service Details";

    grid.innerHTML = SERVICES_DATA.map((s) => {
        if (s.cls === "service-wide") {
            return `
        <article class="service-card service-wide tilt-card" data-service-id="${s.id}" tabindex="0" role="button" data-cursor="DETAIL">
          <div class="srv-wide-inner">
            <div>
              <span class="mono srv-num">${s.num[L]}</span>
              <h3>${s.title[L]}</h3>
              <p>${s.short[L]}</p>
            </div>
            <span class="btn btn-outline"><span>${wideBtn}</span><span>→</span></span>
          </div>
        </article>`;
        }
        return `
      <article class="service-card ${s.cls} tilt-card" data-service-id="${s.id}" tabindex="0" role="button" data-cursor="DETAIL">
        <div class="srv-head">
          <span class="mono srv-num">${s.num[L]}</span>
          <span class="srv-arrow">↗</span>
        </div>
        <h3>${s.title[L]}</h3>
        <p>${s.short[L]}</p>
        <div class="srv-bottom">
          <div class="srv-tags mono">${s.tags[L].map((t) => `<span>${t}</span>`).join("")}</div>
          <span class="srv-cta-hint mono">${ctaHint}</span>
        </div>
      </article>`;
    }).join("");

    grid.querySelectorAll("[data-service-id]").forEach((card) => {
        card.addEventListener(
            "click",
            () =>
                openModalFn &&
                openModalFn(card.getAttribute("data-service-id")),
        );
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openModalFn &&
                    openModalFn(card.getAttribute("data-service-id"));
            }
        });
    });
}

function initServiceModal() {
    const modal = document.getElementById("serviceModal");
    const backdrop = document.getElementById("modalBackdrop");
    const closeBtn = document.getElementById("modalCloseBtn");
    const closeSec = document.getElementById("modalCloseSecondary");
    const useBtn = document.getElementById("modalUseServiceBtn");
    if (!modal) return;

    let activeBuilderKey = "compro";

    openModalFn = (serviceId) => {
        const s = SERVICES_DATA.find((x) => x.id === serviceId);
        if (!s) return;
        const L = currentLang;

        activeBuilderKey = s.builderKey;
        document.getElementById("modalEyebrow").textContent = s.num[L];
        document.getElementById("modalTitle").textContent = s.title[L];
        document.getElementById("modalLead").textContent = s.lead[L];
        document.getElementById("modalTarget").textContent = s.target[L];
        document.getElementById("modalDuration").textContent = s.duration[L];
        document.getElementById("modalStack").textContent = s.stack;
        document.getElementById("modalScenario").textContent = s.scenario[L];
        document.getElementById("modalProblems").innerHTML = s.problems[L].map(
            (p) => `<li>${p}</li>`,
        ).join("");
        document.getElementById("modalFeatures").innerHTML = s.features[L].map(
            (f) => `<li>${f}</li>`,
        ).join("");

        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("locked");
    };

    function closeModal() {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("locked");
    }

    backdrop?.addEventListener("click", closeModal);
    closeBtn?.addEventListener("click", closeModal);
    closeSec?.addEventListener("click", closeModal);
    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("open"))
            closeModal();
    });

    useBtn?.addEventListener("click", () => {
        closeModal();
        if (scopeBuilderApi) scopeBuilderApi.selectByKey(activeBuilderKey);
        document
            .getElementById("estimasi")
            ?.scrollIntoView({ behavior: "smooth" });
    });
}

/* 9. Interactive Sandbox (Bilingual) */
function initSandboxTabs() {
    const tabs = document.querySelectorAll(".sandbox-tab");
    const panels = document.querySelectorAll(".sandbox-panel");

    tabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            const target = tab.getAttribute("data-tab");
            tabs.forEach((t) => {
                t.classList.remove("active");
                t.setAttribute("aria-selected", "false");
            });
            panels.forEach((p) => p.classList.remove("active"));
            tab.classList.add("active");
            tab.setAttribute("aria-selected", "true");
            document.getElementById(`panel-${target}`)?.classList.add("active");
        });
    });
}

function renderSandboxContent() {
    const L = currentLang;
    const isEn = L === "en";

    /* --- TAB 1: ERP --- */
    const select = document.getElementById("branchSelect");
    const chart = document.getElementById("simBarChart");
    if (select && chart) {
        select.innerHTML = isEn
            ? `<option value="all">All Branches (Sample: 2 Locations)</option><option value="cabangA">Branch A — Main Hub (Simulated)</option><option value="cabangB">Branch B — Commercial Area (Simulated)</option>`
            : `<option value="all">Semua Cabang (Contoh: 2 Lokasi)</option><option value="cabangA">Cabang A — Pusat (Simulasi)</option><option value="cabangB">Cabang B — Area Komersial (Simulasi)</option>`;

        const days = isEn
            ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
            : ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
        const datasets = {
            all: {
                orders: isEn ? "84 Orders" : "84 Transaksi",
                ordersNote: isEn
                    ? "Real-time sync across cashiers (Simulated)"
                    : "Sinkronisasi real-time antar kasir (Data Simulasi)",
                cap: isEn ? "82% Occupied" : "82% Terisi",
                capNote: isEn
                    ? "Combined 2 sample locations live"
                    : "Gabungan 2 lokasi contoh terpantau langsung",
                status: isEn ? "Reconciled" : "Terekonsiliasi",
                statusNote: isEn
                    ? "Auto-ready for PDF / Excel export"
                    : "Laporan otomatis siap ekspor PDF / Excel",
                bars: [54, 66, 60, 74, 79, 95, 92],
            },
            cabangA: {
                orders: isEn ? "52 Orders" : "52 Transaksi",
                ordersNote: isEn
                    ? "Branch A — Simulated afternoon peak"
                    : "Cabang A — Simulasi trafik jam sibuk sore",
                cap: isEn ? "88% Occupied" : "88% Terisi",
                capNote: isEn
                    ? "19 of 22 sample rooms active"
                    : "19 dari 22 ruang contoh sedang aktif",
                status: "Sync 0.2s",
                statusNote: isEn
                    ? "POS & schedule synced to HQ"
                    : "Kasir & jadwal cabang A terhubung ke pusat",
                bars: [48, 62, 58, 70, 76, 94, 88],
            },
            cabangB: {
                orders: isEn ? "32 Orders" : "32 Transaksi",
                ordersNote: isEn
                    ? "Branch B — Commercial shophouse sample"
                    : "Cabang B — Simulasi area ruko/komersial",
                cap: isEn ? "74% Occupied" : "74% Terisi",
                capNote: isEn
                    ? "Staff schedule & bookings auto-balanced"
                    : "Jadwal staf & reservasi terkendali otomatis",
                status: "Sync 0.2s",
                statusNote: isEn
                    ? "Monitored live from owner's smartphone"
                    : "Owner dapat memantau langsung dari HP",
                bars: [35, 44, 42, 55, 64, 86, 90],
            },
        };

        const renderErp = (key) => {
            const d = datasets[key];
            document.getElementById("simOrders").textContent = d.orders;
            document.getElementById("simOrdersNote").textContent = d.ordersNote;
            document.getElementById("simCapacity").textContent = d.cap;
            document.getElementById("simCapacityNote").textContent = d.capNote;
            document.getElementById("simStatus").textContent = d.status;
            document.getElementById("simStatusNote").textContent = d.statusNote;
            chart.innerHTML = d.bars
                .map(
                    (val, i) => `
        <div class="bar-col">
          <span class="bar-val">${val}%</span>
          <div class="bar-fill" style="height:0%" data-h="${val}%"></div>
          <span class="bar-day">${days[i]}</span>
        </div>`,
                )
                .join("");
            requestAnimationFrame(() =>
                chart
                    .querySelectorAll(".bar-fill")
                    .forEach(
                        (b) => (b.style.height = b.getAttribute("data-h")),
                    ),
            );
        };

        select.onchange = (e) => renderErp(e.target.value);
        renderErp("all");

        const erpEx = isEn
            ? [
                  [
                      "FUNCTION 01 // BRANCH FILTER",
                      "Control 1 or Multiple Locations",
                      "Every cashier transaction in Branch A or B syncs straight to headquarters. No more waiting for nightly WhatsApp receipt photos.",
                  ],
                  [
                      "FUNCTION 02 // METRICS & AUDIT",
                      "Daily Oversight & Leak Prevention",
                      "Every payment, discount, and room usage is timestamped with staff ID (Audit Trail), eliminating human error and cash discrepancies.",
                  ],
                  [
                      "FUNCTION 03 // LIVE ANALYTICS",
                      "Data-Backed Business Decisions",
                      "Weekly and monthly trends immediately reveal peak and quiet days so management can optimize staff shifts and promotions.",
                  ],
              ]
            : [
                  [
                      "FUNGSI 01 // FILTER CABANG",
                      "Kontrol 1 atau Banyak Cabang Sekaligus",
                      "Di sistem aslinya, setiap transaksi kasir di Cabang A atau B langsung masuk ke pusat. Owner tidak perlu menunggu foto rekap nota lewat WhatsApp setiap malam.",
                  ],
                  [
                      "FUNGSI 02 // METRIK & KAPASITAS",
                      "Pantau Kinerja Harian & Anti-Kebocoran",
                      "Setiap pembayaran, diskon, dan pemakaian ruangan tercatat dengan jam serta nama staf (Audit Trail), meminimalkan selisih kas dan salah catat.",
                  ],
                  [
                      "FUNGSI 03 // GRAFIK & LAPORAN",
                      "Keputusan Bisnis Berbasis Data Nyata",
                      "Grafik mingguan/bulanan membantu manajemen melihat hari paling ramai dan sepi secara instan untuk mengatur jadwal shift staf maupun promo.",
                  ],
              ];
        document.getElementById("erpExplainGrid").innerHTML = erpEx
            .map(
                ([k, t, p]) =>
                    `<div class="explain-card"><span class="mono ex-idx">${k}</span><strong>${t}</strong><p>${p}</p></div>`,
            )
            .join("");
    }

    /* --- TAB 2: BOOKING --- */
    const slotsWrap = document.getElementById("bookingSlots");
    const servicesWrap = document.getElementById("bookingServices");
    const simBtn = document.getElementById("simulateBookingBtn");
    const feedback = document.getElementById("bookingFeedback");
    if (slotsWrap && servicesWrap && simBtn) {
        const lblFull = isEn ? "Full" : "Penuh";
        const lblAvail = isEn ? "Open" : "Tersedia";
        const times = [
            { t: "09:00", full: true },
            { t: "10:30", full: false },
            { t: "13:00", full: false, def: true },
            { t: "14:30", full: false },
            { t: "16:00", full: true },
            { t: "19:00", full: false },
        ];
        const services = isEn
            ? [
                  "Regular Session (60 Min)",
                  "Intensive / Custom (90 Min)",
                  "Family / VIP Package",
              ]
            : [
                  "Layanan Reguler (60 Menit)",
                  "Layanan Intensif (90 Menit)",
                  "Paket Keluarga / VIP",
              ];

        let pickedTime = "13:00";
        let pickedService = services[0];

        slotsWrap.innerHTML = times
            .map(
                (x) =>
                    `<button class="slot-btn ${x.def ? "active" : ""}" data-time="${x.t}" ${x.full ? "disabled" : 'data-cursor="PILIH"'}>${x.t} <small>${x.full ? lblFull : lblAvail}</small></button>`,
            )
            .join("");
        servicesWrap.innerHTML = services
            .map(
                (s, i) =>
                    `<button class="pill-btn ${i === 0 ? "active" : ""}" data-service="${s}" data-cursor="PILIH">${s}</button>`,
            )
            .join("");

        document.getElementById("bookTimeOut").textContent =
            `${pickedTime} WIB`;
        document.getElementById("bookServiceOut").textContent = pickedService;
        feedback.textContent = "";

        slotsWrap.querySelectorAll(".slot-btn:not(:disabled)").forEach((b) => {
            b.onclick = () => {
                slotsWrap
                    .querySelectorAll(".slot-btn")
                    .forEach((x) => x.classList.remove("active"));
                b.classList.add("active");
                pickedTime = b.getAttribute("data-time");
                document.getElementById("bookTimeOut").textContent =
                    `${pickedTime} WIB`;
                feedback.textContent = "";
            };
        });

        servicesWrap.querySelectorAll(".pill-btn").forEach((b) => {
            b.onclick = () => {
                servicesWrap
                    .querySelectorAll(".pill-btn")
                    .forEach((x) => x.classList.remove("active"));
                b.classList.add("active");
                pickedService = b.getAttribute("data-service");
                document.getElementById("bookServiceOut").textContent =
                    pickedService;
                feedback.textContent = "";
            };
        });

        simBtn.onclick = () => {
            feedback.textContent = isEn
                ? `✓ [SIMULATED] ${pickedTime} WIB for "${pickedService}" locked automatically & confirmation queued for WhatsApp.`
                : `✓ [SIMULASI] Slot ${pickedTime} WIB untuk "${pickedService}" otomatis terkunci & notifikasi siap dikirim ke WhatsApp.`;
        };

        const bookEx = isEn
            ? [
                  [
                      "FUNCTION 01 // ANTI-CONFLICT",
                      "Full Slots Close Automatically",
                      "Once all rooms or staff at 09:00 are filled (online or walk-in), the system marks the slot Full so double-bookings never happen.",
                  ],
                  [
                      "FUNCTION 02 // CUSTOM SELECTION",
                      "Pick Branch & Preferred Staff",
                      "Customizable so customers can choose branch location, treatment type, and their preferred specialist while admins monitor one clean board.",
                  ],
                  [
                      "FUNCTION 03 // LESS ADMIN LOAD",
                      "Eliminate Repetitive Chat Replies",
                      "Staff stop replying to 'is 2pm open?' hundreds of times daily. Customers self-check availability 24/7 and details sync to POS & WhatsApp.",
                  ],
              ]
            : [
                  [
                      "FUNGSI 01 // ANTI-BENTROK",
                      "Slot Penuh Otomatis Tertutup",
                      "Jika semua ruangan atau staf di jam 09:00 sudah terisi (booking online maupun tamu walk-in), sistem otomatis menutup jam tersebut sehingga mustahil double-booking.",
                  ],
                  [
                      "FUNGSI 02 // PILIH CABANG & STAF",
                      "Pelanggan Bisa Request Petugas Favorit",
                      "Sistem dapat dikustomisasi agar pelanggan memilih cabang, jenis layanan, hingga staf/terapis favoritnya sementara admin memantau satu papan jadwal.",
                  ],
                  [
                      "FUNGSI 03 // HEMAT TENAGA ADMIN",
                      "Mengurangi Chat Berulang di WhatsApp",
                      "Admin tidak lagi menjawab pertanyaan 'jam segini kosong nggak?' berkali-kali. Pelanggan cek sendiri 24 jam, lalu data booking langsung masuk ke kasir & WA.",
                  ],
              ];
        document.getElementById("bookingExplainGrid").innerHTML = bookEx
            .map(
                ([k, t, p]) =>
                    `<div class="explain-card"><span class="mono ex-idx">${k}</span><strong>${t}</strong><p>${p}</p></div>`,
            )
            .join("");
    }

    /* --- TAB 3: LEGACY --- */
    const stage = document.getElementById("legacyStage");
    const toggleBtns = document.querySelectorAll(".toggle-opt");
    if (stage && toggleBtns.length) {
        const modes = {
            before: {
                badge: isEn
                    ? "TYPICAL LEGACY DESKTOP ENVIRONMENT"
                    : "KONDISI UMUM APLIKASI DESKTOP LAMA (LEGACY)",
                heading: isEn
                    ? "Common Bottlenecks of Local Desktop Apps:"
                    : "Hambatan yang Sering Terjadi pada Sistem Desktop Lokal:",
                nodes: isEn
                    ? [
                          {
                              label: "Local Office Desktop App",
                              status: "1 PC ONLY",
                              cls: "warn",
                          },
                          {
                              label: "Cross-Branch Consolidation",
                              status: "MANUAL",
                              cls: "warn",
                          },
                          {
                              label: "Owner Mobile Monitoring",
                              status: "UNAVAILABLE",
                              cls: "warn",
                          },
                          {
                              label: "Database Backups",
                              status: "AT RISK",
                              cls: "warn",
                          },
                      ]
                    : [
                          {
                              label: "Aplikasi Desktop Lokal (PC Kantor)",
                              status: "TERBATAS 1 PC",
                              cls: "warn",
                          },
                          {
                              label: "Rekap Laporan Lintas Cabang",
                              status: "MANUAL",
                              cls: "warn",
                          },
                          {
                              label: "Pantau Operasional dari HP",
                              status: "TIDAK BISA",
                              cls: "warn",
                          },
                          {
                              label: "Backup Database",
                              status: "RAWAN RUSAK",
                              cls: "warn",
                          },
                      ],
                points: isEn
                    ? [
                          "Only accessible on the specific office PC where software is installed.",
                          "Owners cannot view live branch revenue or schedules remotely.",
                          "High risk of permanent data loss if local storage fails.",
                          "Cannot connect directly with online booking or WhatsApp.",
                      ]
                    : [
                          "Akses hanya terbatas di komputer kantor tempat software terinstal.",
                          "Owner kesulitan memantau transaksi atau jadwal cabang secara real-time.",
                          "Risiko kehilangan data tinggi jika harddisk komputer rusak.",
                          "Tidak bisa terintegrasi langsung dengan booking online maupun WhatsApp.",
                      ],
            },
            after: {
                badge: isEn
                    ? "MODERN CLOUD WEB ARCHITECTURE — PT. ASD"
                    : "ARSITEKTUR CLOUD WEB MODERN — PT. ASD",
                heading: isEn
                    ? "Tangible Gains After Web Migration:"
                    : "Dampak Nyata Setelah Dimigrasi ke Aplikasi Web:",
                nodes: isEn
                    ? [
                          {
                              label: "Modern Web App (Browser & Mobile)",
                              status: "24/7 ACCESS",
                              cls: "ok",
                          },
                          {
                              label: "Multi-Branch Synchronization",
                              status: "REAL-TIME",
                              cls: "ok",
                          },
                          {
                              label: "Role Permissions (Owner / Staff)",
                              status: "ENCRYPTED",
                              cls: "ok",
                          },
                          {
                              label: "Cloud Database & Auto-Backup",
                              status: "PROTECTED",
                              cls: "ok",
                          },
                      ]
                    : [
                          {
                              label: "Web App Modern (Browser & Mobile)",
                              status: "AKSES 24/7",
                              cls: "ok",
                          },
                          {
                              label: "Sinkronisasi Multi-Cabang",
                              status: "REAL-TIME",
                              cls: "ok",
                          },
                          {
                              label: "Hak Akses (Owner / Admin / Staf)",
                              status: "TERENKRIPSI",
                              cls: "ok",
                          },
                          {
                              label: "Cloud Database & Auto-Backup",
                              status: "AMAN TERJADWAL",
                              cls: "ok",
                          },
                      ],
                points: isEn
                    ? [
                          "Open securely from any phone, tablet, or laptop browser anywhere.",
                          "Master data and history migrate modularly with zero downtime.",
                          "All branches report directly into one live executive dashboard.",
                          "Ready to expand into online booking, payments, and automated reports.",
                      ]
                    : [
                          "Cukup buka lewat browser di smartphone, tablet, atau laptop dari mana saja.",
                          "Data master dan riwayat lama dimigrasi bertahap tanpa menghentikan operasional.",
                          "Seluruh cabang terhubung langsung ke satu dashboard pusat secara real-time.",
                          "Siap dikembangkan ke booking online, payment gateway, dan laporan otomatis.",
                      ],
            },
        };

        const renderLeg = (mode) => {
            const d = modes[mode];
            stage.setAttribute("data-mode", mode);
            document.getElementById("legacyBadge").textContent = d.badge;
            document.getElementById("legacyHeading").textContent = d.heading;
            document.getElementById("legacyNodes").innerHTML = d.nodes
                .map(
                    (n) =>
                        `<div class="leg-node ${n.cls}"><strong>${n.label}</strong><span class="mono">${n.status}</span></div>`,
                )
                .join("");
            document.getElementById("legacyList").innerHTML = d.points
                .map((p) => `<li>${p}</li>`)
                .join("");
        };

        toggleBtns.forEach((b) => {
            b.onclick = () => {
                toggleBtns.forEach((x) => x.classList.remove("active"));
                b.classList.add("active");
                renderLeg(b.getAttribute("data-mode"));
            };
        });
        renderLeg(stage.getAttribute("data-mode") || "after");

        const legEx = isEn
            ? [
                  [
                      "MIGRATION STEP 01",
                      "Zero Operational Downtime",
                      "We never force an overnight switch. Your new web app runs alongside the legacy desktop system until your entire team is comfortable.",
                  ],
                  [
                      "MIGRATION STEP 02",
                      "Modular Sequence (Auth → Master → Trans.)",
                      "We build Authentication first, migrate Master Data (clients, services, staff, branches), then transition Transactions and Reports.",
                  ],
                  [
                      "MIGRATION STEP 03",
                      "Historical Records Stay Safe",
                      "Legacy schemas are mapped carefully so crucial records remain accessible in the cloud with automated daily snapshots.",
                  ],
              ]
            : [
                  [
                      "TAHAP MIGRASI 01",
                      "Tanpa Mematikan Operasional Berjalan",
                      "Kami tidak memaksa perpindahan mendadak dalam semalam. Sistem web baru dibangun dan diuji paralel hingga seluruh staf terbiasa memakainya.",
                  ],
                  [
                      "TAHAP MIGRASI 02",
                      "Konversi Modular (Auth → Master → Transaksi)",
                      "Dimulai dari Hak Akses, memindahkan Master Data (pelanggan, layanan, staf, cabang), lalu masuk ke modul Transaksi dan Laporan Keuangan.",
                  ],
                  [
                      "TAHAP MIGRASI 03",
                      "Data Historis Tetap Aman & Terjaga",
                      "Struktur database lama dipetakan dengan teliti agar data penting perusahaan tetap bisa diakses di cloud dengan backup otomatis.",
                  ],
              ];
        document.getElementById("legacyExplainGrid").innerHTML = legEx
            .map(
                ([k, t, p]) =>
                    `<div class="explain-card"><span class="mono ex-idx">${k}</span><strong>${t}</strong><p>${p}</p></div>`,
            )
            .join("");
    }
}

/* 10. Render Standards & Workflow */
function renderStandards() {
    const wrap = document.getElementById("standardsList");
    if (!wrap) return;
    wrap.innerHTML = STANDARDS_DATA[currentLang]
        .map(
            (s) =>
                `<div class="std-row"><span class="mono std-idx">${s.num}</span><h3>${s.title}</h3><p>${s.desc}</p></div>`,
        )
        .join("");
}

function renderWorkflow() {
    const track = document.getElementById("workflowTrack");
    const detail = document.getElementById("workflowDetail");
    if (!track || !detail) return;

    const list = WORKFLOW_DATA[currentLang];
    const delivLabel =
        currentLang === "en" ? "PHASE DELIVERABLES:" : "DELIVERABLE FASE INI:";

    track.innerHTML =
        `<div class="workflow-line" id="workflowLine"></div>` +
        list
            .map(
                (s, i) => `
      <button class="wf-step ${i === 0 ? "active" : ""}" data-step="${i}" data-cursor="TAHAP">
        <span class="wf-dot mono">0${i + 1}</span>
        <span class="wf-label">${s.label}</span>
      </button>`,
            )
            .join("");

    const steps = track.querySelectorAll(".wf-step");
    const line = document.getElementById("workflowLine");

    const activate = (idx) => {
        steps.forEach((s, i) => {
            s.classList.toggle("active", i === idx);
            s.classList.toggle("passed", i < idx);
        });
        if (line) line.style.width = `${(idx / (steps.length - 1)) * 80}%`;
        const d = list[idx];
        detail.innerHTML = `
      <div>
        <span class="mono panel-kicker">${d.code}</span>
        <h3 style="font-size:1.35rem; margin-bottom:10px;">${d.title}</h3>
        <p style="color:var(--ink-muted); font-size:0.95rem;">${d.desc}</p>
      </div>
      <div class="wf-deliverables">
        <span class="mono" style="font-size:0.7rem; color:var(--cobalt);">${delivLabel}</span>
        <ul>${d.items.map((item) => `<li>${item}</li>`).join("")}</ul>
      </div>`;
    };

    steps.forEach((btn, i) => btn.addEventListener("click", () => activate(i)));
    activate(0);
}

/* 11. AI-POWERED PROJECT SCOPE BUILDER (Hidden until user clicks Generate!) */
function initScopeBuilder() {
    const typeGroup = document.getElementById("projectTypeGroup");
    const chipsGroup = document.getElementById("featureChips");
    const notesInput = document.getElementById("clientNotesInput");
    const nameInput = document.getElementById("clientNameInput");
    const genBtn = document.getElementById("generateAiBtn");
    const loadingEl = document.getElementById("aiLoading");
    const badgeEl = document.getElementById("aiEngineBadge");
    const emptyState = document.getElementById("aiEmptyState");
    const resultBody = document.getElementById("aiResultBody");
    const staleNotice = document.getElementById("aiStaleNotice");
    const readyList = document.getElementById("aiReadyList");
    const sendWaBtn = document.getElementById("sendWaBtn");
    const copyBtn = document.getElementById("copyBriefBtn");
    const toast = document.getElementById("copyToast");
    if (!typeGroup || !chipsGroup) return null;

    const isEn = currentLang === "en";
    let hasGenerated = false;

    // Update waiting-state copy based on language
    const emptyTitle = document.getElementById("aiEmptyTitle");
    const emptyDesc = document.getElementById("aiEmptyDesc");
    const readyHead = document.getElementById("aiReadyHead");
    if (emptyTitle) {
        emptyTitle.textContent = isEn
            ? "Ready to Architect Your System"
            : "Siap Merancang Arsitektur Anda";
    }
    if (emptyDesc) {
        emptyDesc.innerHTML = isEn
            ? "Complete the 4 steps on the left, then click <strong>Generate AI Architecture Recommendation</strong> to reveal your custom tech stack, timeline, strategy, and roadmap generated by AI."
            : "Lengkapi 4 langkah di sebelah kiri, lalu klik <strong>Generate Rekomendasi Arsitektur AI</strong> untuk menampilkan rekomendasi tech stack, estimasi, analisis, dan roadmap khusus hasil generate AI.";
    }
    if (readyHead) {
        readyHead.textContent = isEn
            ? "INPUT CHECKLIST READY FOR AI:"
            : "RINGKASAN INPUT SIAP DIPROSES AI:";
    }
    if (staleNotice) {
        staleNotice.textContent = isEn
            ? "! Inputs changed — click Generate again to refresh the AI analysis."
            : "! Input berubah — klik tombol Generate lagi untuk memperbarui hasil analisis AI.";
    }

    const categories = isEn
        ? [
              {
                  key: "compro",
                  title: "Company Profile",
                  sub: "Corporate trust & lead generation",
                  full: "Company Profile & Landing Page",
              },
              {
                  key: "booking",
                  title: "Booking System",
                  sub: "Slots, branches, staff & WhatsApp",
                  full: "Online Reservation & Booking System",
              },
              {
                  key: "erp",
                  title: "Custom ERP / Web App",
                  sub: "POS, stock & multi-branch reports",
                  full: "Custom Web App / Multi-Branch ERP",
              },
              {
                  key: "legacy",
                  title: "Legacy → Cloud Web",
                  sub: "Convert Delphi/desktop apps",
                  full: "Legacy Desktop (Delphi) to Web Migration",
              },
          ]
        : [
              {
                  key: "compro",
                  title: "Company Profile",
                  sub: "Citra korporat & penawaran jasa",
                  full: "Company Profile & Landing Page",
              },
              {
                  key: "booking",
                  title: "Sistem Booking",
                  sub: "Jadwal, cabang, staf & WA",
                  full: "Sistem Reservasi & Booking Online",
              },
              {
                  key: "erp",
                  title: "Custom ERP / Web App",
                  sub: "POS, stok & laporan multi-cabang",
                  full: "Custom Web App / ERP Multi-Cabang",
              },
              {
                  key: "legacy",
                  title: "Migrasi Legacy → Web",
                  sub: "Konversi Delphi/desktop ke cloud",
                  full: "Migrasi Sistem Legacy (Desktop) ke Web",
              },
          ];

    const moduleList = isEn
        ? [
              "Mobile-First Responsive",
              "Admin Dashboard / CMS",
              "Multi-Branch & Roles",
              "WhatsApp Integration",
              "PDF & Excel Reports",
              "Payment Gateway (QRIS/VA)",
              "Domain & Cloud Setup",
          ]
        : [
              "Responsif Mobile-First",
              "Dashboard Admin / CMS",
              "Multi-Cabang & Role Akses",
              "Integrasi WhatsApp",
              "Laporan PDF & Excel",
              "Payment Gateway (QRIS/VA)",
              "Setup Domain & Server",
          ];

    typeGroup.innerHTML = categories
        .map(
            (c, i) => `
    <button type="button" class="choice-card ${i === 0 ? "active" : ""}" data-key="${c.key}" data-type="${c.full}" data-cursor="PILIH">
      <strong>${c.title}</strong>
      <span>${c.sub}</span>
    </button>`,
        )
        .join("");

    chipsGroup.innerHTML = moduleList
        .map(
            (m, i) => `
    <button type="button" class="mod-chip ${i === 0 ? "active" : ""}" data-mod="${m}" data-cursor="PILIH">${m}</button>`,
        )
        .join("");

    const state = {
        key: categories[0].key,
        type: categories[0].full,
        modules: [moduleList[0]],
    };

    // Reset UI to Waiting State (NO analysis shown before clicking Generate)
    emptyState?.classList.remove("hidden");
    resultBody?.classList.add("hidden");
    resultBody?.classList.remove("revealed");
    staleNotice?.classList.add("hidden");
    if (badgeEl) {
        badgeEl.classList.remove("live");
        badgeEl.textContent = isEn
            ? "WAITING INPUT // AI READY"
            : "MENUNGGU INPUT // AI SIAP";
    }

    function updateReadyChecklist() {
        if (!readyList) return;
        const notesVal = (notesInput?.value || "").trim();
        const nameVal = (nameInput?.value || "").trim();
        const modCount = state.modules.length;

        readyList.innerHTML = `
      <li>
        <span>01. ${isEn ? "Category" : "Kategori"}</span>
        <span class="ready-val ok">${state.type}</span>
      </li>
      <li>
        <span>02. ${isEn ? "Modules" : "Modul"}</span>
        <span class="ready-val ok">${modCount} ${isEn ? "selected" : "dipilih"}</span>
      </li>
      <li>
        <span>03. ${isEn ? "Business Notes" : "Catatan Bisnis"}</span>
        <span class="ready-val ${notesVal ? "ok" : ""}">${notesVal ? (isEn ? "Filled ✓" : "Sudah diisi ✓") : isEn ? "Optional" : "Opsional"}</span>
      </li>
      <li>
        <span>04. ${isEn ? "Client / Company" : "Nama / PT"}</span>
        <span class="ready-val ${nameVal ? "ok" : ""}">${nameVal || (isEn ? "Optional" : "Opsional")}</span>
      </li>
    `;

        // If user already generated once and modifies inputs, show subtle prompt to regenerate
        if (hasGenerated && staleNotice) {
            staleNotice.classList.remove("hidden");
        }
    }

    // Fallback ONLY if /api/recommend cannot be reached (e.g., offline VS Code Live Server)
    function buildLocalFallback() {
        const notes = (notesInput?.value || "").trim();
        const clientName = (nameInput?.value || "").trim();
        const mods = state.modules;
        const hasBranch = mods.some((m) => /cabang|branch/i.test(m));
        const hasPay = mods.some((m) => /payment/i.test(m));
        const hasCms = mods.some((m) => /cms|admin/i.test(m));
        const hasWa = mods.some((m) => /whatsapp/i.test(m));

        let stack = "Next.js (Edge Static) + Technical SEO";
        let weeks = isEn ? "2–3 Weeks" : "2–3 Minggu";
        if (state.key === "booking") {
            stack = `Next.js + Laravel REST API + MySQL${hasWa ? " + WA Webhook" : ""}`;
            weeks = hasBranch
                ? isEn
                    ? "4–6 Weeks"
                    : "4–6 Minggu"
                : isEn
                  ? "3–5 Weeks"
                  : "3–5 Minggu";
        } else if (state.key === "erp") {
            stack = `Next.js + Laravel / Golang + MySQL${hasPay ? " + Payment API" : ""}`;
            weeks =
                mods.length >= 4
                    ? isEn
                        ? "6–9 Weeks"
                        : "6–9 Minggu"
                    : isEn
                      ? "5–7 Weeks"
                      : "5–7 Minggu";
        } else if (state.key === "legacy") {
            stack = "Next.js + Laravel API + Legacy Schema Bridge (MySQL)";
            weeks = isEn
                ? "5–8 Weeks (Phased Cutover)"
                : "5–8 Minggu (Migrasi Bertahap)";
        } else if (hasCms || hasPay) {
            stack = "Next.js + Lightweight CMS API + Cloud Edge";
            weeks = isEn ? "3–4 Weeks" : "3–4 Minggu";
        }

        const noteSnippet = notes
            ? isEn
                ? ` Based on your note ("${notes.slice(0, 90)}"), we recommend a mobile-first modular rollout.`
                : ` Berdasarkan catatan Anda ("${notes.slice(0, 90)}"), kami menyarankan implementasi modular mobile-first tanpa mengganggu operasional berjalan.`
            : isEn
              ? " Designed modularly so core features ship fast and scale smoothly."
              : " Dirancang modular agar fitur utama cepat live dan mudah dikembangkan di kemudian hari.";

        const summary = isEn
            ? `For ${state.type} with ${mods.length} selected module(s), a ${stack} stack balances speed, maintainability, and strict role access.${noteSnippet}`
            : `Untuk kebutuhan ${state.type} dengan ${mods.length} modul terpilih, arsitektur ${stack} memberikan performa cepat, keamanan role yang rapi, dan kemudahan skala.${noteSnippet}`;

        const roadmap =
            state.key === "legacy"
                ? isEn
                    ? [
                          "Phase 1: Audit legacy database schema, roles & authentication setup",
                          "Phase 2: Migrate Master Data & build core operational dashboards",
                          "Phase 3: Parallel transaction testing, staff onboarding & cloud cutover",
                      ]
                    : [
                          "Fase 1: Audit skema database lama, setup Autentikasi & Role Akses",
                          "Fase 2: Migrasi Master Data & pembangunan dashboard operasional inti",
                          "Fase 3: Uji paralel modul Transaksi, pelatihan staf & peluncuran cloud",
                      ]
                : state.key === "booking"
                  ? isEn
                      ? [
                            "Phase 1: Mobile-first booking UI & real-time slot locking logic",
                            "Phase 2: Branch/staff schedule panel & WhatsApp notification flow",
                            "Phase 3: End-to-end UAT testing & production domain launch",
                        ]
                      : [
                            "Fase 1: Desain antarmuka booking mobile-first & logika penguncian slot",
                            "Fase 2: Panel jadwal cabang/staf & integrasi notifikasi WhatsApp",
                            "Fase 3: Pengujian UAT anti-bentrok & peluncuran ke domain resmi",
                        ]
                  : isEn
                    ? [
                          "Phase 1: UI/UX wireframing, architecture spec & core setup",
                          "Phase 2: Modular frontend/backend build & key integrations",
                          "Phase 3: Cross-device QA, speed optimization & full source handover",
                      ]
                    : [
                          "Fase 1: Perancangan UI/UX, arsitektur sistem & fondasi inti",
                          "Fase 2: Pengembangan modular & integrasi fitur pilihan Anda",
                          "Fase 3: QA multi-perangkat, optimasi kecepatan & serah terima penuh",
                      ];

        const sender = clientName
            ? isEn
                ? `I am ${clientName}. `
                : `Saya ${clientName}. `
            : "";
        const waBrief = isEn
            ? `Hello ${ASD_CONFIG.companyName} team, ${sender}I would like to discuss a project:\n• Category: ${state.type}\n• Modules: ${mods.join(", ") || "Core"}\n• Recommended Stack: ${stack}${notes ? `\n• Context: ${notes}` : ""}\nPlease let me know your availability for a consultation.`
            : `Halo tim ${ASD_CONFIG.companyName}, ${sender}saya ingin berdiskusi mengenai proyek:\n• Kategori: ${state.type}\n• Modul: ${mods.join(", ") || "Standar"}\n• Rekomendasi Stack: ${stack}${notes ? `\n• Catatan Bisnis: ${notes}` : ""}\nMohon info jadwal untuk sesi konsultasi / presentasi proposal.`;

        return {
            recommendedStack: stack,
            estimatedDuration: weeks,
            architectureSummary: summary,
            priorityRoadmap: roadmap,
            whatsappBrief: waBrief,
        };
    }

    function renderGeneratedResult(res, isLiveAi) {
        document.getElementById("outType").textContent = state.type;
        document.getElementById("outStack").textContent = res.recommendedStack;
        document.getElementById("outWeeks").textContent = res.estimatedDuration;
        document.getElementById("outSummary").textContent =
            res.architectureSummary;

        const rm = document.getElementById("outRoadmap");
        rm.innerHTML = (res.priorityRoadmap || [])
            .map((step) => `<li>${step}</li>`)
            .join("");

        const modWrap = document.getElementById("outModules");
        modWrap.innerHTML = state.modules.length
            ? state.modules.map((m) => `<span>${m}</span>`).join("")
            : `<span>Core</span>`;

        document.getElementById("briefText").textContent = res.whatsappBrief;
        sendWaBtn.setAttribute(
            "href",
            `https://wa.me/${ASD_CONFIG.whatsappNumber}?text=${encodeURIComponent(res.whatsappBrief)}`,
        );

        // Switch from Empty State -> Generated Result with smooth animation
        emptyState?.classList.add("hidden");
        staleNotice?.classList.add("hidden");
        if (resultBody) {
            resultBody.classList.remove("hidden", "revealed");
            void resultBody.offsetWidth;
            resultBody.classList.add("revealed");
        }

        if (badgeEl) {
            badgeEl.classList.toggle("live", isLiveAi);
            badgeEl.textContent = isLiveAi
                ? "✦ GEMINI AI // LIVE GENERATED"
                : isEn
                  ? "LOCAL PREVIEW // DEPLOY FOR LIVE AI"
                  : "PREVIEW LOKAL // DEPLOY UNTUK AI LIVE";
        }

        hasGenerated = true;
    }

    async function generateWithAI() {
        if (window.innerWidth <= 1080) {
            document
                .getElementById("aiOutputCard")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
        }

        if (loadingEl) {
            loadingEl.classList.add("active");
            const lt = document.getElementById("aiLoadingText");
            if (lt) {
                lt.textContent = isEn
                    ? "AI Solutions Architect is analyzing your 4 inputs..."
                    : "AI Solutions Architect sedang menganalisis 4 input Anda...";
            }
        }
        if (genBtn) genBtn.disabled = true;

        try {
            const response = await fetch("/api/recommend", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    category: state.type,
                    modules: state.modules,
                    notes: notesInput?.value || "",
                    clientName: nameInput?.value || "",
                    lang: currentLang,
                }),
            });

            if (!response.ok) throw new Error(`API status ${response.status}`);
            const data = await response.json();
            if (!data.recommendedStack || !data.architectureSummary)
                throw new Error("Invalid AI payload");
            renderGeneratedResult(data, true);
        } catch (err) {
            console.warn(
                "AI endpoint fallback (normal on local Live Server):",
                err.message,
            );
            await new Promise((r) => setTimeout(r, 700));
            renderGeneratedResult(buildLocalFallback(), false);
        } finally {
            if (loadingEl) loadingEl.classList.remove("active");
            if (genBtn) genBtn.disabled = false;
        }
    }

    function selectCard(card) {
        typeGroup
            .querySelectorAll(".choice-card")
            .forEach((c) => c.classList.remove("active"));
        card.classList.add("active");
        state.key = card.getAttribute("data-key");
        state.type = card.getAttribute("data-type");
        updateReadyChecklist();
    }

    typeGroup.querySelectorAll(".choice-card").forEach((card) => {
        card.onclick = () => selectCard(card);
    });

    chipsGroup.querySelectorAll(".mod-chip").forEach((chip) => {
        chip.onclick = () => {
            chip.classList.toggle("active");
            const val = chip.getAttribute("data-mod");
            if (chip.classList.contains("active")) {
                if (!state.modules.includes(val)) state.modules.push(val);
            } else {
                state.modules = state.modules.filter((m) => m !== val);
            }
            updateReadyChecklist();
        };
    });

    if (notesInput) notesInput.oninput = updateReadyChecklist;
    if (nameInput) nameInput.oninput = updateReadyChecklist;
    if (genBtn) genBtn.onclick = generateWithAI;

    if (copyBtn) {
        copyBtn.onclick = async () => {
            const text = document.getElementById("briefText").textContent;
            try {
                await navigator.clipboard.writeText(text);
                toast.textContent = isEn
                    ? "✓ Brief copied to clipboard."
                    : "✓ Draf brief berhasil disalin.";
            } catch {
                toast.textContent = isEn
                    ? "Copy manually from the box above."
                    : "Salin manual teks pada kotak di atas.";
            }
            setTimeout(() => (toast.textContent = ""), 3000);
        };
    }

    // Only populate the checklist on load — NO hardcoded recommendation shown!
    updateReadyChecklist();

    return {
        selectByKey(key) {
            const target = typeGroup.querySelector(
                `.choice-card[data-key="${key}"]`,
            );
            if (target) selectCard(target);
            if (genBtn) {
                genBtn.classList.remove("btn-pulse-hint");
                void genBtn.offsetWidth;
                genBtn.classList.add("btn-pulse-hint");
            }
        },
    };
}

/* 12. Bilingual Filterable FAQ */
function renderFaq() {
    const filtersWrap = document.getElementById("faqFilters");
    const listWrap = document.getElementById("faqList");
    if (!filtersWrap || !listWrap) return;

    const data = FAQ_DATA[currentLang];

    filtersWrap.innerHTML = data.filters
        .map(
            (f, i) =>
                `<button class="faq-filter ${i === 0 ? "active" : ""}" data-cat="${f.cat}" data-cursor="FILTER">${f.label}</button>`,
        )
        .join("");

    listWrap.innerHTML = data.items
        .map(
            (item, i) => `
      <div class="faq-item ${i === 0 ? "open" : ""}" data-cat="${item.cat}">
        <button class="faq-trigger" aria-expanded="${i === 0 ? "true" : "false"}" data-cursor="BUKA">
          <span class="mono faq-num">0${i + 1}</span>
          <span class="faq-q">${item.q}</span>
          <span class="faq-icon" aria-hidden="true"></span>
        </button>
        <div class="faq-body"><div class="faq-body-inner"><p>${item.a}</p></div></div>
      </div>`,
        )
        .join("");

    const items = listWrap.querySelectorAll(".faq-item");
    items.forEach((item) => {
        const btn = item.querySelector(".faq-trigger");
        btn.onclick = () => {
            const isOpen = item.classList.contains("open");
            items.forEach((o) => {
                o.classList.remove("open");
                o.querySelector(".faq-trigger")?.setAttribute(
                    "aria-expanded",
                    "false",
                );
            });
            if (!isOpen) {
                item.classList.add("open");
                btn.setAttribute("aria-expanded", "true");
            }
        };
    });

    filtersWrap.querySelectorAll(".faq-filter").forEach((fBtn) => {
        fBtn.onclick = () => {
            const cat = fBtn.getAttribute("data-cat");
            filtersWrap
                .querySelectorAll(".faq-filter")
                .forEach((b) => b.classList.remove("active"));
            fBtn.classList.add("active");

            let firstOpened = false;
            items.forEach((item) => {
                const match =
                    cat === "all" || item.getAttribute("data-cat") === cat;
                item.classList.toggle("hidden", !match);
                item.classList.remove("open");
                item.querySelector(".faq-trigger")?.setAttribute(
                    "aria-expanded",
                    "false",
                );
                if (match && !firstOpened) {
                    item.classList.add("open");
                    item.querySelector(".faq-trigger")?.setAttribute(
                        "aria-expanded",
                        "true",
                    );
                    firstOpened = true;
                }
            });
        };
    });
}

/* 13. Interactive Kinetic Footer Wordmark */
function initKineticFooterWordmark() {
    const btn = document.getElementById("footerWordmark");
    const textWrap = document.getElementById("wmText");
    const modeBadge = document.getElementById("wmModeBadge");
    if (!btn || !textWrap) return;

    const original = textWrap.textContent.trim();
    const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#";

    textWrap.innerHTML = original
        .split("")
        .map((ch, i) =>
            ch === " "
                ? `<span class="wm-char wm-space" style="--d:${i * 22}ms">&nbsp;</span>`
                : `<span class="wm-char" data-orig="${ch}" style="--d:${i * 24}ms">${ch}</span>`,
        )
        .join("");

    const chars = Array.from(
        textWrap.querySelectorAll(".wm-char:not(.wm-space)"),
    );
    const modes = [
        {
            cls: "fx-wave",
            label: "FX 01 // COBALT WAVE + DECODE",
            scramble: true,
        },
        {
            cls: "fx-flip",
            label: "FX 02 // 3D ARCHITECTURAL FLIP",
            scramble: false,
        },
        {
            cls: "fx-elastic",
            label: "FX 03 // ELASTIC SWEEP PULSE",
            scramble: true,
        },
    ];

    let modeIdx = 0;
    let scrambleTimer = null;

    function runScramble() {
        clearInterval(scrambleTimer);
        let step = 0;
        scrambleTimer = setInterval(() => {
            chars.forEach((span, idx) => {
                span.textContent =
                    idx < step
                        ? span.getAttribute("data-orig")
                        : glyphs[Math.floor(Math.random() * glyphs.length)];
            });
            step += 1.4;
            if (step >= chars.length + 2) {
                clearInterval(scrambleTimer);
                chars.forEach(
                    (span) =>
                        (span.textContent = span.getAttribute("data-orig")),
                );
            }
        }, 28);
    }

    btn.addEventListener("click", () => {
        const current = modes[modeIdx];
        modeIdx = (modeIdx + 1) % modes.length;
        btn.classList.remove("fx-wave", "fx-flip", "fx-elastic", "sweeping");
        void btn.offsetWidth;
        btn.classList.add(current.cls, "sweeping");
        if (modeBadge) modeBadge.textContent = current.label;
        if (current.scramble) runScramble();
    });
}
