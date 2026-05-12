// ===================== Services (nav / footer) =====================
export const services = [
  { id: 1, title: 'Dental Implants',       href: '/services/dental-implants' },
  { id: 2, title: 'Root Canal Treatment',  href: '/services/root-canal-treatment' },
  { id: 3, title: 'Cavity Filling',        href: '/services/cavity-filling' },
  { id: 4, title: 'Orthodontics',          href: '/services/orthodontics' },
  { id: 5, title: 'Teeth Whitening',       href: '/services/teeth-whitening' },
  { id: 6, title: 'Wisdom Tooth Surgery',  href: '/services/wisdom-tooth-surgery' },
  { id: 7, title: 'Crown & Bridges',       href: '/services/crown-and-bridges' },
  { id: 8, title: 'Pediatric Dentistry',   href: '/services/pediatric-dentistry' },
];

// ===================== Useful Links =====================
export const usefulLinks = [
  { id: 1, title: 'Home',             href: '/' },
  { id: 2, title: 'About Us',         href: '/about' },
  { id: 3, title: 'Gallery',          href: '/gallery' },
  { id: 4, title: 'Contact Us',       href: '/contact' },
  { id: 5, title: 'Book Appointment', href: '/appointment' },
  { id: 6, title: 'Privacy Policy',   href: '#' },
  { id: 7, title: 'Sitemap',          href: '#' },
];

// ===================== About List =====================
export const aboutList1 = [
  ['State-of-the-art dental equipment', 'Experienced & certified dentists'],
  ['Hygienic & comfortable environment', 'Affordable treatment plans'],
];

// ===================== Stats / Facts =====================
export const factList1 = [
  { id: 1, number: 20000, title: "Patient's Treated",      src: '/img/icons/patient-treatment.webp' },
  { id: 2, number: 13000, title: 'Root Canal Treatment',   src: '/img/icons/root-canal-treatment.webp' },
  { id: 3, number: 350,   title: 'Dental Implants',        src: '/img/icons/dental-implants.webp' },
];

export const factList2 = [
  { id: 4, number: 300,  title: 'Orthodontic Treatment',              src: '/img/icons/orthodontic-treatments.webp' },
  { id: 5, number: 1000, title: 'Smile Makeovers',                    src: '/img/icons/smile-mackovers.webp' },
  { id: 6, number: 4000, title: 'Pulpectomy For Pediatric Patients',  src: '/img/icons/pulpectomy-for-pediatric-patients.webp' },
];

// ===================== Home page service showcase cards =====================
export const serviceShowcase = [
  { id: 1, title: 'Dental Implants',      href: '/services/dental-implants',      img: '/img/dimplant.webp' },
  { id: 2, title: 'Root Canal Treatment', href: '/services/root-canal-treatment', img: '/img/rootcanal.webp' },
  { id: 3, title: 'Cavity Filling',       href: '/services/cavity-filling',       img: '/img/cavity.webp' },
  { id: 4, title: 'Orthodontics',         href: '/services/orthodontics',         img: '/img/ortho.webp' },
  { id: 5, title: 'Teeth Whitening',      href: '/services/teeth-whitening',      img: '/img/twhitening.webp' },
  { id: 6, title: 'Wisdom Tooth Surgery', href: '/services/wisdom-tooth-surgery', img: '/img/wtsurgery.webp' },
  { id: 7, title: 'Crown & Bridges',      href: '/services/crown-and-bridges',    img: '/img/crown.webp' },
  { id: 8, title: 'Pediatric Dentistry',  href: '/services/pediatric-dentistry',  img: '/img/peditiatric.webp' },
];

// ===================== Full Service Page Data =====================
export const servicesData = [
  {
    slug: 'dental-implants',
    title: 'Dental Implants',
    tagline: 'Permanent, natural-looking tooth replacement for a confident smile',
    metaDescription:
      'Dental implants at Medicare Dental Clinic in Karachi – the gold standard for permanent tooth replacement. Expert implant dentistry with modern technology.',
    images: [
      '/img/dimplant.webp',
      '/img/dimplant1.webp',
      '/img/dimplant2.webp',
      '/img/dimplant3.webp',
      '/img/dimplant4.webp',
    ],
    icon: '/img/icons/dental-implants.webp',
    sectionTitle: 'What Are Dental Implants?',
    description:
      'A dental implant is a titanium post surgically placed into the jawbone to act as an artificial tooth root. Once the bone fuses with the implant through a natural process called osseointegration, a custom-made porcelain crown is attached — giving you a tooth that looks, feels, and functions exactly like a natural one. At Medicare Dental Clinic, our implant specialists use precision imaging and modern techniques to ensure a safe, effective, and long-lasting outcome for every patient.',
    procedure: [
      'Comprehensive consultation including clinical examination and 3D X-ray to assess bone density and structure.',
      'Titanium implant post is surgically placed into the jawbone under local anaesthesia.',
      'Healing phase of 3–6 months to allow osseointegration (the bone fusing with the implant post).',
      'Abutment placement — a small connector piece is secured on top of the integrated implant.',
      'Impressions are taken to fabricate a custom crown matched to your teeth\'s shape and shade.',
      'Final porcelain crown is permanently attached, completing your fully functional new tooth.',
    ],
    benefits: [
      { icon: 'uil-smile',        title: 'Natural Appearance',  text: 'Implants mimic the look and feel of your natural teeth perfectly, restoring your smile.' },
      { icon: 'uil-shield-check', title: 'Lifetime Durability', text: 'With proper oral care, dental implants can last 20+ years — often a lifetime.' },
      { icon: 'uil-heart',        title: 'Preserves Jawbone',   text: 'Implants stimulate the jawbone, preventing the bone loss that follows tooth extraction.' },
    ],
  },
  {
    slug: 'root-canal-treatment',
    title: 'Root Canal Treatment',
    tagline: 'Relieve dental pain and save your natural tooth with painless endodontic care',
    metaDescription:
      'Root canal treatment at Medicare Dental Clinic in Karachi – painless endodontic therapy to eliminate infection, relieve pain, and save your natural tooth.',
    images: [
      '/img/rootcanal.webp',
      '/img/rootcanal1.webp',
      '/img/rootcanal2.webp',
    ],
    icon: '/img/icons/root-canal-treatment.webp',
    sectionTitle: 'What Is Root Canal Treatment?',
    description:
      'Root canal treatment, or endodontic therapy, removes infected or damaged pulp tissue from inside the tooth, thoroughly cleans and disinfects the root canals, and then seals the tooth to prevent reinfection. Contrary to common misconceptions, modern root canal treatment is virtually painless and often brings immediate relief from the severe toothache caused by deep infection. Saving your natural tooth through a root canal is almost always preferable to extraction.',
    procedure: [
      'Diagnosis through clinical examination and dental X-rays to determine the depth and extent of infection.',
      'Local anaesthesia administered to the area, ensuring a completely comfortable, pain-free experience.',
      'A small access opening is created in the crown of the tooth to reach the pulp chamber.',
      'Infected or necrotic pulp tissue is removed with precision endodontic files.',
      'Root canals are cleaned, shaped, and disinfected with antimicrobial irrigating solution.',
      'Canals are filled and hermetically sealed with gutta-percha, a biocompatible rubber-like material.',
      'A dental crown is placed over the treated tooth to restore its full strength and natural appearance.',
    ],
    benefits: [
      { icon: 'uil-check-circle', title: 'Saves Natural Tooth', text: 'Preserving your own tooth is the best option for long-term bite stability and oral health.' },
      { icon: 'uil-shield-check', title: 'Painless Procedure',  text: 'Modern anaesthesia and rotary instruments make root canals completely comfortable.' },
      { icon: 'uil-clock',        title: 'Quick Recovery',       text: 'Most patients resume normal daily activities the very next day after treatment.' },
    ],
  },
  {
    slug: 'cavity-filling',
    title: 'Cavity Filling',
    tagline: 'Stop decay in its tracks with invisible, tooth-coloured composite fillings',
    metaDescription:
      'Cavity fillings at Medicare Dental Clinic in Karachi – tooth-coloured composite resin fillings that restore your tooth invisibly and prevent further decay.',
    images: [
      '/img/cavity.webp',
      '/img/cavity1.webp',
      '/img/cavity2.webp',
      '/img/cavity3.webp',
      '/img/cavity4.webp',
    ],
    icon: '/img/icons/patient-treatment.webp',
    sectionTitle: 'What Is a Cavity Filling?',
    description:
      'A cavity filling is one of the most common dental procedures and a frontline defence against tooth decay. When oral bacteria produce acids that erode enamel, a cavity (a small hole) forms. Left untreated, cavities deepen and can reach the tooth nerve, requiring more extensive treatment. At Medicare Dental Clinic, we use tooth-coloured composite resin fillings that bond directly to your tooth structure — removing only the decayed portion, preserving maximum healthy tooth, and blending seamlessly with your natural smile.',
    procedure: [
      'Examination and dental X-ray to assess the location, size, and depth of the cavity.',
      'Local anaesthesia applied to the area to ensure a fully comfortable, pain-free procedure.',
      'All decayed tooth material is removed with a dental handpiece, leaving only healthy tooth.',
      'The cavity is cleaned and conditioned to prepare the surface for the composite bond.',
      'Tooth-coloured composite resin is applied in thin layers and shaped to match the original contour.',
      'Each layer is light-cured (hardened) using a special LED curing light.',
      'The filling is polished to a smooth finish and bite alignment is verified.',
    ],
    benefits: [
      { icon: 'uil-smile',        title: 'Invisible Restoration', text: 'Composite fillings match your exact tooth shade — no dark metal visible at all.' },
      { icon: 'uil-shield-check', title: 'Stops Decay',           text: 'Seals the tooth completely, protecting it from further bacterial attack.' },
      { icon: 'uil-clock',        title: 'Same-Day Treatment',    text: 'Most cavity fillings are completed in a single appointment in 30–60 minutes.' },
    ],
  },
  {
    slug: 'orthodontics',
    title: 'Orthodontics',
    tagline: 'Straighten your teeth and correct your bite for a healthier, more confident smile',
    metaDescription:
      'Orthodontic treatment at Medicare Dental Clinic in Karachi – metal braces, ceramic braces, and alignment solutions for children, teens, and adults.',
    images: [
      '/img/ortho.webp',
      '/img/ortho1.webp',
      '/img/ortho2.webp',
      '/img/ortho3.webp',
      '/img/ortho4.webp',
      '/img/ortho5.webp',
    ],
    icon: '/img/icons/orthodontic-treatments.webp',
    sectionTitle: 'What Is Orthodontic Treatment?',
    description:
      'Orthodontics is a specialised branch of dentistry that diagnoses, prevents, and corrects misaligned teeth and jaws. Crowded, gapped, or protruding teeth are not merely aesthetic concerns — they can affect how you bite and chew, make cleaning difficult, and lead to decay, gum disease, and jaw problems over time. At Medicare Dental Clinic, we offer comprehensive orthodontic solutions including traditional metal braces, discreet ceramic braces, and clear aligner therapy, each tailored to the patient\'s specific needs, age, and lifestyle.',
    procedure: [
      'Initial orthodontic consultation including facial photos, panoramic X-rays, and digital or plaster impressions.',
      'Custom treatment plan prepared by our orthodontist, detailing appliance type, duration, and expected outcome.',
      'Bonding of brackets and wires (braces) or fitting of the first set of clear aligners.',
      'Regular review appointments every 4–6 weeks to adjust wires or change to the next aligner tray.',
      'Auxiliaries such as elastics, coil springs, or expanders added as needed to refine tooth movement.',
      'Active treatment phase completed once ideal tooth position and bite alignment are achieved.',
      'Braces removed and custom retainers fitted to stabilise results and prevent relapse.',
    ],
    benefits: [
      { icon: 'uil-smile',        title: 'Improved Confidence', text: 'A straight, aligned smile profoundly boosts self-esteem in patients of all ages.' },
      { icon: 'uil-heart',        title: 'Better Oral Health',  text: 'Aligned teeth are far easier to brush and floss, reducing decay and gum disease risk.' },
      { icon: 'uil-shield-check', title: 'Corrects Bite',       text: 'Fixing bite problems reduces jaw strain, headaches, and uneven enamel wear.' },
    ],
  },
  {
    slug: 'teeth-whitening',
    title: 'Teeth Whitening',
    tagline: 'Professional in-chair whitening for a dramatically brighter smile in one visit',
    metaDescription:
      'Teeth whitening at Medicare Dental Clinic in Karachi – safe, professional in-chair whitening that delivers visibly whiter teeth in a single appointment.',
    images: [
      '/img/twhitening.webp',
      '/img/twhitening1.webp',
      '/img/twhitening3.webp',
    ],
    icon: '/img/icons/smile-mackovers.webp',
    sectionTitle: 'What Is Professional Teeth Whitening?',
    description:
      'Professional teeth whitening is a safe and highly effective cosmetic procedure that lightens intrinsic and extrinsic tooth stains, revealing a brighter, more youthful smile. Common causes of discolouration include tea, coffee, red wine, tobacco, certain medications, and natural aging. While supermarket products exist, professional in-chair whitening at Medicare Dental Clinic uses a higher-concentration whitening gel activated by a specialised light under careful dental supervision — delivering results that are faster, more uniform, and significantly more dramatic than any over-the-counter option.',
    procedure: [
      'Pre-whitening consultation to assess tooth shade, identify sensitivity concerns, and confirm suitability.',
      'Professional scale and polish to remove surface staining and plaque before whitening.',
      'Gum barrier and cheek retractors applied to protect soft tissues during the procedure.',
      'Professional-grade hydrogen peroxide whitening gel is applied evenly across all visible teeth.',
      'Gel is activated with a specialised whitening light for 15–20 minutes per application.',
      'Gel is reapplied in 2–3 sessions within the same appointment for maximum brightness.',
      'Final shade recorded and documented; aftercare instructions and sensitivity advice provided.',
    ],
    benefits: [
      { icon: 'uil-star',         title: 'Dramatic Results',   text: 'Professional whitening can brighten teeth by up to 8 shades in a single visit.' },
      { icon: 'uil-shield-check', title: 'Safe & Supervised',  text: 'Performed under dental supervision, preventing gum damage and managing sensitivity.' },
      { icon: 'uil-smile',        title: 'Instant Confidence', text: 'Walk out with a noticeably whiter, more radiant smile the same day as your appointment.' },
    ],
  },
  {
    slug: 'wisdom-tooth-surgery',
    title: 'Wisdom Tooth Surgery',
    tagline: 'Safe, expert removal of painful or impacted wisdom teeth',
    metaDescription:
      'Wisdom tooth extraction and surgery at Medicare Dental Clinic in Karachi – experienced oral surgeons offering safe, comfortable removal with fast recovery.',
    images: [
      '/img/wtsurgery.webp',
      '/img/wtsurgery1.webp',
      '/img/wtsurgery2.webp',
      '/img/wtsurgery3.webp',
      '/img/wtsurgery4.webp',
    ],
    icon: '/img/icons/patient-treatment.webp',
    sectionTitle: 'What Is Wisdom Tooth Surgery?',
    description:
      'Wisdom teeth (third molars) are the last teeth to emerge, typically appearing between the ages of 17 and 25. Because the modern jaw often lacks sufficient space, wisdom teeth frequently become impacted — unable to erupt fully, growing at an angle, or pressing against adjacent teeth. This can cause persistent pain, swelling, repeated infections, crowding of other teeth, and even cyst formation if left untreated. At Medicare Dental Clinic, our experienced oral surgeon performs both simple extractions and surgical removals using precise techniques and effective anaesthesia.',
    procedure: [
      'Clinical examination and panoramic X-ray to assess the exact position, angulation, and root anatomy.',
      'Treatment plan discussed with the patient, including type of removal and anaesthesia options.',
      'Local anaesthesia administered to ensure a completely pain-free surgical experience.',
      'For impacted teeth, a small incision is made in the overlying gum tissue to access the tooth.',
      'Bone is gently removed if required, and the tooth is loosened and extracted — sometimes sectioned.',
      'The socket is irrigated, inspected, and sutured where needed to promote proper healing.',
      'Detailed written post-operative care instructions provided to ensure a smooth recovery at home.',
    ],
    benefits: [
      { icon: 'uil-shield-check', title: 'Prevents Complications', text: 'Removes a chronic source of pain, infection, and damage to adjacent teeth and bone.' },
      { icon: 'uil-heart',        title: 'Expert Surgical Care',   text: 'Performed by a qualified oral surgeon with advanced training in complex extractions.' },
      { icon: 'uil-clock',        title: 'Fast Recovery',          text: 'Most patients recover fully within 5–7 days following our detailed aftercare guidance.' },
    ],
  },
  {
    slug: 'crown-and-bridges',
    title: 'Crown & Bridges',
    tagline: 'Lifelike, durable restorations to repair damaged teeth and replace missing ones',
    metaDescription:
      'Dental crowns and bridges at Medicare Dental Clinic in Karachi – custom-made porcelain restorations to protect damaged teeth and replace missing teeth beautifully.',
    images: [
      '/img/crown.webp',
      '/img/crown1.webp',
      '/img/crown2.webp',
    ],
    icon: '/img/icons/dental-implants.webp',
    sectionTitle: 'What Are Dental Crowns & Bridges?',
    description:
      'A dental crown is a tooth-shaped cap placed over a damaged, weakened, or root-canal-treated tooth to restore its shape, strength, size, and appearance. A dental bridge replaces one or more missing teeth by suspending an artificial tooth (pontic) between two crowns anchored to the adjacent natural teeth. At Medicare Dental Clinic, all crowns and bridges are custom-fabricated from high-quality dental porcelain or zirconia, carefully colour-matched to blend naturally with your existing teeth and designed to withstand normal biting forces for many years.',
    procedure: [
      'Examination and X-rays to assess the affected tooth or teeth and the surrounding bone and gum health.',
      'The tooth receiving the crown is carefully shaped and reduced in size to accommodate the restoration.',
      'Impressions are taken (conventional or digital) and sent to our dental laboratory for fabrication.',
      'A temporary crown or bridge is fitted to protect the prepared tooth while the permanent one is made.',
      'Permanent restoration is fabricated from premium porcelain or zirconia for aesthetics and strength.',
      'At the follow-up appointment, the permanent crown or bridge is tried in, adjusted, and permanently cemented.',
      'Bite alignment and aesthetics are checked and refined to ensure a perfect, comfortable fit.',
    ],
    benefits: [
      { icon: 'uil-smile',        title: 'Natural Aesthetics', text: 'Custom-shaded to match your teeth seamlessly — indistinguishable from natural teeth.' },
      { icon: 'uil-shield-check', title: 'Restores Function',  text: 'Bite and chew confidently with a strong, stable, precisely fitted restoration.' },
      { icon: 'uil-heart',        title: 'Long-Lasting',       text: 'Quality crowns and bridges last 10–15+ years with good home care and regular check-ups.' },
    ],
  },
  {
    slug: 'pediatric-dentistry',
    title: 'Pediatric Dentistry',
    tagline: 'Gentle, child-friendly dental care that builds healthy smiles from the very start',
    metaDescription:
      'Pediatric dentistry at Medicare Dental Clinic in Karachi – compassionate, child-friendly dental care for infants, children, and teens in a warm, welcoming environment.',
    images: [
      '/img/peditiatric.webp',
      '/img/peditiatric1.webp',
      '/img/peditiatric2.webp',
      '/img/peditiatric3.webp',
      '/img/peditiatric4.webp',
    ],
    icon: '/img/icons/pulpectomy-for-pediatric-patients.webp',
    sectionTitle: 'What Is Pediatric Dentistry?',
    description:
      'Pediatric dentistry focuses on the complete oral health of children from their very first tooth through to adolescence. Children have unique dental needs — primary (baby) teeth guide permanent teeth into the correct position, influence speech development, and enable proper nutrition. At Medicare Dental Clinic, we have created a warm, bright, and genuinely child-friendly environment. Our team is specially trained in child psychology and gentle behaviour management techniques to ensure that even nervous young patients feel completely safe, comfortable, and at ease during every visit.',
    procedure: [
      'Gentle initial examination assessing gum health, tooth development, spacing, and bite alignment.',
      'Professional cleaning to remove plaque and tartar, followed by fluoride varnish application.',
      'Dental X-rays (as developmentally appropriate) to check for hidden cavities and monitor tooth development.',
      'Treatment of cavities using tooth-coloured composite resin with child-appropriate, anxiety-free techniques.',
      'Pulpectomy (baby tooth root canal) where infection has reached the nerve, to save the primary tooth.',
      'Space maintainers fitted if a baby tooth is prematurely lost, to guide permanent teeth into place.',
      'Fissure sealants applied to the biting surfaces of molars to prevent future decay in deep grooves.',
      'Oral hygiene education for both child and parent covering brushing technique, flossing, and diet.',
    ],
    benefits: [
      { icon: 'uil-smile',        title: 'Child-Friendly Care',     text: 'Our gentle approach and friendly team make every dental visit a positive, fear-free experience.' },
      { icon: 'uil-shield-check', title: 'Early Prevention',        text: 'Identifying and treating problems early prevents complex, costly treatment later.' },
      { icon: 'uil-heart',        title: 'Lifelong Healthy Habits', text: 'We teach children and parents the correct habits for a lifetime of excellent oral health.' },
    ],
  },
];
