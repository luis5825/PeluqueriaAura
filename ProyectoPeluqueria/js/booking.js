// AURA Salón & Estilo - Interactive Booking System Engine (Apartadó, Colombia)

const AuraBooking = {
  state: {
    step: 1,
    selectedServiceIds: [],
    selectedStylistId: "any",
    selectedDate: null,
    selectedTime: null,
    client: {
      name: "",
      phone: "",
      email: "",
      notes: ""
    },
    lastBooking: null
  },

  init() {
    this.bindEvents();
    this.renderStep1Services();
    this.renderStep2Stylists();
    this.renderStep3Dates();
    this.updateSummaryCard();
  },

  bindEvents() {
    // Service category filter in booking wizard
    const catBtns = document.querySelectorAll('.booking-cat-btn');
    catBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        catBtns.forEach(b => b.classList.remove('bg-gold-gradient', 'text-black', 'active'));
        btn.classList.add('bg-gold-gradient', 'text-black', 'active');
        const cat = btn.dataset.category;
        this.renderStep1Services(cat);
      });
    });

    // Step navigation buttons
    document.getElementById('btn-step1-next')?.addEventListener('click', () => {
      if (this.state.selectedServiceIds.length === 0) {
        AuraApp.showToast('Por favor selecciona al menos un servicio para continuar.', 'warning');
        return;
      }
      this.goToStep(2);
    });

    document.getElementById('btn-step2-prev')?.addEventListener('click', () => this.goToStep(1));
    document.getElementById('btn-step2-next')?.addEventListener('click', () => {
      this.goToStep(3);
    });

    document.getElementById('btn-step3-prev')?.addEventListener('click', () => this.goToStep(2));
    document.getElementById('btn-step3-next')?.addEventListener('click', () => {
      if (!this.state.selectedDate || !this.state.selectedTime) {
        AuraApp.showToast('Por favor selecciona un día y una hora disponible.', 'warning');
        return;
      }
      this.goToStep(4);
    });

    document.getElementById('btn-step4-prev')?.addEventListener('click', () => this.goToStep(3));

    // Form submit
    const bookingForm = document.getElementById('booking-client-form');
    if (bookingForm) {
      bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleFormSubmit();
      });
    }
  },

  goToStep(stepNumber) {
    this.state.step = stepNumber;

    // Update wizard step indicators
    for (let i = 1; i <= 4; i++) {
      const stepItem = document.getElementById(`step-indicator-${i}`);
      if (stepItem) {
        stepItem.classList.remove('active', 'completed');
        if (i === stepNumber) {
          stepItem.classList.add('active');
        } else if (i < stepNumber) {
          stepItem.classList.add('completed');
        }
      }

      const stepContent = document.getElementById(`wizard-step-${i}`);
      if (stepContent) {
        if (i === stepNumber) {
          stepContent.classList.remove('hidden');
          stepContent.classList.add('block');
        } else {
          stepContent.classList.add('hidden');
          stepContent.classList.remove('block');
        }
      }
    }

    // Scroll smoothly to booking wizard container
    const bookingSection = document.getElementById('reservas');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    this.updateSummaryCard();
  },

  renderStep1Services(category = 'all') {
    const container = document.getElementById('booking-services-list');
    if (!container) return;

    const filtered = category === 'all' 
      ? AURA_DATA.services 
      : AURA_DATA.services.filter(s => s.category === category);

    container.innerHTML = filtered.map(service => {
      const isSelected = this.state.selectedServiceIds.includes(service.id);
      const priceText = AURA_DATA.formatPrice(service.price, service.isFrom);

      return `
        <div class="service-select-card p-5 rounded-2xl cursor-pointer transition-all duration-300 border ${
          isSelected 
            ? 'border-[#d4af37] bg-[#d4af37]/12 shadow-[0_0_25px_rgba(212,175,55,0.22)]' 
            : 'border-white/10 bg-[#181822]/85 hover:border-[#d4af37]/50 hover:bg-[#20202e]'
        }" onclick="AuraBooking.toggleService('${service.id}')">
          <div class="flex items-start justify-between gap-4">
            <div class="flex items-center gap-3.5">
              <div class="w-6 h-6 rounded-md border flex items-center justify-center transition-all ${
                isSelected ? 'bg-[#d4af37] border-[#d4af37] text-black font-bold' : 'border-white/30 bg-black/40'
              }">
                ${isSelected ? '✓' : ''}
              </div>
              <div>
                <h4 class="font-bold text-white text-base leading-snug">${service.name}</h4>
                <p class="text-xs sm:text-sm text-gray-300 mt-1 leading-relaxed line-clamp-1">${service.shortDesc}</p>
                <span class="inline-flex items-center gap-1.5 text-xs text-[#f5e7b2] mt-1.5 font-medium">
                  ⏱ ${service.duration}
                </span>
              </div>
            </div>
            <div class="text-right whitespace-nowrap pt-0.5">
              <span class="text-base sm:text-lg font-extrabold text-white">${priceText}</span>
            </div>
          </div>
        </div>
      `;
    }).join('');
  },

  toggleService(serviceId) {
    if (this.state.selectedServiceIds.includes(serviceId)) {
      this.state.selectedServiceIds = this.state.selectedServiceIds.filter(id => id !== serviceId);
    } else {
      this.state.selectedServiceIds.push(serviceId);
    }
    this.renderStep1Services();
    this.updateSummaryCard();
  },

  renderStep2Stylists() {
    const container = document.getElementById('booking-stylists-list');
    if (!container) return;

    const allStylists = [
      {
        id: "any",
        name: "Cualquier Profesional",
        role: "Máxima disponibilidad horaria",
        specialty: "El primer especialista disponible para tu fecha y hora en Apartadó.",
        image: "https://images.unsplash.com/photo-1582095133179-bfd08e2fc6b3?auto=format&fit=crop&w=400&q=80",
        rating: 5.0
      },
      ...AURA_DATA.stylists
    ];

    container.innerHTML = allStylists.map(stylist => {
      const isSelected = this.state.selectedStylistId === stylist.id;
      return `
        <div class="stylist-select-card p-5 rounded-2xl cursor-pointer transition-all duration-300 border ${
          isSelected 
            ? 'border-[#d4af37] bg-[#d4af37]/12 shadow-[0_0_25px_rgba(212,175,55,0.22)]' 
            : 'border-white/10 bg-[#181822]/85 hover:border-[#d4af37]/50 hover:bg-[#20202e]'
        }" onclick="AuraBooking.selectStylist('${stylist.id}')">
          <div class="flex items-center gap-4">
            <img src="${stylist.image}" alt="${stylist.name}" class="w-16 h-16 rounded-full object-cover border-2 ${
              isSelected ? 'border-[#d4af37]' : 'border-white/20'
            }" />
            <div class="flex-1">
              <div class="flex items-center justify-between">
                <h4 class="font-bold text-white text-base">${stylist.name}</h4>
                <div class="flex items-center gap-1 text-xs text-[#d4af37] bg-[#d4af37]/15 px-2.5 py-0.5 rounded-full">
                  ★ ${stylist.rating}
                </div>
              </div>
              <p class="text-xs text-[#f5e7b2] font-semibold mt-0.5">${stylist.role}</p>
              <p class="text-xs text-gray-400 mt-1 line-clamp-1 leading-relaxed">${stylist.specialty}</p>
            </div>
          </div>
        </div>
      `;
    }).join('');
  },

  selectStylist(stylistId) {
    this.state.selectedStylistId = stylistId;
    this.renderStep2Stylists();
    this.updateSummaryCard();
  },

  renderStep3Dates() {
    const datesContainer = document.getElementById('booking-dates-slider');
    const timeSlotsContainer = document.getElementById('booking-time-slots');
    if (!datesContainer || !timeSlotsContainer) return;

    // Generate next 14 available days (including Sundays because AURA opens 10am-3pm on Sunday!)
    const days = [];
    const today = new Date();
    const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
    const monthNames = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

    for (let i = 0; i < 14; i++) {
      const d = new Date();
      d.setDate(today.getDate() + i);
      const dayOfWeek = d.getDay();
      const dateString = d.toISOString().split('T')[0];

      days.push({
        dateString,
        dayOfWeek,
        dayName: dayNames[dayOfWeek],
        dayNum: d.getDate(),
        monthName: monthNames[d.getMonth()]
      });
    }

    if (!this.state.selectedDate && days.length > 0) {
      this.state.selectedDate = days[0].dateString;
    }

    datesContainer.innerHTML = days.map(day => {
      const isSelected = this.state.selectedDate === day.dateString;
      const isSunday = day.dayOfWeek === 0;
      return `
        <button type="button" class="flex-shrink-0 flex flex-col items-center justify-center w-20 py-3.5 rounded-2xl border transition-all duration-300 ${
          isSelected 
            ? 'bg-[#d4af37] text-black border-[#d4af37] font-bold shadow-lg shadow-[#d4af37]/35 scale-105' 
            : 'bg-[#181822] text-gray-300 border-white/10 hover:border-[#d4af37]/50 hover:bg-[#222230]'
        }" onclick="AuraBooking.selectDate('${day.dateString}', ${day.dayOfWeek})">
          <span class="text-xs uppercase tracking-wider ${isSelected ? 'text-black' : isSunday ? 'text-[#e6c35c]' : 'text-gray-400'}">${day.dayName}</span>
          <span class="text-xl font-bold my-1">${day.dayNum}</span>
          <span class="text-[11px] ${isSelected ? 'text-black font-semibold' : 'text-[#d4af37]'}">${day.monthName}</span>
        </button>
      `;
    }).join('');

    // Determine current day of week to get slots
    const curDateObj = this.state.selectedDate ? new Date(this.state.selectedDate + 'T00:00:00') : today;
    const currentDayOfWeek = curDateObj.getDay();
    const availableSlots = AURA_DATA.getTimeSlotsForDay(currentDayOfWeek);

    // Auto-select first slot if not selected or invalid for day
    if (!this.state.selectedTime || !availableSlots.includes(this.state.selectedTime)) {
      this.state.selectedTime = availableSlots[0];
    }

    // Render Time slots
    timeSlotsContainer.innerHTML = availableSlots.map(time => {
      const isSelected = this.state.selectedTime === time;
      return `
        <button type="button" class="py-3 px-3.5 rounded-xl border text-sm font-semibold transition-all duration-200 ${
          isSelected 
            ? 'bg-[#d4af37] text-black border-[#d4af37] shadow-[0_0_16px_rgba(212,175,55,0.4)] font-bold' 
            : 'bg-[#181822] text-gray-300 border-white/10 hover:border-[#d4af37]/50 hover:bg-[#252535]'
        }" onclick="AuraBooking.selectTime('${time}')">
          ${time}
        </button>
      `;
    }).join('');
  },

  selectDate(dateStr, dayOfWeek) {
    this.state.selectedDate = dateStr;
    const availableSlots = AURA_DATA.getTimeSlotsForDay(dayOfWeek);
    if (!availableSlots.includes(this.state.selectedTime)) {
      this.state.selectedTime = availableSlots[0];
    }
    this.renderStep3Dates();
    this.updateSummaryCard();
  },

  selectTime(timeStr) {
    this.state.selectedTime = timeStr;
    this.renderStep3Dates();
    this.updateSummaryCard();
  },

  getSelectedServicesData() {
    return AURA_DATA.services.filter(s => this.state.selectedServiceIds.includes(s.id));
  },

  getSelectedStylistData() {
    if (this.state.selectedStylistId === 'any') {
      return {
        id: 'any',
        name: 'Cualquier Profesional',
        role: 'Asignado según disponibilidad en Apartadó',
        image: 'https://images.unsplash.com/photo-1582095133179-bfd08e2fc6b3?auto=format&fit=crop&w=400&q=80'
      };
    }
    return AURA_DATA.stylists.find(st => st.id === this.state.selectedStylistId) || {
      name: "Profesional AURA",
      role: "Especialista"
    };
  },

  updateSummaryCard() {
    const summaryContainer = document.getElementById('booking-summary-details');
    if (!summaryContainer) return;

    const services = this.getSelectedServicesData();
    const stylist = this.getSelectedStylistData();
    const totalPrice = services.reduce((acc, s) => acc + s.price, 0);
    const hasFromPrice = services.some(s => s.isFrom);

    const servicesHtml = services.length > 0
      ? services.map(s => `
          <div class="flex justify-between items-center text-sm py-2 border-b border-white/5">
            <span class="text-gray-200 font-medium">${s.name}</span>
            <span class="font-bold text-white">${AURA_DATA.formatPrice(s.price, s.isFrom)}</span>
          </div>
        `).join('')
      : '<p class="text-xs sm:text-sm text-gray-400 italic py-2">No has seleccionado servicios aún.</p>';

    summaryContainer.innerHTML = `
      <div class="space-y-4">
        <div>
          <span class="text-xs text-gray-400 uppercase tracking-widest block font-bold mb-1">Servicios Seleccionados (${services.length})</span>
          <div class="mt-1">${servicesHtml}</div>
        </div>

        <div class="flex justify-between items-center text-sm pt-2">
          <span class="text-xs text-gray-400 uppercase tracking-widest font-bold">Profesional:</span>
          <span class="font-semibold text-[#f5e7b2]">${stylist.name}</span>
        </div>

        <div class="flex justify-between items-center text-sm">
          <span class="text-xs text-gray-400 uppercase tracking-widest font-bold">Fecha y Hora:</span>
          <span class="font-semibold text-[#f5e7b2]">
            ${this.state.selectedDate ? this.state.selectedDate : 'Por elegir'} | ${this.state.selectedTime ? this.state.selectedTime : '--:--'}
          </span>
        </div>

        <div class="pt-4 border-t border-[#d4af37]/25 flex justify-between items-center">
          <div>
            <span class="text-sm font-bold text-white block">Total Estimado:</span>
            <span class="text-[11px] text-gray-400">Apartadó, Antioquia</span>
          </div>
          <span class="text-xl sm:text-2xl font-extrabold text-gold-gradient">
            ${AURA_DATA.formatPrice(totalPrice, hasFromPrice)}
          </span>
        </div>
      </div>
    `;
  },

  handleFormSubmit() {
    const name = document.getElementById('booking-name')?.value.trim();
    const phone = document.getElementById('booking-phone')?.value.trim();
    const email = document.getElementById('booking-email')?.value.trim();
    const notes = document.getElementById('booking-notes')?.value.trim();

    if (!name || !phone || !email) {
      AuraApp.showToast('Por favor completa todos los campos obligatorios.', 'error');
      return;
    }

    if (this.state.selectedServiceIds.length === 0) {
      AuraApp.showToast('Selecciona al menos un servicio.', 'warning');
      this.goToStep(1);
      return;
    }

    this.state.client = { name, phone, email, notes };

    // Generate unique confirmation ID
    const code = 'AURA-COP-' + Math.floor(1000 + Math.random() * 9000);
    const services = this.getSelectedServicesData();
    const stylist = this.getSelectedStylistData();
    const totalPrice = services.reduce((acc, s) => acc + s.price, 0);
    const hasFromPrice = services.some(s => s.isFrom);

    const bookingRecord = {
      id: code,
      createdAt: new Date().toISOString(),
      services: services.map(s => ({ name: s.name, price: s.price, isFrom: s.isFrom })),
      totalPriceFormatted: AURA_DATA.formatPrice(totalPrice, hasFromPrice),
      stylist: stylist.name,
      date: this.state.selectedDate,
      time: this.state.selectedTime,
      client: this.state.client,
      location: AURA_DATA.salonInfo.address,
      status: 'Confirmada'
    };

    // Save to LocalStorage
    this.saveBookingToStorage(bookingRecord);
    this.state.lastBooking = bookingRecord;

    // Show Confirmation Screen
    this.showConfirmationScreen(bookingRecord);

    // Trigger celebration toast
    AuraApp.showToast(`¡Cita ${code} confirmada con éxito!`, 'success');
  },

  saveBookingToStorage(booking) {
    try {
      const existing = JSON.parse(localStorage.getItem('aura_bookings') || '[]');
      existing.unshift(booking);
      localStorage.setItem('aura_bookings', JSON.stringify(existing));
    } catch (e) {
      console.error('Error saving booking:', e);
    }
  },

  showConfirmationScreen(booking) {
    const wizardContainer = document.getElementById('booking-wizard-container');
    const confirmationContainer = document.getElementById('booking-confirmation-screen');
    if (!wizardContainer || !confirmationContainer) return;

    wizardContainer.classList.add('hidden');
    confirmationContainer.classList.remove('hidden');

    const serviceNames = booking.services.map(s => s.name).join(', ');

    // WhatsApp structured message for Colombia (+57)
    const waText = encodeURIComponent(
      `¡Hola AURA Salón & Estilo en Apartadó! He reservado una cita desde su web oficial:\n\n` +
      `📌 *Código de Cita:* ${booking.id}\n` +
      `💇 *Servicios:* ${serviceNames}\n` +
      `✂️ *Profesional:* ${booking.stylist}\n` +
      `📅 *Fecha:* ${booking.date} a las ${booking.time}\n` +
      `👤 *Cliente:* ${booking.client.name} (${booking.client.phone})\n` +
      `💰 *Valor Estimado:* ${booking.totalPriceFormatted}\n` +
      `📍 *Ubicación:* ${booking.location}\n\n` +
      `¿Podrían confirmarme la disponibilidad? ¡Muchas gracias!`
    );
    const waLink = `https://wa.me/573128497201?text=${waText}`;

    // Google Calendar Link
    const gCalTitle = encodeURIComponent(`Cita en AURA Salón & Estilo: ${serviceNames}`);
    const gCalDetails = encodeURIComponent(`Cita reservada con ${booking.stylist}. Código: ${booking.id}. Carrera 101 #98-45, Barrio Centro, Apartadó, Antioquia.`);
    const gCalLocation = encodeURIComponent('Carrera 101 #98-45, Barrio Centro, Apartadó, Antioquia, Colombia');
    const startIso = booking.date.replace(/-/g, '') + 'T140000Z';
    const gCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${gCalTitle}&dates=${startIso}/${startIso}&details=${gCalDetails}&location=${gCalLocation}`;

    confirmationContainer.innerHTML = `
      <div class="glass-card p-8 sm:p-14 rounded-3xl border border-[#d4af37]/40 max-w-2xl mx-auto text-center shadow-2xl relative overflow-hidden">
        <div class="absolute top-0 right-0 w-48 h-48 bg-[#d4af37]/12 rounded-full blur-3xl pointer-events-none"></div>
        <div class="w-20 h-20 mx-auto bg-gold-gradient rounded-full flex items-center justify-center text-black font-extrabold text-3xl shadow-xl shadow-[#d4af37]/35 mb-6 animate-bounce">
          ✓
        </div>
        
        <span class="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-[#d4af37]/20 text-[#f5e7b2] border border-[#d4af37]/40 mb-3">
          Reserva Confirmada
        </span>
        
        <h3 class="font-serif text-3xl sm:text-4xl font-bold text-white mb-3">¡Tu cita ha sido reservada con éxito!</h3>
        <p class="text-gray-300 text-sm sm:text-base max-w-md mx-auto mb-8 leading-relaxed">Hemos registrado tu reserva para <strong>${booking.client.name.split(' ')[0]}</strong> en AURA Salón & Estilo (Apartadó, Antioquia).</p>

        <!-- Ticket Card -->
        <div class="bg-[#0b0b0f] border border-[#d4af37]/35 rounded-2xl p-7 text-left mb-8 shadow-inner relative">
          <div class="flex justify-between items-center pb-4 border-b border-white/10 mb-5">
            <div>
              <span class="text-xs text-gray-400 uppercase tracking-widest block font-bold">Código de Cita</span>
              <span class="text-2xl font-mono font-bold text-[#d4af37] mt-0.5 block">${booking.id}</span>
            </div>
            <div class="text-right">
              <span class="text-xs text-gray-400 uppercase tracking-widest block font-bold">Valor Estimado</span>
              <span class="text-xl sm:text-2xl font-bold text-white mt-0.5 block">${booking.totalPriceFormatted}</span>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <span class="text-xs text-gray-400 block font-semibold">Servicio(s):</span>
              <span class="font-medium text-gray-100">${serviceNames}</span>
            </div>
            <div>
              <span class="text-xs text-gray-400 block font-semibold">Profesional:</span>
              <span class="font-medium text-gray-100">${booking.stylist}</span>
            </div>
            <div>
              <span class="text-xs text-gray-400 block font-semibold">Fecha y Hora:</span>
              <span class="font-medium text-[#f5e7b2]">${booking.date} • ${booking.time}</span>
            </div>
            <div>
              <span class="text-xs text-gray-400 block font-semibold">Sede:</span>
              <span class="font-medium text-gray-300">Carrera 101 #98-45, Barrio Centro, Apartadó</span>
            </div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="${waLink}" target="_blank" rel="noopener" class="btn-gold py-4 px-7 rounded-xl flex items-center justify-center gap-2 w-full sm:w-auto text-xs sm:text-sm font-bold shadow-xl">
            <span>Confirmar por WhatsApp (+57)</span>
          </a>
          <a href="${gCalUrl}" target="_blank" rel="noopener" class="btn-outline-gold py-4 px-7 rounded-xl flex items-center justify-center gap-2 w-full sm:w-auto text-xs sm:text-sm font-bold">
            <span>Añadir a Google Calendar</span>
          </a>
        </div>

        <div class="mt-8 pt-6 border-t border-white/10 flex flex-wrap justify-center gap-5">
          <button onclick="AuraBooking.resetWizard()" class="text-xs text-gray-300 hover:text-white underline transition-colors">
            Hacer otra reserva
          </button>
          <button onclick="AuraMyBookings.openModal()" class="text-xs text-[#d4af37] hover:underline font-bold">
            Ver mis citas guardadas
          </button>
        </div>
      </div>
    `;
  },

  resetWizard() {
    this.state.step = 1;
    this.state.selectedServiceIds = [];
    this.state.selectedStylistId = 'any';
    this.state.selectedTime = null;
    
    document.getElementById('booking-client-form')?.reset();
    document.getElementById('booking-wizard-container')?.classList.remove('hidden');
    document.getElementById('booking-confirmation-screen')?.classList.add('hidden');
    
    this.goToStep(1);
    this.renderStep1Services();
  },

  startWithService(serviceId) {
    this.resetWizard();
    this.state.selectedServiceIds = [serviceId];
    this.renderStep1Services();
    this.updateSummaryCard();
    this.goToStep(2);
  },

  startWithStylist(stylistId) {
    this.resetWizard();
    this.state.selectedStylistId = stylistId;
    this.renderStep2Stylists();
    this.updateSummaryCard();
    this.goToStep(1);
  }
};
