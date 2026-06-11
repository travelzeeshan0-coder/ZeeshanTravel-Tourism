/* global lucide */
// Common Component Loader
async function loadComponents() {
    const navPlaceholder = document.getElementById('navbar-placeholder');
    const footerPlaceholder = document.getElementById('footer-placeholder');

    if (navPlaceholder) {
        const res = await fetch('navbar-shared.html');
        navPlaceholder.innerHTML = await res.text();
        updateContent(currentLang); // ইনজেক্ট করার সাথে সাথে ট্রান্সলেশন অ্যাপ্লাই করুন
        
        // Mobile Menu Toggle Logic
        const menuToggle = document.getElementById('menu-toggle');
        const navLinks = document.getElementById('nav-links');
        if (menuToggle && navLinks) {
            menuToggle.addEventListener('click', () => {
                const isActive = navLinks.classList.toggle('active');
                // Toggle icon between menu and x
                menuToggle.innerHTML = isActive ? 
                    '<i data-lucide="x"></i>' : 
                    '<i data-lucide="menu"></i>';
                lucide.createIcons();
                
                if (isActive) {
                    document.body.style.overflow = 'hidden';
                } else {
                    document.body.style.overflow = 'auto';
                }
            });

            // Close menu when any link is clicked (Fix for mobile)
            const navItems = navLinks.querySelectorAll('a');
            navItems.forEach(item => {
                item.addEventListener('click', () => {
                    navLinks.classList.remove('active');
                    document.body.style.overflow = 'auto';
                    menuToggle.innerHTML = '<i data-lucide="menu"></i>';
                    if (window.lucide) {
                        lucide.createIcons();
                    }
                });
            });
        }
        lucide.createIcons(); // Re-initialize icons
    }
    if (footerPlaceholder) {
        const res = await fetch('footer-shared.html');
        footerPlaceholder.innerHTML = await res.text();
    }
}

// Navbar scroll effect
function handleNavbarScroll() {
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (navbar && window.scrollY > 50) {
            navbar.classList.add('scrolled');
            navbar.style.padding = '5px 0';
        } else if (navbar) {
            navbar.classList.remove('scrolled');
            navbar.style.padding = '0';
        }
    });
}

// Handle URL parameters for pre-filling the contact form
window.addEventListener('load', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const type = urlParams.get('type'); // For visaType dropdown
    const country = urlParams.get('country'); // For country input
    const visaSelect = document.getElementById('visaType');
    const countryInput = document.getElementById('country');
    
    if (visaSelect && type) {
        if (type === 'work') visaSelect.value = 'Work Permit';
        else if (type === 'tourist') visaSelect.value = 'Tourist';
        else if (type === 'insurance') visaSelect.value = 'Insurance';
        else if (type === 'General Inquiry') visaSelect.value = 'Other'; // For 'Other' destinations
    }
    if (countryInput && country) {
        countryInput.value = country;
    }
});

console.log("Zeeshan Travel & Tourism site loaded!");
// Initialize all features after components are loaded
document.addEventListener('DOMContentLoaded', async () => {
    await loadComponents();
    initAppFeatures();
});

// Success Stories Data (50 Items)
const clientStories = [
    { name: "Md. Rashed Ahmed, Khulna", country: "Germany", type: "Work Permit", text: "জার্মানিতে দক্ষ টেকনিশিয়ান হিসেবে ভিসা পেয়েছি।" },
    { name: "Sheikh Ariful Islam, Jessore", country: "Spain", type: "Work Permit", text: "স্পেনের ভিসার জন্য তাদের ডকুমেণ্টেশন ছিল নিখুঁত।" },
    { name: "Syed Murtaza Ali, Dhaka", country: "Italy", type: "Work Permit", text: "ইতালিতে ড্রাইভিং জবে যেতে জিশান ট্রাভেল অনেক হেল্প করেছে।" },
    { name: "Shahjalal", country: "Australia", type: "Work Permit", text: "অস্ট্রেলিয়ার মাইগ্রেশন প্রসেস ছিল একদম ট্রান্সপারেন্ট।" },
    { name: "Omar Faruq", country: "Denmark", type: "Work Permit", text: "ডেনমার্কে ডেলিভারি সার্ভিসে আমার ভিসা সফল।" },
    { name: "Abdur Rahim", country: "Serbia", type: "Work Permit", text: "সার্বিয়ার কনস্ট্রাকশন সেক্টরে অনেক কাজের সুযোগ।" },
    { name: "Nurul Islam", country: "Belarus", type: "Work Permit", text: "বেলারুশে কাজের ভিসার জন্য জিশান ট্রাভেলই সেরা।" },
    { name: "Hafizur Rahman", country: "New Zealand", type: "Work Permit", text: "নিউজিল্যান্ডে ডেইরি ফার্ম জবে আমি সফলভাবে গিয়েছি।" },
    { name: "Shaon Ahmed", country: "Germany", type: "Work Permit", text: "জার্মানিতে কাজের সুযোগ পাওয়া এখন অনেক সহজ।" },
    { name: "Tanmoy Islam", country: "Spain", type: "Work Permit", text: "স্পেনে সিজনাল ভিসায় গিয়ে এখন আমি স্থায়ী।" },
    { name: "Bijoy Ahmed Khan, Chittagong", country: "Italy", type: "Work Permit", text: "ইতালির রেস্টুরেন্ট ভিসায় জিশান ট্রাভেল খুলনায় নাম্বার ওয়ান।" },
    { name: "Anwar Hossain", country: "Australia", type: "Work Permit", text: "অস্ট্রেলিয়ায় একাউন্ট্যান্ট হিসেবে আমার ভিসা সাকসেসফুল।" },
    { name: "Masum Ahmed", country: "Denmark", type: "Work Permit", text: "ডেনমার্কের আবহাওয়া এবং ইনকাম দুটোই ভালো।" },
    { name: "Sifat Ahmed", country: "Serbia", type: "Work Permit", text: "সার্বিয়ায় দক্ষ কর্মী হিসেবে আমার ভিসা সফল হয়েছে।" },
    { name: "Limon Mia", country: "Belarus", type: "Work Permit", text: "বেলারুশে ফ্যাক্টরি হেল্পার হিসেবে ভিসা পেয়েছি।" },
    { name: "Emon Hossain", country: "New Zealand", type: "Work Permit", text: "নিউজিল্যান্ডে কাজের সন্ধানে জিশান ট্রাভেলের বিকল্প নেই।" },
    { name: "Rayhan Ahmed", country: "Germany", type: "Work Permit", text: "জার্মানিতে লজিস্টিক সেক্টরে কাজ করা অনেক সম্মানের।" },
    { name: "Shuvo Ahmed", country: "Spain", type: "Work Permit", text: "স্পেনে গ্রিন হাউস জবে আমার ভিসা সফল হয়েছে।" },
    { name: "Ayan Ali", country: "Italy", type: "Work Permit", text: "ইতালিতে ফ্যামিলি নিয়ে থিতু হতে তারা অনেক সাহায্য করেছে।" },
    { name: "Tushar Ahmed", country: "Australia", type: "Work Permit", text: "অস্ট্রেলিয়ার ভিসার সব নিয়ম তারা ভালো করে বুঝিয়ে দিয়েছে।" },
    { name: "Sagor Hossain", country: "Denmark", type: "Work Permit", text: "ডেনমার্কে ওয়ারহাউজ জবে ভিসা পেয়ে আমি অনেক খুশি।" },
    { name: "Bappy Ahmed", country: "Serbia", type: "Work Permit", text: "সার্বিয়ার ভিসায় কোনো হিডেন কস্ট ছিল না।" },
    { name: "Fahim Ahmed", country: "Belarus", type: "Work Permit", text: "বেলারুশে টেকনিক্যাল ভিসায় আমার যাত্রা সফল।" },
    { name: "Galib Hossain", country: "New Zealand", type: "Work Permit", text: "নিউজিল্যান্ডে বাগান পরিচর্যার জবে ভিসা সফল হয়েছে।" },
    { name: "Hridoy Ahmed", country: "Germany", type: "Work Permit", text: "জার্মানিতে উচ্চ বেতনে কাজ করার সুযোগ পেলাম।" },
    { name: "Joy Ahmed", country: "Spain", type: "Work Permit", text: "স্পেনে থাকার এবং কাজের পারমিট পেতে অনেক হেল্প হয়েছে।" },
    { name: "Kushal Islam", country: "Italy", type: "Work Permit", text: "ইতালির ভিসা প্রসেসিং জিশান ট্রাভেল অনেক প্রফেশনাল।" },
    { name: "Labid Ahmed", country: "Australia", type: "Work Permit", text: "অস্ট্রেলিয়ায় কাজের পাশাপাশি পড়াশোনাও করছি।" },
    { name: "Munna Mia", country: "Denmark", type: "Work Permit", text: "ডেনমার্কের ভিসার জন্য জিশান ট্রাভেলের গাইডলাইন ফলো করুন।" },
    { name: "Nayeem Ahmed", country: "Serbia", type: "Work Permit", text: "সার্বিয়ায় মেকানিক হিসেবে আমার ভিসা সফল হয়েছে।" },
    { name: "Opu Hossain", country: "Belarus", type: "Work Permit", text: "বেলারুশে ফ্যাক্টরি জবে যেতে পেরে আমি কৃতজ্ঞ।" },
    { name: "Polash Ahmed", country: "New Zealand", type: "Work Permit", text: "নিউজিল্যান্ডে পশুপালন জবে আমার ভিসা সাকসেসফুল।" },
    { name: "Quadir Ali", country: "Germany", type: "Work Permit", text: "জার্মানিতে সফটওয়্যার ইঞ্জিনিয়ার হিসেবে আমার ভিসা হয়েছে।" },
    { name: "Rony Mia", country: "Spain", type: "Work Permit", text: "স্পেনে কন্সট্রাকশন জবে আমার ভিসা হয়েছে মাত্র ৩ মাসে।" },
    { name: "Sojib Ahmed", country: "Italy", type: "Work Permit", text: "ইতালিতে ক্লিনিং জবে আমার ভিসা সফল হয়েছে।" },
    { name: "Tanim Ahmed", country: "Australia", type: "Work Permit", text: "অস্ট্রেলিয়ার স্কিল এসেসমেন্টে তারা অনেক হেল্প করেছে।" },
    { name: "Uzzal Hossain", country: "Denmark", type: "Work Permit", text: "ডেনমার্কে কাজের পরিবেশ খুব শান্ত এবং ভালো।" },
    { name: "Vaskar Das", country: "Serbia", type: "Work Permit", text: "সার্বিয়ার ভিসায় কোনো ঝামেলা ছাড়াই কাজ সম্পন্ন হয়েছে।" },
    { name: "Wadud Ali", country: "Belarus", type: "Work Permit", text: "বেলারুশে সিজনাল জবে আমার ভিসা সফল হয়েছে।" },
    { name: "Xahid Khan", country: "New Zealand", type: "Work Permit", text: "নিউজিল্যান্ডের নাগরিকত্ব পাওয়ার পথে আমি এক ধাপ এগিয়ে।" },
    { name: "Yasin Mia", country: "Germany", type: "Work Permit", text: "জার্মানিতে ইলেকট্রিক্যাল ইঞ্জিনিয়ার হিসেবে সফল।" },
    { name: "Zaman Hossain", country: "Spain", type: "Work Permit", text: "স্পেনের ভিসার জন্য জিশান ট্রাভেলের কোনো বিকল্প নেই।" },
    { name: "Kazi Amanullah Kabir, Sylhet", country: "Italy", type: "Work Permit", text: "ইতালিতে কুরিয়ার সার্ভিসে আমার ভিসা সফল হয়েছে।" },
    { name: "Bikash Ray", country: "Australia", type: "Work Permit", text: "অস্ট্রেলিয়ায় গ্রাফিক ডিজাইনার হিসেবে আমার ভিসা হয়েছে।" },
    { name: "Chandan Roy", country: "Denmark", type: "Work Permit", text: "ডেনমার্কে আইটি প্রফেশনাল হিসেবে কাজ করছি।" },
    { name: "Dilder Hossain", country: "Serbia", type: "Work Permit", text: "সার্বিয়ায় রোড কন্সট্রাকশনে আমার ভিসা সফল হয়েছে।" },
    { name: "Ehsan Ahmed", country: "Belarus", type: "Work Permit", text: "বেলারুশে লোডার জবে আমি সফলভাবে গিয়েছি।" },
    { name: "Faruk Hossain", country: "New Zealand", type: "Work Permit", text: "নিউজিল্যান্ডে ফিশিং সেক্টরে কাজের সুযোগ পেলাম।" },
    { name: "Gias Uddin", country: "Germany", type: "Work Permit", text: "জার্মানিতে হোটেল জবে আমার ভিসা প্রসেস সম্পন্ন হয়েছে।" },
    { name: "Helal Ahmed", country: "Spain", type: "Work Permit", text: "স্পেনে কিচেন হেল্পার হিসেবে আমার ভিসা হয়েছে।" },
    { name: "Imrul Kayes", country: "Italy", type: "Work Permit", text: "ইতালিতে ট্যুরিস্ট থেকে ওয়ার্ক পারমিট পেতে সাহায্য করেছে।" },
    { name: "Jasim Uddin", country: "Australia", type: "Work Permit", text: "অস্ট্রেলিয়ার ট্যুরিস্ট ভিসায় জিশান ট্রাভেল অনেক ফাস্ট।" },
    { name: "Kuddus Mia", country: "Denmark", type: "Work Permit", text: "ডেনমার্কে এগ্রিকালচারাল হেল্পার হিসেবে আমার ভিসা সফল।" },
    { name: "Latif Ahmed", country: "Serbia", type: "Work Permit", text: "সার্বিয়ায় প্যাকেজিং জবে আমার ভিসা সফল হয়েছে।" },
    { name: "Mustaq Ahmed", country: "Belarus", type: "Work Permit", text: "বেলারুশে কন্সট্রাকশন কাজে আমি সফল হয়েছি।" },
    { name: "Niaz Hossain", country: "New Zealand", type: "Work Permit", text: "নিউজিল্যান্ডের ডেইরি ফার্ম জবে আমার ভিসা সাকসেসফুল।" },
    { name: "Obaidul Islam", country: "Germany", type: "Work Permit", text: "জার্মানিতে মেকানিক হিসেবে আমার ভিসা হয়েছে।" },
    { name: "Pritom Das", country: "Spain", type: "Work Permit", text: "স্পেনে ড্রাইভিং জবে জিশান ট্রাভেল অনেক হেল্প করেছে।" },
    { name: "Qayyum Ahmed", country: "Italy", type: "Work Permit", text: "ইতালির ভিসায় কোনো বাড়তি চার্জ ছিল না।" },
    { name: "Ruhul Amin", country: "Australia", type: "Work Permit", text: "অস্ট্রেলিয়ায় একাউন্টিং জবে আমার ভিসা সফল।" },
    { name: "Provas Shil", country: "Denmark", type: "Work Permit", text: "ডেনমার্কের ভিসার জন্য খুলনা থেকে জিশান ট্রাভেলই সেরা।" },
    { name: "Tipu Ahmed", country: "Serbia", type: "Work Permit", text: "সার্বিয়ার ভিসায় তাদের সার্ভিস অনেক প্রফেশনাল।" },
    { name: "Ujjal Mia", country: "Belarus", type: "Work Permit", text: "বেলারুশে ফ্যাক্টরি জবে যেতে পেরে আমি আনন্দিত।" },
    { name: "Saiful Islam", country: "New Zealand", type: "Work Permit", text: "নিউজিল্যান্ডের গ্রিন লিস্ট জবে আমার ভিসা সফল।" },
    { name: "Sheikh Abdul Rahim", country: "Germany", type: "Work Permit", text: "জার্মানিতে দক্ষ কারিগর হিসেবে ভিসা পেয়েছি।" },
    { name: "Xavier Ahmed", country: "Spain", type: "Work Permit", text: "স্পেনের ভিসার ডকুমেণ্টেশন ছিল একদম নিখুঁত।" },
    { name: "Yusuf Ali", country: "Italy", type: "Work Permit", text: "ইতালিতে গার্মেন্টস জবে আমার ভিসা সফল হয়েছে।" },
    { name: "Zubair Ahmed", country: "Australia", type: "Work Permit", text: "অস্ট্রেলিয়ার ভিসা পেতে জিশান ট্রাভেলের বিকল্প নেই।" },
    { name: "Ariful Islam Shoib", country: "Denmark", type: "Work Permit", text: "ডেনমার্কে রেস্টুরেন্ট হেল্পার হিসেবে ভিসা হয়েছে।" },
    { name: "Badrul Islam", country: "Serbia", type: "Work Permit", text: "সার্বিয়ায় ফ্যাক্টরি জবে আমার ভিসা সাকসেস।" },
    { name: "Azad Rana", country: "Belarus", type: "Work Permit", text: "বেলারুশে কাজের সুযোগ পাওয়ার জন্য ধন্যবাদ।" },
    { name: "Daud Hossain", country: "New Zealand", type: "Work Permit", text: "নিউজিল্যান্ডের ভিসার সব প্রসেস ছিল স্বচ্ছ।" },
    { name: "Elias Ahmed", country: "Germany", type: "Work Permit", text: "জার্মানিতে ড্রিলিং জবে আমার ভিসা সফল হয়েছে।" },
    { name: "Faiz Ahmed", country: "Spain", type: "Work Permit", text: "স্পেনে বাগান কাজে আমার ভিসা হয়েছে।" },
    { name: "Ganesh Das", country: "Italy", type: "Work Permit", text: "ইতালিতে পিৎজা মেকার হিসেবে আমার ভিসা সফল।" },
    { name: "Habibur Rahim", country: "Australia", type: "Work Permit", text: "অস্ট্রেলিয়ায় সিভিল ইঞ্জিনিয়ার হিসেবে এখন আমি সফল।" },
    { name: "Iqbal Hossain", country: "Denmark", type: "Work Permit", text: "ডেনমার্কের ভিসায় জিশান ট্রাভেল অনেক ফাস্ট।" },
    { name: "Jahir Ahmed", country: "Serbia", type: "Work Permit", text: "সার্বিয়ায় কন্সট্রাকশন জবে কোনো সমস্যা হয়নি।" },
    { name: "Kalam Mia", country: "Belarus", type: "Work Permit", text: "বেলারুশে গার্মেন্টস জবে আমি সফল হয়েছি।" },
    { name: "Lutfur Chowdhury", country: "New Zealand", type: "Work Permit", text: "নিউজিল্যান্ডে পশুপালন জবে আমার ভিসা সফল।" },
    { name: "Morshed Alom Bepari", country: "Germany", type: "Work Permit", text: "জার্মানিতে মেকানিক্যাল হেল্পার হিসেবে ভিসা পেয়েছি।" },
];

function initAppFeatures() {
    handleNavbarScroll();
    
    // Scroll Reveal Logic
    const observerOptions = { threshold: 0.15 };
    const observer = new IntersectionObserver((entries) => {
        let delay = 0;
        const visibleEntries = entries.filter(e => e.isIntersecting);
        
        if (visibleEntries.length > 0) {
            visibleEntries.forEach((entry) => {
                // If elements appear together, stagger them
                if (entry.target.parentElement.classList.contains('grid')) {
                    setTimeout(() => {
                        entry.target.classList.add('active');
                    }, delay);
                    delay += 150; // 150ms gap between each card
                } else {
                    entry.target.classList.add('active');
                }
            });
        }
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // View All Stories Modal Logic
    const viewAllBtn = document.getElementById('viewAllStoriesBtn');
    const storiesModal = document.getElementById('allStoriesModal');
    const closeStoriesBtn = document.getElementById('closeStoriesModal');
    const storiesGrid = document.getElementById('storiesGrid');

    if (viewAllBtn && storiesModal && storiesGrid) {
        viewAllBtn.addEventListener('click', () => {
        // Populate grid if empty (Lazy Load)
        if (storiesGrid.children.length === 0) {
            clientStories.forEach(story => {
                const card = document.createElement('div');
                card.className = "bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 group";
                card.innerHTML = `
                    <div class="flex gap-1 mb-4 text-amber-500">
                        <i data-lucide="star" class="w-3 h-3 fill-current"></i>
                        <i data-lucide="star" class="w-3 h-3 fill-current"></i>
                        <i data-lucide="star" class="w-3 h-3 fill-current"></i>
                        <i data-lucide="star" class="w-3 h-3 fill-current"></i>
                        <i data-lucide="star" class="w-3 h-3 fill-current"></i>
                    </div>
                    <p class="text-slate-600 mb-6 italic text-sm leading-relaxed">"${story.text}"</p>
                    <div class="border-t pt-4 border-slate-50">
                        <h5 class="font-bold text-slate-900 group-hover:text-blue-700 transition-colors">${story.name}</h5>
                        <p class="text-[10px] text-blue-700 font-bold uppercase tracking-widest mt-1 bg-blue-50 inline-block px-2 py-0.5 rounded">${story.country} - ${story.type}</p>
                    </div>
                `;
                storiesGrid.appendChild(card);
            });
            if (window.lucide) lucide.createIcons(); // Re-initialize icons for new cards
        }
        storiesModal.classList.remove('hidden');
        storiesModal.classList.add('flex');
        document.body.style.overflow = 'hidden'; // Stop background scroll
    });

    const closeStoriesModal = () => {
        storiesModal.classList.add('hidden');
        storiesModal.classList.remove('flex');
        document.body.style.overflow = 'auto'; // Restore scroll
    };

    if (closeStoriesBtn) closeStoriesBtn.addEventListener('click', closeStoriesModal);
    storiesModal.addEventListener('click', (e) => { if (e.target === storiesModal) closeStoriesModal(); });
}

    // Testimonial Slider Logic
    const slides = document.querySelectorAll('.testimonial-slide');
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    let currentSlide = 0;

    function showSlide(n) {
        if (!slides || slides.length === 0) return;
        slides[currentSlide].classList.remove('active');
        currentSlide = (n + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
    }

    if (nextBtn && slides.length > 0) {
        nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
    }
    if (prevBtn && slides.length > 0) {
        prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
    }

    if (slides.length > 0) {
        setInterval(() => { showSlide(currentSlide + 1); }, 5000);
    }

    // Destination 3D Slider Logic
    const destCards = document.querySelectorAll('.dest-card-3d');
    let destIndex = 0;

    function updateDestSlider() {
        if (!destCards || destCards.length === 0) return;
        destCards.forEach(card => card.classList.remove('active', 'prev', 'next'));
        const prevIdx = (destIndex - 1 + destCards.length) % destCards.length;
        const nextIdx = (destIndex + 1) % destCards.length;
        destCards[destIndex].classList.add('active');
        destCards[prevIdx].classList.add('prev');
        destCards[nextIdx].classList.add('next');
    }

    if (destCards.length > 0) {
        destCards.forEach(card => {
            card.addEventListener('click', () => {
                if (card.classList.contains('next')) destIndex = (destIndex + 1) % destCards.length;
                if (card.classList.contains('prev')) destIndex = (destIndex - 1 + destCards.length) % destCards.length;
                updateDestSlider();
            });
        });
        setInterval(() => { destIndex = (destIndex + 1) % destCards.length; updateDestSlider(); }, 4000);
    }

    // Lightbox Logic
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const galleryImages = document.querySelectorAll('.gallery-item img');
    const closeLightbox = document.querySelector('.close-lightbox');

    if (galleryImages) {
        galleryImages.forEach(img => {
            img.addEventListener('click', () => {
                if (lightbox && lightboxImg) {
                    lightbox.style.display = 'block';
                    lightboxImg.src = img.src;
                }
            });
        });
    }

    if (closeLightbox) {
        closeLightbox.addEventListener('click', () => { lightbox.style.display = 'none'; });
    }

    if (lightbox) {
        lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.style.display = 'none'; });
    }

    // Setup Email Floating Button Logic
    setupEmailInquiry();

    // Contact Form Logic (re-using existing)
    if (typeof setupContactForm === 'function') {
        setupContactForm();
    }
}

function setupEmailInquiry() {
    const emailBtn = document.getElementById('emailFloatBtn');
    const emailModal = document.getElementById('emailInquiryModal');
    const closeBtn = document.getElementById('closeEmailModal');
    const inquiryForm = document.getElementById('emailInquiryForm');

    if (emailBtn && emailModal) {
        emailBtn.addEventListener('click', () => {
            emailModal.classList.remove('hidden');
            emailModal.classList.add('flex');
            document.body.style.overflow = 'hidden';
        });
    }

    const closeEmailModal = () => {
        emailModal.classList.add('hidden');
        emailModal.classList.remove('flex');
        document.body.style.overflow = 'auto';
    };

    if (closeBtn) closeBtn.addEventListener('click', closeEmailModal);
    if (emailModal) {
        emailModal.addEventListener('click', (e) => { if (e.target === emailModal) closeEmailModal(); });
    }

    if (inquiryForm) {
        inquiryForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const name = document.getElementById('inquiryName').value;
            const email = document.getElementById('inquiryEmail').value;
            const phone = document.getElementById('inquiryPhone').value;
            const message = document.getElementById('inquiryMessage').value;

            const submitBtn = document.getElementById('emailSubmitBtn');
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = "Sending...";
            }

            try {
                // লোকাল সার্ভার চেক করার উন্নত লজিক
                const hostname = window.location.hostname;
                const isLocal = hostname === 'localhost' || hostname === '127.0.0.1' || hostname.startsWith('192.168.') || hostname === "";
                
                const backendBaseUrl = isLocal 
                    ? (hostname ? `http://${hostname}:3000` : `http://localhost:3000`)
                    : 'https://zeeshan-travel-tourism.onrender.com'; // আপনার নতুন রেন্ডার ইউআরএলটি এখানে লিখুন
                
                const apiUrl = `${backendBaseUrl}/api/contact`;
                const response = await fetch(apiUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, email, phone, message })
                });

                const result = await response.json();

                if (result.success) {
                    alert("ধন্যবাদ! আপনার ইমেইলটি সফলভাবে পাঠানো হয়েছে।");
                    inquiryForm.reset();
                    closeEmailModal();
                } else {
                    throw new Error(result.error);
                }
            } catch (err) {
                alert("দুঃখিত, সার্ভার কানেক্ট করা যাচ্ছে না। দয়া করে নিশ্চিত করুন আপনার Node.js সার্ভার চালু আছে।");
                console.error("Fetch error:", err);
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = `<i data-lucide="send" class="w-4 h-4"></i> Send Message`;
                    lucide.createIcons();
                }
            }
        });
    }
}

const translations = {
    'en': {
        'home': 'Home',
        'about': 'About',
        'services': 'Services',
        'countries': 'Countries',
        'jobs': 'Jobs',
        'destinations': 'Destinations',
        'contact': 'Contact',
        'book_now': 'Book Now',
        'hero_title': 'Zeeshan Travel & Tourism',
        'hero_subtitle': 'Your Trusted Global Travel Partner. We are the best in providing accurate advice and efficient visa processing services.',
        'our_services': 'Our Services',
        'free_consultation': 'Free Consultation',
        'about_title_h4': 'Pioneering Professional Consultancy',
        'about_title_h2': 'Zeeshan Travel: A Decade of Fulfilling Dreams',
        'about_text_part1': 'Zeeshan Travel & Tourism is not just an organization; it is a firm commitment to smooth the path of foreign travel for thousands of dreamers. Our humble endeavor, started from Khulna, has now grown into a mighty tree.',
        'about_text_part2': 'Our main goal was to provide accurate, transparent, and international standard visa consultancy services within the reach of common people. For over a decade, we have been working with utmost honesty and dedication. We are proud that, with our proper guidance, thousands of people are now proudly working and permanently residing in various developed countries in Europe, Oceania, and around the world. We consider every client\'s dream our own, and this commitment has made us a unique and leading institution in this industry.',
        'certified_experts': 'Certified Experts',
        'legal_process': '100% Legal Process',
        'read_full_story': 'Read Our Full Story',
        'services_title_h2': 'Our Premium Services',
        'services_subtitle': 'We provide complete travel and immigration solutions.',
        'work_permit_visa': 'Work Permit Visa',
        'work_permit_desc': 'We ensure proper job contracts and legal file processing for both Schengen and Non-Schengen countries in Europe.',
        'full_documentation': 'Full Documentation Support',
        'legal_file_processing': 'Legal File Processing',
        'learn_more': 'Learn More',
        'tourist_visa': 'Tourist Visa',
        'tourist_visa_desc': 'Fast and reliable visa processing for travel to any country in the world, including Schengen and Non-Schengen countries in Europe.',
        'fast_processing': 'Fast Processing',
        'personalized_itinerary': 'Personalized Itinerary',
        'why_choose_us_h2': 'Why are we different?',
        'transparent_process_title': 'Transparent and 100% Legal Process',
        'transparent_process_desc': 'We maintain transparency in every application and do not resort to fraudulent documents.',
        'expert_consultants_title': 'Expert Immigration Consultants',
        'expert_consultants_desc': 'We have a team with deep knowledge of European immigration policies.',
        'fast_processing_time_title': 'Fast Processing Time',
        'fast_processing_time_desc': 'We ensure timely submission of files, avoiding unnecessary delays.',
        'post_visa_support_title': 'Post-Visa Support',
        'post_visa_support_desc': 'Our support continues even after you receive your visa and reach your destination country.',
        'visas_success': 'Visas Success',
        'success_rate': 'Success Rate',
        'years_experience': 'Years Experience',
        'happy_clients': 'Happy Clients',
        'destinations_title_h2': 'Top Destinations',
        'destinations_subtitle': 'Our top countries for visa processing.',
        'how_it_works_h2': 'How It Works',
        'how_it_works_subtitle': 'Start your visa processing easily in just 3 steps.',
        'consultation_title': 'Consultation',
        'consultation_desc': 'Get expert advice directly from our office.',
        'documentation_title': 'Documentation',
        'documentation_desc': 'Collection and submission of all your necessary documents.',
        'visa_approval_title': 'Visa Approval',
        'visa_approval_desc': 'Congratulations! Collect your desired visa and start your world tour.',
        'client_stories_h2': 'Client Success Stories',
        'client_stories_subtitle': 'Stories of our successful clients.',
        '100_stories': '100+ Success Stories',
        'contact_info_h2': 'Contact Info',
        'address': '6th Floor, R. Amin Trade Center, 17 KDA Avenue, Tetultola More, Khulna',
        'phone': 'Phone',
        'email': 'Email',
        'follow_us': 'Follow Us',
        'send_message_h2': 'Send us a Message',
        'full_name': 'Full Name',
        'email_address_optional': 'Email Address (Optional)',
        'phone_number': 'Phone Number',
        'interested_country': 'Interested Country',
        'select_visa_type': 'Select Visa Type',
        'work_permit': 'Work Permit',
        'tourist_visa_option': 'Tourist Visa',
        'other': 'Other',
        'passport_copy_optional': 'Passport Copy (Optional)',
        'your_message': 'Your Message',
        'send_inquiry_whatsapp': 'Send Inquiry on WhatsApp',
        'find_our_office_h2': 'Find Our Office',
        'find_our_office_subtitle': 'Visit us at our Khulna office for a professional consultation.',
        'footer_desc': 'Professional visa consultancy and travel service provider. We have been serving with trust since 2014.',
        'quick_links': 'Quick Links',
        'home_footer': 'Home',
        'about_footer': 'About Us',
        'destinations_footer': 'Destinations',
        'contact_footer': 'Contact',
        'our_services_footer': 'Our Services',
        'european_work_permits': 'European Work Permits',
        'tourist_visa_processing': 'Tourist Visa Processing',
        'schengen_consultation': 'Schengen Consultation',
        'travel_insurance': 'Travel Insurance',
        'contact_info_footer': 'Contact Info',
        'privacy_policy': 'Privacy Policy',
        'terms_of_service': 'Terms of Service',
        'all_rights_reserved': 'All rights reserved.',
        'success_modal_title': 'Success!',
        'success_modal_message': 'Thank you! Your inquiry has been processed. If WhatsApp didn\'t open automatically, please use the button below.',
        'open_whatsapp': 'Open WhatsApp',
        'close_done': 'Close & Done',
        'send_an_email': 'Send an Email',
        'email_inquiry_subtitle': 'Contact our expert team via email.',
        'your_name': 'Your Name',
        'mobile_number': 'Mobile Number',
        'send_message': 'Send Message',
        'success_gallery': 'Success Gallery',
        'success_gallery_subtitle': 'Celebrating our successful global family across 8+ countries.',
        'category': 'Category',
        'learn_more_button': 'Learn More',
        'and_more': 'And Many More...',
        'contact_for_other_destinations': 'We process visas for many other countries around the world. Contact us directly for details.',
        'contact_us': 'Contact Us',
        'office_address': 'Office Address:',
        'mobile_number_footer': 'Mobile Number:',
        'email_footer': 'Email:',
        'privacy_policy_footer': 'Privacy Policy',
        'terms_of_service_footer': 'Terms of Service',
        'all_rights_reserved_footer': 'All rights reserved.',
        'our_story': 'Our Story',
        'trust_transparency_commitment': 'Trust, Transparency, and Commitment to your global journey.',
        'about_text_part1_about': 'Zeeshan Travel & Tourism is not just an organization; it is a firm commitment to smooth the path of foreign travel for thousands of dreamers. Our humble endeavor, started from Khulna, has now grown into a mighty tree. Our main goal was to provide accurate, transparent, and international standard visa consultancy services within the reach of common people.',
        'about_text_part2_about': 'For over a decade, we have been working with utmost honesty and dedication. We are proud that, with our proper guidance, thousands of people are now proudly working and permanently residing in various developed countries in Europe, Oceania, and around the world. We consider every client\'s dream our own, and this commitment has made us a unique and leading institution in this industry.',
        'quote': '"Your trust is our capital, and your success is our fulfillment."',
        'our_mission': 'Our Mission',
        'mission_desc': 'Our goal is to create global employment and educational opportunities for the common people of Bangladesh, where there is no room for deception.',
        'our_vision': 'Our Vision',
        'vision_desc': 'To establish ourselves as a trusted and leading travel consultancy firm across Bangladesh, starting from Khulna.',
        'our_values': 'Our Core Values',
        'transparency': 'Transparency',
        'transparency_desc': 'We are transparent with our clients in everything from costs to processes.',
        'integrity': 'Integrity',
        'integrity_desc': 'We only accept files that have a high probability of success.',
        'commitment': 'Commitment',
        'commitment_desc': 'Every client\'s dream is like a personal commitment to us.',
        'success_path_title': 'We are with you on your path to success',
        'success_path_desc': 'Our experienced team will provide you with the right guidance at every step. We don\'t just process files; we help you find the right direction for your career. Zeeshan Travel will always be your trusted partner.',
        'certified_visa_experts': 'Certified Visa Experts',
        'legal_secure_process': '100% Legal & Secure Process',
        'personalized_career_guidance': 'Personalized Career Guidance',
        'visas_processed': 'Visas Processed',
        'success_rate_about': 'Success Rate',
        'years_experience_about': 'Years Experience',
        'happy_clients_about_page': 'Happy Clients',
        'get_in_touch': 'Get in Touch',
        'contact_subtitle': 'Our experts are ready to guide your global career journey.',
        'office_information': 'Office Information',
        'select_visa_type_contact': 'Select Visa Type',
        'travel_insurance_contact': 'Travel Insurance',
        'message_contact': 'Message',
        'explore_opportunities': 'Explore work and study opportunities across the globe.',
        'portugal': 'Portugal',
        'portugal_desc': 'Portugal is one of the most reliable destinations for work visas. We are with you with proper documentation and legal assistance.',
        'serbia': 'Serbia',
        'serbia_desc': 'Serbia offers huge job opportunities for skilled and unskilled workers in construction and various industries.',
        'denmark': 'Denmark',
        'denmark_desc': 'Specialized advice is provided for visit and work visas in Denmark.',
        'greece': 'Greece',
        'greece_desc': 'Skilled manpower is processed for seasonal and agricultural work permits in Greece.',
        'australia': 'Australia',
        'australia_desc': 'We provide proper guidelines and processing assistance for building your career as a skilled worker in Australia.',
        'italy': 'Italy',
        'italy_desc': 'We provide reliable processing services for seasonal and non-seasonal work visas in Italy.',
        'france': 'France',
        'france_desc': 'Expert advice and file processing for job opportunities and residency permits in France.',
        'spain': 'Spain',
        'spain_desc': 'Legal assistance and processing for work visas in agriculture and other sectors in Spain.',
        'new_zealand': 'New Zealand',
        'new_zealand_desc': 'We provide advice on job opportunities in various technical and general trades in New Zealand.',
        'belarus': 'Belarus',
        'belarus_desc': 'Get our expert service for visa processing for factory and technical jobs in Belarus.',
        'germany': 'Germany',
        'germany_desc': 'We provide full support for opportunity cards and work visas in Germany.',
        'and_more_destinations': 'And More...',
        'contact_for_other_destinations': 'We process visas for many other countries around the world. Contact us directly for details.',
        'contact_us': 'Contact Us',
        'office_address': 'Office Address:',
        'mobile_number_footer': 'Mobile Number:',
        'email_footer': 'Email:',
        'privacy_policy_footer': 'Privacy Policy',
        'terms_of_service_footer': 'Terms of Service',
        'all_rights_reserved_footer': 'All rights reserved.',
    },
    'bn': {
        'home': 'হোম',
        'about': 'আমাদের সম্পর্কে',
        'services': 'পরিষেবা',
        'countries': 'দেশসমূহ',
        'jobs': 'কাজের সুযোগ',
        'destinations': 'গন্তব্য',
        'contact': 'যোগাযোগ',
        'book_now': 'এখনই বুক করুন',
        'hero_title': 'জিশান ট্রাভেল এন্ড ট্যুরিজম',
        'hero_subtitle': 'আপনার বিশ্বযাত্রার বিশ্বস্ত সঙ্গী। সঠিক পরামর্শ এবং দক্ষ ভিসা প্রসেসিং সেবায় আমরাই সেরা।',
        'our_services': 'আমাদের পরিষেবা',
        'free_consultation': 'ফ্রি কনসালটেশন',
        'about_title_h4': 'পেশাদার পরামর্শে অগ্রণী',
        'about_title_h2': 'জিশান ট্রাভেল: স্বপ্ন পূরণের এক দশক',
        'about_text_part1': 'জিশান ট্রাভেল এন্ড ট্যুরিজম শুধুমাত্র একটি প্রতিষ্ঠান নয়, এটি হাজারো স্বপ্নবাজ মানুষের বিদেশ গমনের পথকে মসৃণ করার এক দৃঢ় অঙ্গীকার। খুলনার মাটি থেকে শুরু হওয়া আমাদের এই ক্ষুদ্র প্রয়াস আজ একটি মহীরুহে পরিণত হয়েছে।',
        'about_text_part2': 'আমাদের মূল লক্ষ্য ছিল সাধারণ মানুষের নাগালের মধ্যে সঠিক, স্বচ্ছ এবং আন্তর্জাতিক মানের ভিসা কনসালটেন্সি সেবা পৌঁছে দেওয়া। দীর্ঘ এক দশকেরও বেশি সময় ধরে আমরা অত্যন্ত সততা এবং নিষ্ঠার সাথে কাজ করে আসছি। আমরা গর্বিত যে, আমাদের সঠিক দিকনির্দেশনায় আজ হাজার হাজার মানুষ ইউরোপ, ওশেনিয়া এবং বিশ্বের বিভিন্ন উন্নত দেশে সগৌরবে কর্মরত এবং স্থায়ীভাবে বসবাস করছেন। প্রতিটি ক্লায়েন্টের স্বপ্নকে আমরা আমাদের নিজের স্বপ্ন মনে করি, আর এই দায়বদ্ধতাই আমাদের এই শিল্পে এক অনন্য এবং অগ্রগামী প্রতিষ্ঠানে পরিণত করেছে।',
        'certified_experts': 'সার্টিফাইড এক্সপার্ট',
        'legal_process': '১০০% আইনী প্রক্রিয়া',
        'read_full_story': 'সম্পূর্ণ গল্প পড়ুন',
        'services_title_h2': 'আমাদের প্রিমিয়াম পরিষেবা',
        'services_subtitle': 'আমরা প্রোভাইড করি কমপ্লিট ট্রাভেল এবং ইমিগ্রেশন সলিউশন।',
        'work_permit_visa': 'ওয়ার্ক পারমিট ভিসা',
        'work_permit_desc': 'আমরা ইউরোপের শেঞ্জেন (Schengen) এবং নন-শেঞ্জেন (Non-Schengen) উভয় দেশের জন্য সঠিক জব কন্ট্রাক্ট এবং লিগ্যাল ফাইল প্রসেসিং নিশ্চিত করি।',
        'full_documentation': 'সম্পূর্ণ ডকুমেন্টেশন সাপোর্ট',
        'legal_file_processing': 'আইনী ফাইল প্রসেসিং',
        'learn_more': 'আরও জানুন',
        'tourist_visa': 'ট্যুরিস্ট ভিসা',
        'tourist_visa_desc': 'ইউরোপের শেঞ্জেন এবং নন-শেঞ্জেন দেশসহ বিশ্বের যেকোনো দেশে ভ্রমণের জন্য দ্রুত এবং নির্ভরযোগ্য সার্ভিস।',
        'fast_processing': 'দ্রুত প্রসেসিং',
        'personalized_itinerary': 'ব্যক্তিগত ভ্রমণ পরিকল্পনা',
        'why_choose_us_h2': 'আমরা কেন আলাদা?',
        'transparent_process_title': 'সচ্ছল এবং শতভাগ আইনী প্রক্রিয়া',
        'transparent_process_desc': 'আমরা প্রতিটি অ্যাপ্লিকেশনে স্বচ্ছতা বজায় রাখি এবং জাল কাগজপত্রের আশ্রয় নিই না।',
        'expert_consultants_title': 'এক্সপার্ট ইমিগ্রেশন কনসালট্যান্টস',
        'expert_consultants_desc': 'আমাদের রয়েছে ইউরোপীয় ইমিগ্রেশন পলিসি সম্পর্কে গভীর জ্ঞানসম্পন্ন টিম।',
        'fast_processing_time_title': 'দ্রুত প্রসেসিং সময়',
        'fast_processing_time_desc': 'অপ্রয়োজনীয় বিলম্ব এড়িয়ে আমরা দ্রুততম সময়ে ফাইল জমা দেওয়া নিশ্চিত করি।',
        'post_visa_support_title': 'ভিসা পরবর্তী সাপোর্ট',
        'post_visa_support_desc': 'ভিসা পাওয়ার পর গন্তব্য দেশে গিয়েও আমাদের সহযোগিতা অব্যাহত থাকে।',
        'visas_success': 'ভিসা সফল',
        'success_rate': 'সফলতার হার',
        'years_experience': 'বছরের অভিজ্ঞতা',
        'happy_clients': 'সন্তুষ্ট ক্লায়েন্ট',
        'destinations_title_h2': 'শীর্ষ গন্তব্য',
        'destinations_subtitle': 'আমাদের ভিসা প্রসেসিং এর শীর্ষ দেশসমূহ।',
        'how_it_works_h2': 'কিভাবে কাজ করে',
        'how_it_works_subtitle': 'খুব সহজে আপনার ভিসা প্রসেসিং শুরু করুন মাত্র ৩টি ধাপে।',
        'consultation_title': 'পরামর্শ',
        'consultation_desc': 'সরাসরি আমাদের অফিসে এসে বিশেষজ্ঞ পরামর্শ নিন।',
        'documentation_title': 'ডকুমেন্টেশন',
        'documentation_desc': 'আপনার প্রয়োজনীয় সব কাগজপত্র সংগ্রহ এবং সাবমিশন।',
        'visa_approval_title': 'ভিসা অনুমোদন',
        'visa_approval_desc': 'অভিনন্দন! আপনার কাঙ্ক্ষিত ভিসা সংগ্রহ এবং বিশ্বভ্রমণ শুরু।',
        'client_stories_h2': 'ক্লায়েন্ট সফলতার গল্প',
        'client_stories_subtitle': 'আমাদের সফল ক্লায়েন্টদের কথা।',
        '100_stories': '১০০+ সফলতার গল্প',
        'contact_info_h2': 'যোগাযোগের তথ্য',
        'address': '৬ষ্ঠ তলা, আর. আমিন ট্রেড সেন্টার, ১৭ কেডিএ এভিনিউ, তেঁতুলতলা মোড়, খুলনা',
        'phone': 'ফোন',
        'email': 'ইমেইল',
        'follow_us': 'আমাদের অনুসরণ করুন',
        'send_message_h2': 'আমাদের মেসেজ পাঠান',
        'full_name': 'পুরো নাম',
        'email_address_optional': 'ইমেইল ঠিকানা (ঐচ্ছিক)',
        'phone_number': 'মোবাইল নাম্বার',
        'interested_country': 'আগ্রহী দেশ',
        'select_visa_type': 'ভিসার ধরন নির্বাচন করুন',
        'work_permit': 'ওয়ার্ক পারমিট',
        'tourist_visa_option': 'ট্যুরিস্ট ভিসা',
        'other': 'অন্যান্য',
        'passport_copy_optional': 'পাসপোর্ট কপি (ঐচ্ছিক)',
        'your_message': 'আপনার মেসেজ লিখুন',
        'send_inquiry_whatsapp': 'হোয়াটসঅ্যাপে জিজ্ঞাসা পাঠান',
        'find_our_office_h2': 'আমাদের অফিস খুঁজুন',
        'find_our_office_subtitle': 'পেশাদার পরামর্শের জন্য আমাদের খুলনা অফিসে আসুন।',
        'footer_desc': 'পেশাদার ভিসা কনসালটেন্সি এবং ট্রাভেল সার্ভিস প্রদানকারী প্রতিষ্ঠান। ২০১৪ সাল থেকে আমরা বিশ্বস্ততার সাথে সেবা দিয়ে আসছি।',
        'quick_links': 'দ্রুত লিঙ্ক',
        'home_footer': 'হোম',
        'about_footer': 'আমাদের সম্পর্কে',
        'destinations_footer': 'গন্তব্য',
        'contact_footer': 'যোগাযোগ',
        'our_services_footer': 'আমাদের পরিষেবা',
        'european_work_permits': 'ইউরোপীয় ওয়ার্ক পারমিট',
        'tourist_visa_processing': 'ট্যুরিস্ট ভিসা প্রসেসিং',
        'schengen_consultation': 'শেঞ্জেন কনসালটেশন',
        'travel_insurance': 'ভ্রমণ বীমা',
        'contact_info_footer': 'যোগাযোগের তথ্য',
        'privacy_policy': 'গোপনীয়তা নীতি',
        'terms_of_service': 'পরিষেবার শর্তাবলী',
        'all_rights_reserved': 'সর্বস্বত্ব সংরক্ষিত।',
        'success_modal_title': 'সফল!',
        'success_modal_message': 'ধন্যবাদ! আপনার ইমেইলটি সফলভাবে পাঠানো হয়েছে। যদি হোয়াটসঅ্যাপ অটোমেটিক ওপেন না হয়, তাহলে নিচের বাটনে ক্লিক করুন।',
        'open_whatsapp': 'হোয়াটসঅ্যাপ খুলুন',
        'close_done': 'বন্ধ করুন ও সম্পন্ন',
        'send_an_email': 'একটি ইমেইল পাঠান',
        'email_inquiry_subtitle': 'আমাদের বিশেষজ্ঞ টিমের সাথে ইমেইলের মাধ্যমে যোগাযোগ করুন।',
        'your_name': 'আপনার নাম',
        'mobile_number': 'মোবাইল নম্বর',
        'send_message': 'মেসেজ পাঠান',
        'success_gallery': 'সফলতার গ্যালারি',
        'success_gallery_subtitle': '৮+ দেশে আমাদের সফল বৈশ্বিক পরিবারের উদযাপন।',
        'category': 'ক্যাটাগরি',
        'learn_more_button': 'আরও জানুন',
        'and_more': 'এবং আরও অনেক...',
        'contact_for_other_destinations': 'আমরা বিশ্বের আরও অনেক দেশে ভিসা প্রসেসিং করি। বিস্তারিত জানতে সরাসরি আমাদের সাথে যোগাযোগ করুন।',
        'contact_us': 'যোগাযোগ করুন',
        'office_address': 'অফিসের ঠিকানা:',
        'mobile_number_footer': 'মোবাইল নম্বর:',
        'email_footer': 'ইমেইল:',
        'privacy_policy_footer': 'গোপনীয়তা নীতি',
        'terms_of_service_footer': 'পরিষেবার শর্তাবলী',
        'all_rights_reserved_footer': 'সর্বস্বত্ব সংরক্ষিত।',
        'our_story': 'আমাদের গল্প',
        'trust_transparency_commitment': 'আপনার বিশ্বস্ততা, স্বচ্ছতা এবং বৈশ্বিক যাত্রার প্রতি প্রতিশ্রুতি।',
        'about_text_part1_about': 'জিশান ট্রাভেল এন্ড ট্যুরিজম শুধুমাত্র একটি প্রতিষ্ঠান নয়, এটি হাজারো স্বপ্নবাজ মানুষের বিদেশ গমনের পথকে মসৃণ করার এক দৃঢ় অঙ্গীকার। খুলনার মাটি থেকে শুরু হওয়া আমাদের এই ক্ষুদ্র প্রয়াস আজ একটি মহীরুহে পরিণত হয়েছে। আমাদের মূল লক্ষ্য ছিল সাধারণ মানুষের নাগালের মধ্যে সঠিক, স্বচ্ছ এবং আন্তর্জাতিক মানের ভিসা কনসালটেন্সি সেবা পৌঁছে দেওয়া।',
        'about_text_part2_about': 'দীর্ঘ এক দশকেরও বেশি সময় ধরে আমরা অত্যন্ত সততা এবং নিষ্ঠার সাথে কাজ করে আসছি। আমরা গর্বিত যে, আমাদের সঠিক দিকনির্দেশনায় আজ হাজার হাজার মানুষ ইউরোপ, ওশেনিয়া এবং বিশ্বের বিভিন্ন উন্নত দেশে সগৌরবে কর্মরত এবং স্থায়ীভাবে বসবাস করছেন। প্রতিটি ক্লায়েন্টের স্বপ্নকে আমরা আমাদের নিজের স্বপ্ন মনে করি, আর এই দায়বদ্ধতাই আমাদের এই শিল্পে এক অনন্য এবং অগ্রগামী প্রতিষ্ঠানে পরিণত করেছে।',
        'quote': '"আপনার বিশ্বস্ততা আমাদের মূলধন, আর আপনার সাফল্যই আমাদের সার্থকতা।"',
        'our_mission': 'আমাদের লক্ষ্য',
        'mission_desc': 'আমাদের লক্ষ্য হলো বাংলাদেশের সাধারণ মানুষদের জন্য বিশ্বব্যাপী কর্মসংস্থান এবং শিক্ষার সুযোগ তৈরি করা, যেখানে কোনো প্রতারণার স্থান নেই।',
        'our_vision': 'আমাদের ভিশন',
        'vision_desc': 'খুলনা ছাড়িয়ে পুরো বাংলাদেশে একটি বিশ্বস্ত এবং প্রধান ট্রাভেল কনসালটেন্সি ফার্ম হিসেবে নিজেদের প্রতিষ্ঠিত করা।',
        'our_values': 'আমাদের মূল আদর্শ',
        'transparency': 'স্বচ্ছতা',
        'transparency_desc': 'খরচ থেকে শুরু করে প্রসেস—সবকিছুতেই আমরা আমাদের ক্লায়েন্টদের সাথে স্বচ্ছ থাকি।',
        'integrity': 'সততা',
        'integrity_desc': 'আমরা শুধুমাত্র সেই ফাইলগুলো গ্রহণ করি যেগুলোর সফলতার সম্ভাবনা অনেক বেশি।',
        'commitment': 'প্রতিশ্রুতি',
        'commitment_desc': 'আমাদের প্রতিটি ক্লায়েন্টের স্বপ্ন আমাদের কাছে ব্যক্তিগত প্রতিশ্রুতির মতো।',
        'success_path_title': 'আপনার সাফল্যের পথযাত্রায় আমরা আপনার সাথে আছি',
        'success_path_desc': 'আমাদের অভিজ্ঞ টিম প্রতিটি ধাপে আপনাকে সঠিক গাইডলাইন প্রদান করবে। আমরা শুধু ফাইল প্রসেস করি না, আমরা আপনার ক্যারিয়ারের সঠিক দিশা খুঁজে পেতে সাহায্য করি। জিশান ট্রাভেল সবসময় আপনার বিশ্বস্ত অংশীদার হিসেবে পাশে থাকবে।',
        'certified_visa_experts': 'সার্টিফাইড ভিসা এক্সপার্টস',
        'legal_secure_process': '১০০% আইনী ও সুরক্ষিত প্রক্রিয়া',
        'personalized_career_guidance': 'ব্যক্তিগত ক্যারিয়ার গাইডেন্স',
        'visas_processed': 'ভিসা প্রসেসড',
        'success_rate_about': 'সফলতার হার',
        'years_experience_about': 'বছরের অভিজ্ঞতা',
        'happy_clients_about_page': 'সন্তুষ্ট ক্লায়েন্ট',
        'get_in_touch': 'যোগাযোগ করুন',
        'contact_subtitle': 'আমাদের বিশেষজ্ঞরা আপনার বৈশ্বিক কর্মজীবনের যাত্রায় আপনাকে গাইড করতে প্রস্তুত।',
        'office_information': 'অফিসের তথ্য',
        'select_visa_type_contact': 'ভিসার ধরন নির্বাচন করুন',
        'travel_insurance_contact': 'ভ্রমণ বীমা',
        'message_contact': 'মেসেজ',
        'explore_opportunities': 'বিশ্বজুড়ে কাজ এবং অধ্যয়নের সুযোগগুলি অন্বেষণ করুন।',
        'portugal': 'পর্তুগাল',
        'portugal_desc': 'পর্তুগালে কাজের ভিসার জন্য অন্যতম নির্ভরযোগ্য গন্তব্য। সঠিক ডকুমেণ্টেশন এবং আইনী সহায়তায় আমরা আপনার সাথে আছি।',
        'serbia': 'সার্বিয়া',
        'serbia_desc': 'সার্বিয়ায় কনস্ট্রাকশন এবং বিভিন্ন ইন্ডাস্ট্রিতে দক্ষ ও অদক্ষ কর্মীদের কাজের বিশাল সুযোগ রয়েছে।',
        'denmark': 'ডেনমার্ক',
        'denmark_desc': 'ডেনমার্কে ভিজিট এবং ওয়ার্ক ভিসার জন্য বিশেষ পরামর্শ প্রদান করা হয়।',
        'greece': 'গ্রীস',
        'greece_desc': 'গ্রীসে সিজনাল এবং এগ্রিকালচারাল ওয়ার্ক পারমিটের জন্য দক্ষ জনবল প্রসেসিং করা হয়।',
        'australia': 'অস্ট্রেলিয়া',
        'australia_desc': 'অস্ট্রেলিয়ায় দক্ষ জনশক্তি হিসেবে আপনার ক্যারিয়ার গড়ার জন্য আমরা দিচ্ছি সঠিক গাইডলাইন এবং প্রসেসিং সহায়তা।',
        'italy': 'ইতালি',
        'italy_desc': 'ইতালিতে সিজনাল এবং নন-সিজনাল কাজের ভিসার জন্য আমরা নির্ভরযোগ্য প্রসেসিং সেবা প্রদান করি।',
        'france': 'ফ্রান্স',
        'france_desc': 'ফ্রান্সে কাজের সুযোগ এবং রেসিডেন্সি পারমিটের জন্য বিশেষজ্ঞ পরামর্শ এবং ফাইল প্রসেসিং।',
        'spain': 'স্পেন',
        'spain_desc': 'স্পেনে কৃষি এবং অন্যান্য সেক্টরে কাজের ভিসার জন্য আইনী সহায়তা এবং প্রসেসিং।',
        'new_zealand': 'নিউজিল্যান্ড',
        'new_zealand_desc': 'নিউজিল্যান্ডে বিভিন্ন টেকনিক্যাল এবং জেনারেল ট্রেডে কাজের সুযোগের পরামর্শ প্রদান করি।',
        'belarus': 'বেলারুশ',
        'belarus_desc': 'বেলারুশে ফ্যাক্টরি এবং টেকনিক্যাল কাজে ভিসা প্রসেসিংয়ের জন্য আমাদের বিশেষজ্ঞ সেবা নিন।',
        'germany': 'জার্মানি',
        'germany_desc': 'জার্মানিতে অপরচুনিটি কার্ড এবং কাজের ভিসার জন্য আমরা পূর্ণাঙ্গ সহযোগিতা প্রদান করি।',
        'and_more_destinations': 'এবং আরও অনেক...',
        'contact_for_other_destinations': 'আমরা বিশ্বের আরও অনেক দেশে ভিসা প্রসেসিং করি। বিস্তারিত জানতে সরাসরি আমাদের সাথে যোগাযোগ করুন।',
        'contact_us': 'যোগাযোগ করুন',
        'office_address': 'অফিসের ঠিকানা:',
        'mobile_number_footer': 'মোবাইল নম্বর:',
        'email_footer': 'ইমেইল:',
        'privacy_policy_footer': 'গোপনীয়তা নীতি',
        'terms_of_service_footer': 'পরিষেবার শর্তাবলী',
        'all_rights_reserved_footer': 'সর্বস্বত্ব সংরক্ষিত।',
    }
};

let currentLang = localStorage.getItem('lang') || 'bn'; // Default to Bengali

function updateContent(lang) {
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            element.innerHTML = translations[lang][key];
        }
    });

    // Helper to safely set attributes
    const safeSetAttr = (id, attr, valKey) => {
        const el = document.getElementById(id);
        if (el && translations[lang][valKey]) el.setAttribute(attr, translations[lang][valKey]);
    };

    // Update form placeholders safely
    safeSetAttr('name', 'placeholder', 'full_name');
    safeSetAttr('email', 'placeholder', 'email_address_optional');
    safeSetAttr('phone', 'placeholder', 'phone_number');
    safeSetAttr('country', 'placeholder', 'interested_country');
    safeSetAttr('message', 'placeholder', 'your_message');
    safeSetAttr('inquiryName', 'placeholder', 'your_name');
    safeSetAttr('inquiryEmail', 'placeholder', 'email');
    safeSetAttr('inquiryPhone', 'placeholder', 'mobile_number');
    safeSetAttr('inquiryMessage', 'placeholder', 'your_message');

    // Update dropdown options safely
    const visaType = document.getElementById('visaType');
    if (visaType) {
        const opts = [
            { val: "", key: 'select_visa_type' },
            { val: "Work Permit", key: 'work_permit' },
            { val: "Tourist", key: 'tourist_visa_option' },
            { val: "Other", key: 'other' }
        ];
        opts.forEach(o => {
            const el = visaType.querySelector(`option[value="${o.val}"]`);
            if (el) el.innerHTML = translations[lang][o.key];
        });
    }

    // Update submit button text safely (Prevents SyntaxError)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        const btn = contactForm.querySelector('button[type="submit"]');
        if (btn) btn.innerHTML = translations[lang]['send_inquiry_whatsapp'];
    }

    const passportInput = document.getElementById('passport');
    if (passportInput && passportInput.previousElementSibling) {
        passportInput.previousElementSibling.innerHTML = translations[lang]['passport_copy_optional'];
    }

    const emailSubmitBtn = document.getElementById('emailSubmitBtn');
    if (emailSubmitBtn) emailSubmitBtn.innerHTML = `<i data-lucide="send" class="w-4 h-4"></i> ${translations[lang]['send_message']}`;
    lucide.createIcons(); // Re-initialize icons after text change
}

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);
    updateContent(lang);
    updateLanguageSwitcherButtons(lang);
}

function updateLanguageSwitcherButtons(lang) {
    const langEnBtn = document.getElementById('lang-en');
    const langBnBtn = document.getElementById('lang-bn');
    if (langEnBtn) {
        langEnBtn.classList.toggle('active', lang === 'en');
        langEnBtn.classList.toggle('text-blue-700', lang === 'en');
        langEnBtn.classList.toggle('bg-blue-100', lang === 'en');
        langEnBtn.classList.toggle('text-slate-500', lang !== 'en');
        langEnBtn.classList.toggle('bg-transparent', lang !== 'en');
    }
    if (langBnBtn) {
        langBnBtn.classList.toggle('active', lang === 'bn');
        langBnBtn.classList.toggle('text-blue-700', lang === 'bn');
        langBnBtn.classList.toggle('bg-blue-100', lang === 'bn');
        langBnBtn.classList.toggle('text-slate-500', lang !== 'bn');
        langBnBtn.classList.toggle('bg-transparent', lang !== 'bn');
    }
}

// Call updateContent on initial load
window.addEventListener('load', () => {
    updateContent(currentLang);
    updateLanguageSwitcherButtons(currentLang);
});

// Contact Form Submission Logic
const contactForm = document.getElementById('contactForm');
const successModal = document.getElementById('successModal');
const closeModalBtn = document.getElementById('closeModal');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        if (submitBtn) submitBtn.classList.add('loading');

        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const phoneInput = document.getElementById('phone');
        const countryInput = document.getElementById('country');
        const visaTypeInput = document.getElementById('visaType');
        const messageInput = document.getElementById('message');
        const passportInput = document.getElementById('passport');

        // ফিল্ডগুলো যাচাই করা (Safely check if elements exist)
        /** @type {HTMLInputElement[]} */
        const inputs = [nameInput, phoneInput, visaTypeInput, messageInput].filter((i) => i !== null);
        let isValid = true;

        inputs.forEach(input => {
            input.classList.remove('error-input');
            if (!input.value.trim()) {
                input.classList.add('error-input');
                isValid = false;
            }
        });

        // Regex Validations
        if (isValid && phoneInput) {
            const phoneRegex = /^(?:\+88|88)?(01[3-9]\d{8})$/;
            if (!phoneRegex.test(phoneInput.value)) {
                phoneInput.classList.add('error-input');
                alert("অনুগ্রহ করে একটি সঠিক মোবাইল নাম্বার প্রদান করুন (যেমন: 017XXXXXXXX)");
                isValid = false;
            }
        }

        if (isValid && emailInput && emailInput.value.trim()) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value)) {
                emailInput.classList.add('error-input');
                alert("অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা প্রদান করুন।");
                isValid = false;
            }
        }

        // ফাইল সাইজ যাচাই (২ মেগাবাইট লিমিট)
        if (isValid && passportInput && passportInput.files.length > 0) {
            const maxSize = 2 * 1024 * 1024; // 2MB in bytes
            if (passportInput.files[0].size > maxSize) {
                passportInput.classList.add('error-input');
                alert("পাসপোর্ট কপির সাইজ ২ মেগাবাইটের বেশি হতে পারবে না। অনুগ্রহ করে ফাইলটির সাইজ কমিয়ে পুনরায় চেষ্টা করুন।");
                isValid = false;
            }
        }

        // ফাইল ফরম্যাট যাচাই (শুধুমাত্র JPG এবং PDF)
        if (isValid && passportInput && passportInput.files.length > 0) {
            const allowedExtensions = ['jpg', 'jpeg', 'pdf'];
            const fileExtension = passportInput.files[0].name.split('.').pop().toLowerCase();
            if (!allowedExtensions.includes(fileExtension)) {
                passportInput.classList.add('error-input');
                alert("শুধুমাত্র JPG এবং PDF ফরম্যাটের ফাইল আপলোড করা যাবে।");
                isValid = false;
            }
        }

        if (!isValid) {
            if (submitBtn) submitBtn.classList.remove('loading');
            return;
        }

        const formData = {
            name: nameInput?.value || "N/A",
            email: emailInput?.value || "N/A",
            phone: phoneInput?.value || "N/A",
            service: countryInput?.value || "General Inquiry",
            visaType: visaTypeInput?.value || "N/A",
            hasFile: passportInput?.files.length > 0 ? "Yes (Attached in conversation)" : "No",
            message: messageInput?.value || "No message provided"
        };

        const whatsappNumber = "8801908019964";
        const messageText = `*New Inquiry from Zeeshan Travel Website*\n\n` +
                            `*Name:* ${formData.name}\n` +
                            `*Email:* ${formData.email}\n` +
                            `*Phone:* ${formData.phone}\n` +
                            `*Country:* ${formData.service}\n` +
                            `*Visa Type:* ${formData.visaType}\n` +
                            `*Message:* ${formData.message}`;

        const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(messageText)}`;

        // হোয়াটসঅ্যাপ অটোমেটিক ওপেন করার চেষ্টা করা
        const waWindow = window.open(waUrl, '_blank');
        if (!waWindow) {
            alert("আপনার ব্রাউজার অটোমেটিক হোয়াটসঅ্যাপ ওপেন করতে বাধা দিচ্ছে। সাকসেস মেসেজে থাকা বাটনে ক্লিক করুন।");
        }

        // মডালের ম্যানুয়াল লিঙ্কে ইউআরএল সেট করা
        const manualWaLink = document.getElementById('manualWaLink');
        if (manualWaLink) {
            manualWaLink.href = waUrl;
        }

        if (successModal) successModal.style.display = 'flex';
        if (submitBtn) submitBtn.classList.remove('loading');
        contactForm.reset();
    });
}

// রিকোয়ার্ড ফিল্ডে টাইপ করলে এরর হাইলাইট সরিয়ে দেওয়া
document.querySelectorAll('#contactForm input, #contactForm textarea').forEach(input => {
    input.addEventListener('input', () => {
        input.classList.remove('error-input');
    });
});

if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => {
        if (successModal) successModal.style.display = 'none';
        // মডাল বন্ধ হওয়ার ৩ সেকেন্ড পর হোম পেজে রিডাইরেক্ট হবে
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 3000);
    });
}