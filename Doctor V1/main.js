AOS.init({
    duration: 1000,
    once: true,
});

document.querySelector(".menu-btn").onclick = function() {
    document.querySelector("nav ul").classList.toggle("active");
}

const counters = document.querySelectorAll('.number');
const speed = 200;

function startCounter(counter) {
    const target = +counter.getAttribute('data-goal');
    let count = 0;
    
    const textContent = counter.textContent.trim();
    const isPlus = textContent.endsWith('+');

    const updateCount = () => {
        const increment = target / speed;
        
        if (count < target) {
            count += increment;
            let displayValue = Math.ceil(count);
            
            if (displayValue > target) displayValue = target;
            
            counter.innerText = displayValue + (isPlus ? '+' : '');
            setTimeout(updateCount, 1);
        } else {
            counter.innerText = target + (isPlus ? '+' : '');
        }
    }

    updateCount();
}

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            startCounter(entry.target);
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

counters.forEach(counter => {
    observer.observe(counter);
});

const langSwitcher = document.getElementById('lang-switcher');
const body = document.body;

function updateLanguage(lang) {
    document.querySelectorAll('[data-ar], [data-en], .logo').forEach(element => {
        const arText = element.getAttribute('data-ar');
        const enText = element.getAttribute('data-en');
        const logo = element.classList.contains('logo');
        
        if (lang === 'en') {
            if (arText && enText) element.textContent = enText;
            if (logo) element.innerHTML = element.innerHTML.replace('DR.KAREM', 'DR.KAREM');
        } else {
            if (arText && enText) element.textContent = arText;
            if (logo) element.innerHTML = element.innerHTML.replace('DR.KAREM', 'DR.KAREM');
        }
    });

    const switcherTextSpan = langSwitcher.querySelector('span');
    if (lang === 'en') {
        body.classList.add('en');
        langSwitcher.setAttribute('data-current-lang', 'en');
        switcherTextSpan.textContent = 'العربية';
        langSwitcher.querySelector('i').classList.replace('fa-globe', 'fa-globe');
    } else {
        body.classList.remove('en');
        langSwitcher.setAttribute('data-current-lang', 'ar');
        switcherTextSpan.textContent = 'English';
        langSwitcher.querySelector('i').classList.replace('fa-globe', 'fa-globe');
    }
}

let currentLang = langSwitcher.getAttribute('data-current-lang');
updateLanguage(currentLang);


langSwitcher.addEventListener('click', () => {
    const currentLang = langSwitcher.getAttribute('data-current-lang');
    const newLang = currentLang === 'ar' ? 'en' : 'ar';
    updateLanguage(newLang);
});