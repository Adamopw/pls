/* ============================================
   Loving Homes - فندق الكلاب الفاخر
   ملف الجافاسكريبت الرئيسي
   ============================================ */

// --- الانتظار حتى تحميل الصفحة ---
document.addEventListener('DOMContentLoaded', function() {
    
    // === قائمة الموبايل ===
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            mobileMenuBtn.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
        });
    }
    
    // === فلترة معرض الصور ===
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    if (filterBtns.length > 0 && galleryItems.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // إزالة الكلاس النشط من جميع الأزرار
                filterBtns.forEach(b => b.classList.remove('active'));
                // إضافة الكلاس النشط للزر المضغوط
                this.classList.add('active');
                
                const filter = this.textContent.trim();
                
                galleryItems.forEach(item => {
                    const category = item.getAttribute('data-category');
                    
                    if (filter === 'الكل' || 
                        (filter === '🛏 الغرف' && category === 'rooms') ||
                        (filter === '🎾 اللعب' && category === 'play') ||
                        (filter === '🛁 السبا' && category === 'spa')) {
                        item.classList.remove('hidden');
                        item.classList.add('fade-in');
                    } else {
                        item.classList.add('hidden');
                        item.classList.remove('fade-in');
                    }
                });
            });
        });
    }
    
    // === نموذج الحجز ===
    const bookingForm = document.querySelector('.booking-form form');
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // جمع البيانات
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // التحقق من الحقول المطلوبة
            const requiredFields = ['اسمك الكريم', 'رقم الجوال', 'البريد الإلكتروني', 'اسم كلبك'];
            let isValid = true;
            
            requiredFields.forEach(field => {
                const input = this.querySelector(`[name="${field}"]`);
                if (input && !input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#e74c3c';
                } else if (input) {
                    input.style.borderColor = '#e0e0e0';
                }
            });
            
            if (isValid) {
                // عرض رسالة نجاح
                showAlert('تم إرسال طلب الحجز بنجاح! سنتواصل معك قريباً.', 'success');
                
                // إعادة تعيين النموذج
                this.reset();
                
                // محاكاة إرسال البيانات (يمكن استبدالها بـ AJAX حقيقي)
                console.log('بيانات الحجز:', data);
            } else {
                showAlert('يرجى ملء جميع الحقول المطلوبة.', 'error');
            }
        });
    }
    
    // === تأثير التمرير السلس للروابط ---
    const smoothLinks = document.querySelectorAll('a[href^="#"]');
    
    smoothLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // === تأثير الظهور عند التمرير ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // تطبيق المراقب على العناصر
    const animateElements = document.querySelectorAll('.feature, .room-card, .service-item, .review-card');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
    
    // === زر العودة للأعلى ---
    createScrollToTopButton();
    
    // === عداد الإحصائيات ---
    animateStats();
    
});

// === دالة عرض التنبيهات ===
function showAlert(message, type) {
    // إزالة التنبيهات السابقة
    const existingAlerts = document.querySelectorAll('.alert');
    existingAlerts.forEach(alert => alert.remove());
    
    // إنشاء تنبيه جديد
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} show`;
    alertDiv.textContent = message;
    
    // إضافة التنبيه للصفحة
    const main = document.querySelector('main') || document.body;
    main.insertBefore(alertDiv, main.firstChild);
    
    // إخفاء التنبيه بعد 5 ثواني
    setTimeout(() => {
        alertDiv.classList.remove('show');
        setTimeout(() => alertDiv.remove(), 300);
    }, 5000);
}

// === إنشاء زر العودة للأعلى ===
function createScrollToTopButton() {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '↑';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 20px;
        background: #d4a574;
        color: white;
        border: none;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        font-size: 1.5rem;
        cursor: pointer;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        display: none;
        z-index: 999;
        transition: all 0.3s ease;
    `;
    
    scrollBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    document.body.appendChild(scrollBtn);
    
    // إظهار/إخفاء الزر عند التمرير
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollBtn.style.display = 'block';
        } else {
            scrollBtn.style.display = 'none';
        }
    });
}

// === تحريك عداد الإحصائيات ===
function animateStats() {
    const statItems = document.querySelectorAll('.stat-item');
    
    if (statItems.length === 0) return;
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const text = entry.target.textContent;
                const number = text.match(/\d+/);
                
                if (number) {
                    let count = 0;
                    const target = parseInt(number[0]);
                    const increment = target / 50;
                    
                    const timer = setInterval(() => {
                        count += increment;
                        if (count >= target) {
                            count = target;
                            clearInterval(timer);
                        }
                        entry.target.textContent = text.replace(/\d+/, Math.floor(count));
                    }, 30);
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statItems.forEach(item => observer.observe(item));
}

// === التحقق من صحة البريد الإلكتروني ===
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// === التحقق من صحة رقم الهاتف ===
function validatePhone(phone) {
    const re = /^[\+]?[(]?[0-9]{1,3}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,4}[-\s\.]?[0-9]{1,9}$/;
    return re.test(phone.replace(/\s/g, ''));
}

// === حفظ بيانات النموذج في localStorage ===
function saveFormData(formId) {
    const form = document.getElementById(formId);
    if (!form) return;
    
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    localStorage.setItem('bookingData', JSON.stringify(data));
}

// === استعادة بيانات النموذج من localStorage ===
function restoreFormData(formId) {
    const form = document.getElementById(formId);
    if (!form) return;
    
    const savedData = localStorage.getItem('bookingData');
    if (savedData) {
        const data = JSON.parse(savedData);
        
        for (const [key, value] of Object.entries(data)) {
            const input = form.querySelector(`[name="${key}"]`);
            if (input) {
                input.value = value;
            }
        }
    }
}

// === إضافة تأثيرات إضافية للعناصر ---
function addHoverEffects() {
    const cards = document.querySelectorAll('.room-card, .service-item, .feature');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// تشغيل التأثيرات الإضافية
addHoverEffects();

// === رسالة ترحيب في الكونسول ---
console.log('%c🐾 Loving Homes - فندق الكلاب الفاخر', 'color: #d4a574; font-size: 20px; font-weight: bold;');
console.log('%cمرحباً بك في موقعنا! نحن هنا لخدمة كلبك الحبيب بأفضل طريقة.', 'color: #666; font-size: 14px;');