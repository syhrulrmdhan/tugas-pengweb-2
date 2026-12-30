/**
 * Nusantara DigiLib & Archive - Main Application Script
 * Vanilla JavaScript (ES6+)
 */

// Data Koleksi Lengkap (15 Koleksi Naskah, Buku, Arsip, & Jurnal)
const catalogData = [
    {
        id: "DC-001",
        title: "Babad Tanah Jawa (Naskah Pegon)",
        category: "naskah",
        year: 1837,
        author: "Pangeran Ngabehi Yasadipura",
        publisher: "Keraton Surakarta Hadiningrat",
        views: 14200,
        desc: "Manuskrip sejarah Pulau Jawa yang memuat silsilah raja-raja serta mitologi Jawa Klasik.",
        cover: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80",
        ocrText: "Punika serat Babad Tanah Jawa, ingkang nyariyosaken sejarah para nata ing tanah Jawi...",
        pages: 245
    },
    {
        id: "DC-002",
        title: "Kakawin Nagarakretagama (Desawarnana)",
        category: "naskah",
        year: 1365,
        author: "Empu Prapanca",
        publisher: "Kerajaan Majapahit",
        views: 22400,
        desc: "Kakawin Jawa Kuno menceritakan tata negara, kondisi geografi, dan perjalanan Raja Hayam Wuruk.",
        cover: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=600&q=80",
        ocrText: "Om awignam astu. Ndan tatwaning Wilwatikta nagara praja gung pinuja...",
        pages: 112
    },
    {
        id: "DC-003",
        title: "Kakawin Sutasoma",
        category: "naskah",
        year: 1380,
        author: "Empu Tantular",
        publisher: "Perpustakaan Kuno Majapahit",
        views: 31000,
        desc: "Manuskrip lontar terkenal yang memuat semboyan kebangsaan Indonesia: Bhinneka Tunggal Ika.",
        cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=600&q=80",
        ocrText: "Rwaneka dhatu winuwus Buddha Wiswa, Bhinneka tunggal ika tan hana dharma mangrwa...",
        pages: 148
    },
    {
        id: "DC-004",
        title: "Serat Centhini (Jilid I)",
        category: "naskah",
        year: 1814,
        author: "Adipati Anom (Pakubuwana V)",
        publisher: "Istana Surakarta",
        views: 18700,
        desc: "Ensiklopedi kebudayaan, keagamaan, ilmu pengetahuan, dan kebiasaan masyarakat Jawa abad 19.",
        cover: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=600&q=80",
        ocrText: "Tembang Sinom: Kang amomong putra ratu, lampahing carita praja...",
        pages: 410
    },
    {
        id: "DC-005",
        title: "Max Havelaar: Multatuli",
        category: "buku",
        year: 1860,
        author: "Eduard Douwes Dekker",
        publisher: "J. de Ruyter (Amsterdam)",
        views: 28900,
        desc: "Novel satir kultural yang membongkar kesewenang-wenangan sistem tanam paksa di Lebak, Banten.",
        cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80",
        ocrText: "Ik ben makelaar in koffie, en woon op de Lauriergracht No 37...",
        pages: 320
    },
    {
        id: "DC-006",
        title: "Habis Gelap Terbitlah Terang",
        category: "buku",
        year: 1911,
        author: "R.A. Kartini (ed. J.H. Abendanon)",
        publisher: "G. Kolff & Co.",
        views: 42100,
        desc: "Kumpulan surat korespondensi R.A. Kartini mengenai emansipasi, pendidikan, dan pemikiran kebudayaan.",
        cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80",
        ocrText: "Door Duisternis tot Licht. Gedachten over en voor het Javaansche volk...",
        pages: 280
    },
    {
        id: "DC-007",
        title: "Indonesia Menggugat",
        category: "buku",
        year: 1930,
        author: "Ir. Soekarno",
        publisher: "Pengadilan Landraad Bandung",
        views: 39500,
        desc: "Naskah pembelaan pidato Bung Karno saat diadili oleh pemerintah kolonial Belanda di Bandung.",
        cover: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80",
        ocrText: "Kaum Imperialis yang terhormat, imperialisme adalah suatu paham yang timbul karena kebutuhan kapitalisme...",
        pages: 160
    },
    {
        id: "DC-008",
        title: "History of Java (Vol I & II)",
        category: "buku",
        year: 1817,
        author: "Thomas Stamford Raffles",
        publisher: "Black, Parbury, and Allen (London)",
        views: 26400,
        desc: "Catatan etnografi mendalam mengenai adat, flora, fauna, dan artefak purbakala di Jawa.",
        cover: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=600&q=80",
        ocrText: "The island of Java, one of the most considerable and fertile of the Eastern Archipelago...",
        pages: 580
    },
    {
        id: "DC-009",
        title: "Peta Topografi Batavia & Sekitarnya",
        category: "arsip",
        year: 1912,
        author: "Topographische Inrichting Batavia",
        publisher: "Government Printing Office",
        views: 9500,
        desc: "Peta pemetaan wilayah Batavia kolonial skala tinggi menunjukkan jaringan trem, pelabuhan, dan kanal.",
        cover: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=600&q=80",
        ocrText: "[Peta Geografis] Batavia Centrum, Tandjong Priok, Weltevreden, Meester Cornelis...",
        pages: 1
    },
    {
        id: "DC-010",
        title: "Dokumentasi Proklamasi 1945",
        category: "arsip",
        year: 1945,
        author: "IPPHOS (Frans & Alex Mendur)",
        publisher: "Arsip Nasional Republik Indonesia",
        views: 52000,
        desc: "Kumpulan foto bersejarah pembacaan teks proklamasi dan pengibaran Sang Saka Merah Putih.",
        cover: "https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&w=600&q=80",
        ocrText: "PROKLAMASI. Kami bangsa Indonesia dengan ini menyatakan Kemerdekaan Indonesia...",
        pages: 6
    },
    {
        id: "DC-011",
        title: "Peta Jalur Rempah Nusantara Abad 16",
        category: "arsip",
        year: 1596,
        author: "Jan Huyghen van Linschoten",
        publisher: "Kartografi Portugis & Belanda",
        views: 17800,
        desc: "Peta navigasi pelayaran kuno menuju kepulauan Maluku sebagai pusat perdagangan rempah dunia.",
        cover: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=600&q=80",
        ocrText: "Insulae Moluccae celeberrimae ob maximam aromatum copiam quam per totum terrarum orbem transmittunt...",
        pages: 1
    },
    {
        id: "DC-012",
        title: "Edisi Perdana Surat Kabar Medan Prijaji",
        category: "arsip",
        year: 1907,
        author: "Tirto Adhi Soerjo",
        publisher: "NV Medan Prijaji (Bandung)",
        views: 14900,
        desc: "Surat kabar berbahasa Melayu pertama yang dikelola oleh bumiputra sebagai sarana perjuangan pers.",
        cover: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=600&q=80",
        ocrText: "Medan Prijaji: Soerat kabar voor de inlandsche bevolking. Soeara bagi keadilan bangsa terperintah...",
        pages: 12
    },
    {
        id: "DC-013",
        title: "Studi Sistem Pengairan Subak di Bali",
        category: "jurnal",
        year: 2021,
        author: "Dr. Wayan Sudharma",
        publisher: "Jurnal Kebudayaan Nusantara",
        views: 4300,
        desc: "Analisis sosiologis dan ekologis sistem irigasi berlandaskan filosofi Tri Hita Karana.",
        cover: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80",
        ocrText: "Abstrak: Penelitian ini mengevaluasi keberlanjutan arsitektur subak di era modernisasi pertanian...",
        pages: 18
    },
    {
        id: "DC-014",
        title: "Preservasi Digital Manuskrip Lontar Bali",
        category: "jurnal",
        year: 2023,
        author: "Prof. I Gede Pasek & Tim",
        publisher: "Jurnal Ilmu Perpustakaan & Informasi",
        views: 6800,
        desc: "Metodologi alih media dan kompresi Citra 300 DPI untuk penyelamatan manuskrip lontar lapuk.",
        cover: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=600&q=80",
        ocrText: "Studi kasus teknik alih media lontar menggunakan scanner spektroskopi tanpa merusak serat daun...",
        pages: 24
    },
    {
        id: "DC-015",
        title: "Kajian Arsitektur Rumah Gadang Minangkabau",
        category: "jurnal",
        year: 2019,
        author: "Ir. Eko Alvares, M.Si.",
        publisher: "Jurnal Riset Kebudayaan Sumatra",
        views: 8900,
        desc: "Analisis struktur konstruksi kayu tahan gempa dan makna simbolis ukiran tradisional Minangkabau.",
        cover: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80",
        ocrText: "Struktur pasak kayu fleksibel pada Rumah Gadang terbukti secara empiris meredam getaran seismik...",
        pages: 31
    }
];

// State Aplikasi
let state = {
    items: [...catalogData],
    activeCategory: 'all',
    searchQuery: '',
    sortBy: 'populer',
    bookmarks: JSON.parse(localStorage.getItem('digilib_bookmarks')) || [],
    currentItem: null
};

// Inisialisasi Aplikasi Saat Halaman Selesai Dimuat
document.addEventListener('DOMContentLoaded', () => {
    renderCatalog();
    updateBookmarkBadge();
    initChart();
    setupEventListeners();
});

// Render Katalog Utama
function renderCatalog() {
    const grid = document.getElementById('catalog-grid');
    if (!grid) return;
    grid.innerHTML = '';

    // Filter Kategori dan Pencarian
    let filtered = state.items.filter(item => {
        const matchCategory = state.activeCategory === 'all' || item.category === state.activeCategory;
        const matchSearch = item.title.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
                            item.author.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
                            item.desc.toLowerCase().includes(state.searchQuery.toLowerCase());
        return matchCategory && matchSearch;
    });

    // Pengurutan (Sorting)
    filtered.sort((a, b) => {
        if (state.sortBy === 'populer') return b.views - a.views;
        if (state.sortBy === 'terbaru') return b.year - a.year;
        if (state.sortBy === 'lama') return a.year - b.year;
        if (state.sortBy === 'az') return a.title.localeCompare(b.title);
    });

    if (filtered.length === 0) {
        grid.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 40px; color: var(--text-secondary);">
            <i class="fa-solid fa-folder-open" style="font-size: 48px; margin-bottom: 12px;"></i>
            <p>Koleksi tidak ditemukan untuk kata kunci atau kategori tersebut.</p>
        </div>`;
        return;
    }

    filtered.forEach(item => {
        const isBookmarked = state.bookmarks.includes(item.id);
        const card = document.createElement('article');
        card.className = 'item-card';
        card.innerHTML = `
            <div class="card-img-wrap">
                <img src="${item.cover}" alt="${item.title}">
                <span class="badge-category">${item.category}</span>
            </div>
            <div class="card-content">
                <h3 class="card-title">${item.title}</h3>
                <div class="card-meta">
                    <span><i class="fa-regular fa-user"></i> ${item.author}</span> • 
                    <span><i class="fa-regular fa-calendar"></i> ${item.year}</span>
                </div>
                <p class="card-desc">${item.desc}</p>
                <div class="card-actions">
                    <button class="btn-card-primary" onclick="openReader('${item.id}')">
                        <i class="fa-solid fa-book-open"></i> Baca / Detail
                    </button>
                    <button class="btn-card-bookmark ${isBookmarked ? 'saved' : ''}" onclick="toggleBookmark('${item.id}')" title="Simpan ke Rak">
                        <i class="fa-${isBookmarked ? 'solid' : 'regular'} fa-bookmark"></i>
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Simpan / Hapus Koleksi dari Rak Saya (Bookmarks)
function toggleBookmark(id) {
    const index = state.bookmarks.indexOf(id);
    if (index === -1) {
        state.bookmarks.push(id);
    } else {
        state.bookmarks.splice(index, 1);
    }
    localStorage.setItem('digilib_bookmarks', JSON.stringify(state.bookmarks));
    updateBookmarkBadge();
    renderCatalog();
    renderBookmarksList();
}

function updateBookmarkBadge() {
    const countEl = document.getElementById('bookmark-count');
    if (countEl) countEl.innerText = state.bookmarks.length;
}

function renderBookmarksList() {
    const container = document.getElementById('bookmark-list');
    if (!container) return;
    container.innerHTML = '';

    const savedItems = state.items.filter(i => state.bookmarks.includes(i.id));

    if (savedItems.length === 0) {
        container.innerHTML = '<p style="text-align:center; color: var(--text-secondary);">Belum ada koleksi yang disimpan di Rak Saya.</p>';
        return;
    }

    savedItems.forEach(item => {
        const div = document.createElement('div');
        div.style.cssText = 'display:flex; justify-content:space-between; align-items:center; padding:12px 0; border-bottom:1px solid var(--border-color);';
        div.innerHTML = `
            <div>
                <strong>${item.title}</strong>
                <div style="font-size:12px; color:var(--text-secondary);">${item.author} (${item.year})</div>
            </div>
            <div>
                <button onclick="openReader('${item.id}')" class="btn-secondary" style="font-size:12px;">Buka</button>
                <button onclick="toggleBookmark('${item.id}')" style="background:none; border:none; color:red; cursor:pointer; margin-left:8px;"><i class="fa-solid fa-trash"></i></button>
            </div>
        `;
        container.appendChild(div);
    });
}

// Buka Modal Viewer Dokumen
function openReader(id) {
    const item = state.items.find(i => i.id === id);
    if (!item) return;

    state.currentItem = item;
    document.getElementById('reader-title').innerText = item.title;
    document.getElementById('reader-img').src = item.cover;
    document.getElementById('ocr-text').innerText = item.ocrText;

    const metaList = document.getElementById('metadata-details');
    metaList.innerHTML = `
        <li><strong>dc.identifier:</strong> ${item.id}</li>
        <li><strong>dc.title:</strong> ${item.title}</li>
        <li><strong>dc.creator:</strong> ${item.author}</li>
        <li><strong>dc.publisher:</strong> ${item.publisher}</li>
        <li><strong>dc.date:</strong> ${item.year}</li>
        <li><strong>dc.type:</strong> ${item.category}</li>
        <li><strong>dc.format:</strong> Digital PDF/A (300 DPI)</li>
        <li><strong>dc.language:</strong> ind / jav / ned / eng</li>
    `;

    updateCitation();
    document.getElementById('reader-modal').classList.add('active');
}

// Format Generator Sitasi
function updateCitation() {
    if (!state.currentItem) return;
    const format = document.getElementById('citation-format').value;
    const item = state.currentItem;
    let text = '';

    if (format === 'apa') {
        text = `${item.author}. (${item.year}). ${item.title}. ${item.publisher}. Nusantara DigiLib Archive.`;
    } else if (format === 'mla') {
        text = `${item.author}. "${item.title}." ${item.publisher}, ${item.year}. Nusantara DigiLib Archive.`;
    } else if (format === 'chicago') {
        text = `${item.author}. ${item.title}. ${item.publisher}, ${item.year}.`;
    } else if (format === 'bibtex') {
        text = `@book{${item.id},\n  author = {${item.author}},\n  title = {${item.title}},\n  year = {${item.year}},\n  publisher = {${item.publisher}}\n}`;
    }

    document.getElementById('citation-output').value = text;
}

// Setup Seluruh Event Listener
function setupEventListeners() {
    const searchInput = document.getElementById('global-search');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            state.searchQuery = e.target.value;
            renderCatalog();
        });
    }

    document.querySelectorAll('.filter-tabs .tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-tabs .tab-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            state.activeCategory = e.target.dataset.category;
            renderCatalog();
        });
    });

    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            state.sortBy = e.target.value;
            renderCatalog();
        });
    }

    document.querySelectorAll('.tag-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const tag = btn.dataset.tag;
            if (searchInput) searchInput.value = tag;
            state.searchQuery = tag;
            renderCatalog();
        });
    });

    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const icon = themeBtn.querySelector('i');
            if (document.body.classList.contains('dark-mode')) {
                icon.className = 'fa-solid fa-sun';
            } else {
                icon.className = 'fa-solid fa-moon';
            }
        });
    }

    const bookmarkBtn = document.getElementById('bookmark-btn');
    if (bookmarkBtn) {
        bookmarkBtn.addEventListener('click', () => {
            renderBookmarksList();
            document.getElementById('bookmark-modal').classList.add('active');
        });
    }

    const contributeBtn = document.getElementById('contribute-btn');
    if (contributeBtn) {
        contributeBtn.addEventListener('click', () => {
            document.getElementById('contribute-modal').classList.add('active');
        });
    }

    document.querySelectorAll('.btn-close').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.modal-backdrop').forEach(m => m.classList.remove('active'));
        });
    });

    document.querySelectorAll('.reader-tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.reader-tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            
            e.target.classList.add('active');
            document.getElementById(`tab-${e.target.dataset.tab}`).classList.add('active');
        });
    });

    const citationSelect = document.getElementById('citation-format');
    if (citationSelect) citationSelect.addEventListener('change', updateCitation);

    const copyBtn = document.getElementById('copy-citation');
    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            const textarea = document.getElementById('citation-output');
            textarea.select();
            navigator.clipboard.writeText(textarea.value);
            alert('Sitasi berhasil disalin ke clipboard!');
        });
    }

    const subForm = document.getElementById('submission-form');
    if (subForm) {
        subForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Pengajuan digitalisasi berhasil dikirim!');
            document.getElementById('contribute-modal').classList.remove('active');
            e.target.reset();
        });
    }
}

// Inisialisasi Chart Statistik
function initChart() {
    const canvas = document.getElementById('collectionChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Buku Digital', 'Naskah Kuno', 'Dokumen Arsip', 'Jurnal Ilmiah'],
            datasets: [{
                label: 'Jumlah Koleksi Digital',
                data: [24520, 3890, 15400, 8120],
                backgroundColor: [
                    'rgba(30, 58, 138, 0.8)',
                    'rgba(13, 148, 136, 0.8)',
                    'rgba(217, 119, 6, 0.8)',
                    'rgba(71, 85, 105, 0.8)'
                ],
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: true } }
        }
    });
}