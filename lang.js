const translations = {
    en: {
        home: "Home",
        profile: "Profile",
        services: "Our Services",
        fleet: "Fleet",
        gallery: "Gallery",
        contact: "Contact Us",

        heroSubtitle: "Surya Transport has experience and expertise in the transportation sector, and always provides the best service for every customer.",
        heroBtn: "Learn More",

        profileTitle: "Company Profile",
        operationalTime: "Operational Time",
        generalInfo: "General Information",
        garage: "Garage",
        profileP1: "PT. Surya Mitra Tirta Kencana is a transport service company based in Surabaya, Indonesia. We provide transport solutions for your business using a combination of trucks, trailers with tanks, ISO tanks, open boxes, wing boxes, and containers.",
        profileP2: "The company was first established in the 1970s by our CEO, who is still actively involved today. We are a solid, growing company supported by dedicated and highly experienced staff in the transportation industry.",
        profileP3: "Within the second generation of our family business, we continue to grow by combining experience and expertise to serve our customers. We began by operating a single used truck in the 1970s, and have now expanded into hundreds of fleets serving a wide range of clients, from small businesses to multinational companies in Indonesia.",

        servicesTitle: "Our Services",
        service1Title: "Transportation Services",
        service1Text: "We provide transportation services using a variety of Heavy Duty (HD) trucks. Equipped with Light Duty and Heavy Duty trucks, including Mild Steel, Stainless Steel, and ISO tanks with various capacities. For solid cargo, we have drop-side, wingbox, container, and regular box trucks to suit your business needs.",
        service2Title: "Environment & Safety",
        service2Text: "We are committed to reducing environmental impact by using EURO-compliant vehicles, recycled materials, and safe waste management. “Serve The Best” is our motto — ensuring safety both on the road and in our facilities.",
        service3Title: "Education",
        service3Text: "We collaborate with local mechanic schools, providing students with hands-on experience in our workshop as part of our Corporate Social Responsibility program.",

        fleetTitle: "Our Fleet",
        fleetSub: "We provide a wide range of fleets to meet your logistics and transportation needs — from liquid tanks to heavy-duty containers.",

        galleryTitle: "Gallery",
        gallerySub: "A glimpse of our fleet and daily operations delivering trusted transportation services.",

        contactTitle: "Operational Time & Contact",
        contactOpTime: "Operational Time",
        contactOffice: "Office",
        contactFax: "Fax",
        contactEmail: "Email",

        footerOffice: "Head Office",
        footerContact: "Contact",
        footerCopy: "© 2025 PT. Surya Mitra Tirta Kencana. All rights reserved."
    },

    id: {
        home: "Beranda",
        profile: "Profil",
        services: "Layanan Kami",
        fleet: "Armada",
        gallery: "Galeri",
        contact: "Kontak",

        heroSubtitle: "Surya Transport memiliki pengalaman dan keahlian di bidang transportasi serta selalu memberikan pelayanan terbaik bagi setiap pelanggan.",
        heroBtn: "Pelajari Lebih Lanjut",

        profileTitle: "Profil Perusahaan",
        operationalTime: "Waktu Operasional",
        generalInfo: "Informasi Umum",
        garage: "Garasi",
        profileP1: "PT. Surya Mitra Tirta Kencana adalah perusahaan jasa transportasi yang berbasis di Surabaya, Indonesia. Kami menyediakan solusi transportasi untuk bisnis Anda dengan kombinasi truk tangki, trailer, ISO tank, open box, wing box, dan kontainer.",
        profileP2: "Perusahaan ini pertama kali didirikan pada tahun 1970-an oleh CEO kami yang hingga kini masih aktif terlibat. Kami adalah perusahaan yang solid dan terus berkembang, didukung oleh staf yang berdedikasi dan berpengalaman di industri transportasi.",
        profileP3: "Memasuki generasi kedua bisnis keluarga, kami terus berkembang dengan menggabungkan pengalaman dan keahlian untuk melayani pelanggan. Kami memulai bisnis dengan satu truk bekas pada tahun 1970-an dan kini memiliki ratusan armada yang melayani berbagai pelanggan mulai dari usaha kecil hingga perusahaan multinasional di Indonesia.",

        servicesTitle: "Layanan Kami",
        service1Title: "Jasa Transportasi",
        service1Text: "Kami menyediakan layanan transportasi dengan berbagai jenis truk Heavy Duty (HD). Dilengkapi dengan truk Light Duty dan Heavy Duty, termasuk tangki Mild Steel, Stainless Steel, dan ISO dengan berbagai kapasitas. Untuk muatan padat, kami memiliki drop-side, wingbox, kontainer, dan box standar.",
        service2Title: "Lingkungan & Keselamatan",
        service2Text: "Kami berkomitmen untuk mengurangi dampak lingkungan dengan menggunakan kendaraan yang memenuhi standar EURO, bahan daur ulang, dan pengelolaan limbah yang aman. “Serve The Best” adalah motto kami — memastikan keselamatan baik di jalan maupun di fasilitas kami.",
        service3Title: "Pendidikan",
        service3Text: "Kami bekerja sama dengan sekolah teknik lokal, memberikan pengalaman kerja langsung kepada siswa di bengkel kami sebagai bagian dari program Tanggung Jawab Sosial Perusahaan (CSR).",

        fleetTitle: "Armada Kami",
        fleetSub: "Kami menyediakan berbagai jenis armada untuk memenuhi kebutuhan logistik dan transportasi Anda — dari tangki cair hingga kontainer berkapasitas besar.",

        galleryTitle: "Galeri",
        gallerySub: "Sekilas tentang armada dan kegiatan operasional kami dalam memberikan layanan transportasi terpercaya.",

        contactTitle: "Waktu Operasional & Kontak",
        contactOpTime: "Waktu Operasional",
        contactOffice: "Kantor",
        contactFax: "Faks",
        contactEmail: "Surel",

        footerOffice: "Kantor Pusat",
        footerContact: "Kontak",
        footerCopy: "© 2025 PT. Surya Mitra Tirta Kencana. Hak cipta dilindungi undang-undang."
    }
};

// toggle flag & language
const langButtons = document.querySelectorAll('.lang-btn');
const langElements = document.querySelectorAll('[data-lang-key]');
let currentLang = 'en';

langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const selectedLang = btn.dataset.lang;
        if (selectedLang !== currentLang) {
            currentLang = selectedLang;

            // aktifkan flag
            langButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // ubah semua teks
            langElements.forEach(el => {
                const key = el.dataset.langKey;
                if (translations[selectedLang][key]) {
                    el.textContent = translations[selectedLang][key];
                }
            });
        }
    });
});