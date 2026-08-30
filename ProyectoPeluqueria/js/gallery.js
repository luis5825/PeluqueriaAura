// AURA Salón & Estilo - Gallery & Interactive Before/After Engine (Apartadó, Colombia)

const AuraGallery = {
  currentCategory: 'all',
  activeLightboxItem: null,

  init() {
    this.renderGalleryGrid();
    this.renderTransformations();
    this.bindEvents();
  },

  bindEvents() {
    // Gallery filter buttons
    const filterBtns = document.querySelectorAll('.gallery-filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('bg-gold-gradient', 'text-black', 'active'));
        btn.classList.add('bg-gold-gradient', 'text-black', 'active');
        this.currentCategory = btn.dataset.filter;
        this.renderGalleryGrid(this.currentCategory);
      });
    });

    // Close lightbox on ESC key or background click
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.closeLightbox();
    });

    const lightboxModal = document.getElementById('gallery-lightbox-modal');
    if (lightboxModal) {
      lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal || e.target.id === 'lightbox-close-btn') {
          this.closeLightbox();
        }
      });
    }
  },

  renderGalleryGrid(category = 'all') {
    const container = document.getElementById('gallery-grid-container');
    if (!container) return;

    const items = category === 'all' 
      ? AURA_DATA.gallery 
      : AURA_DATA.gallery.filter(item => item.category === category);

    const categoryLabels = {
      cortes_hombre: "Cortes Masculinos",
      cortes_mujer: "Cortes Femeninos",
      coloracion: "Coloración & Balayage",
      peinados: "Peinados & Gala",
      barberia: "Barbería",
      tratamientos: "Tratamientos"
    };

    container.innerHTML = items.map((item) => {
      const catName = categoryLabels[item.category] || item.category;
      return `
        <div class="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#181822] cursor-pointer shadow-lg transition-all duration-500 hover:border-[#d4af37]/60 hover:shadow-[0_12px_35px_rgba(212,175,55,0.18)]" onclick="AuraGallery.openLightbox('${item.id}')">
          <div class="h-80 w-full overflow-hidden">
            <img 
              src="${item.image}" 
              alt="${item.title}" 
              class="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              loading="lazy"
            />
          </div>
          
          <!-- Generous dark gradient for high-contrast readability -->
          <div class="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-300"></div>

          <!-- Content with generous breathing room -->
          <div class="absolute inset-0 p-7 sm:p-8 flex flex-col justify-end">
            <span class="text-[11px] font-bold uppercase tracking-widest text-[#d4af37] mb-2 block">
              ${catName} • ${item.stylist}
            </span>
            <h3 class="text-xl sm:text-2xl font-serif font-bold text-white group-hover:text-[#f5e7b2] transition-colors leading-snug mb-2">
              ${item.title}
            </h3>
            <p class="text-xs sm:text-sm text-gray-300 line-clamp-2 leading-relaxed mb-3 opacity-90 group-hover:opacity-100 transition-opacity">
              ${item.subtitle}
            </p>

            <div class="pt-3 border-t border-white/15 flex items-center justify-between">
              <span class="text-xs font-bold text-[#f5e7b2] flex items-center gap-1.5">
                Ampliar imagen <span class="text-base leading-none">↗</span>
              </span>
            </div>
          </div>
        </div>
      `;
    }).join('');
  },

  renderTransformations() {
    const container = document.getElementById('transformations-container');
    if (!container) return;

    container.innerHTML = AURA_DATA.transformations.map((t, idx) => {
      const sliderId = `ba-slider-${idx}`;
      return `
        <div class="glass-card p-7 sm:p-8 rounded-3xl border border-white/10 hover:border-[#d4af37]/45 transition-all duration-300 flex flex-col justify-between shadow-2xl">
          <div>
            <!-- Header Tags -->
            <div class="flex items-center justify-between gap-3 mb-4">
              <span class="text-[11px] font-bold uppercase tracking-widest text-[#d4af37] bg-[#d4af37]/15 px-3.5 py-1.5 rounded-full border border-[#d4af37]/35 shadow-sm">
                ${t.category}
              </span>
              <span class="text-xs text-gray-300 font-medium">
                Estilista: <strong class="text-white">${t.stylist}</strong>
              </span>
            </div>

            <!-- Transformation Title -->
            <h4 class="font-serif text-2xl font-bold text-white mb-2 leading-snug">${t.title}</h4>
            <p class="text-xs sm:text-sm text-gray-300 leading-relaxed mb-6">${t.description}</p>
          </div>

          <!-- Bulletproof Clip-Path Interactive Comparison Slider -->
          <div class="ba-container h-80 sm:h-96 w-full mb-6 rounded-2xl relative overflow-hidden select-none border border-white/20 shadow-inner" id="${sliderId}" data-pos="50">
            
            <!-- Layer 1 (Base): DESPUÉS Image (Full Box 100%) -->
            <img src="${t.afterImage}" alt="Después en AURA Salón" class="ba-img-after absolute inset-0 w-full h-full object-cover pointer-events-none select-none" />
            
            <!-- Layer 2 (Overlay): ANTES Image (Full Box with Dynamic Clip-Path) -->
            <img src="${t.beforeImage}" alt="Antes del servicio" class="ba-img-before absolute inset-0 w-full h-full object-cover pointer-events-none select-none" style="clip-path: polygon(0 0, 50% 0, 50% 100%, 0 100%); -webkit-clip-path: polygon(0 0, 50% 0, 50% 100%, 0 100%);" />

            <!-- Badges -->
            <div class="absolute top-4 left-4 bg-black/85 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold text-gray-200 border border-white/25 z-10 shadow-lg tracking-wider pointer-events-none select-none">
              ANTES
            </div>
            <div class="absolute top-4 right-4 bg-black/85 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold text-[#f5e7b2] border border-[#d4af37]/45 z-10 shadow-lg tracking-wider pointer-events-none select-none">
              DESPUÉS ✨
            </div>

            <!-- Interactive Handle Bar -->
            <div class="ba-handle absolute top-0 bottom-0 z-20 pointer-events-none" style="left: 50%; transform: translateX(-50%);">
              <div class="w-[3px] h-full bg-gold-gradient shadow-[0_0_15px_rgba(212,175,55,0.9)]"></div>
              <div class="ba-handle-button absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0b0b0f] border-2 border-[#d4af37] flex items-center justify-center shadow-[0_0_25px_rgba(212,175,55,0.8)] cursor-grab">
                <span class="text-xs font-extrabold text-gold-gradient tracking-tighter select-none">⟷</span>
              </div>
            </div>

          </div>

          <!-- Result box with ample breathing room -->
          <div class="p-4 rounded-2xl bg-black/50 border border-white/10 flex items-start gap-3">
            <span class="text-xs text-[#d4af37] font-bold uppercase tracking-wider mt-0.5">Resultado:</span>
            <p class="text-xs sm:text-sm text-gray-200 leading-relaxed">${t.result}</p>
          </div>
        </div>
      `;
    }).join('');

    // Initialize drag logic for before/after sliders
    this.initBeforeAfterSliders();
  },

  initBeforeAfterSliders() {
    const containers = document.querySelectorAll('.ba-container');
    containers.forEach(container => {
      const beforeImg = container.querySelector('.ba-img-before');
      const handle = container.querySelector('.ba-handle');
      let isDragging = false;

      const updateSliderPosition = (clientX) => {
        const rect = container.getBoundingClientRect();
        let posX = clientX - rect.left;
        if (posX < 0) posX = 0;
        if (posX > rect.width) posX = rect.width;

        const percent = Math.max(0, Math.min(100, (posX / rect.width) * 100));
        
        // Update Layer 2 polygon clip-path (left side is ANTES from 0% to percent%)
        const clipVal = `polygon(0 0, ${percent}% 0, ${percent}% 100%, 0 100%)`;
        beforeImg.style.clipPath = clipVal;
        beforeImg.style.webkitClipPath = clipVal;
        
        // Update handle position
        handle.style.left = `${percent}%`;
        container.setAttribute('data-pos', percent.toFixed(1));
      };

      // Pointer events (unifies mouse and touch with pointer capture)
      container.addEventListener('pointerdown', (e) => {
        isDragging = true;
        container.setPointerCapture(e.pointerId);
        container.style.cursor = 'grabbing';
        updateSliderPosition(e.clientX);
      });

      container.addEventListener('pointermove', (e) => {
        if (!isDragging) return;
        updateSliderPosition(e.clientX);
      });

      const stopDragging = (e) => {
        if (isDragging) {
          isDragging = false;
          container.style.cursor = 'ew-resize';
          try {
            container.releasePointerCapture(e.pointerId);
          } catch (err) {}
        }
      };

      container.addEventListener('pointerup', stopDragging);
      container.addEventListener('pointercancel', stopDragging);

      // Keyboard arrow navigation for accessibility
      container.setAttribute('tabindex', '0');
      container.addEventListener('keydown', (e) => {
        let curPos = parseFloat(container.getAttribute('data-pos') || '50');
        if (e.key === 'ArrowLeft') {
          curPos = Math.max(0, curPos - 5);
          const clipVal = `polygon(0 0, ${curPos}% 0, ${curPos}% 100%, 0 100%)`;
          beforeImg.style.clipPath = clipVal;
          beforeImg.style.webkitClipPath = clipVal;
          handle.style.left = `${curPos}%`;
          container.setAttribute('data-pos', curPos);
        } else if (e.key === 'ArrowRight') {
          curPos = Math.min(100, curPos + 5);
          const clipVal = `polygon(0 0, ${curPos}% 0, ${curPos}% 100%, 0 100%)`;
          beforeImg.style.clipPath = clipVal;
          beforeImg.style.webkitClipPath = clipVal;
          handle.style.left = `${curPos}%`;
          container.setAttribute('data-pos', curPos);
        }
      });
    });
  },

  openLightbox(itemId) {
    const item = AURA_DATA.gallery.find(g => g.id === itemId);
    if (!item) return;

    this.activeLightboxItem = item;
    const modal = document.getElementById('gallery-lightbox-modal');
    const img = document.getElementById('lightbox-img');
    const title = document.getElementById('lightbox-title');
    const category = document.getElementById('lightbox-category');
    const stylist = document.getElementById('lightbox-stylist');
    const desc = document.getElementById('lightbox-desc');

    if (modal && img) {
      img.src = item.image;
      if (title) title.innerText = item.title;
      if (category) category.innerText = item.category.replace('_', ' ').toUpperCase();
      if (stylist) stylist.innerText = `Trabajo realizado por ${item.stylist} en AURA Apartadó`;
      if (desc) desc.innerText = item.subtitle;

      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.body.classList.add('lightbox-open');
    }
  },

  closeLightbox() {
    const modal = document.getElementById('gallery-lightbox-modal');
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      document.body.classList.remove('lightbox-open');
    }
  }
};
