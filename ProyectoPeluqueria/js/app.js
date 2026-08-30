// AURA Salón & Estilo - Core Application Controller (Apartadó, Colombia)

const AuraApp = {
  init() {
    this.renderFeaturedServices();
    this.renderAllServices();
    this.renderTeam();
    this.renderTestimonials();
    this.bindNavigation();
    this.initScrollDynamics();

    // Initialize submodules
    AuraBooking.init();
    AuraGallery.init();
    AuraMyBookings.init();
    AuraContact.init();
  },

  bindNavigation() {
    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const mobileCloseBtn = document.getElementById('mobile-drawer-close');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    const toggleMobileMenu = () => {
      mobileDrawer.classList.toggle('translate-x-full');
      document.body.classList.toggle('overflow-hidden');
    };

    if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    if (mobileCloseBtn) mobileCloseBtn.addEventListener('click', toggleMobileMenu);
    mobileLinks.forEach(link => link.addEventListener('click', toggleMobileMenu));

    // Services page filter & search
    const srvFilterBtns = document.querySelectorAll('.service-cat-filter-btn');
    srvFilterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        srvFilterBtns.forEach(b => b.classList.remove('bg-gold-gradient', 'text-black', 'active'));
        btn.classList.add('bg-gold-gradient', 'text-black', 'active');
        const cat = btn.dataset.category;
        this.renderAllServices(cat, document.getElementById('services-search-input')?.value || '');
      });
    });

    const searchInput = document.getElementById('services-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const activeCat = document.querySelector('.service-cat-filter-btn.active')?.dataset.category || 'all';
        this.renderAllServices(activeCat, e.target.value);
      });
    }
  },

  initScrollDynamics() {
    const navbar = document.getElementById('main-navbar');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('py-3', 'shadow-2xl', 'shadow-black/70');
        navbar.classList.remove('py-4');
      } else {
        navbar.classList.add('py-4');
        navbar.classList.remove('py-3', 'shadow-2xl', 'shadow-black/70');
      }
    });
  },

  renderFeaturedServices() {
    const container = document.getElementById('featured-services-container');
    if (!container) return;

    const featured = AURA_DATA.services.filter(s => s.featured).slice(0, 4);

    container.innerHTML = featured.map(srv => {
      const priceFormatted = AURA_DATA.formatPrice(srv.price, srv.isFrom);
      return `
        <div class="glass-card rounded-3xl overflow-hidden border border-white/10 flex flex-col justify-between group shadow-xl">
          <div class="relative h-60 overflow-hidden">
            <img src="${srv.image}" alt="${srv.name}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108" />
            <div class="absolute top-4 right-4 bg-black/85 backdrop-blur-md px-4 py-1.5 rounded-full border border-[#d4af37]/45 text-[#f5e7b2] font-bold text-xs sm:text-sm shadow-md">
              ${priceFormatted}
            </div>
            <div class="absolute bottom-4 left-4 bg-black/75 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs text-gray-200 flex items-center gap-1.5 border border-white/15 shadow-sm">
              <span>⏱ ${srv.duration}</span>
            </div>
          </div>
          <div class="p-7 sm:p-8 flex-1 flex flex-col justify-between">
            <div>
              <h3 class="font-serif text-2xl font-bold text-white group-hover:text-[#f5e7b2] transition-colors mb-3 leading-snug">
                ${srv.name}
              </h3>
              <p class="text-xs sm:text-sm text-gray-300 line-clamp-2 mb-6 leading-relaxed">
                ${srv.shortDesc}
              </p>
            </div>
            <button 
              onclick="AuraApp.bookServiceDirect('${srv.id}')"
              class="btn-gold w-full py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <span>Reservar ahora</span>
              <span>→</span>
            </button>
          </div>
        </div>
      `;
    }).join('');
  },

  renderAllServices(category = 'all', searchQuery = '') {
    const container = document.getElementById('all-services-grid');
    if (!container) return;

    let list = AURA_DATA.services;

    if (category !== 'all') {
      list = list.filter(s => s.category === category);
    }

    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      list = list.filter(s => s.name.toLowerCase().includes(q) || s.shortDesc.toLowerCase().includes(q));
    }

    if (list.length === 0) {
      container.innerHTML = `
        <div class="col-span-full text-center py-16">
          <p class="text-gray-400 text-lg">No encontramos ningún servicio que coincida con tu búsqueda.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = list.map(srv => {
      const priceFormatted = AURA_DATA.formatPrice(srv.price, srv.isFrom);
      const includesHtml = srv.includes.map(inc => `
        <li class="flex items-center gap-2.5 text-xs sm:text-sm text-gray-300">
          <span class="text-[#d4af37] font-bold">✓</span> ${inc}
        </li>
      `).join('');

      return `
        <div class="glass-card rounded-3xl overflow-hidden border border-white/10 flex flex-col justify-between group shadow-xl">
          <div class="relative h-64 overflow-hidden">
            <img src="${srv.image}" alt="${srv.name}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108" />
            <div class="absolute top-4 right-4 bg-black/85 backdrop-blur-md px-4 py-1.5 rounded-full border border-[#d4af37]/45 text-[#f5e7b2] font-bold text-xs sm:text-sm shadow-md">
              ${priceFormatted}
            </div>
            <div class="absolute bottom-4 left-4 bg-black/75 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs text-gray-200 flex items-center gap-1.5 border border-white/15 shadow-sm">
              <span>⏱ ${srv.duration}</span>
            </div>
          </div>
          <div class="p-7 sm:p-8 flex-1 flex flex-col justify-between">
            <div>
              <span class="text-[11px] font-bold uppercase tracking-widest text-[#d4af37] block mb-2">
                ${srv.category === 'hombre' ? 'CABALLEROS' : srv.category === 'mujer' ? 'DAMAS' : srv.category.toUpperCase()}
              </span>
              <h3 class="font-serif text-2xl font-bold text-white group-hover:text-[#f5e7b2] transition-colors mb-3 leading-snug">
                ${srv.name}
              </h3>
              <p class="text-xs sm:text-sm text-gray-300 mb-6 leading-relaxed">
                ${srv.shortDesc}
              </p>
              <div class="mb-6 p-4 rounded-2xl bg-black/50 border border-white/10">
                <span class="text-[11px] font-semibold text-gray-400 uppercase tracking-widest block mb-2.5">Incluye:</span>
                <ul class="space-y-2">
                  ${includesHtml}
                </ul>
              </div>
            </div>
            <button 
              onclick="AuraApp.bookServiceDirect('${srv.id}')"
              class="btn-gold w-full py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <span>Reservar ahora</span>
              <span>→</span>
            </button>
          </div>
        </div>
      `;
    }).join('');
  },

  renderTeam() {
    const container = document.getElementById('team-grid-container');
    if (!container) return;

    container.innerHTML = AURA_DATA.stylists.map(st => `
      <div class="glass-card rounded-3xl overflow-hidden border border-white/10 group shadow-xl flex flex-col justify-between">
        <div class="relative h-80 overflow-hidden">
          <img src="${st.image}" alt="${st.name}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent"></div>
          <div class="absolute bottom-5 left-5 right-5">
            <div class="flex items-center justify-between">
              <span class="text-xs font-semibold text-[#f5e7b2] bg-black/75 px-3 py-1 rounded-full backdrop-blur-md border border-[#d4af37]/40 shadow-sm">
                ★ ${st.rating} (${st.reviewsCount} reseñas)
              </span>
              <span class="text-[11px] text-gray-300 font-mono bg-black/60 px-2.5 py-1 rounded-full">Apartadó</span>
            </div>
          </div>
        </div>
        <div class="p-7 sm:p-8 flex-1 flex flex-col justify-between">
          <div>
            <h3 class="font-serif text-2xl font-bold text-white mb-1">${st.name}</h3>
            <p class="text-xs font-semibold text-[#f5e7b2] uppercase tracking-wider mb-2">${st.role}</p>
            <p class="text-[11px] text-gray-400 font-medium mb-3.5">${st.experience}</p>
            <p class="text-xs sm:text-sm text-gray-300 mb-5 leading-relaxed">${st.bio}</p>
            
            <div class="mb-6 p-4 rounded-2xl bg-black/50 border border-white/10">
              <span class="text-[11px] text-gray-400 uppercase tracking-widest block mb-1">Especialidad:</span>
              <span class="text-xs sm:text-sm font-medium text-gray-200">${st.specialty}</span>
            </div>
          </div>

          <div class="flex items-center gap-3 pt-2">
            <button 
              onclick="AuraApp.bookStylistDirect('${st.id}')"
              class="btn-gold flex-1 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-center"
            >
              Reservar con ${st.name.split(' ')[0]}
            </button>
            <a href="https://instagram.com" target="_blank" rel="noopener" class="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:border-[#d4af37]/50 transition-colors" title="Instagram">
              📸
            </a>
          </div>
        </div>
      </div>
    `).join('');
  },

  renderTestimonials() {
    const container = document.getElementById('testimonials-container');
    if (!container) return;

    container.innerHTML = AURA_DATA.testimonials.map(t => {
      const stars = '★'.repeat(t.rating);
      return `
        <div class="glass-card p-8 sm:p-9 rounded-3xl border border-white/10 flex flex-col justify-between relative shadow-xl">
          <div class="text-4xl font-serif text-[#d4af37]/35 mb-3 leading-none">“</div>
          <p class="text-gray-200 text-sm sm:text-base leading-relaxed mb-6 italic">
            "${t.comment}"
          </p>
          <div>
            <div class="text-[#d4af37] text-sm tracking-widest mb-4">${stars}</div>
            <div class="flex items-center gap-3.5 pt-4 border-t border-white/10">
              <img src="${t.image}" alt="${t.name}" class="w-12 h-12 rounded-full object-cover border border-[#d4af37]/45" />
              <div>
                <h4 class="font-bold text-white text-sm sm:text-base">${t.name}</h4>
                <p class="text-xs text-gray-400">${t.role} • <span class="text-[#f5e7b2]">${t.service}</span></p>
                <span class="text-[10px] text-gray-500 font-mono">${t.city}</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  },

  bookServiceDirect(serviceId) {
    this.navigateTo('reservas');
    AuraBooking.startWithService(serviceId);
  },

  bookStylistDirect(stylistId) {
    this.navigateTo('reservas');
    AuraBooking.startWithStylist(stylistId);
  },

  navigateTo(sectionId) {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  },

  showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';

    let icon = 'ℹ️';
    if (type === 'success') icon = '✨';
    if (type === 'error') icon = '⚠️';
    if (type === 'warning') icon = '🔔';

    toast.innerHTML = `
      <span class="text-xl">${icon}</span>
      <span class="text-sm font-medium text-gray-100">${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      toast.style.transition = 'all 0.4s ease';
      setTimeout(() => toast.remove(), 400);
    }, 4500);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  AuraApp.init();
});
