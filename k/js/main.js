// Initialize Lucide icons
lucide.createIcons();

// Translations object
const translations = {
    en: {
        "nav.about": "About",
        "nav.experience": "Experience",
        "nav.skills": "Skills",
        "nav.portfolio": "Portfolio",
        "nav.contact": "Contact",
        "nav.about.mobile": "About",
        "nav.experience.mobile": "Experience",
        "nav.skills.mobile": "Skills",
        "nav.portfolio.mobile": "Portfolio",
        "nav.contact.mobile": "Contact",
        "nav.downloadCV": "Download CV",
        "hero.greeting": "Hello, I'm",
        "hero.name": "Nguyen Trong Kien",
        "hero.title": "Graphic Designer",
        "hero.description": "Passionate about graphics, technology, and content creation. With extensive experience, I am dedicated to creating outstanding design products.",
        "hero.contactBtn": "Contact Me",
        "hero.portfolioBtn": "View Portfolio",
        "about.title": "About Me",
        "about.description": "Hello, I'm Nguyen Trong Kien. I take on the role of a 'bridge' specialist, combining creative Design talent with practical Information Technology implementation knowledge. I have hands-on experience in communication design, digitizing sports events, and technical system support. My goal is to create effective application solutions where aesthetics and technology work together to serve business objectives.",
        "about.education.title": "Education",
        "about.education.degree": "Bachelor of Information Technology",
        "about.education.school": "Nha Trang University | 2015 – 2019",
        "about.language.title": "Language",
        "about.language.name": "English",
        "about.language.level": "Intermediate (B1)",
        "experience.title": "Work Experience",
        "experience.job1.title": "Freelance Graphic Designer & Digital Tournament Coordinator (Part-time)",
        "experience.job1.company": "Various Clients & Partners",
        "experience.job1.desc1": "Design communication materials for brands like Zallo Buffet, Queen Club, Aurora Lounge, IVS Nha Trang, Lộc Vừng Coffee, HCM57 Technology.",
        "experience.job1.desc2": "Organize tennis, pickleball, and badminton tournaments on the Baseline.vn platform; conduct online draws, track brackets, and update results.",
        "experience.job1.desc3": "Support livestreams on Facebook and YouTube; ensure a smooth and engaging viewer experience.",
        "experience.job_esea.title": "Media Staff (Full-time)",
        "experience.job_esea.company": "E.SEA LAND Real Estate Company",
        "experience.job_esea.desc1": "Edit clips for Nha Trang Social Housing Project.",
        "experience.job_esea.desc2": "Edit Tiktok clips for company KOLs.",
        "experience.job_esea.desc3": "Design publications and participate in the company's media team.",
        "experience.job_esea.desc4": "Operate and support livestreaming on Tiktok and Facebook.",
        "experience.job2.title": "IT Support Staff (Full-time)",
        "experience.job2.company": "Yersin Nha Trang General Hospital",
        "experience.job2.desc1": "Support the implementation and use of internal HIS software.",
        "experience.job2.desc2": "Maintain computer systems, networks, and technology equipment.",
        "experience.job2.desc3": "Design and print documents, cards, and certificates for internal events.",
        "experience.job3.title": "Graphic Designer (Full-time)",
        "experience.job3.company": "Art Printing Nha Trang – Trong Le Uniform",
        "experience.job3.desc1": "Design apparel, accessories, POD products, and advertising materials.",
        "experience.job3.desc2": "Work directly with clients to turn ideas into products.",
        "experience.job4.title": "Graphic Designer & Implementation Trainer (Full-time)",
        "experience.job4.company": "A. Yersin Technology Investment & Development JSC",
        "experience.job4.desc1": "Design materials for education and innovation projects like APSEdutech, EduClaaS, ASPDX.",
        "experience.job4.desc2": "Assist in organizing Techfest events in Khanh Hoa and the region.",
        "experience.job4.desc3": "Design internal brand identity materials.",
        "experience.job5.title": "Propaganda Department Officer (Internship)",
        "experience.job5.company": "Khanh Hoa Provincial Youth Union",
        "experience.job5.desc1": "Film and edit videos for youth events and communication campaigns.",
        "experience.job5.desc2": "Manage fan page content and sections on the provincial youth union's website.",
        "skills.title": "Main Skills",
        "skills.skill1.title": "Graphic Design",
        "skills.skill1.description": "Proficient in CorelDraw, Illustrator, Photoshop, Indesign, Canva to create creative and effective communication publications.",
        "skills.skill2.title": "Video Editing",
        "skills.skill2.description": "Using After Effect, Premiere, CapCut to produce short videos, TVCs, and event videos.",
        "skills.skill3.title": "Photography & Post-production",
        "skills.skill3.description": "Specializing in event, product, and portrait photography. Proficient in Lightroom and Photoshop for professional post-production.",
        "skills.skill4.title": "Technical Support",
        "skills.skill4.description": "Viettel HIS Hospital Management software, system troubleshooting, network maintenance.",
        "skills.skill5.title": "Tournament Organization & Livestreaming",
        "skills.skill5.description": "Using Baseline.vn to manage and livestream Tennis, Pickleball, and Badminton tournaments on Facebook & YouTube.",
        "skills.skill6.title": "Website Building",
        "skills.skill6.description": "Building websites on WordPress, Blogger platforms, and applying AI in website construction.",
        "portfolio.title": "Featured Projects",
        "portfolio.filter.all": "All",
        "portfolio.filter.branding": "Branding",
        "portfolio.filter.social": "Social Media",
        "portfolio.filter.photo": "Photography",
        "portfolio.filter.website": "Website",
        "portfolio.filter.pod": "POD Design",
        "portfolio.item1.title": "Branding Collection",
        "portfolio.item2.title": "Golf & Promotion Posters",
        "portfolio.item3.title": "Local Brand T-shirt",
        "portfolio.item4.title": "Portrait Photography",
        "portfolio.item5.title": "Event & Recruitment Posters",
        "portfolio.item6.title": "Food Photography",
        "portfolio.item7.title": "Website Service Banner",
        "portfolio.item8.title": "Landing Page",
        "portfolio.item9.title": "Personal Blog",
        "portfolio.item10.title": "Tumbler Cup",
        "portfolio.item11.title": "Branding YTC - NTU Media Club",
        "portfolio.item12.title": "Personal Astrology Chart Analysis",
        "portfolio.visit": "View project",
        "lightbox.close": "Close",
        "lightbox.prev": "Previous project",
        "lightbox.next": "Next project",
        "contact.title": "Contact",
        "contact.description": "I am always ready to listen and collaborate on new projects. Feel free to contact me!",
        "footer.copyright": "© 2025 Nguyen Trong Kien. All Rights Reserved."
    },
    vi: {
        "nav.about": "Giới Thiệu",
        "nav.experience": "Kinh Nghiệm",
        "nav.skills": "Kỹ Năng",
        "nav.portfolio": "Sản Phẩm",
        "nav.contact": "Liên Hệ",
        "nav.about.mobile": "Giới Thiệu",
        "nav.experience.mobile": "Kinh Nghiệm",
        "nav.skills.mobile": "Kỹ Năng",
        "nav.portfolio.mobile": "Sản Phẩm",
        "nav.contact.mobile": "Liên Hệ",
        "nav.downloadCV": "Tải CV",
        "hero.greeting": "Xin chào, tôi là",
        "hero.name": "Nguyễn Trọng Kiên",
        "hero.title": "Thiết Kế Đồ Họa",
        "hero.description": "Đam mê đồ họa, công nghệ và sáng tạo nội dung. Với kinh nghiệm dày dặn, tôi luôn cống hiến hết mình để tạo ra những sản phẩm thiết kế xuất sắc.",
        "hero.contactBtn": "Liên Hệ Với Tôi",
        "hero.portfolioBtn": "Xem Sản Phẩm",
        "about.title": "Về Bản Thân",
        "about.description": "Tôi là Nguyễn Trọng Kiên, Chuyên viên đa năng kết hợp giữa thiết kế sáng tạo và triển khai công nghệ thực tiễn. Có kinh nghiệm thiết kế truyền thông, tổ chức sự kiện thể thao số hóa, và hỗ trợ kỹ thuật hệ thống công nghệ thông tin. Luôn hướng đến các giải pháp hiệu quả, ứng dụng thực tế, giao thoa giữa mỹ thuật và công nghệ.",
        "about.education.title": "Giáo Dục",
        "about.education.degree": "Cử nhân Công nghệ Thông tin",
        "about.education.school": "Trường Đại học Nha Trang | 2015 – 2019",
        "about.language.title": "Ngoại Ngữ",
        "about.language.name": "Tiếng Anh",
        "about.language.level": "Trung cấp (B1)",
        "experience.title": "Kinh Nghiệm Làm Việc",
        "experience.job1.title": "Thiết kế đồ họa tự do & Điều phối viên giải đấu kỹ thuật số (Part-time)",
        "experience.job1.company": "Nhiều khách hàng & đối tác",
        "experience.job1.desc1": "Thiết kế ấn phẩm truyền thông cho các thương hiệu như Zallo Buffet, Queen Club, Aurora Lounge, IVS Nha Trang, Lộc Vừng Coffee, HCM57 Technology.",
        "experience.job1.desc2": "Tổ chức các giải tennis, pickleball, cầu lông trên nền tảng Baseline.vn; thực hiện bốc thăm online, theo dõi bảng đấu và cập nhật kết quả.",
        "experience.job1.desc3": "Hỗ trợ livestream trên Facebook và YouTube; đảm bảo trải nghiệm mượt mà và thu hút người xem.",
        "experience.job_esea.title": "Nhân viên Media (Full-time)",
        "experience.job_esea.company": "Công ty BĐS E.SEA LAND",
        "experience.job_esea.desc1": "Dựng các clip cho Dự án Nhà ở Xã Hội Nha Trang",
        "experience.job_esea.desc2": "Dựng các clip Tiktok cho KOLs của công ty",
        "experience.job_esea.desc3": "Thiết kế các ấn phẩm và tham gia vào đội ngũ truyền thông của công ty",
        "experience.job_esea.desc4": "Vận hành và hỗ trợ livestream trên Tiktok và Facebook",
        "experience.job2.title": "Nhân viên Hỗ trợ CNTT (Full-time)",
        "experience.job2.company": "Bệnh viện Đa khoa Yersin Nha Trang",
        "experience.job2.desc1": "Hỗ trợ triển khai và sử dụng phần mềm HIS nội bộ.",
        "experience.job2.desc2": "Bảo trì hệ thống máy tính, mạng và thiết bị công nghệ.",
        "experience.job2.desc3": "Thiết kế và in ấn tài liệu, thẻ, giấy chứng nhận cho sự kiện nội bộ.",
        "experience.job3.title": "Nhân viên Thiết kế Đồ họa (Full-time)",
        "experience.job3.company": "Art Printing Nha Trang – Đồng phục Trọng Lê",
        "experience.job3.desc1": "Thiết kế áo, phụ kiện, sản phẩm POD và ấn phẩm quảng cáo.",
        "experience.job3.desc2": "Làm việc trực tiếp với khách hàng để hiện thực hóa ý tưởng thành sản phẩm.",
        "experience.job4.title": "Nhân viên Thiết kế Đồ họa & Đào tạo Triển khai (Full-time)",
        "experience.job4.company": "Công ty CP Đầu tư & Phát triển Công nghệ A. Yersin",
        "experience.job4.desc1": "Thiết kế tài liệu cho các dự án giáo dục và đổi mới như APSEdutech, EduClaaS, ASPDX.",
        "experience.job4.desc2": "Hỗ trợ tổ chức các sự kiện Techfest tại Khánh Hòa và khu vực.",
        "experience.job4.desc3": "Thiết kế tài liệu nhận diện thương hiệu nội bộ.",
        "experience.job5.title": "Cán bộ Ban Tuyên giáo (Internship)",
        "experience.job5.company": "Tỉnh Đoàn Khánh Hòa",
        "experience.job5.desc1": "Ghi hình và dựng video cho sự kiện thanh niên, chiến dịch truyền thông.",
        "experience.job5.desc2": "Quản lý nội dung fanpage và chuyên mục trên website tỉnh đoàn.",
        "skills.title": "Các Kỹ Năng Chính",
        "skills.skill1.title": "Thiết Kế Đồ Họa",
        "skills.skill1.description": "Thành thạo CorelDraw, Illustrator, Photoshop, Indesign, Canva để tạo ra các ấn phẩm truyền thông sáng tạo và hiệu quả.",
        "skills.skill2.title": "Biên Tập Video",
        "skills.skill2.description": "Sử dụng After Effect, Premiere, CapCut để sản xuất các video ngắn, TVC quảng cáo, và video sự kiện.",
        "skills.skill3.title": "Nhiếp Ảnh & Hậu Kỳ",
        "skills.skill3.description": "Chuyên chụp ảnh sự kiện, sản phẩm, chân dung. Sử dụng thành thạo Lightroom và Photoshop để hậu kỳ chuyên nghiệp.",
        "skills.skill4.title": "Hỗ trợ kỹ thuật",
        "skills.skill4.description": "Phần mềm Quản lý Bệnh viện Viettel HIS, xử lý sự cố hệ thống, bảo trì mạng.",
        "skills.skill5.title": "Tổ chức & Livestream giải đấu",
        "skills.skill5.description": "Sử dụng nền tảng Baseline.vn để quản lý và phát trực tiếp các giải đấu Tennis, Pickleball, Cầu lông trên Facebook & Youtube.",
        "skills.skill6.title": "Xây dựng website",
        "skills.skill6.description": "Xây dựng website nền tảng Wordpress, Blogger, áp dụng AI vào trong xây dựng website.",
        "portfolio.title": "Sản Phẩm Nổi Bật",
        "portfolio.filter.all": "Tất Cả",
        "portfolio.filter.branding": "Branding",
        "portfolio.filter.social": "Social Media",
        "portfolio.filter.photo": "Nhiếp Ảnh",
        "portfolio.filter.website": "Website",
        "portfolio.filter.pod": "POD Design",
        "portfolio.item1.title": "Branding Collection",
        "portfolio.item2.title": "Poster Golf & Khuyến Mãi",
        "portfolio.item3.title": "Áo Local Brand",
        "portfolio.item4.title": "Ảnh Chân Dung",
        "portfolio.item5.title": "Poster Sự Kiện & Tuyển Dụng",
        "portfolio.item6.title": "Ảnh Ẩm Thực",
        "portfolio.item7.title": "Banner Dịch Vụ Website",
        "portfolio.item8.title": "Landing Page",
        "portfolio.item9.title": "Blog Cá Nhân",
        "portfolio.item10.title": "Ly Giữ Nhiệt",
        "portfolio.item11.title": "Branding CLB Truyền Thông YTC - NTU",
        "portfolio.item12.title": "Phân tích Bản đồ sao cá nhân",
        "portfolio.visit": "Xem dự án",
        "lightbox.close": "Đóng",
        "lightbox.prev": "Dự án trước",
        "lightbox.next": "Dự án tiếp theo",
        "contact.title": "Liên Hệ",
        "contact.description": "Tôi luôn sẵn sàng lắng nghe và hợp tác trong các dự án mới. Hãy liên hệ với tôi!",
        "footer.copyright": "© 2025 Nguyễn Trọng Kiên. All Rights Reserved."
    }
};

let currentLang = 'vi'; // Default language

const langSwitcher = document.getElementById('lang-switcher');
const langIcon = document.getElementById('lang-icon');
const langSwitcherMobile = document.getElementById('lang-switcher-mobile');
const langIconMobile = document.getElementById('lang-icon-mobile');

// --- Typewriter Effect Logic ---
const typewriterPhrases = {
    vi: ["Freelancer", "Thiết Kế Đồ Hoạ", "Sáng Tạo Nội Dung", "Thiết Kế Website", "IT Helpdesk", "Truyền Thông Nội Bộ", "Tổ Chức Sự Kiện"],
    en: ["Freelancer", "Graphic Designẻ", "Content Creator", "Web Designer", "IT Helpdesk", "Internal Communications", "Event Organizing"]
};

const typewriterEl = document.getElementById('typewriter-text');
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeTimeout;

function type() {
    if (!typewriterEl) return;
    clearTimeout(typeTimeout);
    const phrases = typewriterPhrases[currentLang];
    const currentPhrase = phrases[phraseIndex];
    let typeSpeed = 150;

    if (isDeleting) {
        // Deleting text
        typewriterEl.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 75;
    } else {
        // Typing text
        typewriterEl.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
    }

    // Check if phrase is complete
    if (!isDeleting && charIndex === currentPhrase.length) {
        // Pause at end
        isDeleting = true;
        typeSpeed = 2000; // 2 second pause
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 500; // Pause before typing new phrase
    }
    
    typeTimeout = setTimeout(type, typeSpeed);
}
// --- End Typewriter Effect Logic ---

const changeLanguage = (lang) => {
    currentLang = lang;
    document.documentElement.lang = lang; // Update html lang attribute

    // Update text content for all elements with data-lang-key
    document.querySelectorAll('[data-lang-key]').forEach(el => {
        const key = el.getAttribute('data-lang-key');
        // Skip elements that are handled specially
        const isSpecialHandled = el.id === 'typewriter-text' || el.classList.contains('cv-download-link');

        if (translations[lang][key] && !isSpecialHandled) {
            el.textContent = translations[lang][key];
        }
    });

    // Specifically handle CV download links
    const cvLinks = document.querySelectorAll('.cv-download-link');
    cvLinks.forEach(link => {
        const span = link.querySelector('span');
        if (span) { // Update text only for desktop button
            span.textContent = translations[lang]['nav.downloadCV'];
        }

        if (lang === 'vi') {
            link.href = 'assets/cv_ntk_vie.pdf';
            link.download = 'Nguyen_Trong_Kien_CV_VI.pdf';
        } else {
            link.href = 'assets/cv_ntk_en.pdf';
            link.download = 'Nguyen_Trong_Kien_CV_EN.pdf';
        }
    });

    // Update flag icons
    if (lang === 'vi') {
        langIcon.src = 'https://flagcdn.com/gb.svg';
        langIcon.alt = 'Switch to English';
        langIconMobile.src = 'https://flagcdn.com/gb.svg';
        langIconMobile.alt = 'Switch to English';
    } else {
        langIcon.src = 'https://flagcdn.com/vn.svg';
        langIcon.alt = 'Chuyển sang Tiếng Việt';
        langIconMobile.src = 'https://flagcdn.com/vn.svg';
        langIconMobile.alt = 'Chuyển sang Tiếng Việt';
    }
    
    // Reset and restart typewriter with the new language
    clearTimeout(typeTimeout);
    phraseIndex = 0;
    charIndex = 0;
    isDeleting = false;
    if (typewriterEl) {
        typewriterEl.textContent = ''; // Clear the text immediately
        type(); // Restart with new language phrases
    }

    // Update slide tracks with new language
    createSlideTrackText(lang);
    createSkillsSlideTrackText(lang);
};

// --- Slide Track Logic ---
const createSlideTrackText = (lang) => {
    const slideTrack = document.querySelector('.slide-track');
    if (!slideTrack) return;

    const phrases = typewriterPhrases[lang];
    const trackText = phrases.join(' <span class="mx-4 text-cyan-200">*</span> ') + ' <span class="mx-4 text-cyan-200">*</span> ';
    slideTrack.innerHTML = trackText.repeat(10); // Repeat many times to fill various screen sizes
};

const createSkillsSlideTrackText = (lang) => {
    const slideTrack = document.getElementById('skills-slide-track');
    if (!slideTrack) return;

    const skillKeys = [
        "skills.skill1.title",
        "skills.skill2.title",
        "skills.skill3.title",
        "skills.skill4.title",
        "skills.skill5.title",
        "skills.skill6.title"
    ];

    const phrases = skillKeys.map(key => translations[lang][key]);
    const trackText = phrases.join(' <span class="mx-4 text-cyan-200">*</span> ') + ' <span class="mx-4 text-cyan-200">*</span> ';
    slideTrack.innerHTML = trackText.repeat(10);
};

// Event Listeners for language switchers
const handleLangSwitch = () => {
    const newLang = currentLang === 'vi' ? 'en' : 'vi';
    changeLanguage(newLang);
};
if (langSwitcher) langSwitcher.addEventListener('click', handleLangSwitch);
if (langSwitcherMobile) langSwitcherMobile.addEventListener('click', handleLangSwitch);

// Mobile Menu Toggle
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');
if (mobileMenuButton) {
    mobileMenuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
}

// Close mobile menu on link click
if (mobileMenu) {
    document.querySelectorAll('#mobile-menu a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });
}

const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button style
        filterBtns.forEach(b => {
            b.classList.remove('active', 'bg-[#63bff4]', 'text-white');
            b.classList.add('bg-slate-200', 'text-slate-700');
        });
        btn.classList.add('active', 'bg-[#63bff4]', 'text-white');
        btn.classList.remove('bg-slate-200', 'text-slate-700');
        
        const filter = btn.getAttribute('data-filter');
        portfolioItems.forEach(item => {
            if (filter === 'all' || item.getAttribute('data-category') === filter) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// --- Portfolio Lightbox ---
// Optional per-project extras (all can be left out):
//   data-link="https://..."  on .portfolio-item  -> shows a "View project" button
//   data-full="assets/xxx.webp" on .portfolio-item -> larger image used in the lightbox
//   translations[lang]["portfolio.itemN.desc"]     -> description shown under the title
const lightbox = document.getElementById('lightbox');
if (lightbox) {
    const lbImg = document.getElementById('lightbox-img');
    const lbTitle = document.getElementById('lightbox-title');
    const lbTag = document.getElementById('lightbox-tag');
    const lbDesc = document.getElementById('lightbox-desc');
    const lbLink = document.getElementById('lightbox-link');
    const lbCounter = document.getElementById('lightbox-counter');
    const lbClose = document.getElementById('lightbox-close');
    const lbPrev = document.getElementById('lightbox-prev');
    const lbNext = document.getElementById('lightbox-next');
    const lbBackdrop = document.getElementById('lightbox-backdrop');

    let lbItems = [];
    let lbIndex = 0;
    let lbLastFocus = null;

    const t = (key) => (translations[currentLang] && translations[currentLang][key]) || '';

    // Only the projects that the current filter leaves visible
    const getVisibleItems = () => Array.from(portfolioItems).filter(i => i.style.display !== 'none');

    const setLightboxLabels = () => {
        lbClose.setAttribute('aria-label', t('lightbox.close'));
        lbPrev.setAttribute('aria-label', t('lightbox.prev'));
        lbNext.setAttribute('aria-label', t('lightbox.next'));
    };

    const renderLightbox = () => {
        const item = lbItems[lbIndex];
        const img = item.querySelector('img');
        const titleEl = item.querySelector('.portfolio-title');
        const tagEl = item.querySelector('.portfolio-tag');
        const itemKey = (titleEl.getAttribute('data-lang-key') || '').replace('.title', '');

        lbImg.src = item.dataset.full || img.getAttribute('src');
        lbImg.alt = img.alt;
        lbTitle.textContent = titleEl.textContent;
        lbTag.textContent = tagEl.textContent;
        lbCounter.textContent = `${lbIndex + 1} / ${lbItems.length}`;

        const desc = t(`${itemKey}.desc`);
        lbDesc.textContent = desc;
        lbDesc.classList.toggle('hidden', !desc);

        if (item.dataset.link) {
            lbLink.href = item.dataset.link;
            lbLink.classList.remove('hidden');
            lbLink.classList.add('inline-flex');
        } else {
            lbLink.removeAttribute('href');
            lbLink.classList.add('hidden');
            lbLink.classList.remove('inline-flex');
        }

        const single = lbItems.length <= 1;
        lbPrev.classList.toggle('hidden', single);
        lbNext.classList.toggle('hidden', single);
    };

    const openLightbox = (item) => {
        lbItems = getVisibleItems();
        lbIndex = Math.max(0, lbItems.indexOf(item));
        lbLastFocus = document.activeElement;
        setLightboxLabels();
        renderLightbox();
        lightbox.classList.remove('hidden');
        lightbox.classList.add('flex');
        document.body.style.overflow = 'hidden';
        lbClose.focus();
    };

    const closeLightbox = () => {
        lightbox.classList.add('hidden');
        lightbox.classList.remove('flex');
        document.body.style.overflow = '';
        lbImg.removeAttribute('src');
        if (lbLastFocus && lbLastFocus.focus) lbLastFocus.focus();
    };

    const stepLightbox = (dir) => {
        if (lbItems.length <= 1) return;
        lbIndex = (lbIndex + dir + lbItems.length) % lbItems.length;
        renderLightbox();
    };

    // The whole card (image + caption) opens the lightbox; the inner button gives keyboard access
    portfolioItems.forEach(item => item.addEventListener('click', () => openLightbox(item)));
    lbClose.addEventListener('click', closeLightbox);
    lbBackdrop.addEventListener('click', closeLightbox);
    lbPrev.addEventListener('click', () => stepLightbox(-1));
    lbNext.addEventListener('click', () => stepLightbox(1));

    document.addEventListener('keydown', (e) => {
        if (lightbox.classList.contains('hidden')) return;
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowLeft') {
            stepLightbox(-1);
        } else if (e.key === 'ArrowRight') {
            stepLightbox(1);
        } else if (e.key === 'Tab') {
            // Keep keyboard focus inside the dialog
            const focusables = Array.from(lightbox.querySelectorAll('button, a[href]'))
                .filter(el => el.offsetParent !== null);
            if (!focusables.length) return;
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        }
    });

    // Swipe left/right on touch screens
    let lbTouchStartX = null;
    lightbox.addEventListener('touchstart', (e) => {
        lbTouchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    lightbox.addEventListener('touchend', (e) => {
        if (lbTouchStartX === null) return;
        const dx = e.changedTouches[0].clientX - lbTouchStartX;
        lbTouchStartX = null;
        if (Math.abs(dx) > 50) stepLightbox(dx < 0 ? 1 : -1);
    }, { passive: true });
}

// --- Combined Scroll Handling ---
const header = document.getElementById('header');
const backToTopButton = document.getElementById('back-to-top');
const animatedElements = document.querySelectorAll('.animate-on-scroll');

// --- Background Color Change on Scroll ---
const sections = document.querySelectorAll('section[id]'); // All sections with an ID

const lightSectionColors = {
    'home': '#f8fafc',       // Slate-50 (Màu nền chính)
    'about': '#f0f9ff',      // Sky-50
    'experience': '#f5f3ff', // Violet-50
    'skills': '#ecfeff',     // Cyan-50
    'portfolio': '#f0f9ff',  // Sky-50
    'contact': '#fdf4ff'     // Fuchsia-50
};

const darkSectionColors = {
    'home': '#0f172a',       // Slate-900
    'about': '#1e293b',      // Slate-800
    'experience': '#1e1b4b', // Indigo-950
    'skills': '#083344',     // Cyan-950
    'portfolio': '#1e293b',  // Slate-800
    'contact': '#1e1b4b'     // Indigo-950
};

let currentSectionColors; // This will hold either lightSectionColors or darkSectionColors

// Function to set the correct section colors based on system preference
const setInitialThemeColors = () => {
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        currentSectionColors = darkSectionColors;
    } else {
        currentSectionColors = lightSectionColors;
    }
};

setInitialThemeColors(); // Set initial theme colors on load

// Listen for changes in system color scheme preference
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', event => {
    setInitialThemeColors(); // Update currentSectionColors
    // Re-apply background color immediately if the theme changes while scrolling
    // This ensures the JS-controlled background also updates
    const scrollPosition = window.scrollY + window.innerHeight / 2;
    let currentSectionId = 'home';
    sections.forEach(section => {
        if (scrollPosition >= section.offsetTop) {
            currentSectionId = section.id;
        }
    });
    if (currentSectionColors[currentSectionId]) {
        document.body.style.backgroundColor = currentSectionColors[currentSectionId];
    }
});

const handleScroll = () => {
    // 1. Header shadow
    if (window.scrollY > 50) {
        header.classList.add('shadow-lg');
    } else {
        header.classList.remove('shadow-lg');
    }

    // 2. Back to top button visibility
    if (backToTopButton) {
        if (window.scrollY > 300) {
            backToTopButton.classList.remove('hidden');
        } else {
            backToTopButton.classList.add('hidden');
        }
    }

    // 3. Scroll Reveal Animation
    for(let i = 0; i < animatedElements.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = animatedElements[i].getBoundingClientRect().top;
        const revealPoint = 100; // a bit of offset
        
        if(elementTop < windowHeight - revealPoint) {
            animatedElements[i].classList.add('is-visible');
        }
    }

    // 4. Background color change
    const scrollPosition = window.scrollY + window.innerHeight / 2;
    let currentSectionId = 'home';

    sections.forEach(section => {
        if (scrollPosition >= section.offsetTop) {
            currentSectionId = section.id;
        }
    });
    if (currentSectionColors[currentSectionId]) { // Use currentSectionColors here
        document.body.style.backgroundColor = currentSectionColors[currentSectionId];
    }
};

// Add the single scroll event listener
window.addEventListener('scroll', handleScroll);

if (backToTopButton) {
    backToTopButton.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Initial checks
handleScroll(); // Run on load to set initial states

// Start the typewriter effect on page load
if (typewriterEl) {
    type();
}

// Create initial slide track text
createSlideTrackText(currentLang);

// Create initial skills slide track text
createSkillsSlideTrackText(currentLang);

// --- Custom Right-Click Context Menu ---
const contextMenu = document.getElementById('custom-context-menu');

const createContextMenu = () => {
    if (!contextMenu) return;

    // Get links from the main navigation
    const navLinks = document.querySelectorAll('header nav.hidden.md\\:flex a[href^="#"]');
    
    // Clear previous items
    contextMenu.innerHTML = '';

    // Populate the context menu
    navLinks.forEach(link => {
        const menuItem = document.createElement('a');
        menuItem.href = link.href;
        menuItem.textContent = link.textContent;
        menuItem.dataset.langKey = link.dataset.langKey; // Keep lang key for updates
        contextMenu.appendChild(menuItem);
    });
};

document.addEventListener('contextmenu', (e) => {
    if (!contextMenu) return;

    e.preventDefault(); // Prevent the default browser menu

    // Re-create menu content to ensure it's up-to-date with the current language
    createContextMenu();

    // Position and show the menu
    const { clientX: mouseX, clientY: mouseY } = e;
    contextMenu.style.top = `${mouseY}px`;
    contextMenu.style.left = `${mouseX}px`;
    contextMenu.classList.remove('hidden');
});

// Hide the menu when clicking anywhere on the page
document.addEventListener('click', (e) => {
    if (!contextMenu) return;

    // If the click is not inside the context menu, hide it
    if (!contextMenu.contains(e.target)) {
        contextMenu.classList.add('hidden');
    } else {
        // If a link inside the menu is clicked, hide it after a short delay
        // to allow the smooth scroll to start.
        setTimeout(() => contextMenu.classList.add('hidden'), 100);
    }
});

// Hide the menu when the Escape key is pressed
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (contextMenu) contextMenu.classList.add('hidden');
    }
});

// --- Disable Dev Tools ---
// Note: This is a deterrent, not a foolproof security measure.
// A determined user can still access the source code.
document.addEventListener('keydown', (e) => {
    // Disable F12
    if (e.key === 'F12' || e.keyCode === 123) {
        e.preventDefault();
    }
    // Disable Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+Shift+C, Ctrl+U
    if (e.ctrlKey && e.shiftKey && ['I', 'J', 'C'].includes(e.key.toUpperCase())) {
        e.preventDefault();
    }
    if (e.ctrlKey && e.key.toUpperCase() === 'U') {
        e.preventDefault();
    }
});