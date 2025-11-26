import { createProductCard, createCartItem, SearchBar } from './molecules.js';
import { Title, Button, Input } from './atoms.js';

// 1. SIDEBAR ORGANİZMASI (Arama Çubuğu Eklendi)
export function renderSidebar(menuItems, activePageId, cartCount) {
    let menuHTML = menuItems.map(item => {
        // Sepet badge (rozet) kontrolü
        let badgeHTML = (item.id === 'cart' && cartCount > 0) ? `<span class="badge">${cartCount}</span>` : '';
        
        return `
            <div class="menu-item ${item.id === activePageId ? 'active' : ''}" onclick="window.app.changePage('${item.id}')">
                <span>${item.icon}</span>
                <span>${item.title}</span>
                ${badgeHTML}
            </div>
        `;
    }).join('');
    
    // Logo'nun altına SearchBar() fonksiyonunu çağırdık
    return `
        <div class="sidebar">
            <div class="logo">❤️ Corazon</div>
            ${SearchBar()} 
            ${menuHTML}
        </div>
    `;
}

// 2. SEPET SAYFASI ORGANİZMASI
export function renderCartPage(cart) {
    if (cart.length === 0) {
        return `
            <div class="main-content bg-plain">
                ${Title('Sepetim')}
                <p style="margin-top:20px; color:#666;">Sepetiniz boş.</p>
                <p onclick="window.app.changePage('home')" style="color:#e91e63; cursor:pointer; font-weight:bold;">Alışverişe Başla</p>
            </div>
        `;
    }

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    return `
        <div class="main-content bg-plain">
            ${Title('Sepetim')}
            <br><br>
            <div style="max-width: 600px;">
                ${cart.map((item, index) => createCartItem(item, index)).join('')}
                
                <div class="cart-total-box">
                    Toplam: ${total} TL
                </div>
                <br>
                ${Button('Ödemeye Geç', 'primary')}
            </div>
        </div>
    `;
}

// 3. FORM SAYFASI ORGANİZMASI (Giriş / Kayıt)
export function renderFormPage(type) {
    const isLogin = type === 'login';
    const title = isLogin ? 'Giriş Yap' : 'Kayıt Ol';
    
    return `
        <div class="main-content bg-plain" style="display:flex; align-items:center; justify-content:center;">
            <div class="form-container">
                <div style="text-align:center; margin-bottom:20px;">
                    <span style="font-size:3rem;">${isLogin ? '🔑' : '📝'}</span>
                    <h2>${title}</h2>
                </div>
                ${Input('E-posta', 'email')}
                ${Input('Şifre', 'password')}
                ${!isLogin ? Input('Şifre Tekrar', 'password') : ''}
                <div style="margin-top:20px; text-align:center;">
                    ${Button(title)}
                </div>
            </div>
        </div>
    `;
}

// 4. ÜRÜN LİSTELEME (GRID) ORGANİZMASI
export function renderProductGrid(title, products, categoryId) {
    const gridHTML = products.length > 0 
        ? `<div class="grid-container">${products.map((p, index) => createProductCard(p, index, categoryId)).join('')}</div>`
        : `<p style="color:#666;">Aradığınız kriterlere uygun ürün bulunamadı.</p>`;

    return `
        <div class="main-content bg-colorful">
            ${Title(title)}
            <br><br>
            ${gridHTML}
        </div>
    `;
}