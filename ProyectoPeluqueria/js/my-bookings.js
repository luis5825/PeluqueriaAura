// AURA Studio & Barber Lounge - My Bookings Management Module

const AuraMyBookings = {
  init() {
    this.bindEvents();
  },

  bindEvents() {
    // Open/Close modal buttons
    document.querySelectorAll('.btn-open-my-bookings').forEach(btn => {
      btn.addEventListener('click', () => this.openModal());
    });

    const modal = document.getElementById('my-bookings-modal');
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.id === 'my-bookings-close-btn') {
          this.closeModal();
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.closeModal();
    });
  },

  getBookings() {
    try {
      return JSON.parse(localStorage.getItem('aura_bookings') || '[]');
    } catch (e) {
      console.error(e);
      return [];
    }
  },

  openModal() {
    const modal = document.getElementById('my-bookings-modal');
    const container = document.getElementById('my-bookings-list-container');
    if (!modal || !container) return;

    const bookings = this.getBookings();

    if (bookings.length === 0) {
      container.innerHTML = `
        <div class="text-center py-12">
          <div class="w-16 h-16 mx-auto bg-white/5 rounded-full flex items-center justify-center text-gray-500 mb-4">
            ✂️
          </div>
          <h4 class="text-lg font-bold text-white mb-1">No tienes reservas activas</h4>
          <p class="text-xs text-gray-400 max-w-xs mx-auto mb-6">Aún no has agendado ninguna cita en este dispositivo.</p>
          <button onclick="AuraMyBookings.closeModal(); AuraApp.navigateTo('reservas');" class="btn-gold py-2.5 px-6 rounded-xl text-xs font-bold">
            Reservar Cita Ahora
          </button>
        </div>
      `;
    } else {
      container.innerHTML = bookings.map(b => {
        const isCancelled = b.status === 'Cancelada';
        const serviceNames = b.services ? b.services.map(s => s.name).join(', ') : 'Servicio';
        
        return `
          <div class="p-5 rounded-2xl border ${isCancelled ? 'border-red-900/30 bg-red-950/10' : 'border-[#d4af37]/30 bg-[#181822]'} space-y-3 relative">
            <div class="flex justify-between items-start">
              <div>
                <span class="text-xs font-mono font-bold ${isCancelled ? 'text-gray-500' : 'text-[#d4af37]'} bg-black/40 px-2.5 py-1 rounded-md border border-white/10">
                  ${b.id}
                </span>
                <h4 class="text-base font-bold text-white mt-2">${serviceNames}</h4>
                <p class="text-xs text-gray-400">Con ${b.stylist}</p>
              </div>
              <div class="text-right">
                <span class="inline-block text-xs font-bold px-2.5 py-1 rounded-full ${
                  isCancelled ? 'bg-red-900/40 text-red-400 border border-red-800/40' : 'bg-[#d4af37]/20 text-[#f5e7b2] border border-[#d4af37]/30'
                }">
                  ${b.status}
                </span>
                <span class="block text-base font-bold text-white mt-1">${b.totalPriceFormatted || (typeof b.totalPrice === 'number' ? AURA_DATA.formatPrice(b.totalPrice) : b.totalPrice)}</span>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-2 text-xs text-gray-300 pt-2 border-t border-white/5">
              <div>
                <span class="text-gray-500 block">Fecha y Hora:</span>
                <span class="font-medium text-white">${b.date} • ${b.time}</span>
              </div>
              <div>
                <span class="text-gray-500 block">Titular:</span>
                <span class="font-medium text-white">${b.client ? b.client.name : 'Cliente'}</span>
              </div>
            </div>

            ${!isCancelled ? `
              <div class="pt-2 flex justify-end gap-2">
                <button onclick="AuraMyBookings.cancelBooking('${b.id}')" class="text-xs text-red-400 hover:text-red-300 font-semibold px-3 py-1.5 rounded-lg border border-red-900/40 hover:bg-red-950/30 transition-colors">
                  Cancelar Cita
                </button>
              </div>
            ` : ''}
          </div>
        `;
      }).join('');
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.classList.add('lightbox-open');
  },

  closeModal() {
    const modal = document.getElementById('my-bookings-modal');
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      document.body.classList.remove('lightbox-open');
    }
  },

  cancelBooking(bookingId) {
    if (!confirm('¿Estás seguro de que deseas cancelar esta cita?')) return;

    try {
      const bookings = this.getBookings();
      const updated = bookings.map(b => {
        if (b.id === bookingId) {
          return { ...b, status: 'Cancelada' };
        }
        return b;
      });
      localStorage.setItem('aura_bookings', JSON.stringify(updated));
      AuraApp.showToast(`Cita ${bookingId} cancelada.`, 'info');
      this.openModal();
    } catch (e) {
      console.error(e);
    }
  }
};
