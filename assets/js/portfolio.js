// Portfolio data based on resume
const portfolioData = {
    projects: [
        {
            title: "Hutchinson Civil",
            description: "A clean, responsive WordPress site for Hutchinson Civil, highlighting their construction services across NSW and Victoria. Designed for clarity and trust, with strong visuals, service breakdowns, and mobile-friendly performance.",
            image: "assets/image/hutchinson-civil.png",
            technologies: ["WordPress", "PHP", "Elementor", "SCSS", "MySQL", "Javascript"],
            featured: true,
            demoUrl: "https://hutchinsoncivil.com.au"
        },
        {
            title: "The Children's Clinic",
            description: "Built with Elementor and custom doctor selections, this WordPress site delivers a clean design, clear service info, and easy appointment booking for a paediatric clinic.",
            image: "assets/image/the-childrens-clinic.png",
            technologies: ["WordPress", "PHP", "jQuery", "CSS3", "Elementor", "E-commerce"],
            featured: false,
            demoUrl: "https://thechildrensclinic.com.au"
        },
        {
            title: "Aurix Systems",
            description: "A sleek, custom-built WordPress site for Aurix Systems, showcasing responsive design, dynamic content modules, and seamless integration with their branding. Features include a clean homepage layout, intuitive navigation, and optimized performance for both desktop and mobile—highlighting my ability to deliver polished, business-ready web solutions.",
            image: "assets/image/aurix-systems.png",
            technologies: ["WordPress", "PHP", "SCSS", "jQuery", "Divi"],
            featured: false,
            demoUrl: "https://aurixsystems.com"
        }, 
        {
            title: "Vaxcyte",
            description: "A clean, responsive Divi-built WordPress site showcasing Vaxcyte's innovative vaccine development and advanced technology platform.",
            image: "assets/image/vaxcyte.png",
            technologies: ["WordPress", "PHP", "SCSS", "jQuery", "Divi"],
            featured: false,
            demoUrl: "https://vaxcyte.com"
        },
        {
            title: "Worldstone",
            description: "A custom WordPress theme built with ACF, showcasing premium natural stone products with detailed categories and an elegant, user-friendly design tailored for high-end clients.",
            image: "assets/image/worldstone.png",
            technologies: ["WordPress", "PHP", "MySQL", "JavaScript", "SCSS"],
            featured: true,
            demoUrl: "https://worldstone.com.au"
        },
        {
            title: "Eat Like A Bandit",
            description: "A smooth, intuitive Shopify site presenting artisanal plant-based cheeses with simple browsing and checkout.",
            image: "assets/image/bandit-cheese.png",
            technologies: ["Shopify", "SCSS", "jQuery", "Liquid"],
            featured: false,
            demoUrl: "https://eatlikeabandit.com"
        }
    ],
    
    skills: [
        {
            category: "WordPress Development",
            skills: ["WordPress", "PHP", "MySQL", "WooCommerce", "Elementor", "Divi", "Bricks", "Oxygen", "Custom Themes", "Plugin Development", "ACF"],
            color: "blue"
        },
        {
            category: "Frontend Technologies",
            skills: ["HTML5", "CSS3", "JavaScript", "jQuery", "Responsive Design", "Tailwind CSS", "Sass", "UI/UX"],
            color: "green"
        },
        {
            category: "Tools & Platforms",
            skills: ["Shopify", "Chrome Inspector", "Firebug", "Litmus", "Email on Acid", "PSD to WordPress", "Figma", "Adobe XD"],
            color: "purple"
        },
        {
            category: "Development Skills",
            skills: ["Custom Theme Development", "Plugin Customization", "Database Management", "Performance Optimization", "SEO", "Cross-browser Testing", "Version Control", "Debugging"],
            color: "orange"
        }
    ],
    
    testimonials: [
        {
            name: "Matthew C.",
            company: "Copeland Creative",
            content: "Ramuel spent three years on our development team and proved indispensable. His reliability and honesty built trust, while his deep technical skill and critical-thinking mindset consistently turned complex problems into elegant solutions. I'd work with him again in a heartbeat.",
            rating: 5,
            avatar: "👩‍💼",
        }
    ],
    
    contactInfo: [
        {
            label: "Email",
            value: "ramueltolentino@gmail.com",
            href: "mailto:ramueltolentino@gmail.com",
            icon: "M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        },
        {
            label: "Phone",
            value: "+63 947 174 7470",
            href: "tel:+639471747470",
            icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
        },
        {
            label: "Location",
            value: "San Pedro, Laguna, Philippines",
            href: "#",
            icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z"
        },/*
        {
            label: "LinkedIn",
            value: "Connect on LinkedIn",
            href: "https://www.linkedin.com/in/ramuel-tolentino-0b8325188/",
            icon: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
        }*/
    ]
};

// Utility functions
function scrollToProjects() {
    document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
}

function getColorClasses(color) {
    const colors = {
        blue: "border-blue-500/20 bg-blue-500/5 hover:border-blue-400/40",
        green: "border-green-500/20 bg-green-500/5 hover:border-green-400/40",
        purple: "border-purple-500/20 bg-purple-500/5 hover:border-purple-400/40",
        orange: "border-orange-500/20 bg-orange-500/5 hover:border-orange-400/40"
    };
    return colors[color] || colors.blue;
}

// Function to send email using mailto
function sendFormEmail(formData) {
    const subject = encodeURIComponent(`WordPress Project Inquiry: ${formData.subject}`);
    const body = encodeURIComponent(`
Name: ${formData.name}
Email: ${formData.email}
Subject: ${formData.subject}

Message:
${formData.message}

---
Sent from Portfolio Contact Form
    `);
    
    const mailtoLink = `mailto:ramueltolentino@gmail.com?subject=${subject}&body=${body}`;
    window.location.href = mailtoLink;
}

// Alternative method using FormSubmit service
function sendFormToFormSubmit(formData) {
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = 'https://formsubmit.co/ramueltolentino@gmail.com';
    form.style.display = 'none';

    // Add form data
    Object.keys(formData).forEach(key => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = formData[key];
        form.appendChild(input);
    });

    // Add FormSubmit configuration
    const subjectInput = document.createElement('input');
    subjectInput.type = 'hidden';
    subjectInput.name = '_subject';
    subjectInput.value = `WordPress Project Inquiry: ${formData.subject}`;
    form.appendChild(subjectInput);

    const nextInput = document.createElement('input');
    nextInput.type = 'hidden';
    nextInput.name = '_next';
    nextInput.value = window.location.href;
    form.appendChild(nextInput);

    const captchaInput = document.createElement('input');
    captchaInput.type = 'hidden';
    captchaInput.name = '_captcha';
    captchaInput.value = 'false';
    form.appendChild(captchaInput);

    document.body.appendChild(form);
    form.submit();
}

// Load projects
function loadProjects() {
    const projectsGrid = document.getElementById('projects-grid');
    
    portfolioData.projects.forEach((project, index) => {
        const projectCard = document.createElement('div');
        projectCard.className = `bg-gray-900/50 border border-gray-700 overflow-hidden card-hover backdrop-blur-sm transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/20 animate-fade-in rounded-lg ${
            project.featured ? 'md:col-span-2 lg:col-span-1' : ''
        }`;
        projectCard.style.animationDelay = `${index * 200}ms`;
        
        projectCard.innerHTML = `
            <div class="relative group overflow-hidden">
                <img src="${project.image}" alt="${project.title}" class="w-full h-48 sm:h-64 object-top object-cover transition-transform duration-500 group-hover:scale-110">
                <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 sm:gap-4">
                    <a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer" class="text-white border border-white hover:bg-white hover:text-black transform hover:scale-105 transition-all duration-300 px-3 sm:px-4 py-1.5 sm:py-2 rounded text-xs sm:text-sm">
                        <svg class="w-3 h-3 sm:w-4 sm:h-4 inline mr-1 sm:mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                        </svg>
                        Live Demo
                    </a>
                </div>
                ${project.featured ? '<span class="absolute top-3 sm:top-4 left-3 sm:left-4 bg-blue-600 text-white animate-pulse px-2 py-1 rounded text-xs sm:text-sm">Featured</span>' : ''}
            </div>
            
            <div class="p-4 sm:p-6 transform transition-all duration-300 hover:translate-y-[-2px]">
                <h3 class="text-white text-lg sm:text-xl font-bold mb-2">${project.title}</h3>
                <p class="text-gray-300 text-sm sm:text-base mb-3 sm:mb-4">${project.description}</p>
                
                <div class="flex flex-wrap gap-1.5 sm:gap-2">
                    ${project.technologies.map((tech, techIndex) => `
                        <span class="bg-gray-800 text-blue-400 hover:bg-gray-700 transform hover:scale-105 transition-all duration-300 border border-gray-600 px-2 py-1 rounded text-xs sm:text-sm animate-fade-in" style="animation-delay: ${(index * 200) + (techIndex * 50)}ms">
                            ${tech}
                        </span>
                    `).join('')}
                </div>
            </div>
        `;
        
        projectsGrid.appendChild(projectCard);
    });
}

// Load skills
function loadSkills() {
    const skillsGrid = document.getElementById('skills-grid');
    
    portfolioData.skills.forEach((category, index) => {
        const skillCard = document.createElement('div');
        skillCard.className = `bg-gray-900/50 border border-gray-700 card-hover backdrop-blur-sm transition-all duration-500 hover:shadow-xl hover:shadow-${category.color}-500/20 animate-fade-in ${getColorClasses(category.color)} rounded-lg p-6`;
        skillCard.style.animationDelay = `${index * 200}ms`;
        
        skillCard.innerHTML = `
            <div class="transform transition-all duration-300 hover:translate-y-[-2px] mb-3 sm:mb-4">
                <h3 class="text-white text-lg sm:text-xl flex items-center gap-2 font-bold">
                    <div class="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-${category.color}-500 animate-pulse"></div>
                    ${category.category}
                </h3>
            </div>
            
            <div class="flex flex-wrap gap-1.5 sm:gap-2">
                ${category.skills.map((skill, skillIndex) => `
                    <span class="bg-gray-800/50 text-gray-300 hover:text-white hover:bg-gray-700/50 transition-all duration-300 border border-gray-600/50 hover:border-gray-500 transform hover:scale-105 animate-fade-in px-2 py-1 rounded text-xs sm:text-sm" style="animation-delay: ${(index * 200) + (skillIndex * 50)}ms">
                        ${skill}
                    </span>
                `).join('')}
            </div>
        `;
        
        skillsGrid.appendChild(skillCard);
    });
}

// Load testimonials
function loadTestimonials() {
    const testimonialsGrid = document.getElementById('testimonials-grid');
    
    portfolioData.testimonials.forEach((testimonial, index) => {
        const testimonialCard = document.createElement('div');
        testimonialCard.className = `bg-gray-900/50 border border-gray-700 card-hover backdrop-blur-sm transition-all duration-500 hover:shadow-xl hover:shadow-yellow-500/20 animate-fade-in rounded-lg p-6 transform hover:scale-105`;
        testimonialCard.style.animationDelay = `${index * 200}ms`;
        
        // Generate star rating
        const stars = '★'.repeat(testimonial.rating) + '☆'.repeat(5 - testimonial.rating);
        
        testimonialCard.innerHTML = `
            <div class="mb-6">
                <div class="flex items-center justify-start mb-4">
                    <div class="text-yellow-400 text-lg">${stars}</div>
                </div>
                
                <blockquote class="text-gray-300 text-base leading-relaxed italic">
                    "${testimonial.content}"
                </blockquote>
            </div>
            
            <div class="border-t border-gray-700 pt-4">
                <div>
                    <h4 class="text-white font-bold text-lg">${testimonial.name}</h4>
                    <p class="text-gray-400 text-sm">${testimonial.company}</p>
                </div>
            </div>
        `;
        
        testimonialsGrid.appendChild(testimonialCard);
    });
}

// Load contact info
function loadContactInfo() {
    const contactInfo = document.getElementById('contact-info');
    
    portfolioData.contactInfo.forEach((info, index) => {
        const contactItem = document.createElement('a');
        contactItem.href = info.href;
        contactItem.className = `flex items-center gap-4 p-4 rounded-lg bg-gray-800/50 hover:bg-gray-700/50 transition-all duration-300 group transform hover:scale-105 animate-fade-in`;
        contactItem.style.animationDelay = `${300 + (index * 100)}ms`;
        
        contactItem.innerHTML = `
            <div class="p-2.5 sm:p-3 rounded-full bg-blue-600/20 group-hover:bg-blue-600/30 transition-colors">
                <svg class="w-5 h-5 sm:w-6 sm:h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${info.icon}"></path>
                </svg>
            </div>
            <div>
                <p class="text-gray-400 text-xs sm:text-sm">${info.label}</p>
                <p class="text-white font-medium text-sm sm:text-base">${info.value}</p>
            </div>
        `;
        
        contactInfo.appendChild(contactItem);
    });
}

// Handle contact form submission
function handleContactForm() {
    const form = document.getElementById('contact-form');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Get submit button
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        
        // Show loading state
        submitButton.innerHTML = `
            <svg class="w-5 h-5 inline mr-2 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
            </svg>
            Sending...
        `;
        submitButton.disabled = true;
        
        // Add delay for user feedback
        setTimeout(() => {
            try {
                // Try FormSubmit first (requires internet)
                sendFormToFormSubmit(data);
                
                // Show success message
                showNotification('Form submitted! You will be redirected to confirm submission.', 'success');
                
                // Reset form after short delay
                setTimeout(() => {
                    form.reset();
                    submitButton.innerHTML = originalText;
                    submitButton.disabled = false;
                }, 2000);
                
            } catch (error) {
                // Fallback to mailto
                sendFormEmail(data);
                
                // Show success message
                showNotification('Email client opened! Please send the pre-filled email.', 'success');
                
                // Reset form
                form.reset();
                submitButton.innerHTML = originalText;
                submitButton.disabled = false;
            }
        }, 1000);
    });
}

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 p-4 rounded-lg text-white z-50 animate-fade-in ${
        type === 'success' ? 'bg-green-600' : 'bg-red-600'
    }`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 5000);
}

// Initialize portfolio
function initPortfolio() {
    loadProjects();
    loadSkills();
    loadTestimonials();
    loadContactInfo();
    handleContactForm();
    handleMobileMenu();
    
    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
            }
        });
    }, observerOptions);
    
    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}

// Load portfolio when DOM is ready
document.addEventListener('DOMContentLoaded', initPortfolio);

// Make scrollToProjects globally available
window.scrollToProjects = scrollToProjects;

// Handle mobile menu toggle
function handleMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const nav = document.querySelector('nav');
    
    if (mobileMenuBtn && mobileMenu && nav) {
        mobileMenuBtn.addEventListener('click', () => {
            const isHidden = mobileMenu.classList.contains('hidden');
            
            if (isHidden) {
                // Show menu with animation
                mobileMenu.classList.remove('hidden');
                
                // Animate nav height
                nav.style.height = 'auto';
                
                // Trigger animation on next frame
                requestAnimationFrame(() => {
                    mobileMenu.classList.remove('mobile-menu-enter');
                    mobileMenu.classList.add('mobile-menu-enter-active');
                    
                    // Animate menu items with stagger
                    const menuItems = mobileMenu.querySelectorAll('a');
                    menuItems.forEach((item, index) => {
                        item.style.opacity = '0';
                        item.style.transform = 'translateY(10px)';
                        
                        setTimeout(() => {
                            item.style.transition = 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                            item.style.opacity = '1';
                            item.style.transform = 'translateY(0)';
                        }, 100 + (index * 30));
                    });
                });
                
                // Remove animation classes after animation completes
                setTimeout(() => {
                    mobileMenu.classList.remove('mobile-menu-enter-active');
                }, 300);
            } else {
                // Hide menu with animation - reverse of opening
                mobileMenu.classList.add('mobile-menu-exit-active');
                
                // Fade out menu items
                const menuItems = mobileMenu.querySelectorAll('a');
                menuItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.transition = 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                        item.style.opacity = '0';
                        item.style.transform = 'translateY(-5px)';
                    }, index * 20);
                });
                
                setTimeout(() => {
                    mobileMenu.classList.add('hidden');
                    mobileMenu.classList.remove('mobile-menu-exit-active');
                    mobileMenu.classList.add('mobile-menu-enter');
                    
                    // Reset nav height
                    nav.style.height = '';
                    
                    // Reset menu items
                    menuItems.forEach(item => {
                        item.style.opacity = '';
                        item.style.transform = '';
                        item.style.transition = '';
                    });
                }, 300);
            }
        });
        
        // Close mobile menu when clicking on a link
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                // Hide menu with animation - reverse of opening
                mobileMenu.classList.add('mobile-menu-exit-active');
                
                // Fade out menu items
                const menuItems = mobileMenu.querySelectorAll('a');
                menuItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.transition = 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                        item.style.opacity = '0';
                        item.style.transform = 'translateY(-5px)';
                    }, index * 20);
                });
                
                setTimeout(() => {
                    mobileMenu.classList.add('hidden');
                    mobileMenu.classList.remove('mobile-menu-exit-active');
                    mobileMenu.classList.add('mobile-menu-enter');
                    
                    // Reset nav height
                    nav.style.height = '';
                    
                    // Reset menu items
                    menuItems.forEach(item => {
                        item.style.opacity = '';
                        item.style.transform = '';
                        item.style.transition = '';
                    });
                }, 300);
            });
        });
    }
} 