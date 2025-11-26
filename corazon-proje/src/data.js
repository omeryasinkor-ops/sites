export const menuItems = [
    { id: 'home', title: 'Ana Sayfa', icon: '🏠' },
    { id: 'discount', title: 'İndirimler', icon: '🔥' },
    { id: 'food', title: 'Yemek', icon: '🍔' },
    { id: 'men', title: 'Erkek Giyim', icon: '👔' },
    { id: 'women', title: 'Kadın Giyim', icon: '👗' },
    { id: 'cosmetic', title: 'Kozmetik', icon: '💄' },
    { id: 'electronic', title: 'Elektronik', icon: '💻' },
    { id: 'cart', title: 'Sepetim', icon: '🛒' },
    { id: 'login', title: 'Giriş Yap', icon: '🔑' },
    { id: 'register', title: 'Kayıt Ol', icon: '📝' },
];

export const productsDB = {
    food: [
        { title: 'Hamburger Menü', price: 180, img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500' },
        { title: 'Pepperoni Pizza', price: 240, img: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500' },
        { title: 'Sushi Seti', price: 320, img: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500' },
        { title: 'Sezar Salata', price: 140, img: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=500' },
        { title: 'Makarna Tabağı', price: 160, img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500' }
    ],
    men: [
        { title: 'Kot Ceket', price: 950, img: 'https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?w=500', variantLabel: 'Beden', variants: ['S', 'M', 'L', 'XL'] },
        { title: 'Spor Ayakkabı', price: 1400, img: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=500', variantLabel: 'Numara', variants: ['40', '41', '42', '43'] },
        { title: 'Klasik Takım', price: 3500, img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500', variantLabel: 'Beden', variants: ['48', '50', '52', '54'] },
        { title: 'Beyaz T-Shirt', price: 250, img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500', variantLabel: 'Beden', variants: ['S', 'M', 'L', 'XL'] },
        { title: 'Kol Saati', price: 800, img: 'https://images.unsplash.com/photo-1617317376997-8748e6862c01?w=500', variantLabel: 'Kordon', variants: ['Deri', 'Metal', 'Silikon'] }
    ],
    women: [
        { title: 'Yazlık Elbise', price: 750, img: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500', variantLabel: 'Beden', variants: ['XS', 'S', 'M', 'L'] },
        { title: 'Deri Çanta', price: 550, img: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500', variantLabel: 'Renk', variants: ['Siyah', 'Kahverengi', 'Krem'] },
        { title: 'Topuklu Ayakkabı', price: 900, img: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500', variantLabel: 'Numara', variants: ['36', '37', '38', '39'] },
        { title: 'Güneş Gözlüğü', price: 400, img: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500' },
        { title: 'Jean Pantolon', price: 600, img: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500', variantLabel: 'Beden', variants: ['26', '28', '30', '32'] }
    ],
    electronic: [
        { title: 'Kablosuz Kulaklık', price: 1600, img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500', variantLabel: 'Renk', variants: ['Siyah', 'Beyaz', 'Kırmızı'] },
        { title: 'Akıllı Saat', price: 2800, img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500', variantLabel: 'Renk', variants: ['Gümüş', 'Uzay Grisi', 'Altın'] },
        { title: 'Laptop', price: 18000, img: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500', variantLabel: 'Renk', variants: ['Gri', 'Siyah'] },
        { title: 'Oyun Konsolu', price: 12000, img: 'https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=500' },
        { title: 'Fotoğraf Makinesi', price: 15000, img: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500' }
    ],
    cosmetic: [
        { title: 'Ruj Seti', price: 450, img: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500', variantLabel: 'Ton', variants: ['Kırmızı', 'Nude', 'Pembe'] },
        { title: 'Lüks Parfüm', price: 1200, img: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=500', variantLabel: 'Boyut', variants: ['50ml', '100ml'] },
        { title: 'Yüz Kremi', price: 300, img: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=500' },
        { title: 'Makyaj Fırçaları', price: 200, img: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500' },
        { title: 'Oje Seti', price: 150, img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=500' }
    ],
    discount: [
        { title: 'Bluetooth Hoparlör', price: 800, oldPrice: 1200, img: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500', variantLabel: 'Renk', variants: ['Mavi', 'Siyah'] },
        { title: 'Kışlık Mont', price: 1100, oldPrice: 2000, img: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500', variantLabel: 'Beden', variants: ['M', 'L', 'XL'] },
        { title: 'Tablet', price: 3500, oldPrice: 5000, img: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500', variantLabel: 'Hafıza', variants: ['64GB', '128GB'] },
        { title: 'Koşu Ayakkabısı', price: 900, oldPrice: 1500, img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', variantLabel: 'Numara', variants: ['40', '42', '44'] },
        { title: 'Sırt Çantası', price: 300, oldPrice: 600, img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500', variantLabel: 'Renk', variants: ['Siyah', 'Gri'] }
    ]
};