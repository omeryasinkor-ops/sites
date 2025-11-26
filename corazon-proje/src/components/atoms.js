// ATOM: Buton
export const Button = (text, type = 'primary', onClickFn = '') => 
    `<button class="btn btn-${type}" onclick="${onClickFn}">${text}</button>`;

// ATOM: Giriş Kutusu (Input)
export const Input = (placeholder, type = 'text') => 
    `<input type="${type}" class="input-field" placeholder="${placeholder}">`;

// ATOM: Başlık
export const Title = (text) => 
    `<h2 style="color:#333; border-bottom:2px solid #e91e63; display:inline-block; padding-bottom:5px;">${text}</h2>`;

// ATOM: Seçim Kutusu (Select Box) - YENİ!
export function SelectBox(label, options, id) {
    if (!options || options.length === 0) return '';
    
    // Seçenekleri <option> etiketine çevirir
    const optionsHTML = options.map(opt => `<option value="${label}: ${opt}">${opt}</option>`).join('');
    
    return `
        <select id="select-${id}" class="select-box">
            ${optionsHTML}
        </select>
    `;
}