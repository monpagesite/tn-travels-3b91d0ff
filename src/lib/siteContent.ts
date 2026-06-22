// TN Travels - Site Content & Data
// All copy, imagery, and structured data for the marketing site

export const siteContent = {
  brand: {
    name: "TN Travels",
    nameTamil: "டிஎன் டிராவல்ஸ்",
    tagline: "நம்பகமான பயணம்",
    taglineEnglish: "Trusted Travel",
    phone: "+91 98765 43210",
    email: "info@tntravels.com",
    address: "123 Anna Salai, Chennai, Tamil Nadu 600002",
    yearsExperience: "15+",
  },

  hero: {
    badge: "15+ ஆண்டுகள் அனுபவம்",
    headline: {
      line1: "உங்கள் கனவு பயணம்",
      line2: "இங்கே ஆரம்பமாகிறது",
    },
    subtext: "தமிழ்நாடு முதல் உலகம் வரை — உங்கள் பயணத்தின் ஒவ்வொரு விவரத்தையும் நாங்கள் கவனித்துக்கொள்கிறோம். பாதுகாப்பான, வசதியான, மறக்க முடியாத பயணங்கள்.",
    ctaPrimary: "இப்போதே பதிவு செய்யுங்கள்",
    ctaSecondary: "பேக்கேஜ்களை பார்க்கவும்",
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Beautiful Tamil Nadu temple architecture",
  },

  navigation: {
    links: [
      { label: "பேக்கேஜ்கள்", href: "#packages" },
      { label: "ஏன் நாங்கள்?", href: "#why-us" },
      { label: "இடங்கள்", href: "#destinations" },
      { label: "விமர்சனங்கள்", href: "#testimonials" },
      { label: "தொடர்பு", href: "#contact" },
    ],
  },

  packages: {
    title: "பிரபலமான பேக்கேஜ்கள்",
    subtitle: "உங்கள் சரியான பயணத்தை கண்டறியுங்கள்",
    items: [
      {
        id: 1,
        name: "கோவில் சுற்றுலா",
        nameTamil: "கோவில் சுற்றுலா",
        description: "மதுரை, ராமேஸ்வரம், தஞ்சாவூர் - தமிழ்நாட்டின் புகழ்பெற்ற கோவில்களை ஒரே பயணத்தில்",
        duration: "5 நாட்கள் / 4 இரவுகள்",
        price: "₹18,999",
        pricePerPerson: "ஒரு நபருக்கு",
        image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80",
        highlights: ["A/C தங்குமிடம்", "அனைத்து உணவுகளும்", "வழிகாட்டி சேவை"],
        featured: true,
      },
      {
        id: 2,
        name: "ஊட்டி ஹனிமூன்",
        nameTamil: "ஊட்டி ஹனிமூன் பேக்கேஜ்",
        description: "மலைகளின் இராணி - ஊட்டி, கூன்னூர், கோத்தகிரி. காதலர்களுக்கான சிறப்பு தங்குமிடம்",
        duration: "4 நாட்கள் / 3 இரவுகள்",
        price: "₹24,999",
        pricePerPerson: "ஜோடிக்கு",
        image: "https://images.unsplash.com/photo-1559628376-f3fe5f782a2e?auto=format&fit=crop&w=800&q=80",
        highlights: ["காதலர் சிறப்பு", "மலை வண்டி சவாரி", "தனியார் அறை"],
        featured: true,
      },
      {
        id: 3,
        name: "கொடைக்கானல் குடும்பம்",
        nameTamil: "கொடைக்கானல் குடும்ப சுற்றுலா",
        description: "குடும்பத்துடன் அமைதியான விடுமுறை. குழந்தைகளுக்கு சிறப்பு செயல்பாடுகள்",
        duration: "3 நாட்கள் / 2 இரவுகள்",
        price: "₹15,999",
        pricePerPerson: "குடும்பத்திற்கு (4 பேர்)",
        image: "https://images.unsplash.com/photo-1587974928442-77dc3e0dba72?auto=format&fit=crop&w=800&q=80",
        highlights: ["குடும்ப அறைகள்", "குழந்தைகள் பாதுகாப்பு", "விளையாட்டு செயல்பாடுகள்"],
        featured: false,
      },
      {
        id: 4,
        name: "கேரளா பேக்வாட்டர்",
        nameTamil: "கேரளா பேக்வாட்டர் பயணம்",
        description: "அலப்புழா ஹவுஸ்போட், கொச்சி நகர சுற்றுலா, முன்னார் தேயிலை தோட்டங்கள்",
        duration: "6 நாட்கள் / 5 இரவுகள்",
        price: "₹32,999",
        pricePerPerson: "ஒரு நபருக்கு",
        image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
        highlights: ["ஹவுஸ்போட் தங்குமிடம்", "கேரளா உணவு", "இயற்கை சுற்றுலா"],
        featured: false,
      },
      {
        id: 5,
        name: "காஷ்மீர் பனிக்கட்டி",
        nameTamil: "காஷ்மீர் பனிக்கட்டி சுற்றுலா",
        description: "சுவர்க்கத்தின் மேல் சுவர்க்கம் - குல்மர்க், பஹல்கம், சோன்மார்க் பனி சாகசங்கள்",
        duration: "7 நாட்கள் / 6 இரவுகள்",
        price: "₹45,999",
        pricePerPerson: "ஒரு நபருக்கு",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80",
        highlights: ["பனி விளையாட்டுகள்", "ஷிகாரா சவாரி", "உள் விமான பயணம்"],
        featured: false,
      },
      {
        id: 6,
        name: "கோவா கடற்கரை",
        nameTamil: "கோவா கடற்கரை சந்தோஷம்",
        description: "வடக்கு & தென்கிழக்கு கோவா கடற்கரைகள், வாட்டர் ஸ்போர்ட்ஸ், இரவு வாழ்க்கை",
        duration: "5 நாட்கள் / 4 இரவுகள்",
        price: "₹28,999",
        pricePerPerson: "ஒரு நபருக்கு",
        image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80",
        highlights: ["கடற்கரை ரிசார்ட்", "வாட்டர் ஸ்போர்ட்ஸ்", "கோவா உணவு"],
        featured: true,
      },
    ],
  },

  whyUs: {
    title: "ஏன் TN Travels தேர்வு செய்ய வேண்டும்?",
    subtitle: "15 ஆண்டுகளாக தமிழ் குடும்பங்களின் பயண கூட்டாளி",
    pillars: [
      {
        icon: "Shield",
        title: "100% பாதுகாப்பு",
        stat: "10,000+ மகிழ்ச்சியான பயணிகள்",
        description: "காப்பீடு, சரிபார்க்கப்பட்ட ஓட்டுநர்கள், 24/7 ஆதரவு. உங்கள் பாதுகாப்பு எங்கள் முதல் முன்னுரிமை.",
      },
      {
        icon: "Wallet",
        title: "சிறந்த விலை உத்தரவாதம்",
        stat: "எந்த மறைக்கப்பட்ட கட்டணமும் இல்லை",
        description: "வெளிப்படையான விலை நிர்ணயம். நீங்கள் பார்ப்பது தான் நீங்கள் செலுத்துவது. EMI வசதி கிடைக்கிறது.",
      },
      {
        icon: "Users",
        title: "தனிப்பயன் பயணங்கள்",
        stat: "உங்கள் வசதிக்கு ஏற்ப",
        description: "குடும்பம், ஹனிமூன், தனி பயணம் - ஒவ்வொரு பயணமும் உங்கள் தேவைக்கேற்ப வடிவமைக்கப்படுகிறது.",
      },
      {
        icon: "Heart",
        title: "தமிழ் சேவை, உலகளாவிய தரம்",
        stat: "உங்கள் மொழியில் ஆதரவு",
        description: "தமிழ் பேசும் வழிகாட்டிகள், தமிழ் உணவு விருப்பங்கள், தமிழ் பண்பாட்டைப் புரிந்த சேவை.",
      },
    ],
  },

  destinations: {
    title: "பிரபலமான இடங்கள்",
    subtitle: "நாங்கள் சேவை செய்யும் சிறந்த சுற்றுலா தலங்கள்",
    items: [
      {
        name: "மதுரை",
        image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=600&q=80",
        description: "மீனாட்சி அம்மன் கோவில்",
        tours: "12+ சுற்றுலாக்கள்",
      },
      {
        name: "ஊட்டி",
        image: "https://images.unsplash.com/photo-1559628376-f3fe5f782a2e?auto=format&fit=crop&w=600&q=80",
        description: "மலைகளின் இராணி",
        tours: "18+ சுற்றுலாக்கள்",
      },
      {
        name: "ராமேஸ்வரம்",
        image: "https://images.unsplash.com/photo-1609920658906-8223bd289001?auto=format&fit=crop&w=600&q=80",
        description: "புனித யாத்திரை தலம்",
        tours: "8+ சுற்றுலாக்கள்",
      },
      {
        name: "கொடைக்கானல்",
        image: "https://images.unsplash.com/photo-1587974928442-77dc3e4dba72?auto=format&fit=crop&w=600&q=80",
        description: "அமைதியான மலை ஊர்",
        tours: "15+ சுற்றுலாக்கள்",
      },
      {
        name: "கன்னியாகுமரி",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80",
        description: "மூன்று கடல்கள் சங்கமம்",
        tours: "10+ சுற்றுலாக்கள்",
      },
      {
        name: "தஞ்சாவூர்",
        image: "https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=600&q=80",
        description: "பெரிய கோவில்",
        tours: "7+ சுற்றுலாக்கள்",
      },
    ],
  },

  testimonials: {
    title: "எங்கள் பயணிகள் என்ன சொல்கிறார்கள்",
    subtitle: "10,000+ மகிழ்ச்சியான குடும்பங்களின் உண்மையான அனுபவங்கள்",
    items: [
      {
        name: "ராஜேஷ் குமார்",
        location: "சென்னை",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
        rating: 5,
        text: "எங்கள் கொடைக்கானல் பயணம் அற்புதமாக இருந்தது. ஒவ்வொரு விவரமும் கவனமாக திட்டமிடப்பட்டிருந்தது. டிரைவர் மிகவும் பண்புள்ளவராக இருந்தார், தங்குமிடம் சுத்தமாக இருந்தது. மதிப்புக்குரிய பணம்!",
        tour: "கொடைக்கானல் குடும்ப சுற்றுலா",
      },
      {
        name: "பிரியா ஸ்ரீனிவாசன்",
        location: "கோயம்புத்தூர்",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
        rating: 5,
        text: "எங்கள் ஹனிமூன் கனவாக மாறியது TN Travels காரணமாக. ஊட்டி பேக்கேஜ் சரியாக இருந்தது - காதல், சாகசம், அமைதி எல்லாம் சரியான கலவை. மிக்க நன்றி!",
        tour: "ஊட்டி ஹனிமூன் பேக்கேஜ்",
      },
      {
        name: "முருகன் சந்திரன்",
        location: "மதுரை",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
        rating: 5,
        text: "15 பேர் கொண்ட எங்கள் குடும்பத்திற்கு கேரளா பயணத்தை ஏற்பாடு செய்தார்கள். ஹவுஸ்போட் அனுபவம் மறக்க முடியாதது. தமிழ் வழிகாட்டி இருந்தது மிகவும் உதவியாக இருந்தது.",
        tour: "கேரளா பேக்வாட்டர் பயணம்",
      },
    ],
  },

  contact: {
    title: "உங்கள் கனவு பயணத்தை திட்டமிடுவோம்",
    subtitle: "எங்களை தொடர்பு கொள்ளுங்கள் - 24 மணி நேரத்திற்குள் பதில் அளிப்போம்",
    form: {
      name: "உங்கள் பெயர்",
      email: "மின்னஞ்சல்",
      phone: "தொலைபேசி எண்",
      destination: "இடம் / பேக்கேஜ்",
      message: "உங்கள் செய்தி",
      submit: "பதிவு செய்யுங்கள்",
      placeholder: {
        name: "உங்கள் முழு பெயரை உள்ளிடவும்",
        email: "your@email.com",
        phone: "+91 98765 43210",
        destination: "எ.கா. ஊட்டி, கொடைக்கானல், கேரளா...",
        message: "உங்கள் பயண தேவைகள், பட்ஜெட், பயண தேதிகள் பற்றி எங்களுக்கு தெரியப்படுத்துங்கள்...",
      },
    },
    info: {
      title: "தொடர்பு தகவல்",
      phone: {
        label: "தொலைபேசி",
        value: "+91 98765 43210",
        note: "24/7 கிடைக்கும்",
      },
      email: {
        label: "மின்னஞ்சல்",
        value: "info@tntravels.com",
      },
      address: {
        label: "அலுவலகம்",
        value: "123 Anna Salai, Chennai, Tamil Nadu 600002",
      },
      hours: {
        label: "அலுவலக நேரம்",
        value: "திங்கள் - சனி: 9AM - 8PM\nஞாயிறு: 10AM - 6PM",
      },
    },
  },

  footer: {
    about: {
      title: "எங்களைப் பற்றி",
      text: "TN Travels தமிழ்நாட்டின் முன்னணி பயண சேவை நிறுவனம். 15 ஆண்டுகளாக தமிழ் குடும்பங்களுக்கு பாதுகாப்பான, வசதியான, மறக்க முடியாத பயணங்களை வழங்கி வருகிறோம்.",
    },
    quickLinks: {
      title: "விரைவு இணைப்புகள்",
      links: [
        { label: "பேக்கேஜ்கள்", href: "#packages" },
        { label: "ஏன் நாங்கள்?", href: "#why-us" },
        { label: "இடங்கள்", href: "#destinations" },
        { label: "விமர்சனங்கள்", href: "#testimonials" },
        { label: "தனியுரிமை கொள்கை", href: "#privacy" },
        { label: "விதிமுறைகள்", href: "#terms" },
      ],
    },
    social: {
      title: "எங்களை பின்தொடருங்கள்",
      links: [
        { platform: "Facebook", icon: "Facebook", url: "#" },
        { platform: "Instagram", icon: "Instagram", url: "#" },
        { platform: "Twitter", icon: "Twitter", url: "#" },
        { platform: "Youtube", icon: "Youtube", url: "#" },
      ],
    },
    copyright: "© 2024 TN Travels. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
  },
} as const;

export type SiteContent = typeof siteContent;
