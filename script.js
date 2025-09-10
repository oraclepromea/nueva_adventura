// Mobile Navigation Toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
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

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            tour: formData.get('tour'),
            message: formData.get('message')
        };
        
        // Create WhatsApp message
        const whatsappMessage = createWhatsAppMessage(data);
        
        // Open WhatsApp with the message
        const whatsappURL = `https://wa.me/59173897365?text=${encodeURIComponent(whatsappMessage)}`;
        window.open(whatsappURL, '_blank');
        
        // Show success message
        showNotification('Message sent! We\'re redirecting you to WhatsApp to complete the sending.', 'success');
        
        // Reset form
        this.reset();
    });
}

// Create WhatsApp message from form data
function createWhatsAppMessage(data) {
    let message = `Hello! I'm interested in information about Expediciones Nueva Aventura tours.\n\n`;
    message += `*My details:*\n`;
    message += `• Name: ${data.name}\n`;
    message += `• Email: ${data.email}\n`;
    if (data.phone) {
        message += `• Phone: ${data.phone}\n`;
    }
    if (data.tour) {
        message += `• Tour of interest: ${getTourName(data.tour)}\n`;
    }
    message += `\n*Message:*\n${data.message}`;
    
    return message;
}

// Get tour name from value
function getTourName(value) {
    const tours = {
        '1-day': '1 Day Tour - Salar de Uyuni',
        '3-days': '3 Days/2 Nights Tour - Uyuni + Lagoons',
        'private': 'Private Tour',
        'other': 'Other'
    };
    return tours[value] || value;
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : '#3498db'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 9999;
        max-width: 350px;
        font-size: 14px;
        transform: translateX(400px);
        transition: transform 0.3s ease;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 20px;
        cursor: pointer;
        margin-left: 10px;
        padding: 0;
    `;
    
    closeBtn.addEventListener('click', () => {
        removeNotification(notification);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        removeNotification(notification);
    }, 5000);
}

// Remove notification
function removeNotification(notification) {
    notification.style.transform = 'translateX(400px)';
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.tour-card, .gallery-item, .contact-item, .stat');
    animateElements.forEach(el => observer.observe(el));
});

// Gallery lightbox functionality
document.querySelectorAll('.gallery-item img').forEach(img => {
    img.addEventListener('click', function() {
        createLightbox(this.src, this.alt);
    });
});

// Create lightbox
function createLightbox(src, alt) {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <span class="lightbox-close">&times;</span>
            <img src="${src}" alt="${alt}">
        </div>
    `;
    
    // Add lightbox styles
    lightbox.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.9);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    const content = lightbox.querySelector('.lightbox-content');
    content.style.cssText = `
        position: relative;
        max-width: 90%;
        max-height: 90%;
    `;
    
    const img = lightbox.querySelector('img');
    img.style.cssText = `
        width: 100%;
        height: 100%;
        object-fit: contain;
        border-radius: 8px;
    `;
    
    const closeBtn = lightbox.querySelector('.lightbox-close');
    closeBtn.style.cssText = `
        position: absolute;
        top: -40px;
        right: 0;
        color: white;
        font-size: 30px;
        cursor: pointer;
        background: none;
        border: none;
        padding: 5px;
    `;
    
    // Add to page
    document.body.appendChild(lightbox);
    
    // Animate in
    setTimeout(() => {
        lightbox.style.opacity = '1';
    }, 10);
    
    // Close functionality
    closeBtn.addEventListener('click', () => closeLightbox(lightbox));
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox(lightbox);
        }
    });
    
    // ESC key to close
    const escHandler = (e) => {
        if (e.key === 'Escape') {
            closeLightbox(lightbox);
            document.removeEventListener('keydown', escHandler);
        }
    };
    document.addEventListener('keydown', escHandler);
}

// Close lightbox
function closeLightbox(lightbox) {
    lightbox.style.opacity = '0';
    setTimeout(() => {
        if (lightbox.parentNode) {
            lightbox.parentNode.removeChild(lightbox);
        }
    }, 300);
}

// Scroll to top functionality
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollTopBtn.className = 'scroll-top-btn';
scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 100px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: #3498db;
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    font-size: 18px;
    z-index: 999;
    opacity: 0;
    transform: scale(0);
    transition: all 0.3s ease;
    box-shadow: 0 2px 10px rgba(0,0,0,0.2);
`;

document.body.appendChild(scrollTopBtn);

// Show/hide scroll to top button
window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollTopBtn.style.opacity = '1';
        scrollTopBtn.style.transform = 'scale(1)';
    } else {
        scrollTopBtn.style.opacity = '0';
        scrollTopBtn.style.transform = 'scale(0)';
    }
});

// Scroll to top functionality
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Preload critical images
function preloadImages() {
    const imageUrls = [
        'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
        'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400'
    ];
    
    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    preloadImages();
    
    // Add loading class to body initially
    document.body.classList.add('loading');
    
    // Remove loading class after page loads
    window.addEventListener('load', () => {
        document.body.classList.remove('loading');
    });
});

// Tour Tabs Functionality
document.addEventListener('DOMContentLoaded', () => {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tour-tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            button.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
});

// Comprehensive WhatsApp Booking System - Fixed Version
document.addEventListener('DOMContentLoaded', () => {
    // Function to handle WhatsApp booking
    function handleBookingClick(e) {
        // Check if the clicked element or its text indicates it's a booking button
        const isBookingButton = e.target.classList.contains('tour-book-btn') ||
                               e.target.textContent.includes('Book') ||
                               e.target.textContent.includes('Quote') ||
                               e.target.textContent.includes('Get Quote');
        
        if (!isBookingButton) return;
        
        e.preventDefault();
        e.stopPropagation();
        
        let message = '';
        let tourTitle = '';
        
        // Check if it's from a detailed tour tab
        const tourDetails = e.target.closest('.tour-details');
        if (tourDetails) {
            tourTitle = tourDetails.querySelector('h3').textContent;
            
            message = `Hello! I'm interested in the ${tourTitle}.\n\n`;
            message += `Could you give me more information about:\n`;
            message += `• Available dates\n`;
            message += `• Detailed itinerary\n`;
            message += `• What's included in the tour\n`;
            message += `• Group size and requirements\n`;
            message += `• Pricing information\n`;
            message += `• Booking process\n\n`;
            message += `Thank you!`;
        }
        // Check if it's from a tour card
        else {
            const tourCard = e.target.closest('.tour-card');
            if (tourCard) {
                tourTitle = tourCard.querySelector('h3').textContent;
                
                if (e.target.textContent.includes('Quote') || tourTitle.includes('Private')) {
                    message = `Hello! I'm interested in getting a quote for ${tourTitle}.\n\n`;
                    message += `Could you please provide me with:\n`;
                    message += `• Pricing for my group size\n`;
                    message += `• Available dates\n`;
                    message += `• Customization options\n`;
                    message += `• What's included in the private tour\n`;
                    message += `• Booking requirements\n\n`;
                    message += `Thank you!`;
                } else {
                    message = `Hello! I'm interested in the ${tourTitle}.\n\n`;
                    message += `Could you give me more information about:\n`;
                    message += `• Available dates\n`;
                    message += `• Detailed itinerary\n`;
                    message += `• What's included in the tour\n`;
                    message += `• Pricing information\n`;
                    message += `• Cancellation policy\n\n`;
                    message += `Thank you!`;
                }
            }
            // General booking inquiry
            else {
                message = `Hello! I'm interested in learning more about your tours to the Salar de Uyuni.\n\n`;
                message += `Could you please provide me with information about:\n`;
                message += `• Available tour options\n`;
                message += `• Pricing and dates\n`;
                message += `• What's included in your tours\n`;
                message += `• Group sizes and requirements\n`;
                message += `• Booking process\n\n`;
                message += `Thank you!`;
            }
        }
        
        // Open WhatsApp with the message
        const whatsappURL = `https://wa.me/59173897365?text=${encodeURIComponent(message)}`;
        window.open(whatsappURL, '_blank');
        
        console.log('WhatsApp booking initiated for:', tourTitle || 'General inquiry');
    }
    
    // Add event listeners to all existing booking buttons
    document.querySelectorAll('.tour-book-btn').forEach(button => {
        button.addEventListener('click', handleBookingClick);
    });
    
    // Also use event delegation for dynamically added buttons
    document.addEventListener('click', handleBookingClick);
    
    // Special handling for hero section buttons
    const heroButtons = document.querySelectorAll('.hero-buttons .btn');
    heroButtons.forEach(button => {
        if (button.textContent.includes('Contact')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const message = `Hello! I'm interested in learning more about Expediciones Nueva Aventura tours.\n\nCould you please provide me with information about your available tours and pricing?\n\nThank you!`;
                const whatsappURL = `https://wa.me/59173897365?text=${encodeURIComponent(message)}`;
                window.open(whatsappURL, '_blank');
            });
        }
    });
});

// Loading Screen Management
document.addEventListener('DOMContentLoaded', () => {
    // Show loading screen
    const loadingScreen = document.querySelector('.loading-screen');
    if (loadingScreen) {
        // Hide loading screen after content loads
        window.addEventListener('load', () => {
            setTimeout(() => {
                loadingScreen.style.opacity = '0';
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                }, 500);
            }, 1000); // Minimum loading time for better UX
        });
    }
});

// FAQ Accordion Functionality
document.addEventListener('DOMContentLoaded', () => {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all FAQ items
            faqItems.forEach(faqItem => {
                faqItem.classList.remove('active');
            });
            
            // If item wasn't active, open it
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
});

// Enhanced Scroll Animations
const enhancedObserverOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
            // Add staggered animation for grids
            if (entry.target.parentElement.classList.contains('features-grid') ||
                entry.target.parentElement.classList.contains('testimonials-grid')) {
                const siblings = Array.from(entry.target.parentElement.children);
                const index = siblings.indexOf(entry.target);
                entry.target.style.animationDelay = `${index * 0.1}s`;
            }
        }
    });
}, enhancedObserverOptions);

// Observe elements for enhanced animations
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll(
        '.feature-card, .testimonial-card, .faq-item, .about-text, .about-image'
    );
    animateElements.forEach(el => scrollObserver.observe(el));
});

// Enhanced Header Scroll Effect with Professional Touch
let lastScrollY = window.scrollY;
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    const currentScrollY = window.scrollY;
    
    if (currentScrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.15)';
        
        // Hide header when scrolling down, show when scrolling up
        if (currentScrollY > lastScrollY && currentScrollY > 200) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        header.style.transform = 'translateY(0)';
    }
    
    lastScrollY = currentScrollY;
});

// Professional Image Lazy Loading
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
});

// Enhanced Tour Booking with Professional Messaging
function createProfessionalBookingMessage(tourTitle, isPrivate = false) {
    const currentDate = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    let message = `🌟 *Expediciones Nueva Aventura - Tour Inquiry*\n\n`;
    message += `📅 *Date of Inquiry:* ${currentDate}\n`;
    message += `🎯 *Tour of Interest:* ${tourTitle}\n\n`;
    
    if (isPrivate) {
        message += `I'm interested in a private tour experience. Could you please provide:\n\n`;
        message += `💰 *Pricing Information:*\n`;
        message += `• Cost for private group\n`;
        message += `• Customization options available\n`;
        message += `• Payment methods accepted\n\n`;
    } else {
        message += `I would like to learn more about this tour. Please provide:\n\n`;
        message += `📋 *Tour Details:*\n`;
        message += `• Available departure dates\n`;
        message += `• Group size and current availability\n`;
        message += `• Detailed itinerary\n\n`;
        message += `💰 *Pricing & Booking:*\n`;
        message += `• Cost per person\n`;
        message += `• What's included/excluded\n`;
        message += `• Booking requirements\n\n`;
    }
    
    message += `🛡️ *Additional Information:*\n`;
    message += `• Safety measures and certifications\n`;
    message += `• Cancellation policy\n`;
    message += `• Recommended items to bring\n\n`;
    message += `Thank you for your time! Looking forward to an amazing adventure! 🚙✨`;
    
    return message;
}

// Professional Notification System
function showProfessionalNotification(title, message, type = 'info', duration = 5000) {
    const notification = document.createElement('div');
    notification.className = `professional-notification notification-${type}`;
    
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };
    
    notification.innerHTML = `
        <div class="notification-header">
            <span class="notification-icon">${icons[type]}</span>
            <h4>${title}</h4>
            <button class="notification-close">×</button>
        </div>
        <p>${message}</p>
    `;
    
    // Professional styling
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        width: 350px;
        background: white;
        border-left: 4px solid ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
        border-radius: 8px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.15);
        z-index: 10000;
        transform: translateX(400px);
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        font-family: 'Poppins', sans-serif;
    `;
    
    // Style notification content
    const header = notification.querySelector('.notification-header');
    header.style.cssText = `
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 15px 15px 10px;
        border-bottom: 1px solid #eee;
    `;
    
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        margin-left: auto;
        background: none;
        border: none;
        font-size: 20px;
        cursor: pointer;
        color: #666;
        padding: 0;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    const messageP = notification.querySelector('p');
    messageP.style.cssText = `
        padding: 10px 15px 15px;
        margin: 0;
        color: #555;
        line-height: 1.5;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close functionality
    closeBtn.addEventListener('click', () => {
        closeNotification(notification);
    });
    
    // Auto close
    setTimeout(() => {
        closeNotification(notification);
    }, duration);
}

function closeNotification(notification) {
    notification.style.transform = 'translateX(400px)';
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

// Enhanced Performance Monitoring
document.addEventListener('DOMContentLoaded', () => {
    // Monitor page load performance
    window.addEventListener('load', () => {
        const loadTime = performance.now();
        if (loadTime > 3000) {
            console.warn('Page load time is slow:', loadTime, 'ms');
        }
        
        // Log successful load
        console.log('Website loaded successfully in', Math.round(loadTime), 'ms');
    });
    
    // Monitor scroll performance
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            // Scroll performance optimizations can be added here
        }, 16); // ~60fps
    });
});

// Professional Error Handling
window.addEventListener('error', (e) => {
    console.error('Website Error:', e.message, 'at', e.filename, ':', e.lineno);
    
    // Don't show error notifications to users in production
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        showProfessionalNotification(
            'Development Error',
            'Check console for details',
            'error'
        );
    }
});

// Enhanced Analytics Tracking (placeholder for future implementation)
function trackUserInteraction(action, category, label) {
    // This would integrate with Google Analytics or similar
    console.log('User Interaction:', {
        action,
        category,
        label,
        timestamp: new Date().toISOString()
    });
}

// Track booking attempts
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('tour-book-btn') || 
        e.target.textContent.includes('Book') ||
        e.target.textContent.includes('Quote')) {
        trackUserInteraction('book_tour', 'engagement', 'tour_booking_attempt');
    }
});