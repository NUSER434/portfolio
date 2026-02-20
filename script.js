document.addEventListener('DOMContentLoaded', function() {

    // ===== МОБИЛЬНОЕ МЕНЮ =====
    const burgerBtn = document.getElementById('burgerBtn');
    const mobileNav = document.getElementById('mobileNav');
    const overlay = document.getElementById('overlay');

    if (burgerBtn) {
        burgerBtn.addEventListener('click', function() {
            this.classList.toggle('active');
            mobileNav.classList.toggle('active');
            overlay.classList.toggle('active');
            document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : 'auto';
        });
    }

    if (overlay) {
        overlay.addEventListener('click', function() {
            burgerBtn.classList.remove('active');
            mobileNav.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }

    // ===== МОДАЛЬНОЕ ОКНО "ОБО МНЕ" =====
    const modal = document.getElementById('details-modal');
    const detailsBtn = document.getElementById('details-btn');
    const closeBtn = document.querySelector('.close-modal');

    if (detailsBtn) {
        detailsBtn.addEventListener('click', function() {
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }

    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // ===== МОДАЛЬНОЕ ОКНО ПРОЕКТА =====
    const projectModal = document.getElementById('project-modal');
    const closeProjectBtn = document.querySelector('.close-project');
    const projectCards = document.querySelectorAll('.project-card');

    // Данные проектов
    const projectsData = {
        1: {
            title: { ru: 'А-Плюс', en: 'A-Plus' },
            category: { ru: 'Сайт', en: 'Website' },
            description: { 
                ru: 'Полноценный сайт для типографии "А-Плюс". Разработан на Laravel с использованием Tailwind CSS и MySQL. Включает каталог продукции с фильтрацией, калькулятор стоимости печати, личный кабинет для клиентов и административную панель для управления заказами.',
                en: 'Full-featured website for "A-Plus" printing house. Developed with Laravel, Tailwind CSS and MySQL. Includes product catalog with filters, printing cost calculator, customer personal account and admin panel for order management.'
            },
            tech: ['Laravel', 'Tailwind CSS', 'MySQL', 'JavaScript'],
            images: [
                'https://picsum.photos/800/500?random=101',
                'https://picsum.photos/800/500?random=102',
                'https://picsum.photos/800/500?random=103'
            ]
        },
        2: {
            title: { ru: 'Трафимов', en: 'Trafimov' },
            category: { ru: 'Сайт', en: 'Website' },
            description: { 
                ru: 'Сайт-портфолио для фотографа Трафимова. Разработан на Laravel с использованием HTML, CSS и JavaScript. Включает галерею с фильтрацией по категориям, личный блог, форму связи и адаптивный дизайн.',
                en: 'Portfolio website for photographer Trafimov. Developed with Laravel, HTML, CSS and JavaScript. Includes gallery with category filters, personal blog, contact form and responsive design.'
            },
            tech: ['Laravel', 'HTML', 'CSS', 'JavaScript'],
            images: [
                'https://picsum.photos/800/500?random=201',
                'https://picsum.photos/800/500?random=202',
                'https://picsum.photos/800/500?random=203'
            ]
        },
        3: {
            title: { ru: 'Интерьер', en: 'Interior' },
            category: { ru: 'Сайт', en: 'Website' },
            description: { 
                ru: 'Одностраничный сайт для студии дизайна интерьеров. Учебный проект с колледжа. Выполнен на чистом HTML, CSS и JavaScript. Включает портфолио работ, форму заявки и плавные анимации.',
                en: 'One-page website for interior design studio. College project. Built with pure HTML, CSS and JavaScript. Includes portfolio, contact form and smooth animations.'
            },
            tech: ['HTML', 'CSS', 'JavaScript'],
            images: [
                'https://picsum.photos/800/500?random=301',
                'https://picsum.photos/800/500?random=302',
                'https://picsum.photos/800/500?random=303'
            ]
        },
        4: {
            title: { ru: 'Кругосвета74', en: 'Krugosveta74' },
            category: { ru: 'Сайт', en: 'Website' },
            description: { 
                ru: 'Сайт для туристического агентства "Кругосвета74". Учебный проект с колледжа. Разработан на HTML, CSS и JavaScript. Включает каталог туров, поиск по направлениям, форму бронирования и контактную информацию.',
                en: 'Website for "Krugosveta74" travel agency. College project. Developed with HTML, CSS and JavaScript. Includes tour catalog, search by destinations, booking form and contact information.'
            },
            tech: ['HTML', 'CSS', 'JavaScript'],
            images: [
                'https://picsum.photos/800/500?random=401',
                'https://picsum.photos/800/500?random=402',
                'https://picsum.photos/800/500?random=403'
            ]
        },
        5: {
            title: { ru: 'Food App', en: 'Food App' },
            category: { ru: 'Дизайн', en: 'Design' },
            description: { 
                ru: 'Дизайн мобильного приложения для доставки еды. Разработан в Figma. Включает экраны онбординга, главный экран с категориями, карточки блюд, корзину и профиль пользователя.',
                en: 'Mobile app design for food delivery. Created in Figma. Includes onboarding screens, main screen with categories, dish cards, cart and user profile.'
            },
            tech: ['Figma', 'UI/UX'],
            images: [
                'https://picsum.photos/800/500?random=501',
                'https://picsum.photos/800/500?random=502',
                'https://picsum.photos/800/500?random=503'
            ]
        },
        6: {
            title: { ru: 'CRM Dashboard', en: 'CRM Dashboard' },
            category: { ru: 'Дизайн', en: 'Design' },
            description: { 
                ru: 'Дизайн интерфейса для CRM системы. Разработан в Figma. Включает дашборд с графиками, страницу клиентов, карточки сделок, аналитику и настройки.',
                en: 'CRM system interface design. Created in Figma. Includes dashboard with charts, customers page, deal cards, analytics and settings.'
            },
            tech: ['Figma', 'UI/UX', 'Prototyping'],
            images: [
                'https://picsum.photos/800/500?random=601',
                'https://picsum.photos/800/500?random=602',
                'https://picsum.photos/800/500?random=603'
            ]
        }
    };

    function openProjectModal(projectId) {
        const project = projectsData[projectId];
        if (!project) return;

        const currentLang = document.body.getAttribute('data-lang') || 'ru';
        
        document.getElementById('modal-project-title').textContent = project.title[currentLang];
        document.getElementById('modal-project-category').textContent = project.category[currentLang];
        document.getElementById('modal-project-description').textContent = project.description[currentLang];
        
        // Технологии
        const techContainer = document.getElementById('modal-project-tech');
        techContainer.innerHTML = '';
        project.tech.forEach(tech => {
            const span = document.createElement('span');
            span.textContent = tech;
            techContainer.appendChild(span);
        });

        // Изображения
        const mainImage = document.getElementById('modal-main-image');
        mainImage.src = project.images[0];
        mainImage.alt = project.title[currentLang];

        const thumbnailsContainer = document.getElementById('modal-thumbnails');
        thumbnailsContainer.innerHTML = '';
        project.images.forEach((imgSrc, index) => {
            const thumb = document.createElement('img');
            thumb.src = imgSrc;
            thumb.alt = `Thumbnail ${index + 1}`;
            thumb.addEventListener('click', function() {
                mainImage.src = imgSrc;
                document.querySelectorAll('.thumbnail-list img').forEach(t => t.classList.remove('active'));
                this.classList.add('active');
            });
            if (index === 0) thumb.classList.add('active');
            thumbnailsContainer.appendChild(thumb);
        });

        projectModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    projectCards.forEach(card => {
        card.addEventListener('click', function() {
            const projectId = this.getAttribute('data-project');
            openProjectModal(projectId);
        });
    });

    if (closeProjectBtn) {
        closeProjectBtn.addEventListener('click', function() {
            projectModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }

    window.addEventListener('click', function(event) {
        if (event.target === projectModal) {
            projectModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // ===== ФИЛЬТР ПОРТФОЛИО =====
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            const filterValue = this.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeIn 0.5s ease';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // Анимация для фильтра
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes fadeIn {
            0% { opacity: 0; transform: translateY(20px); }
            100% { opacity: 1; transform: translateY(0); }
        }
    `;
    document.head.appendChild(style);

    // ===== ПЕРЕКЛЮЧЕНИЕ ТЕМЫ =====
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('i');

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    }

    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-theme');
        
        if (document.body.classList.contains('dark-theme')) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
            localStorage.setItem('theme', 'dark');
        } else {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
            localStorage.setItem('theme', 'light');
        }
    });

    // ===== ПЕРЕКЛЮЧЕНИЕ ЯЗЫКА =====
    const langToggle = document.getElementById('lang-toggle');
    let currentLang = 'ru';

    const translations = {
        ru: {
            'nav.home': 'Главная',
            'nav.about': 'Обо мне',
            'nav.portfolio': 'Портфолио',
            'nav.contact': 'Контакты',
            'home.greeting': 'Привет, меня зовут',
            'home.profession': 'Веб-разработчик & Дизайнер',
            'home.subtitle': 'Создаю современные и функциональные сайты с чистым кодом и красивым дизайном. Превращаю сложные задачи в простые решения.',
            'home.stat1': 'года опыта',
            'home.stat2': 'проектов',
            'home.stat3': 'клиентов',
            'home.btn': 'Смотреть работы',
            'home.btn2': 'Связаться',
            'about.title': 'Обо мне',
            'about.text1': 'Привет! Я Артем, но в сети больше известен как N1CeR. Занимаюсь веб-разработкой и дизайном более 3-х лет. Начинал с простых сайтов на HTML и CSS, а сейчас работаю с современными технологиями и фреймворками.',
            'about.text2': 'Мой подход — это сочетание чистого, поддерживаемого кода и продуманного интерфейса. Я стараюсь не просто сделать "красиво", а создавать удобные и понятные пользователю продукты. Постоянно учусь новому и слежу за трендами в веб-разработке.',
            'about.text3': 'Кроме программирования, увлекаюся дизайном в Figma, люблю экспериментировать с анимациями и интерфейсами.',
            'about.skillsTitle': 'Мой стек технологий',
            'about.btn': 'Подробнее обо мне',
            'portfolio.title': 'Мои работы',
            'filter.all': 'Все',
            'filter.sites': 'Сайты',
            'filter.design': 'Дизайн',
            'contact.title': 'Контакты',
            'contact.text': 'Открыт для предложений и сотрудничества. Если у вас есть интересный проект или идея — пишите, обсудим!',
            'contact.socialTitle': 'Социальные сети',
            'contact.btn': 'Написать мне',
            'modal.lead': 'Веб-разработчик и дизайнер из России.',
            'modal.description': 'Занимаюсь созданием сайтов и веб-интерфейсов более 3-х лет. Начинал с фриланса, работал в веб-студии, сейчас развиваю собственные проекты. Мой подход — это сочетание чистого кода, современного дизайна и внимания к деталям. Постоянно учусь и слежу за трендами.',
            'modal.skillsTitle': 'Ключевые навыки:',
            'modal.skill1': '<strong>Frontend:</strong> HTML, CSS (Tailwind), JavaScript (React.js)',
            'modal.skill2': '<strong>Backend:</strong> Laravel, Node.js (базово), PHP, MySQL',
            'modal.skill3': '<strong>Дизайн:</strong> Figma, создание прототипов, UI/UX',
            'modal.skill4': '<strong>Инструменты:</strong> Git, Webpack, Photoshop, VS Code',
            'modal.hobby': 'В свободное время играю на гитаре и изучаю новые технологии.',
            'modal.techTitle': 'Технологии:',
            'modal.liveDemo': 'Посмотреть',
            'project.defaultDesc': 'Описание проекта будет здесь.',
            'project1.title': 'А-Плюс',
            'project1.short': 'Сайт для типографии с каталогом и калькулятором',
            'project2.title': 'Трафимов',
            'project2.short': 'Сайт-портфолио для фотографа',
            'project3.title': 'Интерьер',
            'project3.short': 'Одностраничный сайт студии дизайна',
            'project4.title': 'Кругосвета74',
            'project4.short': 'Сайт для туристического агентства',
            'project5.title': 'Food App',
            'project5.short': 'Дизайн мобильного приложения для доставки еды',
            'project6.title': 'CRM Dashboard',
            'project6.short': 'Дизайн интерфейса для CRM системы'
        },
        en: {
            'nav.home': 'Home',
            'nav.about': 'About',
            'nav.portfolio': 'Portfolio',
            'nav.contact': 'Contact',
            'home.greeting': 'Hi, I\'m',
            'home.profession': 'Web Developer & Designer',
            'home.subtitle': 'I create modern and functional websites with clean code and beautiful design. Turning complex tasks into simple solutions.',
            'home.stat1': 'years exp',
            'home.stat2': 'projects',
            'home.stat3': 'clients',
            'home.btn': 'View Work',
            'home.btn2': 'Contact me',
            'about.title': 'About me',
            'about.text1': 'Hi! I\'m Artem, better known online as N1CeR. I\'ve been doing web development and design for over 3 years. Started with simple HTML and CSS sites, now I work with modern technologies and frameworks.',
            'about.text2': 'My approach is a combination of clean, maintainable code and thoughtful interface. I try not just to make it "beautiful", but to create user-friendly and understandable products. I constantly learn new things and follow trends in web development.',
            'about.text3': 'Besides programming, I\'m into design in Figma, I love experimenting with animations and interfaces.',
            'about.skillsTitle': 'My Tech Stack',
            'about.btn': 'More about me',
            'portfolio.title': 'My Work',
            'filter.all': 'All',
            'filter.sites': 'Websites',
            'filter.design': 'Design',
            'contact.title': 'Contact',
            'contact.text': 'Open for offers and collaboration. If you have an interesting project or idea — write me, let\'s discuss!',
            'contact.socialTitle': 'Social Media',
            'contact.btn': 'Email me',
            'modal.lead': 'Web developer and designer from Russia.',
            'modal.description': 'I have been creating websites and web interfaces for over 3 years. Started with freelancing, worked in a web studio, now I develop my own projects. My approach is a combination of clean code, modern design and attention to detail. I constantly learn and follow trends.',
            'modal.skillsTitle': 'Key skills:',
            'modal.skill1': '<strong>Frontend:</strong> HTML, CSS (Tailwind), JavaScript (React.js)',
            'modal.skill2': '<strong>Backend:</strong> Laravel, Node.js (basic), PHP, MySQL',
            'modal.skill3': '<strong>Design:</strong> Figma, prototyping, UI/UX',
            'modal.skill4': '<strong>Tools:</strong> Git, Webpack, Photoshop, VS Code',
            'modal.hobby': 'In my free time I play guitar and learn new technologies.',
            'modal.techTitle': 'Technologies:',
            'modal.liveDemo': 'Live Demo',
            'project.defaultDesc': 'Project description will be here.',
            'project1.title': 'A-Plus',
            'project1.short': 'Printing house website with catalog and calculator',
            'project2.title': 'Trafimov',
            'project2.short': 'Portfolio website for photographer',
            'project3.title': 'Interior',
            'project3.short': 'One-page site for design studio',
            'project4.title': 'Krugosveta74',
            'project4.short': 'Website for travel agency',
            'project5.title': 'Food App',
            'project5.short': 'Mobile app design for food delivery',
            'project6.title': 'CRM Dashboard',
            'project6.short': 'CRM system interface design'
        }
    };

    function changeLanguage(lang) {
        document.body.setAttribute('data-lang', lang);
        
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = translations[lang][key];
                } else {
                    element.innerHTML = translations[lang][key];
                }
            }
        });

        // Обновляем заголовки проектов в карточках
        document.querySelectorAll('.project-card').forEach((card, index) => {
            const projectId = index + 1;
            const titleKey = `project${projectId}.title`;
            const shortKey = `project${projectId}.short`;
            const titleElem = card.querySelector('h3');
            const shortElem = card.querySelector('.project-short-desc');
            
            if (titleElem && translations[lang][titleKey]) {
                titleElem.textContent = translations[lang][titleKey];
            }
            if (shortElem && translations[lang][shortKey]) {
                shortElem.textContent = translations[lang][shortKey];
            }
        });

        langToggle.textContent = lang === 'ru' ? 'EN' : 'RU';
    }

    langToggle.addEventListener('click', function() {
        currentLang = currentLang === 'ru' ? 'en' : 'ru';
        changeLanguage(currentLang);
    });

    changeLanguage('ru');

    // ===== АКТИВНАЯ ССЫЛКА В НАВИГАЦИИ =====
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-link');

    window.addEventListener('scroll', function() {
        let current = '';
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href && href.includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // ===== ПЛАВНЫЙ СКРОЛЛ ДЛЯ МОБИЛЬНЫХ ССЫЛОК =====
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                burgerBtn.classList.remove('active');
                mobileNav.classList.remove('active');
                overlay.classList.remove('active');
                document.body.style.overflow = 'auto';
                
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});