// AURA Salón & Estilo - Contact, FAQ & WhatsApp Live Module (Apartadó, Colombia)

const AuraContact = {
  init() {
    this.bindEvents();
    this.renderFAQs();
  },

  bindEvents() {
    // Contact Form submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleContactSubmit();
      });
    }

    // Newsletter subscription form
    const newsForm = document.getElementById('newsletter-form');
    if (newsForm) {
      newsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = newsForm.querySelector('input[type="email"]');
        if (input && input.value.trim()) {
          AuraApp.showToast('¡Gracias por suscribirte al Club VIP de AURA Salón & Estilo!', 'success');
          input.value = '';
        }
      });
    }

    // WhatsApp Floating Widget Toggle
    const waTrigger = document.getElementById('wa-floating-trigger');
    const waPopup = document.getElementById('wa-chat-popup');
    const waClose = document.getElementById('wa-popup-close');

    if (waTrigger && waPopup) {
      waTrigger.addEventListener('click', () => {
        waPopup.classList.toggle('hidden');
      });
    }
    if (waClose && waPopup) {
      waClose.addEventListener('click', () => {
        waPopup.classList.add('hidden');
      });
    }
  },

  renderFAQs() {
    const container = document.getElementById('faq-accordion-container');
    if (!container) return;

    container.innerHTML = AURA_DATA.faqs.map((faq, idx) => {
      return `
        <div class="border border-white/10 rounded-2xl bg-[#181822]/70 overflow-hidden transition-all duration-300 hover:border-[#d4af37]/40">
          <button 
            type="button" 
            class="w-full p-5 text-left flex items-center justify-between gap-4 font-semibold text-white text-base focus:outline-none"
            onclick="AuraContact.toggleFaq(${idx})"
          >
            <span>${faq.question}</span>
            <span class="faq-icon-${idx} text-[#d4af37] text-xl font-bold transition-transform duration-300">+</span>
          </button>
          <div id="faq-answer-${idx}" class="hidden px-5 pb-5 text-sm text-gray-300 leading-relaxed border-t border-white/5 pt-3">
            ${faq.answer}
          </div>
        </div>
      `;
    }).join('');
  },

  toggleFaq(index) {
    const answer = document.getElementById(`faq-answer-${index}`);
    const icon = document.querySelector(`.faq-icon-${index}`);
    if (!answer || !icon) return;

    const isHidden = answer.classList.contains('hidden');
    if (isHidden) {
      answer.classList.remove('hidden');
      icon.innerText = '−';
      icon.style.transform = 'rotate(180deg)';
    } else {
      answer.classList.add('hidden');
      icon.innerText = '+';
      icon.style.transform = 'rotate(0deg)';
    }
  },

  handleContactSubmit() {
    const name = document.getElementById('contact-name')?.value.trim();
    const email = document.getElementById('contact-email')?.value.trim();
    const phone = document.getElementById('contact-phone')?.value.trim();
    const message = document.getElementById('contact-message')?.value.trim();

    if (!name || !email || !message) {
      AuraApp.showToast('Por favor completa todos los campos requeridos.', 'error');
      return;
    }

    // Success response
    AuraApp.showToast(`¡Mensaje recibido con éxito, ${name}! Nuestro equipo en Apartadó se comunicará contigo en breve.`, 'success');
    document.getElementById('contact-form')?.reset();
  }
};
