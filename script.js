// Cow breeds database
const breeds = [
    {
        name: "Holstein Friesian",
        emoji: "\uD83D\uDC04",
        type: "Dairy",
        origin: "Netherlands & Germany",
        description: "The world's highest-producing dairy animal, known for its iconic black and white markings.",
        weight: "680 kg (1,500 lbs)",
        trait: "Produces up to 10,000 kg of milk per year"
    },
    {
        name: "Angus",
        emoji: "\uD83D\uDC02",
        type: "Beef",
        origin: "Scotland",
        description: "Renowned for exceptional marbling and meat quality. Naturally polled (hornless).",
        weight: "550 kg (1,210 lbs)",
        trait: "Prized for premium beef worldwide"
    },
    {
        name: "Jersey",
        emoji: "\uD83D\uDC04",
        type: "Dairy",
        origin: "Jersey, Channel Islands",
        description: "Small but mighty, producing the richest, creamiest milk of any common breed.",
        weight: "450 kg (990 lbs)",
        trait: "Milk has the highest butterfat content"
    },
    {
        name: "Hereford",
        emoji: "\uD83D\uDC02",
        type: "Beef",
        origin: "England",
        description: "Hardy and docile with a distinctive red body and white face. Thrives on open range.",
        weight: "600 kg (1,320 lbs)",
        trait: "Extremely adaptable to harsh climates"
    },
    {
        name: "Highland",
        emoji: "\uD83D\uDC02",
        type: "Heritage",
        origin: "Scottish Highlands",
        description: "Ancient breed with a shaggy coat and long horns, perfectly adapted to harsh conditions.",
        weight: "500 kg (1,100 lbs)",
        trait: "Double coat protects from extreme cold"
    },
    {
        name: "Brahman",
        emoji: "\uD83D\uDC02",
        type: "Dual Purpose",
        origin: "India (via USA)",
        description: "Heat-tolerant breed with a distinctive hump, loose skin, and floppy ears.",
        weight: "600 kg (1,320 lbs)",
        trait: "Exceptional heat and insect resistance"
    }
];

// Render breeds grid
function renderBreeds() {
    const grid = document.getElementById('breedsGrid');
    if (!grid) return;

    grid.innerHTML = '';
    breeds.forEach(breed => {
        const card = document.createElement('div');
        card.className = 'breed-card';
        card.innerHTML = `
            <div class="breed-card-header">
                <span class="breed-emoji">${breed.emoji}</span>
                <div class="breed-name">${breed.name}</div>
                <span class="breed-tag">${breed.type}</span>
            </div>
            <div class="breed-card-body">
                <div class="breed-detail">
                    <span class="breed-detail-label">Origin</span>
                    <span class="breed-detail-value">${breed.origin}</span>
                </div>
                <div class="breed-detail">
                    <span class="breed-detail-label">Weight</span>
                    <span class="breed-detail-value">${breed.weight}</span>
                </div>
                <div class="breed-detail">
                    <span class="breed-detail-label">Known For</span>
                    <span class="breed-detail-value">${breed.trait}</span>
                </div>
                <div class="breed-detail">
                    <span class="breed-detail-label">About</span>
                    <span class="breed-detail-value">${breed.description}</span>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Facts carousel
let currentFact = 0;
const totalFacts = 5;

function initCarousel() {
    const dotsContainer = document.getElementById('carouselDots');
    if (!dotsContainer) return;

    for (let i = 0; i < totalFacts; i++) {
        const dot = document.createElement('button');
        dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
        dot.addEventListener('click', () => goToFact(i));
        dotsContainer.appendChild(dot);
    }

    document.getElementById('prevBtn').addEventListener('click', () => {
        goToFact((currentFact - 1 + totalFacts) % totalFacts);
    });

    document.getElementById('nextBtn').addEventListener('click', () => {
        goToFact((currentFact + 1) % totalFacts);
    });

    // Auto-advance every 5 seconds
    setInterval(() => {
        goToFact((currentFact + 1) % totalFacts);
    }, 5000);
}

function goToFact(index) {
    const cards = document.querySelectorAll('.fact-card');
    const dots = document.querySelectorAll('.carousel-dot');

    cards[currentFact].classList.remove('active');
    dots[currentFact].classList.remove('active');

    currentFact = index;

    cards[currentFact].classList.add('active');
    dots[currentFact].classList.add('active');
}

// Scroll-triggered fade-in animations
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderBreeds();
    initCarousel();
    initScrollAnimations();
});
