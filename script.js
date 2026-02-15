/* ============================================
   MHDI Cam Ranh Landing Page — JavaScript
   ============================================ */

// ============ NAVBAR ============
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

function toggleMobileMenu() {
    document.getElementById('navLinks').classList.toggle('mobile-open');
}

// Close mobile menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('navLinks').classList.remove('mobile-open');
    });
});

// ============ PRODUCT TABS ============
function switchProductTab(event, type) {
    document.querySelectorAll('.product-tab-btn').forEach(btn => btn.classList.remove('active'));
    event.currentTarget.classList.add('active');

    document.querySelectorAll('.product-pane').forEach(pane => {
        pane.classList.remove('active');
        if (pane.id === `pane-${type}`) {
            pane.classList.add('active');
            pane.style.animation = 'none';
            pane.offsetHeight;
            pane.style.animation = 'fadeIn 0.5s ease';
        }
    });
}

// ============ PRODUCT IMAGE VIEW TOGGLE ============
const productImages = {
    single: {
        perspective: 'assets/images/products/biet-thu-don-lap-phoi-canh.jpg',
        floorplan: 'assets/images/products/biet-thu-don-lap-mat-bang.jpg'
    },
    semi: {
        perspective: 'assets/images/products/biet-thu-song-lap-phoi-canh.jpg',
        floorplan: 'assets/images/products/biet-thu-song-lap-mat-bang.jpg'
    }
};

function switchView(type, view) {
    const img = document.getElementById(`img-${type}`);
    if (img && productImages[type]) {
        img.src = productImages[type][view];
    }
    // Update toggle buttons
    const pane = document.getElementById(`pane-${type}`);
    if (pane) {
        pane.querySelectorAll('.fp-view-toggle button').forEach(btn => {
            btn.classList.remove('active');
        });
        event.currentTarget.classList.add('active');
    }
}

// ============ LOCATION GALLERY ============
function switchLocationImage(element) {
    const mainImg = document.getElementById('mainLocationImage');
    if (mainImg) mainImg.src = element.src;

    document.querySelectorAll('.thumb-img').forEach(img => {
        img.classList.remove('active');
    });
    element.classList.add('active');
}

// ============ INVENTORY TABLE ============
const inventory = [
    { type: "Đơn Lập", block: "NO-1", code: "ĐL-**", area: "300.1", status: "Đang mở bán" },
    { type: "Đơn Lập", block: "NO-1", code: "ĐL-**", area: "302.5", status: "V.I.P" },
    { type: "Đơn Lập", block: "NO-1", code: "ĐL-**", area: "365.0", status: "Góc 2 MT" },
    { type: "Đơn Lập", block: "NO-4", code: "ĐL-**", area: "305.2", status: "V.I.P" },
    { type: "Đơn Lập", block: "NO-4", code: "ĐL-**", area: "296.0", status: "Đang mở bán" },
    { type: "Đơn Lập", block: "NO-4", code: "ĐL-**", area: "310.8", status: "Đang mở bán" },
    { type: "Đơn Lập", block: "NO-4", code: "ĐL-**", area: "340.5", status: "V.I.P" },
    { type: "Đơn Lập", block: "NO-1", code: "ĐL-**", area: "320.3", status: "Đang mở bán" },
    { type: "Song Lập", block: "NO-4", code: "SL-**", area: "193.0", status: "Đang mở bán" },
    { type: "Song Lập", block: "NO-4", code: "SL-**", area: "197.5", status: "V.I.P" },
    { type: "Song Lập", block: "NO-4", code: "SL-**", area: "220.0", status: "Góc 2 MT" },
    { type: "Song Lập", block: "NO-1", code: "SL-**", area: "245.0", status: "Đang mở bán" },
    { type: "Song Lập", block: "NO-1", code: "SL-**", area: "210.8", status: "Đang mở bán" },
    { type: "Song Lập", block: "NO-4", code: "SL-**", area: "230.0", status: "V.I.P" },
    { type: "Song Lập", block: "NO-4", code: "SL-**", area: "347.0", status: "Góc 2 MT" },
    { type: "Song Lập", block: "NO-1", code: "SL-**", area: "205.5", status: "Đang mở bán" },
    { type: "Đơn Lập", block: "NO-1", code: "ĐL-**", area: "330.0", status: "Đang mở bán" },
    { type: "Đơn Lập", block: "NO-4", code: "ĐL-**", area: "355.2", status: "V.I.P" },
    { type: "Song Lập", block: "NO-4", code: "SL-**", area: "250.0", status: "Đang mở bán" },
    { type: "Song Lập", block: "NO-1", code: "SL-**", area: "198.0", status: "Đang mở bán" },
    { type: "Đơn Lập", block: "NO-1", code: "ĐL-**", area: "298.0", status: "Đang mở bán" },
    { type: "Đơn Lập", block: "NO-4", code: "ĐL-**", area: "315.5", status: "Đang mở bán" },
    { type: "Song Lập", block: "NO-4", code: "SL-**", area: "215.0", status: "Đang mở bán" },
    { type: "Song Lập", block: "NO-1", code: "SL-**", area: "240.0", status: "Đang mở bán" },
];

const INVENTORY_INITIAL = 5;
let inventoryShown = INVENTORY_INITIAL;
let inventoryExpanded = false;

function renderInventory(count) {
    const tableBody = document.getElementById('inventory-body');
    if (!tableBody) return;

    const items = inventory.slice(0, count);
    tableBody.innerHTML = items.map((item, index) => `
        <tr class="${index >= INVENTORY_INITIAL ? 'inventory-row-extra' : ''}" style="${index >= INVENTORY_INITIAL ? 'animation: fadeIn 0.3s ease ' + (index - INVENTORY_INITIAL) * 0.05 + 's both;' : ''}">
            <td style="font-weight:600; color: var(--gray-400);">${index + 1}</td>
            <td><span class="badge ${item.type === 'Đơn Lập' ? 'badge-primary' : 'badge-secondary'}">${item.type}</span></td>
            <td style="font-weight:700;">${item.block}</td>
            <td style="color: var(--gray-400); font-style: italic;">${item.code}</td>
            <td>${item.area} m²</td>
            <td><span class="status-tag ${item.status === 'V.I.P' || item.status === 'Góc 2 MT' ? 'status-hot' : 'status-active'}">${item.status === 'V.I.P' ? '🔥 ' : ''}${item.status}</span></td>
            <td>
                <button class="btn btn-primary btn-sm" onclick="openContactModal('Quan tâm ${item.type} ${item.block} - ${item.area}m²')">
                    Nhận Báo Giá
                </button>
            </td>
        </tr>
    `).join('');

    // Update button text
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        if (inventoryExpanded) {
            loadMoreBtn.innerHTML = '🔼 Thu gọn bảng hàng';
        } else {
            const remaining = inventory.length - INVENTORY_INITIAL;
            loadMoreBtn.innerHTML = `🔽 Xem thêm ${remaining} căn khác`;
        }
    }
}

function toggleInventory() {
    inventoryExpanded = !inventoryExpanded;
    if (inventoryExpanded) {
        inventoryShown = inventory.length;
        renderInventory(inventoryShown);
    } else {
        inventoryShown = INVENTORY_INITIAL;
        renderInventory(inventoryShown);
        // Scroll back to inventory section
        document.getElementById('inventory').scrollIntoView({ behavior: 'smooth' });
    }
}

// ============ FAQ ============
function toggleFaq(element) {
    const item = element.parentElement;
    const answer = item.querySelector('.faq-answer');
    const isActive = item.classList.contains('active');

    // Close all
    document.querySelectorAll('.faq-item').forEach(faq => {
        faq.classList.remove('active');
        faq.querySelector('.faq-answer').style.maxHeight = '0';
    });

    // Open clicked (if it was closed)
    if (!isActive) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
    }
}

// ============ MODALS ============
function openContactModal(productInfo) {
    const modal = document.getElementById('contactModal');
    const desc = document.getElementById('modalDesc');
    const hidden = document.getElementById('modalProduct');

    if (productInfo) {
        desc.textContent = productInfo;
        hidden.value = productInfo;
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeContactModal() {
    document.getElementById('contactModal').classList.remove('active');
    document.body.style.overflow = '';
}

function openLegalModal() {
    document.getElementById('legalModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLegalModal() {
    document.getElementById('legalModal').classList.remove('active');
    document.body.style.overflow = '';
}

// ============ FORM SUBMISSIONS ============
const WEBAPP_URL = 'https://script.google.com/macros/s/AKfycbwzyi9O_Lfx0tvKPKdpNYEsyFBfQ2d9a1jKYTEfLAWYo_uG8qkwd7eNmkFTtet4XxLs/exec';

function validatePhone(phone) {
    var cleaned = phone.replace(/[\s\-\.]/g, "");
    if (/^0[0-9]{9}$/.test(cleaned)) return cleaned;
    if (/^\+[0-9]{10,15}$/.test(cleaned)) return cleaned;
    if (/^[3-9][0-9]{8}$/.test(cleaned)) return "0" + cleaned;
    return null;
}

function sendLead(data) {
    // Method 1: fetch
    fetch(WEBAPP_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify(data)
    }).catch(function() {});

    // Method 2: Image beacon backup
    var img = new Image();
    img.src = WEBAPP_URL + '?data=' + encodeURIComponent(JSON.stringify(data)) + '&t=' + Date.now();
}

function showSuccessToast(message) {
    var el = document.querySelector('.lead-success-toast');
    if (el) el.remove();
    var t = document.createElement('div');
    t.className = 'lead-success-toast';
    t.innerHTML = '<div style="position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:linear-gradient(135deg,#0d6b3e,#1a9956);color:#fff;padding:30px 40px;border-radius:16px;box-shadow:0 20px 60px rgba(0,0,0,.3);z-index:100000;text-align:center;font-size:1.1rem;max-width:420px;width:90%"><div style="font-size:3rem;margin-bottom:12px">\u2705</div><div style="font-weight:600;margin-bottom:8px">' + message + '</div><div style="font-size:.85rem;opacity:.9">Hotline: 0906 116 559</div></div><div style="position:fixed;inset:0;background:rgba(0,0,0,.4);z-index:99999" onclick="this.parentElement.remove()"></div>';
    document.body.appendChild(t);
    setTimeout(function(){ t.remove(); }, 4000);
}

function submitContactForm(e) {
    e.preventDefault();
    var form = e.target;
    var inputs = form.querySelectorAll('input');
    var sel = form.querySelector('input[name="product"]:checked');
    var phone = validatePhone(inputs[1].value);
    if (!phone) {
        inputs[1].style.borderColor = '#e74c3c';
        inputs[1].focus();
        alert('S\u1ed1 \u0111i\u1ec7n tho\u1ea1i kh\u00f4ng h\u1ee3p l\u1ec7.\n\n\u2022 Vi\u1ec7t Nam: 10 s\u1ed1 (VD: 0909123456)\n\u2022 Qu\u1ed1c t\u1ebf: +m\u00e3 v\u00f9ng (VD: +84909123456)');
        return;
    }
    inputs[1].style.borderColor = '';
    sendLead({
        name: inputs[0].value, phone: phone, email: inputs[2].value,
        product: sel ? sel.value : 'Kh\u00f4ng ch\u1ec9 \u0111\u1ecbnh', source: 'Contact Form'
    });
    showSuccessToast('\ud83c\udf89 \u0110\u0103ng k\u00fd th\u00e0nh c\u00f4ng! Chuy\u00ean vi\u00ean s\u1ebd li\u00ean h\u1ec7 trong 5 ph\u00fat.');
    form.reset();
}

function submitModalForm(e) {
    e.preventDefault();
    var form = e.target;
    var inputs = form.querySelectorAll('input');
    var phone = validatePhone(inputs[1].value);
    if (!phone) {
        inputs[1].style.borderColor = '#e74c3c';
        inputs[1].focus();
        alert('S\u1ed1 \u0111i\u1ec7n tho\u1ea1i kh\u00f4ng h\u1ee3p l\u1ec7.\n\n\u2022 Vi\u1ec7t Nam: 10 s\u1ed1 (VD: 0909123456)\n\u2022 Qu\u1ed1c t\u1ebf: +m\u00e3 v\u00f9ng (VD: +84909123456)');
        return;
    }
    inputs[1].style.borderColor = '';
    sendLead({
        name: inputs[0].value, phone: phone, email: inputs[2].value,
        product: document.getElementById('modalProduct').value, source: 'Product Modal'
    });
    showSuccessToast('\ud83c\udf89 \u0110\u0103ng k\u00fd th\u00e0nh c\u00f4ng! B\u1ea1n s\u1ebd nh\u1eadn b\u00e1o gi\u00e1 qua Zalo trong 5 ph\u00fat.');
    closeContactModal();
    form.reset();
}

function submitLegalForm(e) {
    e.preventDefault();
    var form = e.target;
    var inputs = form.querySelectorAll('input');
    var phone = validatePhone(inputs[1].value);
    if (!phone) {
        inputs[1].style.borderColor = '#e74c3c';
        inputs[1].focus();
        alert('S\u1ed1 \u0111i\u1ec7n tho\u1ea1i kh\u00f4ng h\u1ee3p l\u1ec7.\n\n\u2022 Vi\u1ec7t Nam: 10 s\u1ed1 (VD: 0909123456)\n\u2022 Qu\u1ed1c t\u1ebf: +m\u00e3 v\u00f9ng (VD: +84909123456)');
        return;
    }
    inputs[1].style.borderColor = '';
    sendLead({
        name: inputs[0].value, phone: phone, email: inputs[2].value,
        request_type: 'legal_docs_full', source: 'Legal Modal'
    });
    showSuccessToast('\ud83d\udce5 \u0110\u0103ng k\u00fd th\u00e0nh c\u00f4ng! H\u1ed3 s\u01a1 ph\u00e1p l\u00fd s\u1ebd g\u1eedi qua Zalo/Email trong 5 ph\u00fat.');
    closeLegalModal();
    form.reset();
}

// ============ FOMO NOTIFICATIONS ============
const fomoMessages = [
    { name: "Anh Nguyễn V.H", action: "vừa đăng ký tư vấn BT Đơn Lập", time: "3 phút trước" },
    { name: "Chị Trần T.M", action: "yêu cầu soi Sổ Đỏ lô NO-4", time: "7 phút trước" },
    { name: "Anh Lê Q.T", action: "vừa tải bộ pháp lý đầy đủ", time: "12 phút trước" },
    { name: "Chị Phạm H.L", action: "quan tâm BT Song Lập 193m²", time: "18 phút trước" },
    { name: "Anh Đỗ M.K", action: "đặt lịch tham quan dự án", time: "25 phút trước" },
    { name: "Chị Vũ T.A", action: "vừa nhận bảng giá chi tiết", time: "31 phút trước" },
];

let fomoIndex = 0;

function showFomo() {
    const toast = document.getElementById('fomoToast');
    const textEl = document.getElementById('fomoText');
    const timeEl = document.getElementById('fomoTime');
    const msg = fomoMessages[fomoIndex % fomoMessages.length];

    textEl.innerHTML = `<strong>${msg.name}</strong> ${msg.action}`;
    timeEl.textContent = msg.time;

    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
        fomoIndex++;
    }, 5000);
}

// Start FOMO after 15 seconds, then every 30 seconds
setTimeout(() => {
    showFomo();
    setInterval(showFomo, 30000);
}, 15000);

// ============ PROGRESS GALLERY ============
function toggleProgress() {
    const hiddenItems = document.querySelectorAll('.hidden-item');
    const btn = document.getElementById('loadMoreProgressBtn');

    hiddenItems.forEach(item => {
        item.style.display = item.style.display === 'block' ? 'none' : 'block';
        // Add animation for appearance
        if (item.style.display === 'block') {
            item.style.animation = 'fadeIn 0.5s ease';
        }
    });

    if (btn.textContent.includes('Xem Thêm')) {
        btn.textContent = 'Thu Gọn ↑';
    } else {
        btn.textContent = 'Xem Thêm 6 Ảnh Khác ↓';
        document.getElementById('progress').scrollIntoView({ behavior: 'smooth' });
    }
}

function viewImage(img) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const caption = document.getElementById('lightbox-caption');

    lightbox.classList.add('active');
    lightboxImg.src = img.src;
    caption.innerHTML = img.alt;
    document.body.style.overflow = 'hidden'; // Prevent scrolling
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

// Close lightbox when clicking outside image
document.addEventListener('click', (e) => {
    if (e.target.id === 'lightbox') {
        closeLightbox();
    }
});

// ============ SCROLL ANIMATIONS ============
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
});

// ============ ACTIVE NAV LINK ============
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        const link = document.querySelector(`.nav-links a[href="#${id}"]`);
        if (link) {
            link.classList.toggle('active', scrollY >= top && scrollY < top + height);
        }
    });
});

// ============ SMOOTH SCROLL FOR CTA ============
function scrollToContact() {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}

// ============ KEY PRESS: Escape closes modals ============
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeContactModal();
        closeLegalModal();
    }
});

// ============ REALTIME AQI SIMULATION ============
function updateAQI() {
    const now = new Date();
    const timeString = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
    const timestampEl = document.getElementById('aqi-timestamp');
    if (timestampEl) timestampEl.innerText = timeString;

    // Simulation logic: Base value + random fluctuation (-2 to +2)
    // Hanoi: Base 156 (Unhealthy)
    const hanoiBase = 156;
    const hanoiAQI = hanoiBase + Math.floor(Math.random() * 5) - 2;
    updateAQICard('hanoi', hanoiAQI, 200);

    // HCM: Base 108 (Sensitive/Moderate)
    const hcmBase = 108;
    const hcmAQI = hcmBase + Math.floor(Math.random() * 5) - 2;
    updateAQICard('hcm', hcmAQI, 150);

    // Cam Ranh: Base 32 (Good)
    const camranhBase = 32;
    const camranhAQI = camranhBase + Math.floor(Math.random() * 3) - 1;
    updateAQICard('camranh', camranhAQI, 50);
}

function updateAQICard(cityId, value, maxVal) {
    const valueEl = document.getElementById(`aqi-${cityId}`);
    const barEl = document.getElementById(`bar-${cityId}`);

    if (valueEl && barEl) {
        valueEl.innerText = value;
        const percentage = Math.min((value / maxVal) * 100, 100);
        barEl.style.width = `${percentage}%`;
    }
}

// ============ INIT ============
document.addEventListener('DOMContentLoaded', () => {
    renderInventory(inventoryShown);
    updateAQI();
    setInterval(updateAQI, 5000);
});
