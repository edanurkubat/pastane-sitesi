// js/modules/filterSearch.js
// Ürünler sayfasında kategori filtreleme ve arama işlevini yönetir.
// Filtre + arama birlikte çalışacak şekilde (AND mantığı) tasarlandı.

import { products } from '../data/products.js';
import { renderProducts } from './productRender.js';
import { categories } from '../data/categories.js';

let activeCategory = 'all';
let searchTerm = '';

function debounce(fn, delay = 250) {
    let timerId;
    return (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };
}

function applyFilters() {

    console.log('applyFilters çalıştı', { activeCategory, searchTerm }); // GEÇİCİ - test için
    const grid = document.getElementById('product-grid');

    const filtered = products.filter((product) => {
        const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
        const matchesSearch = product.name.toLocaleLowerCase('tr-TR').includes(searchTerm);
        return matchesCategory && matchesSearch;
    });

    renderProducts(grid, filtered);
}

function renderFilterButtons() {
    const wrap = document.getElementById('category-filters');
    if (!wrap) return;

    const allBtn = `<button class="filter-btn active" data-category="all">Tümü</button>`;
    const categoryBtns = categories
        .map((cat) => `<button class="filter-btn" data-category="${cat.id}">${cat.name}</button>`)
        .join('');

    wrap.innerHTML = allBtn + categoryBtns;

    wrap.querySelectorAll('.filter-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            wrap.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            activeCategory = btn.dataset.category;
            applyFilters();
        });
    });
}

function initSearchInput() {
    const input = document.getElementById('product-search');
    if (!input) return;

    const handleSearch = debounce((value) => {
        searchTerm = value.trim().toLocaleLowerCase('tr-TR');
        applyFilters();
    }, 300);

    input.addEventListener('input', (e) => handleSearch(e.target.value));
}

export function initProductsPage() {
    renderFilterButtons();
    initSearchInput();
    applyFilters(); // sayfa ilk açıldığında tüm ürünleri göster

    // Eğer index.html'den bir kategoriyle geldiyse (?kategori=cheesecake gibi),
    // URL parametresine göre filtreyi otomatik seç.
    const params = new URLSearchParams(window.location.search);
    const preselected = params.get('kategori');
    if (preselected) {
        const btn = document.querySelector(`.filter-btn[data-category="${preselected}"]`);
        if (btn) btn.click();
    }
}