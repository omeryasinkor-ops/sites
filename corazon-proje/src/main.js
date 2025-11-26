import { menuItems, productsDB } from './data.js';
import { renderSidebar, renderCartPage, renderFormPage, renderProductGrid } from './components/organisms.js';

class App {
    constructor() {
        this.cart = [];
        this.activePageId = 'home';
        this.init();
    }

    init() {
        // 1. LocalStorage'dan sepeti geri yükle (Hafıza Özelliği)
        const savedCart = localStorage.getItem('corazonCart');
        if (savedCart) {
            this.cart = JSON.parse(savedCart);
        }

        window.app = this; 
        this.render();
        
        // Toast kapsayıcısını oluştur (DOM'a ekle)
        const toastContainer = document.createElement('div');
        toastContainer.id = 'toast-container';
        toastContainer.className = 'toast-container';
        document.body.appendChild(toastContainer);
    }

    // --- YARDIMCI FONKSİYONLAR ---
    
    // Verileri tarayıcı hafızasına kaydeder
    saveCartToLocal() {
        localStorage.setItem('corazonCart', JSON.stringify(this.cart));
    }

    // Modern Bildirim Gösterme (Alert yerine)
    showToast(message, type = 'success') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        // İkon seçimi
        const icon = type === 'success' ? '✅' : '🗑️';
        toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;

        container.appendChild(toast);

        // 3 saniye sonra sil
        setTimeout(() => {
            toast.style.animation = 'fadeOut 0.3s forwards';
            toast.addEventListener('animationend', () => {
                toast.remove();
            });
        }, 3000);
    }

    // --- SEPET İŞLEMLERİ ---

    addToCart(title, price, img, selectedOption) {
        let variantText = selectedOption ? selectedOption : null;
        this.cart.push({ title, price, img, variant: variantText });
        
        // Kaydet ve Bildirim Ver
        this.saveCartToLocal();
        this.showToast(`${title} sepete eklendi!`, 'success');
        
        this.render();
    }

    removeFromCart(index) {
        // Ürün adını alalım (bildirim için)
        const removedItem = this.cart[index].title;
        
        this.cart.splice(index, 1);
        
        // Kaydet ve Bildirim Ver
        this.saveCartToLocal();
        this.showToast(`${removedItem} sepetten silindi.`, 'danger');
        
        this.render();
    }

    handleAddToCart(id, title, price, img, hasVariants) {
        let selectedOption = null;
        if (hasVariants) {
            const selectElement = document.getElementById(`select-${id}`);
            if (selectElement) selectedOption = selectElement.value;
        }
        this.addToCart(title, price, img, selectedOption);
    }

    // --- ARAMA İŞLEMİ ---
    
    handleSearch(query) {
        if (!query || query.trim() === '') {
            this.activePageId = 'home';
            this.render();
            const inputs = document.getElementsByTagName('input'); 
            if(inputs.length > 0) inputs[0].focus();
            return;
        }

        this.activePageId = 'search-mode'; 
        let allProducts = [];
        Object.keys(productsDB).forEach(key => {
            const categoryProducts = productsDB[key].map(p => ({...p, categoryKey: key}));
            allProducts = allProducts.concat(categoryProducts);
        });

        const filteredProducts = allProducts.filter(product => 
            product.title.toLowerCase().includes(query.toLowerCase())
        );

        const appDiv = document.getElementById('app');
        const sidebarHTML = renderSidebar(menuItems, null, this.cart.length);
        const resultTitle = filteredProducts.length > 0 ? `"${query}" için sonuçlar` : `"${query}" için ürün bulunamadı.`;
        const contentHTML = renderProductGrid(resultTitle, filteredProducts, 'search-results');
        
        appDiv.innerHTML = sidebarHTML + contentHTML;
        
        const inputs = document.getElementsByTagName('input');
        if(inputs.length > 0) {
            inputs[0].value = query;
            inputs[0].focus();
        }
    }

    changePage(id) {
        this.activePageId = id;
        this.render();
    }

    render() {
        const appDiv = document.getElementById('app');
        const sidebarHTML = renderSidebar(menuItems, this.activePageId, this.cart.length);
        let contentHTML = '';

        if (this.activePageId === 'cart') contentHTML = renderCartPage(this.cart);
        else if (this.activePageId === 'login') contentHTML = renderFormPage('login');
        else if (this.activePageId === 'register') contentHTML = renderFormPage('register');
        else if (this.activePageId === 'home') {
            let mixedProducts = [];
            Object.keys(productsDB).forEach(key => {
                mixedProducts = mixedProducts.concat(productsDB[key].slice(0, 2).map(p => ({...p, categoryKey: key})));
            });
            contentHTML = renderProductGrid('Vitrin & Popüler Ürünler', mixedProducts, 'home-mixed');
        } else if (this.activePageId !== 'search-mode') {
            const currentMenu = menuItems.find(m => m.id === this.activePageId);
            const products = productsDB[this.activePageId] || [];
            contentHTML = renderProductGrid(currentMenu.title, products, this.activePageId);
        }

        appDiv.innerHTML = sidebarHTML + contentHTML;
        
        // Render sonrası Toast Container silindiyse tekrar eklemeyi garantiye al (Search yaparken vs.)
        if (!document.getElementById('toast-container')) {
            const toastContainer = document.createElement('div');
            toastContainer.id = 'toast-container';
            toastContainer.className = 'toast-container';
            document.body.appendChild(toastContainer);
        }
    }
}

new App();