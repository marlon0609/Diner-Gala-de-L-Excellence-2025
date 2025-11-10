function scrollToReservation() {
    document.getElementById('reservation').scrollIntoView({
        behavior: 'smooth'
    });
}

// Animation au scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

function startCountdown() {
    const eventDate = new Date('2025-11-28T20:00:00+01:00');
    const elements = {
        days: document.getElementById('countdown-days'),
        hours: document.getElementById('countdown-hours'),
        minutes: document.getElementById('countdown-minutes'),
        seconds: document.getElementById('countdown-seconds')
    };

    if (!elements.days || !elements.hours || !elements.minutes || !elements.seconds) {
        return;
    }

    const updateCountdown = () => {
        const now = new Date();
        let diff = eventDate - now;

        if (diff <= 0) {
            diff = 0;
            clearInterval(timer);
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        elements.days.textContent = String(days).padStart(2, '0');
        elements.hours.textContent = String(hours).padStart(2, '0');
        elements.minutes.textContent = String(minutes).padStart(2, '0');
        elements.seconds.textContent = String(seconds).padStart(2, '0');
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
}

// Animer les cartes au scroll + lancer le compte à rebours
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.speaker-card, .ambassador-card, .info-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    startCountdown();
});
