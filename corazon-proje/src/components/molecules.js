import { Button, SelectBox } from './atoms.js';

// 1. ÜRÜN KARTI MOLEKÜLÜ
export function createProductCard(product, index, category) {
    const uniqueId = `${category}-${index}`;
    // Ürünün varyantı (seçeneği) var mı kontrol et
    const hasVariants = product.variants && product.variants.length > 0;

    const priceHTML = product.oldPrice 
        ? `<div class="price-tag"><span class="price">${product.price} TL</span> <span class="old-price">${product.oldPrice} TL</span></div>`
        : `<div class="price-tag"><span class="price">${product.price} TL</span></div>`;

    // Varsa SelectBox Atomunu çağır
    const selectHTML = hasVariants ? SelectBox(product.variantLabel, product.variants, uniqueId) : '';

    return `
        <div class="product-card">
            <img src="${product.img}" class="product-img" alt="${product.title}">
            <h3 style="margin:5px 0; font-size:1rem; color:#333;">${product.title}</h3>
            
            ${selectHTML}
            
            ${priceHTML}
            
            ${Button('Sepete Ekle', 'primary', `window.app.handleAddToCart('${uniqueId}', '${product.title}', ${product.price}, '${product.img}', ${hasVariants})`)}
        </div>
    `;
}

// 2. SEPET SATIRI MOLEKÜLÜ
export function createCartItem(item, index) {
    // Varsa varyant bilgisini (Beden: M gibi) göster
    const variantHTML = item.variant 
        ? `<div class="cart-variant">${item.variant}</div>` 
        : '';

    return `
        <div class="cart-item">
            <img src="${item.img}" class="cart-img">
            <div class="cart-info">
                <div style="font-weight:bold;">${item.title}</div>
                ${variantHTML}
                <div style="color:#e91e63;">${item.price} TL</div>
            </div>
            ${Button('Sil', 'danger', `window.app.removeFromCart(${index})`)}
        </div>
    `;
}

// 3. ARAMA ÇUBUĞU MOLEKÜLÜ (Search Bar)
export function SearchBar() {
    return `
        <div class="search-container" style="padding: 15px; border-bottom: 1px solid #eee;">
            <input type="text" 
                   class="select-box" 
                   style="cursor: text; background: #fff; border: 2px solid #eee; border-radius: 20px; padding-left: 15px;"
                   placeholder="Ürün ara..." 
                   oninput="window.app.handleSearch(this.value)">
        </div>
    `;
}