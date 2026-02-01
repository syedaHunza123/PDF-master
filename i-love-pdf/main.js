// PDFMaster - Main JavaScript File
// Interactive functionality for PDF tools website

// Tool data with comprehensive information
const toolsData = [
    {
        id: 'merge-pdf',
        name: 'Merge PDF',
        category: 'organize',
        description: 'Combine multiple PDF files into a single document with precise page ordering and seamless integration.',
        icon: '📄',
        stats: '2.3M+ uses',
        features: ['Drag & drop reordering', 'Batch processing', 'Preserve quality'],
        link: 'tools.html#merge'
    },
    {
        id: 'split-pdf',
        name: 'Split PDF',
        category: 'organize',
        description: 'Extract specific pages or split PDFs into multiple files with customizable page ranges and intelligent separation.',
        icon: '✂️',
        stats: '1.8M+ uses',
        features: ['Page range selection', 'Equal splitting', 'Custom extraction'],
        link: 'tools.html#split'
    },
    {
        id: 'compress-pdf',
        name: 'Compress PDF',
        category: 'optimize',
        description: 'Reduce file size while maintaining quality with advanced compression algorithms and multiple optimization levels.',
        icon: '🗜️',
        stats: '3.1M+ uses',
        features: ['3 compression levels', 'Quality preservation', 'Batch compression'],
        link: 'tools.html#compress'
    },
    {
        id: 'pdf-to-word',
        name: 'PDF to Word',
        category: 'convert',
        description: 'Convert PDF documents to editable Word files with 99.9% accuracy in formatting and layout preservation.',
        icon: '📝',
        stats: '2.7M+ uses',
        features: ['Editable output', 'Format retention', 'OCR support'],
        link: 'tools.html#pdf-to-word'
    },
    {
        id: 'word-to-pdf',
        name: 'Word to PDF',
        category: 'convert',
        description: 'Transform Word documents into professional PDFs with embedded fonts and universal compatibility.',
        icon: '🔄',
        stats: '2.1M+ uses',
        features: ['Universal compatibility', 'Font embedding', 'Quick conversion'],
        link: 'tools.html#word-to-pdf'
    },
    {
        id: 'pdf-to-excel',
        name: 'PDF to Excel',
        category: 'convert',
        description: 'Extract data from PDF tables into Excel spreadsheets with intelligent cell recognition and formatting.',
        icon: '📊',
        stats: '1.5M+ uses',
        features: ['Data extraction', 'Table recognition', 'Format preservation'],
        link: 'tools.html#pdf-to-excel'
    },
    {
        id: 'excel-to-pdf',
        name: 'Excel to PDF',
        category: 'convert',
        description: 'Convert Excel spreadsheets to PDF format while maintaining cell formatting, charts, and data integrity.',
        icon: '📈',
        stats: '1.3M+ uses',
        features: ['Chart preservation', 'Cell formatting', 'Data integrity'],
        link: 'tools.html#excel-to-pdf'
    },
    {
        id: 'pdf-to-powerpoint',
        name: 'PDF to PowerPoint',
        category: 'convert',
        description: 'Transform PDF presentations into editable PowerPoint slides with layout and content preservation.',
        icon: '🎯',
        stats: '1.1M+ uses',
        features: ['Slide conversion', 'Layout preservation', 'Editable content'],
        link: 'tools.html#pdf-to-ppt'
    },
    {
        id: 'powerpoint-to-pdf',
        name: 'PowerPoint to PDF',
        category: 'convert',
        description: 'Convert PowerPoint presentations to PDF for universal viewing and secure distribution.',
        icon: '💼',
        stats: '1.4M+ uses',
        features: ['Universal viewing', 'Secure distribution', 'Animation support'],
        link: 'tools.html#ppt-to-pdf'
    },
    {
        id: 'pdf-to-jpg',
        name: 'PDF to JPG',
        category: 'convert',
        description: 'Extract pages from PDF documents as high-quality JPG images with customizable resolution options.',
        icon: '🖼️',
        stats: '1.9M+ uses',
        features: ['High quality output', 'Resolution options', 'Batch extraction'],
        link: 'tools.html#pdf-to-jpg'
    },
    {
        id: 'jpg-to-pdf',
        name: 'JPG to PDF',
        category: 'convert',
        description: 'Convert JPG images to PDF documents with adjustable layout, margins, and page orientation settings.',
        icon: '🌅',
        stats: '1.6M+ uses',
        features: ['Layout adjustment', 'Margin control', 'Orientation settings'],
        link: 'tools.html#jpg-to-pdf'
    },
    {
        id: 'edit-pdf',
        name: 'Edit PDF',
        category: 'edit',
        description: 'Modify PDF content directly with text editing, image insertion, and annotation tools for comprehensive document editing.',
        icon: '✏️',
        stats: '2.5M+ uses',
        features: ['Text editing', 'Image insertion', 'Annotations'],
        link: 'tools.html#edit'
    },
    {
        id: 'rotate-pdf',
        name: 'Rotate PDF',
        category: 'edit',
        description: 'Rotate PDF pages in any direction with batch rotation capabilities and permanent orientation changes.',
        icon: '🔄',
        stats: '1.2M+ uses',
        features: ['Multiple rotation angles', 'Batch rotation', 'Permanent changes'],
        link: 'tools.html#rotate'
    },
    {
        id: 'watermark-pdf',
        name: 'Watermark PDF',
        category: 'security',
        description: 'Add custom watermarks to PDF documents with text, images, or logos for branding and protection.',
        icon: '🔏',
        stats: '980K+ uses',
        features: ['Text watermarks', 'Image watermarks', 'Custom positioning'],
        link: 'tools.html#watermark'
    },
    {
        id: 'protect-pdf',
        name: 'Protect PDF',
        category: 'security',
        description: 'Secure PDF documents with password protection and encryption to prevent unauthorized access.',
        icon: '🛡️',
        stats: '1.3M+ uses',
        features: ['Password protection', 'Encryption', 'Permission control'],
        link: 'tools.html#protect'
    },
    {
        id: 'unlock-pdf',
        name: 'Unlock PDF',
        category: 'security',
        description: 'Remove password restrictions from PDF files to enable editing, printing, and content extraction.',
        icon: '🔓',
        stats: '890K+ uses',
        features: ['Password removal', 'Restriction lifting', 'Content access'],
        link: 'tools.html#unlock'
    },
    {
        id: 'sign-pdf',
        name: 'Sign PDF',
        category: 'security',
        description: 'Add electronic signatures to PDF documents with legally binding signature creation and verification.',
        icon: '✍️',
        stats: '1.1M+ uses',
        features: ['Electronic signatures', 'Legal compliance', 'Signature verification'],
        link: 'tools.html#sign'
    },
    {
        id: 'ocr-pdf',
        name: 'OCR PDF',
        category: 'edit',
        description: 'Convert scanned PDF documents into searchable and editable text with advanced OCR technology.',
        icon: '🔍',
        stats: '750K+ uses',
        features: ['Text recognition', 'Searchable PDFs', 'Multi-language support'],
        link: 'tools.html#ocr'
    }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Initialize all components
    initializeParticleBackground();
    initializeTypewriter();
    initializeScrollAnimations();
    initializeToolGrid();
    initializeSearch();
    initializeCategoryFilters();
    initializeCounters();
    initializeUsageChart();
    initializeNavigation();
    
    // Reveal initial elements
    revealElements();
}

// Particle background using p5.js
function initializeParticleBackground() {
    new p5(function(p) {
        let particles = [];
        let numParticles = 50;
        
        p.setup = function() {
            let canvas = p.createCanvas(p.windowWidth, p.windowHeight);
            canvas.parent('particle-container');
            canvas.style('position', 'absolute');
            canvas.style('top', '0');
            canvas.style('left', '0');
            canvas.style('z-index', '-1');
            
            // Create particles
            for (let i = 0; i < numParticles; i++) {
                particles.push({
                    x: p.random(p.width),
                    y: p.random(p.height),
                    vx: p.random(-0.5, 0.5),
                    vy: p.random(-0.5, 0.5),
                    size: p.random(2, 6),
                    opacity: p.random(0.1, 0.3)
                });
            }
        };
        
        p.draw = function() {
            p.clear();
            
            // Update and draw particles
            for (let particle of particles) {
                particle.x += particle.vx;
                particle.y += particle.vy;
                
                // Wrap around edges
                if (particle.x < 0) particle.x = p.width;
                if (particle.x > p.width) particle.x = 0;
                if (particle.y < 0) particle.y = p.height;
                if (particle.y > p.height) particle.y = 0;
                
                // Draw particle
                p.fill(255, 255, 255, particle.opacity * 255);
                p.noStroke();
                p.circle(particle.x, particle.y, particle.size);
            }
            
            // Draw connections
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    let dist = p.dist(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                    if (dist < 100) {
                        p.stroke(255, 255, 255, (1 - dist / 100) * 50);
                        p.strokeWeight(0.5);
                        p.line(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                    }
                }
            }
        };
        
        p.windowResized = function() {
            p.resizeCanvas(p.windowWidth, p.windowHeight);
        };
    });
}

// Typewriter effect for hero tagline
function initializeTypewriter() {
    const taglines = [
        "Merge, split, compress, and convert PDFs with ease",
        "Professional PDF tools for every need",
        "Fast, secure, and 100% free to use",
        "Join millions of satisfied users worldwide"
    ];
    
    new Typed('#typed-tagline', {
        strings: taglines,
        typeSpeed: 50,
        backSpeed: 30,
        backDelay: 2000,
        loop: true,
        showCursor: true,
        cursorChar: '|'
    });
}

// Scroll-triggered animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, observerOptions);
    
    // Observe all reveal elements
    document.querySelectorAll('.reveal-text').forEach(el => {
        observer.observe(el);
    });
}

// Tool grid initialization
function initializeToolGrid() {
    const grid = document.getElementById('tools-grid');
    if (!grid) return;
    
    // Render all tools initially
    renderTools(toolsData);
}

function renderTools(tools) {
    const grid = document.getElementById('tools-grid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    tools.forEach((tool, index) => {
        const toolCard = createToolCard(tool, index);
        grid.appendChild(toolCard);
    });
    
    // Animate cards
    anime({
        targets: '.tool-card',
        opacity: [0, 1],
        translateY: [30, 0],
        delay: anime.stagger(100),
        duration: 600,
        easing: 'easeOutQuart'
    });
}

function createToolCard(tool, index) {
    const card = document.createElement('div');
    card.className = 'tool-card bg-white rounded-xl p-6 shadow-lg border border-gray-100 cursor-pointer';
    card.dataset.category = tool.category;
    card.dataset.name = tool.name.toLowerCase();
    card.dataset.index = index;
    
    card.innerHTML = `
        <div class="flex items-center justify-between mb-4">
            <div class="text-3xl">${tool.icon}</div>
            <div class="text-sm text-gray-500 font-mono">${tool.stats}</div>
        </div>
        <h3 class="text-xl font-semibold text-primary-navy mb-2">${tool.name}</h3>
        <p class="text-gray-600 text-sm mb-4 leading-relaxed">${tool.description}</p>
        <div class="space-y-2 mb-4">
            ${tool.features.map(feature => `
                <div class="flex items-center text-xs text-gray-500">
                    <svg class="w-3 h-3 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                    </svg>
                    ${feature}
                </div>
            `).join('')}
        </div>
        <div class="flex items-center justify-between">
            <span class="inline-block bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full font-medium">
                ${tool.category.charAt(0).toUpperCase() + tool.category.slice(1)}
            </span>
            <svg class="w-5 h-5 text-secondary-coral" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
            </svg>
        </div>
    `;
    
    // Add click handler
    card.addEventListener('click', () => {
        window.location.href = tool.link;
    });
    
    // Add hover effects
    card.addEventListener('mouseenter', () => {
        anime({
            targets: card,
            scale: 1.02,
            duration: 200,
            easing: 'easeOutQuart'
        });
    });
    
    card.addEventListener('mouseleave', () => {
        anime({
            targets: card,
            scale: 1,
            duration: 200,
            easing: 'easeOutQuart'
        });
    });
    
    return card;
}

// Search functionality
function initializeSearch() {
    const searchInput = document.getElementById('tool-search');
    const navSearchInput = document.getElementById('nav-search');
    
    function handleSearch(query) {
        const filteredTools = toolsData.filter(tool => 
            tool.name.toLowerCase().includes(query.toLowerCase()) ||
            tool.description.toLowerCase().includes(query.toLowerCase()) ||
            tool.category.toLowerCase().includes(query.toLowerCase())
        );
        
        renderTools(filteredTools);
        
        // Update search input if different
        if (searchInput && searchInput.value !== query) {
            searchInput.value = query;
        }
        if (navSearchInput && navSearchInput.value !== query) {
            navSearchInput.value = query;
        }
    }
    
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            handleSearch(e.target.value);
        });
    }
    
    if (navSearchInput) {
        navSearchInput.addEventListener('input', (e) => {
            handleSearch(e.target.value);
        });
    }
}

// Category filters
function initializeCategoryFilters() {
    const filterButtons = document.querySelectorAll('.category-filter');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active state
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const category = button.dataset.category;
            
            // Filter tools
            const filteredTools = category === 'all' 
                ? toolsData 
                : toolsData.filter(tool => tool.category === category);
            
            renderTools(filteredTools);
            
            // Clear search
            const searchInput = document.getElementById('tool-search');
            const navSearchInput = document.getElementById('nav-search');
            if (searchInput) searchInput.value = '';
            if (navSearchInput) navSearchInput.value = '';
        });
    });
}

// Animated counters
function initializeCounters() {
    const counters = document.querySelectorAll('[data-count]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.dataset.count);
                animateCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    });
    
    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
    anime({
        targets: { count: 0 },
        count: target,
        duration: 2000,
        easing: 'easeOutQuart',
        update: function(anim) {
            const value = Math.floor(anim.animatables[0].target.count);
            element.textContent = value.toLocaleString() + (target > 100 ? '+' : '');
        }
    });
}

// Usage statistics chart
function initializeUsageChart() {
    const chartElement = document.getElementById('usage-chart');
    if (!chartElement) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                renderUsageChart();
                observer.unobserve(entry.target);
            }
        });
    });
    
    observer.observe(chartElement);
}

function renderUsageChart() {
    const chart = echarts.init(document.getElementById('usage-chart'));
    
    const option = {
        title: {
            text: 'Most Popular Tools',
            left: 'center',
            textStyle: {
                color: '#1a2332',
                fontSize: 18,
                fontWeight: 'bold'
            }
        },
        tooltip: {
            trigger: 'item',
            formatter: '{a} <br/>{b}: {c} uses ({d}%)'
        },
        series: [
            {
                name: 'Tool Usage',
                type: 'pie',
                radius: ['40%', '70%'],
                center: ['50%', '60%'],
                data: [
                    { value: 3100000, name: 'Compress PDF', itemStyle: { color: '#ff6b6b' } },
                    { value: 2700000, name: 'PDF to Word', itemStyle: { color: '#95a5a6' } },
                    { value: 2300000, name: 'Merge PDF', itemStyle: { color: '#1a2332' } },
                    { value: 1900000, name: 'PDF to JPG', itemStyle: { color: '#3498db' } },
                    { value: 1800000, name: 'Split PDF', itemStyle: { color: '#2ecc71' } },
                    { value: 1600000, name: 'JPG to PDF', itemStyle: { color: '#f39c12' } }
                ],
                emphasis: {
                    itemStyle: {
                        shadowBlur: 10,
                        shadowOffsetX: 0,
                        shadowColor: 'rgba(0, 0, 0, 0.5)'
                    }
                },
                animationType: 'scale',
                animationEasing: 'elasticOut',
                animationDelay: function (idx) {
                    return Math.random() * 200;
                }
            }
        ]
    };
    
    chart.setOption(option);
    
    // Responsive chart
    window.addEventListener('resize', () => {
        chart.resize();
    });
}

// Navigation functionality
function initializeNavigation() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Mobile menu toggle (if needed)
    const mobileMenuButton = document.querySelector('.md\\:hidden button');
    if (mobileMenuButton) {
        mobileMenuButton.addEventListener('click', () => {
            // Add mobile menu functionality here
            console.log('Mobile menu clicked');
        });
    }
}

// Initial reveal animation
function revealElements() {
    // Stagger reveal for hero elements
    anime.timeline()
        .add({
            targets: '.reveal-text',
            opacity: [0, 1],
            translateY: [30, 0],
            delay: anime.stagger(200, { start: 500 }),
            duration: 800,
            easing: 'easeOutQuart'
        });
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Error handling
window.addEventListener('error', function(e) {
    console.error('Application error:', e.error);
});

// Authentication state management
function initializeAuthState() {
    const isLoggedIn = localStorage.getItem('pdfmaster_logged_in');
    const authButtons = document.getElementById('auth-buttons');
    
    if (isLoggedIn === 'true') {
        const userData = localStorage.getItem('pdfmaster_user');
        if (userData) {
            const user = JSON.parse(userData);
            authButtons.innerHTML = `
                <div class="relative">
                    <button id="user-menu-button" class="flex items-center space-x-2 text-gray-700 hover:text-secondary-coral transition-colors">
                        <div class="w-8 h-8 bg-secondary-coral rounded-full flex items-center justify-center text-white font-semibold text-sm">
                            <span>${user.name.split(' ').map(n => n[0]).join('').toUpperCase()}</span>
                        </div>
                        <span>${user.name}</span>
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                        </svg>
                    </button>
                    
                    <!-- User Menu Dropdown -->
                    <div id="user-menu-dropdown" class="hidden absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                        <a href="dashboard.html" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Dashboard</a>
                        <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Profile</a>
                        <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Settings</a>
                        <hr class="my-2">
                        <button onclick="logout()" class="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50">
                            Sign Out
                        </button>
                    </div>
                </div>
            `;
            
            // Initialize user menu
            const userMenuButton = document.getElementById('user-menu-button');
            const userMenuDropdown = document.getElementById('user-menu-dropdown');
            
            userMenuButton.addEventListener('click', () => {
                userMenuDropdown.classList.toggle('hidden');
            });
            
            // Close dropdown when clicking outside
            document.addEventListener('click', (e) => {
                if (!userMenuButton.contains(e.target) && !userMenuDropdown.contains(e.target)) {
                    userMenuDropdown.classList.add('hidden');
                }
            });
        }
    }
}

function logout() {
    localStorage.removeItem('pdfmaster_logged_in');
    localStorage.removeItem('pdfmaster_remember_me');
    window.location.href = 'index.html';
}

// Initialize auth state on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeAuthState();
});

// Performance monitoring
window.addEventListener('load', function() {
    console.log('PDFMaster application loaded successfully');
});