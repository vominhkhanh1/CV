/* ════════════════════════════════════════════
   PORTFOLIO — script.js
   Các chức năng chính dùng chung cho tất cả trang
   ════════════════════════════════════════════ */

/* ── 1. HIGHLIGHT NAV LINK THEO TRANG HIỆN TẠI ── */
(function setActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a, .mobile-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.includes(page)) {
      link.classList.add('active');
    }
  });
})();

/* ── 2. HAMBURGER MENU (mobile) ── */
const hamburger  = document.getElementById('hamburger');
const mobileNav  = document.getElementById('mobile-nav');

if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open');
  });

  // Đóng khi click link
  mobileNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
    });
  });
}

/* ── 3. TOAST NOTIFICATION ── */
function showToast(message, duration = 3000) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

/* ── 4. UPLOAD & PREVIEW ẢNH ĐẠI DIỆN (About page) ── */
function initAvatarUpload() {
  const avatarInner = document.getElementById('avatar-inner');
  const avatarInput = document.getElementById('avatar-file-input');
  const avatarLetter = document.getElementById('avatar-letter');

  if (!avatarInner || !avatarInput) return;

  avatarInner.addEventListener('click', () => avatarInput.click());

  avatarInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('⚠️ Vui lòng chọn file hình ảnh!');
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      // Xóa chữ cái nếu có
      if (avatarLetter) avatarLetter.style.display = 'none';

      // Kiểm tra đã có ảnh chưa
      let img = avatarInner.querySelector('img');
      if (!img) {
        img = document.createElement('img');
        avatarInner.insertBefore(img, avatarInner.firstChild);
      }
      img.src = ev.target.result;
      showToast('✅ Đã cập nhật ảnh đại diện!');
    };
    reader.readAsDataURL(file);
  });
}

/* ── 5. UPLOAD ẢNH CV ── */
function initCvPhotoUpload() {
  const cvPhotoBox = document.getElementById('cv-photo-box');
  const cvPhotoInput = document.getElementById('cv-photo-input');

  if (!cvPhotoBox || !cvPhotoInput) return;

  cvPhotoBox.addEventListener('click', () => cvPhotoInput.click());

  cvPhotoInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file || !file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      let img = cvPhotoBox.querySelector('img');
      const placeholder = cvPhotoBox.querySelector('.cv-photo-placeholder');
      if (placeholder) placeholder.remove();
      if (!img) {
        img = document.createElement('img');
        cvPhotoBox.appendChild(img);
      }
      img.src = ev.target.result;
      showToast('✅ Đã cập nhật ảnh CV!');
    };
    reader.readAsDataURL(file);
  });
}

/* ── 6. SKILL BAR ANIMATION (CV page) ── */
function animateSkillBars() {
  const bars = document.querySelectorAll('.skill-bar-fill');
  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        bar.style.width = bar.dataset.width || '0%';
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(bar => {
    // Lưu width vào data attribute
    bar.dataset.width = bar.style.width;
    bar.style.width = '0';
    observer.observe(bar);
  });
}

/* ── 7. FORM LIÊN HỆ ── */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const successMsg = document.getElementById('success-msg');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = form.querySelector('.form-submit');
    btn.textContent = 'Đang gửi...';
    btn.disabled = true;

    // Giả lập gửi (thay bằng fetch thật nếu có backend)
    setTimeout(() => {
      form.reset();
      btn.textContent = 'Gửi tin nhắn →';
      btn.disabled = false;
      if (successMsg) {
        successMsg.style.display = 'block';
        setTimeout(() => successMsg.style.display = 'none', 5000);
      }
      showToast('✅ Đã gửi tin nhắn thành công!');
    }, 1200);
  });
}

/* ── 8. UPLOAD ẢNH DỰ ÁN (Product page) ── */
function initProductImageUpload() {
  const uploadAreas = document.querySelectorAll('.img-upload-area');

  uploadAreas.forEach(area => {
    const input = area.querySelector('input[type="file"]');
    const previewGrid = area.closest('.product-edit-section')?.querySelector('.img-preview-grid');

    if (!input) return;

    // Drag & Drop
    area.addEventListener('dragover', (e) => {
      e.preventDefault();
      area.classList.add('dragover');
    });

    area.addEventListener('dragleave', () => area.classList.remove('dragover'));

    area.addEventListener('drop', (e) => {
      e.preventDefault();
      area.classList.remove('dragover');
      handleFiles(Array.from(e.dataTransfer.files), previewGrid);
    });

    input.addEventListener('change', (e) => {
      handleFiles(Array.from(e.target.files), previewGrid);
    });
  });
}

function handleFiles(files, container) {
  if (!container) return;
  files.forEach(file => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (ev) => addImagePreview(ev.target.result, container);
    reader.readAsDataURL(file);
  });
  showToast(`✅ Đã thêm ${files.length} hình ảnh!`);
}

function addImagePreview(src, container) {
  const item = document.createElement('div');
  item.className = 'img-preview-item';

  const img = document.createElement('img');
  img.src = src;
  img.alt = 'Preview';

  const removeBtn = document.createElement('button');
  removeBtn.className = 'img-preview-remove';
  removeBtn.innerHTML = '✕';
  removeBtn.title = 'Xóa ảnh';
  removeBtn.addEventListener('click', () => item.remove());

  item.appendChild(img);
  item.appendChild(removeBtn);
  container.appendChild(item);
}

/* ── 9. SMOOTH SCROLL TO SECTION ── */
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

/* ── 10. KHỞI CHẠY KHI DOM LOAD XONG ── */
document.addEventListener('DOMContentLoaded', () => {
  // Fade-in cho toàn trang
  document.body.classList.add('page-fade');

  // Khởi chạy các module theo trang
  initAvatarUpload();
  initCvPhotoUpload();
  initContactForm();
  initProductImageUpload();
  animateSkillBars();

  console.log('%c🚀 Portfolio loaded!', 'color:#7c3aed;font-weight:bold;font-size:14px');
});
