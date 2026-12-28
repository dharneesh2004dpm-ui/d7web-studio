export const LANGUAGE_OPTIONS = [
  { value: 'en', label: 'English' },
  { value: 'tanglish', label: 'Tanglish' },
  { value: 'ta', label: 'தமிழ்' },
];

export const TRANSLATIONS = {
  en: {
    nav: {
      work: 'Work',
      process: 'Process',
      contact: 'Contact',
      toDark: 'Dark',
      toLight: 'Light',
      themeAria: 'Switch color theme',
      langAria: 'Select language',
    },
    demoBar: {
      back: '← All Demos',
      backShort: '← All Demos',
      cta: 'Build a similar site →',
      ctaShort: 'Similar site →',
    },
    hero: {
      eyebrow: 'D7Web Studio · Web Design Practice',
      title: 'Modern websites for local businesses.',
      subtitle:
        'Fast-loading, mobile-first websites with direct WhatsApp order and enquiry setup. Designed to stay legible, calm, and easy for customers to use. Starting at ₹5,000.',
      primaryCta: 'View Sample Work',
      secondaryCta: 'WhatsApp Inquiry',
    },
    work: {
      heading: 'Sample Websites',
      meta: '9 Working Demonstrations',
      viewDemo: 'View Demo',
      demos: [
        {
          index: '01',
          to: '/cafe',
          type: 'Cafe & Cloud Kitchen',
          title: 'D7 Cafe',
          description:
            'Specialty coffee shop site with a printed two-column menu, daily hours, street address, and direct WhatsApp takeaway orders.',
          details: 'Two-column menu · Category tabs · Takeaway',
          image: '/images/cafe-hero.jpg',
          alt: 'Latte art cappuccino and croissant on a dark walnut table',
        },
        {
          index: '02',
          to: '/gym',
          type: 'Fitness Club',
          title: 'D7 Gym',
          description:
            'Understated website for a strength gym featuring a side-by-side membership table, floor overview, and coaching roster.',
          details: 'Tabular pricing · Facilities · Coaches',
          image: '/images/gym-hero.jpg',
          alt: 'Matte black power rack and dumbbell racks inside a dark strength gym',
        },
        {
          index: '03',
          to: '/institute',
          type: 'Coaching Institute',
          title: 'D7 Academy',
          description:
            'Institutional career coaching site with a structured course schedule, fee summary, and pre-filled WhatsApp enquiry form.',
          details: 'Course table · Fee listing · Enquiry form',
          image: '/images/institute-hero.jpg',
          alt: 'Students studying together in a bright contemporary training classroom',
        },
        {
          index: '04',
          to: '/clinic',
          type: 'Dental & Wellness Clinic',
          title: 'D7 Clinic',
          description:
            'Calm clinical layout with consultation fee table, doctor profiles, and a date & time slot appointment form via WhatsApp.',
          details: 'Services & fees · Doctors · Appointment form',
          image: '/images/clinic-hero.jpg',
          alt: 'Serene minimalist dental and wellness clinic interior in off-white and teal',
        },
        {
          index: '05',
          to: '/interiors',
          type: 'Interiors & Real Estate',
          title: 'D7 Interiors',
          description:
            'Architectural studio showcase presenting completed residential and office projects, room-wise estimates, and site visit requests.',
          details: 'Project portfolio · Estimates · Site visit',
          image: '/images/interiors-hero.jpg',
          alt: 'Warm sand linen and teak wood contemporary living room interior',
        },
        {
          index: '06',
          to: '/store',
          type: 'Boutique & Bakery Store',
          title: 'D7 Store',
          description:
            'Minimalist retail storefront with a 6-item catalogue, live slide-over cart drawer, and demo UPI / Razorpay checkout flow.',
          details: 'Live cart · Demo UPI QR · Order summary',
          image: '/images/store-hero.jpg',
          alt: 'Artisan coffee bags, homemade cake box, and roasted cashews on limestone',
        },
        {
          index: '07',
          to: '/mart',
          type: 'Maligai & Grocery Store',
          title: 'D7 Mart',
          description:
            'Everyday provision store with category tabs, weight-based pricing, quantity controls, and sticky WhatsApp grocery list ordering.',
          details: 'Category tabs · Sticky cart · Same-day delivery',
          image: '/images/mart-hero.jpg',
          alt: 'Glass jars of rice, lentils, oil, and spices on a warm wooden counter',
        },
        {
          index: '08',
          to: '/studio',
          type: 'Photography Studio',
          title: 'D7 Studio',
          description:
            'Gallery-style portfolio for wedding and portrait photographers with package tables and a date availability booking form.',
          details: 'Portfolio grid · Packages · Shoot booking',
          image: '/images/studio-hero.jpg',
          alt: 'Minimal white photography studio with classic camera and framed prints',
        },
        {
          index: '09',
          to: '/auto',
          type: 'Car & Bike Garage',
          title: 'D7 Auto',
          description:
            'Dependable workshop site with clear starting service estimates, inspection checklist, and WhatsApp pickup slot booking.',
          details: 'Service rates · Bike & car · Pickup booking',
          image: '/images/auto-hero.jpg',
          alt: 'Spotless dark charcoal car inside an understated modern service workshop',
        },
      ],
    },
    process: {
      eyebrow: 'How We Work',
      heading: 'From brief to live site in three clear steps.',
      steps: [
        {
          number: '01',
          title: 'Share your details',
          description:
            'Send your business name, menu or service list, pricing, address, photos, and the WhatsApp number where you take customer enquiries.',
        },
        {
          number: '02',
          title: 'Review a live draft',
          description:
            'We build the site and share a private link so you can read every section on your own phone and send back any corrections.',
        },
        {
          number: '03',
          title: 'Publish in three days',
          description:
            'Once approved, we point your domain to the site and take it live — fast on mobile networks and ready for calls and messages.',
        },
      ],
    },
    footer: {
      eyebrow: 'Enquiries · Starting at ₹5,000',
      heading: 'Need a clear, reliable website for your shop or practice?',
      cta: 'Message on WhatsApp',
      copyrightNote: 'Demo portfolio prepared by D7Web Studio.',
    },
    services: {
      eyebrow: 'What We Build',
      heading: 'Everything a local business needs online.',
      items: [
        { title: 'Mobile-First Design', desc: 'Built cleanly for phone screens first so customers read prices and call without zooming.' },
        { title: 'Direct WhatsApp Flows', desc: 'Order lists, trial bookings, and slot enquiries arrive pre-filled directly in your WhatsApp.' },
        { title: 'Custom Brand Look', desc: 'No cookie-cutter templates — every cafe, clinic, gym, or store gets its own distinct voice.' },
      ],
    },
    pricing: {
      eyebrow: 'Sample Pricing',
      heading: 'Straightforward one-time packages.',
      note: 'Sample starting rates for demonstration — final quotes depend on pages & features.',
      tiers: [
        { name: 'Starter', price: '₹5,000', best: 'Single-page site', points: ['Mobile-first layout', 'WhatsApp enquiry button', 'Google Maps & hours'] },
        { name: 'Business', price: '₹9,500', best: 'Most Popular', featured: true, points: ['Full multi-section site', 'Forms, menu or catalogue', 'Custom colors & fonts'] },
        { name: 'Store / Ordering', price: '₹15,000', best: 'Cart & orders', points: ['Cart & quantity controls', 'WhatsApp order list', 'UPI / Razorpay setup guide'] },
      ],
    },
    faq: {
      eyebrow: 'FAQ',
      heading: 'Quick answers before we start.',
      items: [
        { q: 'How long does it take to go live?', a: 'Most starter and business websites are drafted in 48 hours and published within 3 days of approval.' },
        { q: 'Will it work cleanly on phones?', a: 'Yes. Every demo is tested at mobile 390px and desktop 1280px before launch.' },
        { q: 'Can you add English and Tamil text?', a: 'Yes, just like this showcase page, bilingual English / Tanglish / Tamil switches can be included.' },
      ],
    },
  },

  tanglish: {
    nav: {
      work: 'Demos',
      process: 'Epdi',
      contact: 'Contact',
      toDark: 'Dark',
      toLight: 'Light',
      themeAria: 'Theme maaththu',
      langAria: 'Bhashai select pannunga',
    },
    demoBar: {
      back: '← Ella Demos',
      backShort: '← Demos',
      cta: 'Idhe maari site venduma →',
      ctaShort: 'Similar site →',
    },
    hero: {
      eyebrow: 'D7Web Studio · Web Design',
      title: 'Local business-ku neat-ana websites.',
      subtitle:
        'Mobile-la fast-a open aagum, WhatsApp order & enquiry setup-oda clean websites. Customers easy-a paathu message panna mudiyum. Price ₹5,000-la irundhu.',
      primaryCta: 'Sample Sites Paarkalaam',
      secondaryCta: 'WhatsApp-la Pesalaam',
    },
    work: {
      heading: 'Sample Websites',
      meta: '9 Live Demo Sites',
      viewDemo: 'Demo Paarkalaam',
      demos: [
        {
          index: '01',
          to: '/cafe',
          type: 'Cafe & Cloud Kitchen',
          title: 'D7 Cafe',
          description:
            'Real printed cafe menu maari clean two-column layout, timings, address, appuram direct WhatsApp takeaway order.',
          details: 'Two-column menu · Category tabs · Takeaway',
          image: '/images/cafe-hero.jpg',
          alt: 'Latte art cappuccino and croissant on a dark walnut table',
        },
        {
          index: '02',
          to: '/gym',
          type: 'Fitness Club',
          title: 'D7 Gym',
          description:
            'Clean, serious gym site — membership plans table, floor facilities, appuram coaches list ellaam simple-a irukkum.',
          details: 'Pricing table · Facilities · Coaches',
          image: '/images/gym-hero.jpg',
          alt: 'Matte black power rack and dumbbell racks inside a dark strength gym',
        },
        {
          index: '03',
          to: '/institute',
          type: 'Coaching Institute',
          title: 'D7 Academy',
          description:
            'Course duration, mode, fees table-oda trustworthy academy site. Submit panna odane pre-filled WhatsApp message open aagum.',
          details: 'Course table · Fee listing · Enquiry form',
          image: '/images/institute-hero.jpg',
          alt: 'Students studying together in a bright contemporary training classroom',
        },
        {
          index: '04',
          to: '/clinic',
          type: 'Dental & Wellness Clinic',
          title: 'D7 Clinic',
          description:
            'Consultation fees table, doctors details, appuram date & time slot select panni WhatsApp-la appointment book pannalaam.',
          details: 'Services & fees · Doctors · Appointment form',
          image: '/images/clinic-hero.jpg',
          alt: 'Serene minimalist dental and wellness clinic interior in off-white and teal',
        },
        {
          index: '05',
          to: '/interiors',
          type: 'Interiors & Real Estate',
          title: 'D7 Interiors',
          description:
            'Completed home & office projects, room-wise budget estimate, appuram free site visit booking form WhatsApp integration-oda.',
          details: 'Project list · Estimates · Site visit',
          image: '/images/interiors-hero.jpg',
          alt: 'Warm sand linen and teak wood contemporary living room interior',
        },
        {
          index: '06',
          to: '/store',
          type: 'Boutique & Bakery Store',
          title: 'D7 Store',
          description:
            'Minimal online store demo — 6 products, live slide-over cart drawer, appuram demo UPI QR / Card checkout screen.',
          details: 'Live cart · Demo UPI QR · Order summary',
          image: '/images/store-hero.jpg',
          alt: 'Artisan coffee bags, homemade cake box, and roasted cashews on limestone',
        },
        {
          index: '07',
          to: '/mart',
          type: 'Maligai & Grocery Store',
          title: 'D7 Mart',
          description:
            'Monthly maligai list, category tabs, weight & ₹ rates, quantity buttons, appuram sticky WhatsApp order summary bar.',
          details: 'Category tabs · Sticky cart · Same-day delivery',
          image: '/images/mart-hero.jpg',
          alt: 'Glass jars of rice, lentils, oil, and spices on a warm wooden counter',
        },
        {
          index: '08',
          to: '/studio',
          type: 'Photography Studio',
          title: 'D7 Studio',
          description:
            'Weddings, portraits & events portfolio grid, transparent package rates table, appuram date check booking form.',
          details: 'Portfolio grid · Packages · Shoot booking',
          image: '/images/studio-hero.jpg',
          alt: 'Minimal white photography studio with classic camera and framed prints',
        },
        {
          index: '09',
          to: '/auto',
          type: 'Car & Bike Garage',
          title: 'D7 Auto',
          description:
            'Honest bike & car service pricing list, pickup booking form — submit panna odane WhatsApp confirmation message.',
          details: 'Service rates · Bike & car · Pickup booking',
          image: '/images/auto-hero.jpg',
          alt: 'Spotless dark charcoal car inside an understated modern service workshop',
        },
      ],
    },
    process: {
      eyebrow: 'Epdi Work Pannuvom',
      heading: 'Moonu simple steps-la unga website live aagidum.',
      steps: [
        {
          number: '01',
          title: 'Unga details anuppunga',
          description:
            'Business name, menu alladhu service list, pricing, address, photos, appuram unga WhatsApp number share pannunga podhum.',
        },
        {
          number: '02',
          title: 'Live draft check pannunga',
          description:
            'Naanga site build panni private link anuppuvom. Unga phone-la ella page-um check panni edhaavadhu change venaumna sollalaam.',
        },
        {
          number: '03',
          title: 'Moonu naal-la launch',
          description:
            'Neenga approve pannona domain connect panni live panniduvom — mobile network-la fast-a open aagum, calls & WhatsApp leads ready.',
        },
      ],
    },
    footer: {
      eyebrow: 'Enquiries · ₹5,000-la irundhu',
      heading: 'Unga shop alladhu business-ku neat-ana website venduma?',
      cta: 'WhatsApp-la Message Pannunga',
      copyrightNote: 'D7Web Studio ready panna demo portfolio.',
    },
    services: {
      eyebrow: 'Enna Seivom',
      heading: 'Local business-ku thevaiyana ellaam.',
      items: [
        { title: 'Mobile-First Design', desc: 'Customers phone-la zoom pannama prices paathu udane call/message panna mudiyum.' },
        { title: 'Direct WhatsApp Flows', desc: 'Orders, trial booking, appointment ellaam pre-filled message-a unga WhatsApp-ku varum.' },
        { title: 'Custom Brand Look', desc: 'Ore template repeat panna maatom — cafe, gym, clinic, store ellaathukum separate design.' },
      ],
    },
    pricing: {
      eyebrow: 'Sample Pricing',
      heading: 'Simple one-time packages.',
      note: 'Sample starting rates dhaan — unga pages & features poruthu final quote varum.',
      tiers: [
        { name: 'Starter', price: '₹5,000', best: 'Single-page site', points: ['Mobile-first layout', 'WhatsApp button', 'Timings & details'] },
        { name: 'Business', price: '₹9,500', best: 'Most Popular', featured: true, points: ['Full multi-section site', 'Forms, menu / catalogue', 'Custom colors & fonts'] },
        { name: 'Store / Ordering', price: '₹15,000', best: 'Cart & orders', points: ['Cart & qty buttons', 'WhatsApp order list', 'UPI / Razorpay setup'] },
      ],
    },
    faq: {
      eyebrow: 'FAQ',
      heading: 'Start pannum munnaadi common doubts.',
      items: [
        { q: 'Site live aaga evlo naal aagum?', a: 'Draft 48 hours-la share pannuvom; approval-ku appuram 3 naal-la live aagidum.' },
        { q: 'Phone-la neat-a work aaguma?', a: 'Kandippa. Ella demo-vum mobile 390px & desktop 1280px check panni launch pannuvom.' },
        { q: 'English & Tamil rendu language poda mudiyuma?', a: 'Mudiyum — indha home page maari English / Tanglish / Tamil switch add pannalaam.' },
      ],
    },
  },

  ta: {
    nav: {
      work: 'மாதிரிகள்',
      process: 'முறை',
      contact: 'தொடர்பு',
      toDark: 'இருள்',
      toLight: 'ஒளி',
      themeAria: 'வண்ணத் தோற்றத்தை மாற்ற',
      langAria: 'மொழியைத் தேர்ந்தெடுக்க',
    },
    demoBar: {
      back: '← அனைத்து மாதிரிகள்',
      backShort: '← மாதிரிகள்',
      cta: 'இதே போல் தளமா? →',
      ctaShort: 'இதே போல் →',
    },
    hero: {
      eyebrow: 'D7Web Studio · இணையதள வடிவமைப்பு',
      title: 'உள்ளூர் வணிகங்களுக்கான நேர்த்தியான இணையதளங்கள்.',
      subtitle:
        'மொபைலில் வேகமாகத் திறக்கும், நேரடி வாட்ஸ்அப் ஆர்டர் மற்றும் விசாரணை வசதியுடன் கூடிய தெளிவான இணையதளங்கள். வாடிக்கையாளர்கள் எளிதாகப் பயன்படுத்தும் வகையில் ₹5,000 முதல் வடிவமைக்கிறோம்.',
      primaryCta: 'மாதிரி தளங்களைப் பார்க்க',
      secondaryCta: 'வாட்ஸ்அப்பில் தொடர்பு கொள்ள',
    },
    work: {
      heading: 'மாதிரி இணையதளங்கள்',
      meta: '9 செயல்பாட்டு மாதிரிகள்',
      viewDemo: 'மாதிரியைப் பார்க்க',
      demos: [
        {
          index: '01',
          to: '/cafe',
          type: 'கஃபே & கிளவுட் கிச்சன்',
          title: 'D7 Cafe',
          description:
            'அச்சிடப்பட்ட மெனு போன்ற இரு-நெடுவரிசை வடிவமைப்பு, தினசரி நேரங்கள், முகவரி மற்றும் நேரடி வாட்ஸ்அப் ஆர்டர் வசதி.',
          details: 'இரு-நெடுவரிசை மெனு · வகை தேர்வு · ஆர்டர் வசதி',
          image: '/images/cafe-hero.jpg',
          alt: 'கருப்பு வால்நட் மேசையில் லாட்டே காபி மற்றும் குரோசான்',
        },
        {
          index: '02',
          to: '/gym',
          type: 'உடற்பயிற்சி கூடம்',
          title: 'D7 Gym',
          description:
            'உறுப்பினர் கட்டண ஒப்பீட்டு அட்டவணை, வசதிகள் விவரம் மற்றும் பயிற்சியாளர்கள் அறிமுகத்துடன் எளிமையான ஜிம் தளம்.',
          details: 'கட்டண அட்டவணை · வசதிகள் · பயிற்சியாளர்கள்',
          image: '/images/gym-hero.jpg',
          alt: 'நவீன உடற்பயிற்சி கூடத்தின் எடை பயிற்சிப் பகுதி',
        },
        {
          index: '03',
          to: '/institute',
          type: 'பயிற்சி நிறுவனம்',
          title: 'D7 Academy',
          description:
            'பாடத்திட்ட காலம், கட்டண அட்டவணை மற்றும் எளிய வாட்ஸ்அப் விசாரணை படிவத்துடன் கூடிய பயிற்சி மைய இணையதளம்.',
          details: 'பாட அட்டவணை · கட்டண விவரம் · விசாரணை படிவம்',
          image: '/images/institute-hero.jpg',
          alt: 'வகுப்பறையில் மடிக்கணினியுடன் பயிலும் மாணவர்கள்',
        },
        {
          index: '04',
          to: '/clinic',
          type: 'பல் & நல மருத்துவமனை',
          title: 'D7 Clinic',
          description:
            'சிகிச்சை கட்டண அட்டவணை, மருத்துவர் விவரம் மற்றும் தேதி, நேரம் தேர்வு செய்து வாட்ஸ்அப் முன்பதிவு செய்யும் வசதி.',
          details: 'கட்டண விவரம் · மருத்துவர்கள் · முன்பதிவு படிவம்',
          image: '/images/clinic-hero.jpg',
          alt: 'அமைதியான நவீன பல் மற்றும் நல மருத்துவமனை உட்புறம்',
        },
        {
          index: '05',
          to: '/interiors',
          type: 'இன்டீரியர் & ரியல் எஸ்டேட்',
          title: 'D7 Interiors',
          description:
            'நிறைவடைந்த வீடு மற்றும் அலுவலக திட்டங்கள், அறை வாரியான மதிப்பீடு மற்றும் இலவச தளப் பார்வை முன்பதிவு வசதி.',
          details: 'திட்டங்கள் · மதிப்பீடு · தளப் பார்வை',
          image: '/images/interiors-hero.jpg',
          alt: 'மர மற்றும் மணல் நிற நவீன வீட்டு வரவேற்பறை வடிவமைப்பு',
        },
        {
          index: '06',
          to: '/store',
          type: 'பூட்டிக் & பேக்கரி ஸ்டோர்',
          title: 'D7 Store',
          description:
            '6 பொருட்கள் கொண்ட கடை, உடனடி கார்ட் பேனல் மற்றும் மாதிரி UPI QR / கார்டு கட்டணச் செயல்முறை கொண்ட இணையதளம்.',
          details: 'நேரடி கார்ட் · மாதிரி UPI QR · ஆர்டர் விவரம்',
          image: '/images/store-hero.jpg',
          alt: 'காபி தூள், வீட்டு கேக் மற்றும் வறுத்த முந்திரி தொகுப்பு',
        },
        {
          index: '07',
          to: '/mart',
          type: 'மளிகை & பலசரக்கு கடை',
          title: 'D7 Mart',
          description:
            'வகைப் பிரிவுகள், எடை வாரியான விலை, எண்ணிக்கை மாற்றும் வசதி மற்றும் நேரடி வாட்ஸ்அப் மளிகைப் பட்டியல் ஆர்டர்.',
          details: 'வகைப் பிரிவுகள் · ஆர்டர் பட்டை · அதே நாள் டெலிவரி',
          image: '/images/mart-hero.jpg',
          alt: 'கண்ணாடி ஜாடிகளில் அரிசி, பருப்பு மற்றும் மசாலா பொருட்கள்',
        },
        {
          index: '08',
          to: '/studio',
          type: 'புகைப்பட ஸ்டுடியோ',
          title: 'D7 Studio',
          description:
            'திருமண மற்றும் போர்ட்ரெய்ட் புகைப்படத் தொகுப்பு, தெளிவான கட்டண அட்டவணை மற்றும் தேதி முன்பதிவு படிவம்.',
          details: 'படத் தொகுப்பு · தொகுப்பு கட்டணம் · தேதி முன்பதிவு',
          image: '/images/studio-hero.jpg',
          alt: 'வெள்ளை புகைப்பட ஸ்டுடியோவில் கேமரா மற்றும் சுவர் படங்கள்',
        },
        {
          index: '09',
          to: '/auto',
          type: 'கார் & பைக் சர்வீஸ்',
          title: 'D7 Auto',
          description:
            'தெளிவான சர்வீஸ் கட்டணப் பட்டியல், பிக்அப் மற்றும் ஸ்லாட் முன்பதிவு வசதியுடன் கூடிய நம்பகமான ஒர்க்ஷாப் தளம்.',
          details: 'சர்வீஸ் கட்டணம் · பைக் & கார் · ஸ்லாட் முன்பதிவு',
          image: '/images/auto-hero.jpg',
          alt: 'சுத்தமான நவீன கார் மற்றும் பைக் சர்வீஸ் ஒர்க்ஷாப்',
        },
      ],
    },
    process: {
      eyebrow: 'எங்கள் செயல்முறை',
      heading: 'மூன்று எளிய படிகளில் உங்கள் இணையதளம் தயார்.',
      steps: [
        {
          number: '01',
          title: 'உங்கள் விவரங்களைப் பகிருங்கள்',
          description:
            'நிறுவனப் பெயர், மெனு அல்லது சேவைப் பட்டியல், கட்டணம், முகவரி, புகைப்படங்கள் மற்றும் உங்கள் வாட்ஸ்அப் எண்ணை அனுப்பினால் போதும்.',
        },
        {
          number: '02',
          title: 'மாதிரி தளத்தைப் பார்வையிடுங்கள்',
          description:
            'நாங்கள் தளத்தை உருவாக்கி தனி இணைப்பை அனுப்புவோம். உங்கள் மொபைலிலேயே ஒவ்வொரு பக்கத்தையும் பார்த்து தேவையான மாற்றங்களைத் தெரிவிக்கலாம்.',
        },
        {
          number: '03',
          title: 'மூன்று நாட்களில் வெளியீடு',
          description:
            'நீங்கள் ஒப்புதல் அளித்ததும் டொமைனை இணைத்து வெளியிடுவோம் — மொபைலில் வேகமாகத் திறந்து வாடிக்கையாளர் அழைப்புகளுக்கும் செய்திகளுக்கும் தயாராக இருக்கும்.',
        },
      ],
    },
    footer: {
      eyebrow: 'விசாரணைகள் · ₹5,000 முதல்',
      heading: 'உங்கள் கடை அல்லது நிறுவனத்திற்கு நம்பகமான இணையதளம் வேண்டுமா?',
      cta: 'வாட்ஸ்அப்பில் செய்தி அனுப்ப',
      copyrightNote: 'D7Web Studio தயாரித்த மாதிரித் தொகுப்பு.',
    },
    services: {
      eyebrow: 'நாங்கள் செய்வது',
      heading: 'உள்ளூர் வணிகத்திற்குத் தேவையான அனைத்தும்.',
      items: [
        { title: 'மொபைல் முதன்மை வடிவமைப்பு', desc: 'வாடிக்கையாளர்கள் மொபைலில் பெரிதாக்காமலேயே விலைகளையும் விவரங்களையும் எளிதாகப் படிக்கலாம்.' },
        { title: 'நேரடி வாட்ஸ்அப் வசதி', desc: 'ஆர்டர்கள், முன்பதிவு மற்றும் விசாரணைகள் அனைத்தும் நேரடியாக உங்கள் வாட்ஸ்அப்பிற்கு வரும்.' },
        { title: 'தனித்துவமான பிராண்ட் தோற்றம்', desc: 'ஒரே மாதிரியான டெம்ப்ளேட் அல்ல — ஒவ்வொரு வணிகத்திற்கும் தனித்த வடிவமைப்பு.' },
      ],
    },
    pricing: {
      eyebrow: 'மாதிரி கட்டணம்',
      heading: 'எளிய ஒருமுறை கட்டணத் தொகுப்புகள்.',
      note: 'இவை மாதிரி தொடக்க விலைகள் — பக்கங்கள் மற்றும் வசதிகளுக்கு ஏற்ப இறுதி கட்டணம் அமையும்.',
      tiers: [
        { name: 'Starter', price: '₹5,000', best: 'ஒற்றைப் பக்கத் தளம்', points: ['மொபைல் வடிவமைப்பு', 'வாட்ஸ்அப் பொத்தான்', 'நேரங்கள் & விவரம்'] },
        { name: 'Business', price: '₹9,500', best: 'மிகவும் பிரபலம்', featured: true, points: ['முழு பகுதி இணையதளம்', 'படிவம் / மெனு / பட்டியல்', 'தனி நிறம் & எழுத்துரு'] },
        { name: 'Store / Ordering', price: '₹15,000', best: 'கார்ட் & ஆர்டர்', points: ['கார்ட் & எண்ணிக்கை', 'வாட்ஸ்அப் ஆர்டர் பட்டியல்', 'UPI / Razorpay வழிகாட்டல்'] },
      ],
    },
    faq: {
      eyebrow: 'கேள்விகள்',
      heading: 'தொடங்குவதற்கு முன் சில பதில்கள்.',
      items: [
        { q: 'தளம் வெளியிட எத்தனை நாட்கள் ஆகும்?', a: 'பெரும்பாலான தளங்களின் மாதிரியை 48 மணி நேரத்தில் வழங்கி, ஒப்புதலுக்குப் பிறகு 3 நாட்களில் வெளியிடுவோம்.' },
        { q: 'மொபைலில் சரியாகத் திறக்குமா?', a: 'ஆம். அனைத்து தளங்களும் 390px மொபைல் மற்றும் 1280px கணினித் திரைகளில் சோதிக்கப்படுகின்றன.' },
        { q: 'ஆங்கிலம் மற்றும் தமிழ் வசதி கிடைக்குமா?', a: 'ஆம் — இந்த முதன்மைப் பக்கம் போல ஆங்கிலம், தங்கிலீஷ், தமிழ் மொழி மாற்ற வசதி சேர்க்கலாம்.' },
      ],
    },
  },
};
