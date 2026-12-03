/*
 * ALMUAZZIN TECH — PUBLIC WEBSITE SETTINGS
 * Edit this file to update public contact details, founder information and social links.
 * Everything in this file is visible to website visitors. NEVER put passwords, API keys,
 * database credentials, or private tokens here.
 */
window.SITE_CONFIG = {
  siteName: 'Almuazzin Tech',
  tagline: 'Software solutions built around real problems.',
  heroHeadline: 'We Build Software That Solves Real Problems.',
  heroDescription: 'From web applications to business management systems, we turn ideas into practical digital solutions.',
  footerText: 'Almuazzin Tech. Built with purpose.',
  location: 'Nigeria',
  coordinates: { lat: '11.839753', lng: '13.169701' }, // EDIT THIS: exact business location (used for map links and structured data).
  websiteUrl: 'https://almuazzin-tech.netlify.app', // EDIT THIS if you move to your own domain, then run: node scripts/prerender.mjs
  aboutContent: '', // Optional custom About-page content; blank uses the built-in company story.
  privacyContent: '', // Optional reviewed privacy-policy text.
  termsContent: '', // Optional reviewed terms text.
  contact: {
    email: 'almuazzintech@gmail.com',       // EDIT THIS: public business email address.
    phone: '08064331865',            // EDIT THIS: phone number shown to visitors.
    phoneLink: '+2348064331865',     // EDIT THIS: international format used by the tel: link.
    whatsappNumber: '2348064331865', // EDIT THIS: international digits only (wa.me link).
    whatsappMessage: 'Hello Almuazzin Tech, I would like to discuss a project.'
  },
  socials: {
    github: '',      // EDIT THIS: full https:// URL.
    linkedin: '',
    instagram: '',
    x: '',
    facebook: ''
  },
  founder: {
    name: 'Hamid Muhammad Almuazzin',
    title: 'Founder & Software Developer',
    bio: 'I am a technology enthusiast and aspiring Full Stack Software Developer with practical experience in computer operations, office applications, document processing, and graphic design. I am passionate about software engineering, digital innovation, and building technology solutions that solve real-world problems.',
    background: 'My journey in technology began with computer appreciation and practical computer services. Over time, my interests expanded into programming, software development, and entrepreneurship. I continue to develop my expertise through formal education, professional training, independent study, and hands-on projects.',
    education: [
      'Diploma in Computer Science — Annahda College of Science and Islamic Studies (ongoing).',
      'Computer Appreciation Training — American University of Nigeria.',
      'Diploma in Computer Appreciation — Zaid Academy.',
      'Professional and technical courses in Python, JavaScript, and MySQL Database — Cursa.'
    ],
    institutions: [
      'Zaid Academy.',
      'American University of Nigeria.',
      'Cursa Online Learning Platform.',
      'Annahda College of Science and Islamic Studies, Maiduguri.',
    ],
    experience: [
      'Kanem Computers — Post Office, Maiduguri: Practical experience in computer operations and customer-facing computer services, including document typing, graphic design, spreadsheet preparation, photocopying, and general office support.',
      'Web Application Development.'
    ],
    skills: [
      'Microsoft Word, Excel and PowerPoint', 'CorelDRAW and Graphic Design',
      'Document Typing and Formatting', 'Spreadsheet Preparation and Management',
      'HTML, CSS and JavaScript', 'Python and Flask', 'MySQL and Database Management',
      'Git and GitHub', 'Responsive Web Design and PWA Development'
    ],
    achievements: [
      'Developing practical digital solutions, including school management platforms, student result systems, business websites, and e-commerce applications.',
      'Also experienced in delivering computer-based services and document-processing tasks.'
    ],
    interests: [
      'Software Engineering', 'Full Stack Development', 'Database Systems', 'Cybersecurity',
      'Graphic Design', 'Business Technology', 'Entrepreneurship', 'Digital Innovation'
    ],
    photo: '/assets/images/founder.webp', // EDIT THIS after adding your portrait under assets/images/.
    photoAlt: 'Hamid Muhammad Almuazzin, founder of Almuazzin Tech',
    // Extra photos shown in the founder gallery. Captions are optional and left blank on purpose.
    photos: [
      { src: '/assets/images/founder-whiteboard-flowchart.webp', width: 1000, height: 1073, position: 'center 30%',
        alt: 'Hamid Muhammad Almuazzin in a white kaftan explaining a large hand-drawn flowchart on a whiteboard in a classroom' },
      { src: '/assets/images/founder-presenting-system-design.webp', width: 900, height: 1200, position: 'center 25%',
        alt: 'Hamid Muhammad Almuazzin presenting a website and database diagram on a whiteboard, with code open on a laptop in the foreground' },
      { src: '/assets/images/founder-coding-at-desk.webp', width: 1200, height: 900, position: 'center 40%',
        alt: 'Hamid Muhammad Almuazzin working on code at a laptop, with printed feature and dashboard notes pinned on the wall' }
    ],
    links: [], // Optional founder links as { label: 'GitHub', url: 'https://...' }.
    cvUrl: '', // Optional public PDF path, e.g. /assets/documents/hamid-cv.pdf.
    cvOriginalName: 'Hamid CV.pdf',
    cvUpdatedAt: '2026-11-01 17:43',
    cvPublished: false // Database setting was 0; set true only after adding and checking the PDF above.
  },
  seo: {
    title: 'Almuazzin Tech | Software solutions built around real problems',
    description: 'Almuazzin Tech builds web applications, business management systems, e-commerce platforms and websites for businesses, schools and startups.'
  }
};
