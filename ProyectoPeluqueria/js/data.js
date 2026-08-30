// AURA Salón & Estilo - Core Data Store (Apartadó, Antioquia, Colombia)

const AURA_DATA = {
  salonInfo: {
    name: "AURA",
    subtitle: "Salón & Estilo",
    tagline: "Tu estilo merece ser una obra de arte",
    slogan: "En AURA transformamos cada detalle en una experiencia de belleza, estilo y confianza.",
    description: "Espacio exclusivo en Apartadó, Antioquia donde la alta peluquería femenina y la barbería profesional se combinan con técnicas de vanguardia, atención personalizada y productos de máxima calidad.",
    city: "Apartadó",
    department: "Antioquia",
    country: "Colombia",
    address: "Carrera 101 #98-45, Barrio Centro, Apartadó, Antioquia, Colombia",
    mapsUrl: "https://maps.google.com/?q=Carrera+101+%2398-45,+Apartado,+Antioquia,+Colombia",
    phone: "+57 312 849 7201",
    whatsapp: "+573128497201",
    email: "contacto@aurasalon.co",
    currency: "COP",
    schedule: {
      weekdays: "Lunes a Viernes: 9:00 a. m. – 7:00 p. m.",
      saturday: "Sábados: 8:00 a. m. – 6:00 p. m.",
      sunday: "Domingos: 10:00 a. m. – 3:00 p. m."
    },
    social: {
      instagram: "https://instagram.com",
      facebook: "https://facebook.com",
      tiktok: "https://tiktok.com"
    }
  },

  // Helper formatter for Colombian Pesos (COP)
  formatPrice(amount, isFrom = false) {
    const formatted = Number(amount).toLocaleString('es-CO');
    return isFrom ? `Desde $${formatted} COP` : `$${formatted} COP`;
  },

  categories: [
    { id: "all", name: "Todos los Servicios", icon: "sparkles" },
    { id: "hombre", name: "Servicios para Hombre", icon: "shield" },
    { id: "mujer", name: "Servicios para Mujer", icon: "scissors" },
    { id: "color", name: "Color & Transformación", icon: "palette" },
    { id: "tratamientos", name: "Tratamientos & Alisados", icon: "gem" }
  ],

  services: [
    // --- SERVICIOS PARA HOMBRE ---
    {
      id: "srv-corte-clasico-h",
      category: "hombre",
      name: "Corte clásico",
      shortDesc: "Corte tradicional a tijera o máquina, adaptado a tu estilo con acabado limpio y natural.",
      duration: "35 min",
      price: 20000,
      isFrom: false,
      featured: true,
      image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80",
      includes: ["Asesoramiento de corte", "Corte a tijera o máquina", "Limpieza de contornos", "Peinado con fijación"]
    },
    {
      id: "srv-corte-fade-h",
      category: "hombre",
      name: "Corte moderno / Fade",
      shortDesc: "Degradado de precisión (Low, Mid o High Fade) con texturizado superior y perfilado a navaja.",
      duration: "45 min",
      price: 25000,
      isFrom: false,
      featured: true,
      image: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=800&q=80",
      includes: ["Fade milimétrico", "Texturizado superior", "Perfilado de patillas y cuello", "Styling mate"]
    },
    {
      id: "srv-corte-lavado-h",
      category: "hombre",
      name: "Corte + lavado",
      shortDesc: "Corte completo acompañado de lavado capilar refrescante con masaje relajante del cuero cabelludo.",
      duration: "45 min",
      price: 30000,
      isFrom: false,
      featured: false,
      image: "assets/services/corte_lavado.jpg",
      includes: ["Lavado previo y posterior", "Masaje capilar tonificante", "Corte personalizado", "Acabado profesional"]
    },
    {
      id: "srv-corte-barba-h",
      category: "hombre",
      name: "Corte + barba",
      shortDesc: "Combo integral de corte de cabello más arreglo y perfilado de barba con toalla caliente y bálsamo.",
      duration: "60 min",
      price: 35000,
      isFrom: false,
      featured: true,
      image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=800&q=80",
      includes: ["Corte de cabello completo", "Perfilado de barba a navaja", "Toalla vaporizada", "Aceite hidratante de barba"]
    },
    {
      id: "srv-barba-h",
      category: "hombre",
      name: "Diseño y perfilado de barba",
      shortDesc: "Alineación de mejillas y cuello, recorte simétrico de volumen, toalla caliente y tónico astringente.",
      duration: "30 min",
      price: 15000,
      isFrom: false,
      featured: false,
      image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=800&q=80",
      includes: ["Definición de contornos", "Afeitado a navaja descartable", "Toalla caliente", "Bálsamo calmante"]
    },
    {
      id: "srv-combo-cejas-h",
      category: "hombre",
      name: "Corte + barba + cejas",
      shortDesc: "Experiencia masculina total: Corte de tendencia, perfilado de barba con ritual de toalla y diseño de cejas.",
      duration: "70 min",
      price: 45000,
      isFrom: false,
      featured: true,
      image: "assets/services/corte_barba_cejas.jpg",
      includes: ["Corte de cabello", "Barba esculpida", "Depilación/diseño de cejas", "Masaje facial relajante"]
    },

    // --- SERVICIOS PARA MUJER ---
    {
      id: "srv-corte-mujer",
      category: "mujer",
      name: "Corte de cabello",
      shortDesc: "Asesoría según la forma de tu rostro, corte en puntas, capas, bob o diseño personalizado.",
      duration: "50 min",
      price: 35000,
      isFrom: true,
      featured: true,
      image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80",
      includes: ["Diagnóstico de visagismo", "Corte técnico estructurado", "Texturizado de puntas", "Secado al aire"]
    },
    {
      id: "srv-lavado-cepillado",
      category: "mujer",
      name: "Lavado y cepillado",
      shortDesc: "Lavado con champú nutritivo, mascarilla hidratante express y cepillado pulido con brillo duradero.",
      duration: "45 min",
      price: 40000,
      isFrom: true,
      featured: false,
      image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
      includes: ["Lavado con masaje", "Tratamiento acondicionador", "Cepillado / Brushing", "Gotas de seda"]
    },
    {
      id: "srv-corte-cepillado",
      category: "mujer",
      name: "Corte + cepillado",
      shortDesc: "El combo clásico para renovar tu look: Corte de diseño a medida más cepillado profesional u ondas.",
      duration: "75 min",
      price: 65000,
      isFrom: true,
      featured: true,
      image: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=800&q=80",
      includes: ["Diagnóstico capilar", "Corte de autor", "Cepillado pulido o brushing", "Protección térmica"]
    },
    {
      id: "srv-tratamiento-capilar",
      category: "tratamientos",
      name: "Tratamiento capilar",
      shortDesc: "Nutrición profunda con cóctel de aminoácidos, colágeno y ácido hialurónico para cabellos maltratados.",
      duration: "60 min",
      price: 60000,
      isFrom: true,
      featured: false,
      image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80",
      includes: ["Diagnóstico de daño", "Aplicación de mascarilla intensiva", "Sellado de cutícula", "Brillo instantáneo"]
    },
    {
      id: "srv-coloracion",
      category: "color",
      name: "Coloración",
      shortDesc: "Aplicación de tinte profesional con cobertura total de canas y máxima fijación de brillo y color.",
      duration: "90 min",
      price: 120000,
      isFrom: true,
      featured: false,
      image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80",
      includes: ["Tinte de alta gama", "Lavado con sellador de color", "Mascarilla post-color", "Peinado final"]
    },
    {
      id: "srv-mechas",
      category: "color",
      name: "Mechas",
      shortDesc: "Técnica de mechas tradicionales, micro-mechas o babylights para aportar luz y dimensión al cabello.",
      duration: "120 min",
      price: 180000,
      isFrom: true,
      featured: false,
      image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=800&q=80",
      includes: ["Decoloración controlada", "Tonalización / Matizador", "Protector plex", "Secado y peinado"]
    },
    {
      id: "srv-balayage",
      category: "color",
      name: "Balayage",
      shortDesc: "Aclarado a mano alzada para crear un degradado natural, luminoso y sin demarcaciones visibles en la raíz.",
      duration: "150 min",
      price: 250000,
      isFrom: true,
      featured: true,
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
      includes: ["Diseño de visagismo", "Balayage personalizado", "Baño de luz y matiz", "Tratamiento sellador Olaplex"]
    },
    {
      id: "srv-alisado-keratina",
      category: "tratamientos",
      name: "Alisado / Keratina",
      shortDesc: "Eliminación del frizz y alisado progresivo de larga duración que deja el cabello liso, suave y brillante.",
      duration: "180 min",
      price: 180000,
      isFrom: true,
      featured: true,
      image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=800&q=80",
      includes: ["Lavado purificante", "Aplicación de keratina orgánica", "Sellado térmico con plancha titanio", "Lavado final"]
    }
  ],

  stylists: [
    {
      id: "valentina-rios",
      name: "Valentina Ríos",
      role: "Especialista en Coloración & Balayage",
      specialty: "Balayage, corrección de color, rubios luminosos y mechas personalizadas.",
      experience: "8 años de experiencia en alta peluquería",
      rating: 4.98,
      reviewsCount: 294,
      bio: "Apasionada por la colorimetría moderna. Valentina crea efectos de luz y degradados a medida que potencian la belleza natural de cada cliente.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
      instagram: "@valentina_aurasalon"
    },
    {
      id: "daniel-gomez",
      name: "Daniel Gómez",
      role: "Barbero Profesional & Estilista Masculino",
      specialty: "Cortes modernos, Skin Fades, diseño de barba y afeitado tradicional a navaja.",
      experience: "7 años de experiencia",
      rating: 4.96,
      reviewsCount: 310,
      bio: "Maestro de la navaja y los degradados milimétricos. Daniel se asegura de que cada corte y barba reflejen la máxima definición y pulcritud.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      instagram: "@daniel_aurabarber"
    },
    {
      id: "laura-martinez",
      name: "Laura Martínez",
      role: "Especialista en Tratamientos & Cuidado Capilar",
      specialty: "Alisados de keratina, botox capilar, hidratación profunda y corte femenino.",
      experience: "9 años de experiencia",
      rating: 4.99,
      reviewsCount: 340,
      bio: "Especializada en la salud y recuperación de la fibra capilar. Transforma cabellos con frizz y resequedad en melenas sedosas, brillantes y saludables.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
      instagram: "@laura_auracare"
    },
    {
      id: "camilo-serna",
      name: "Camilo Serna",
      role: "Estilista Integral & Diseñador de Imagen",
      specialty: "Cortes de tendencia para damas y caballeros, peinados de gala y visagismo.",
      experience: "6 años de experiencia",
      rating: 4.95,
      reviewsCount: 220,
      bio: "Creativo y detallista. Camilo combina técnicas clásicas y contemporáneas para lograr looks vanguardistas y fáciles de mantener en casa.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
      instagram: "@camilo_aurastyle"
    }
  ],

  // REGLA OBLIGATORIA: Cada transformación muestra EXACTAMENTE a la MISMA PERSONA (mismo rostro, piel, identidad) antes y después del servicio.
  transformations: [
    {
      id: "trans-1",
      category: "Corte Masculino & Barba",
      title: "Transformación Fade & Perfilado Imperial",
      service: "Corte moderno / Fade + Barba",
      stylist: "Daniel Gómez",
      description: "Misma persona con cabello crecido sin forma y barba desalineada vs. corte Low Fade milimétrico, textura superior y perfilado de barba a navaja.",
      result: "Rostro despejado, mayor definición en mandíbula y acabado pulcro y moderno.",
      beforeImage: "assets/transformations/trans_1_before.jpg",
      afterImage: "assets/transformations/trans_1_after.jpg"
    },
    {
      id: "trans-2",
      category: "Coloración & Balayage",
      title: "Transformación Balayage Miel & Golden Waves",
      service: "Balayage Signature & Brushing",
      stylist: "Valentina Ríos",
      description: "Misma persona con cabello castaño plano y sin dimensión vs. balayage degradado en tonos miel dorado y ondas con brillo espejo.",
      result: "Iluminación natural que resalta los rasgos faciales con máxima sedosidad.",
      beforeImage: "assets/transformations/trans_2_before.jpg",
      afterImage: "assets/transformations/trans_2_after.jpg"
    },
    {
      id: "trans-3",
      category: "Alisado & Salud Capilar",
      title: "Transformación Alisado de Keratina Orgánica",
      service: "Alisado / Keratina Pro & Brillo",
      stylist: "Laura Martínez",
      description: "Misma persona con cabello con frizz rebelde y volumen descontrolado vs. liso espejo ultra sedoso, puntas selladas y nutrición botánica.",
      result: "100% libre de frizz, suavidad extrema al tacto y peinado impecable.",
      beforeImage: "assets/transformations/trans_3_before.jpg",
      afterImage: "assets/transformations/trans_3_after.jpg"
    }
  ],

  gallery: [
    {
      id: "gal-1",
      category: "cortes_hombre",
      title: "Skin Fade con Textura Superior",
      subtitle: "Degradado milimétrico con navaja y fijación mate.",
      image: "assets/transformations/trans_1_after.jpg",
      stylist: "Daniel Gómez"
    },
    {
      id: "gal-2",
      category: "coloracion",
      title: "Balayage Miel & Golden Toffee",
      subtitle: "Degradado suave sin demarcación desde la raíz.",
      image: "assets/transformations/trans_2_after.jpg",
      stylist: "Valentina Ríos"
    },
    {
      id: "gal-3",
      category: "barberia",
      title: "Perfilado Imperial & Barba Esculpida",
      subtitle: "Líneas simétricas a navaja y tratamiento hidratante.",
      image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1000&q=85",
      stylist: "Daniel Gómez"
    },
    {
      id: "gal-4",
      category: "cortes_mujer",
      title: "Corte Bob Estructurado & Brushing",
      subtitle: "Diseño elegante a la altura de la mandíbula.",
      image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1000&q=85",
      stylist: "Camilo Serna"
    },
    {
      id: "gal-5",
      category: "cortes_hombre",
      title: "Corte Clásico Ejecutivo a Tijera",
      subtitle: "Elegancia formal con raya al lado y acabado natural.",
      image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1000&q=85",
      stylist: "Daniel Gómez"
    },
    {
      id: "gal-6",
      category: "coloracion",
      title: "Mechas Babylights & Reflejos Sol",
      subtitle: "Luminosidad ultradelicada y matización fría.",
      image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=1000&q=85",
      stylist: "Valentina Ríos"
    },
    {
      id: "gal-7",
      category: "tratamientos",
      title: "Alisado Pro & Sellado de Cutícula",
      subtitle: "Liso espejo sin frizz con movimiento natural.",
      image: "assets/transformations/trans_3_after.jpg",
      stylist: "Laura Martínez"
    },
    {
      id: "gal-8",
      category: "peinados",
      title: "Ondas al Agua & Recogido de Gala",
      subtitle: "Peinado sofisticado para eventos sociales en Apartadó.",
      image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=85",
      stylist: "Camilo Serna"
    }
  ],

  testimonials: [
    {
      id: 1,
      name: "Juan Fernando Palacio",
      role: "Cliente Frecuente",
      city: "Apartadó, Antioquia",
      service: "Corte + barba + cejas ($45.000 COP)",
      rating: 5,
      comment: "Excelente atención. El resultado superó completamente mis expectativas. El corte con Daniel quedó impecable y el trato es de primera categoría en Apartadó. Sin duda volveré.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      date: "Hace 2 días"
    },
    {
      id: 2,
      name: "Mariana Restrepo",
      role: "Diseñadora",
      city: "Apartadó, Antioquia",
      service: "Balayage (Desde $250.000 COP)",
      rating: 5,
      comment: "Valentina es una artista con el color. Mi balayage quedó exactamente en el tono miel que quería, súper brillante y suave. Hacía falta un salón de este nivel en el Urabá.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
      date: "Hace 5 días"
    },
    {
      id: 3,
      name: "Esteban Henao",
      role: "Ingeniero Agrónomo",
      city: "Apartadó, Antioquia",
      service: "Corte moderno / Fade ($25.000 COP)",
      rating: 5,
      comment: "El sistema para reservar cita por la web es facilísimo y rápido. Llegas y te atienden puntual, sin esperas molestas. Las instalaciones son modernas y muy limpias.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
      date: "Hace 1 semana"
    },
    {
      id: 4,
      name: "Carolina Gaviria",
      role: "Comerciante",
      city: "Apartadó, Antioquia",
      service: "Alisado / Keratina (Desde $180.000 COP)",
      rating: 5,
      comment: "Laura me hizo la keratina y mi cabello quedó espectacular, liso, suave y con un brillo divino. Muy profesionales y con productos de calidad garantizada.",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
      date: "Hace 2 semanas"
    }
  ],

  faqs: [
    {
      question: "¿Dónde están ubicados en Apartadó y qué medios de pago reciben?",
      answer: "Estamos ubicados en la Carrera 101 #98-45, Barrio Centro, Apartadó, Antioquia. Aceptamos efectivo (COP), transferencias Bancolombia, Nequi, Daviplata y todas las tarjetas débito/crédito."
    },
    {
      question: "¿Por qué algunos servicios de mujer dicen 'Precio desde...'?",
      answer: "En servicios como Balayage, Coloración, Mechas o Keratina, el precio final puede variar según el largo, grosor, volumen del cabello y la cantidad de producto especializado requerido. Siempre realizamos un diagnóstico previo sin costo antes de iniciar."
    },
    {
      question: "¿Cuáles son los horarios de atención?",
      answer: "Atendemos de Lunes a Viernes de 9:00 a. m. a 7:00 p. m., Sábados de 8:00 a. m. a 6:00 p. m., y Domingos de 10:00 a. m. a 3:00 p. m."
    },
    {
      question: "¿Cómo reservo mi cita y qué pasa si necesito cambiarla?",
      answer: "Puedes reservar aquí mismo en nuestro sitio web en solo 1 minuto eligiendo tu servicio, estilista y horario. Puedes reprogramar o cancelar tu cita comunicándote por WhatsApp con al menos 2 horas de anticipación."
    },
    {
      question: "¿Atienden a hombres y mujeres por igual?",
      answer: "Sí, AURA es un salón integral con estaciones especializadas tanto en barbería masculina de alta precisión como en alta peluquería, colorimetría y tratamientos capilares femeninos."
    }
  ],

  // Dynamic time slots according to the day of week in Colombia
  getTimeSlotsForDay(dayOfWeek) {
    if (dayOfWeek === 0) {
      // Domingo: 10:00 a. m. - 3:00 p. m.
      return ["10:00 a. m.", "10:45 a. m.", "11:30 a. m.", "12:15 p. m.", "01:00 p. m.", "01:45 p. m.", "02:15 p. m."];
    } else if (dayOfWeek === 6) {
      // Sábado: 8:00 a. m. - 6:00 p. m.
      return ["08:00 a. m.", "08:45 a. m.", "09:30 a. m.", "10:15 a. m.", "11:00 a. m.", "11:45 a. m.", "12:30 p. m.", "02:00 p. m.", "02:45 p. m.", "03:30 p. m.", "04:15 p. m.", "05:00 p. m."];
    } else {
      // Lunes a Viernes: 9:00 a. m. - 7:00 p. m.
      return ["09:00 a. m.", "09:45 a. m.", "10:30 a. m.", "11:15 a. m.", "12:00 p. m.", "02:00 p. m.", "02:45 p. m.", "03:30 p. m.", "04:15 p. m.", "05:00 p. m.", "05:45 p. m.", "06:15 p. m."];
    }
  }
};
