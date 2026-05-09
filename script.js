// ===========================
// Prism UI — script.js
// Task 2: Animated Components
// ===========================

document.addEventListener('DOMContentLoaded', () => {


  // ──────────────────────────
  // MODAL
  // ──────────────────────────

  // Open modal — triggered by data-modal attribute on buttons
  document.querySelectorAll('[data-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.modal;
      openModal(id);
    });
  });

  // Close modal — triggered by data-close attribute
  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.close;
      closeModal(id);
    });
  });

  // Close modal on backdrop click
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeModal(overlay.id);
      }
    });
  });

  // Close modal on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.open').forEach(overlay => {
        closeModal(overlay.id);
      });
    }
  });

  function openModal(id) {
    const overlay = document.getElementById(id);
    if (!overlay) return;
    overlay.classList.add('open');
    // Trap focus inside modal
    const firstFocusable = overlay.querySelector('button, input, textarea');
    if (firstFocusable) setTimeout(() => firstFocusable.focus(), 50);
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const overlay = document.getElementById(id);
    if (!overlay) return;
    overlay.classList.remove('open');
    // Only restore scroll if no other modals are open
    const anyOpen = document.querySelectorAll('.modal-overlay.open').length > 0;
    if (!anyOpen) document.body.style.overflow = '';
  }

  // Confirm delete button
  const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
  if (confirmDeleteBtn) {
    confirmDeleteBtn.addEventListener('click', () => {
      closeModal('modal-confirm');
      showToast('🗑 Item deleted successfully', 'danger');
    });
  }

  // Form submit button
  const formSubmitBtn = document.getElementById('formSubmitBtn');
  if (formSubmitBtn) {
    formSubmitBtn.addEventListener('click', () => {
      const input = document.querySelector('#modal-form .form-input');
      const val = input ? input.value.trim() : '';
      if (!val) {
        shakeEl(input);
        return;
      }
      closeModal('modal-form');
      showToast('✦ Task "' + truncate(val, 28) + '" added!', 'success');
      if (input) input.value = '';
    });
  }

  // Priority pills toggle
  document.querySelectorAll('.form-pills').forEach(group => {
    group.querySelectorAll('.pill').forEach(pill => {
      pill.addEventListener('click', () => {
        group.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
      });
    });
  });


  // ──────────────────────────
  // ACCORDION
  // ──────────────────────────

  const accordionItems = document.querySelectorAll('.accordion__item');

  accordionItems.forEach(item => {
    const trigger = item.querySelector('.accordion__trigger');

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all open items
      accordionItems.forEach(other => {
        other.classList.remove('open');
        other.querySelector('.accordion__trigger').setAttribute('aria-expanded', 'false');
      });

      // Toggle clicked item
      if (!isOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });


  // ──────────────────────────
  // SIDEBAR
  // ──────────────────────────

  const sidebar        = document.getElementById('sidebar');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  const sidebarClose   = document.getElementById('sidebarClose');
  const sidebarOpen    = document.getElementById('sidebarOpen');
  const sidebarOpenBtn = document.getElementById('sidebarOpenBtn');

  function openSidebar() {
    sidebar.classList.add('open');
    sidebarOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    sidebarClose.focus();
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    sidebarOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  sidebarOpen.addEventListener('click', openSidebar);
  if (sidebarOpenBtn) sidebarOpenBtn.addEventListener('click', openSidebar);
  sidebarClose.addEventListener('click', closeSidebar);
  sidebarOverlay.addEventListener('click', closeSidebar);

  // Close sidebar on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sidebar.classList.contains('open')) {
      closeSidebar();
    }
  });

  // Sidebar nav link click effect
  document.querySelectorAll('.sidebar__link').forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      document.querySelectorAll('.sidebar__link').forEach(l => l.classList.remove('active'));
      this.classList.add('active');
      // Close on mobile
      if (window.innerWidth < 768) {
        setTimeout(closeSidebar, 180);
      }
    });
  });


  // ──────────────────────────
  // TOAST
  // ──────────────────────────

  function showToast(message, type = '') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast' + (type ? ' toast--' + type : '');
    toast.innerHTML = message;

    container.appendChild(toast);

    // Auto-remove after 3.5s
    const timer = setTimeout(() => removeToast(toast), 3500);

    // Allow clicking to dismiss
    toast.addEventListener('click', () => {
      clearTimeout(timer);
      removeToast(toast);
    });
  }

  function removeToast(toast) {
    toast.classList.add('removing');
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
  }


  // ──────────────────────────
  // UTILITIES
  // ──────────────────────────

  function shakeEl(el) {
    if (!el) return;
    el.style.borderColor = '#e84545';
    el.style.animation = 'none';
    el.offsetHeight; // reflow trigger
    el.style.animation = 'shake 0.35s ease';
    el.focus();
    setTimeout(() => {
      el.style.borderColor = '';
      el.style.animation = '';
    }, 1000);
  }

  function truncate(str, n) {
    return str.length > n ? str.slice(0, n) + '…' : str;
  }

  // Inject shake keyframe dynamically
  const style = document.createElement('style');
  style.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      20%       { transform: translateX(-6px); }
      40%       { transform: translateX(6px); }
      60%       { transform: translateX(-4px); }
      80%       { transform: translateX(4px); }
    }
  `;
  document.head.appendChild(style);

});
