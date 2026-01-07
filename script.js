// Cheese database
const cheeses = [
    {
        id: 1,
        name: "Cheddar",
        icon: "🧀",
        type: "Hard",
        origin: "England",
        flavor: "Sharp, tangy, nutty",
        texture: "Firm and crumbly",
        ageRange: "3-24 months",
        milkType: "Cow's milk",
        bestUses: "Sandwiches, burgers, mac and cheese",
        pairingWine: "Cabernet Sauvignon",
        color: "Pale yellow to orange"
    },
    {
        id: 2,
        name: "Brie",
        icon: "🧀",
        type: "Soft",
        origin: "France",
        flavor: "Buttery, mild, earthy",
        texture: "Soft and creamy",
        ageRange: "4-8 weeks",
        milkType: "Cow's milk",
        bestUses: "Cheese boards, pastries, baked",
        pairingWine: "Champagne",
        color: "Ivory with white rind"
    },
    {
        id: 3,
        name: "Gouda",
        icon: "🧀",
        type: "Semi-hard",
        origin: "Netherlands",
        flavor: "Sweet, nutty, caramel notes",
        texture: "Smooth and creamy",
        ageRange: "1-36 months",
        milkType: "Cow's milk",
        bestUses: "Melting, snacking, sandwiches",
        pairingWine: "Riesling",
        color: "Pale yellow to deep gold"
    },
    {
        id: 4,
        name: "Mozzarella",
        icon: "🧀",
        type: "Soft",
        origin: "Italy",
        flavor: "Mild, milky, fresh",
        texture: "Soft and elastic",
        ageRange: "Fresh (0-1 week)",
        milkType: "Buffalo or cow's milk",
        bestUses: "Pizza, caprese salad, lasagna",
        pairingWine: "Pinot Grigio",
        color: "White"
    },
    {
        id: 5,
        name: "Blue Cheese",
        icon: "💙",
        type: "Semi-soft",
        origin: "France/Italy",
        flavor: "Sharp, salty, pungent",
        texture: "Creamy and crumbly",
        ageRange: "2-3 months",
        milkType: "Cow, sheep, or goat's milk",
        bestUses: "Salads, dressings, cheese boards",
        pairingWine: "Port",
        color: "White with blue veins"
    },
    {
        id: 6,
        name: "Parmesan",
        icon: "🧀",
        type: "Hard",
        origin: "Italy",
        flavor: "Savory, nutty, umami",
        texture: "Hard and granular",
        ageRange: "12-36 months",
        milkType: "Cow's milk",
        bestUses: "Grating, pasta, risotto",
        pairingWine: "Chianti",
        color: "Straw yellow"
    },
    {
        id: 7,
        name: "Camembert",
        icon: "🧀",
        type: "Soft",
        origin: "France",
        flavor: "Rich, buttery, mushroomy",
        texture: "Soft and creamy",
        ageRange: "3-4 weeks",
        milkType: "Cow's milk",
        bestUses: "Baked, cheese boards, crackers",
        pairingWine: "Pinot Noir",
        color: "Ivory with white rind"
    },
    {
        id: 8,
        name: "Feta",
        icon: "🧀",
        type: "Brined",
        origin: "Greece",
        flavor: "Salty, tangy, sharp",
        texture: "Crumbly",
        ageRange: "2-3 months",
        milkType: "Sheep or goat's milk",
        bestUses: "Salads, pastries, Mediterranean dishes",
        pairingWine: "Sauvignon Blanc",
        color: "White"
    },
    {
        id: 9,
        name: "Swiss",
        icon: "🧀",
        type: "Semi-hard",
        origin: "Switzerland",
        flavor: "Sweet, nutty, mild",
        texture: "Firm with holes",
        ageRange: "2-12 months",
        milkType: "Cow's milk",
        bestUses: "Sandwiches, fondue, melting",
        pairingWine: "Chardonnay",
        color: "Pale yellow"
    },
    {
        id: 10,
        name: "Manchego",
        icon: "🧀",
        type: "Hard",
        origin: "Spain",
        flavor: "Buttery, slightly salty, nutty",
        texture: "Firm and compact",
        ageRange: "2-24 months",
        milkType: "Sheep's milk",
        bestUses: "Tapas, snacking, pairing with quince",
        pairingWine: "Tempranillo",
        color: "Ivory to pale yellow"
    },
    {
        id: 11,
        name: "Gruyère",
        icon: "🧀",
        type: "Hard",
        origin: "Switzerland",
        flavor: "Sweet, nutty, earthy",
        texture: "Dense and slightly grainy",
        ageRange: "5-12 months",
        milkType: "Cow's milk",
        bestUses: "Fondue, French onion soup, gratins",
        pairingWine: "Pinot Noir",
        color: "Yellow to light brown"
    },
    {
        id: 12,
        name: "Ricotta",
        icon: "🧀",
        type: "Fresh",
        origin: "Italy",
        flavor: "Mild, sweet, creamy",
        texture: "Soft and grainy",
        ageRange: "Fresh (1-2 days)",
        milkType: "Whey from cow, sheep, or goat's milk",
        bestUses: "Lasagna, cannoli, desserts",
        pairingWine: "Prosecco",
        color: "White"
    }
];

// State management
let selectedCheeses = [];
const MAX_SELECTION = 3;

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    renderCheeseGrid();
    setupEventListeners();
});

// Render cheese selection grid
function renderCheeseGrid() {
    const grid = document.getElementById('cheeseGrid');
    grid.innerHTML = '';

    cheeses.forEach(cheese => {
        const card = document.createElement('div');
        card.className = 'cheese-card';
        card.dataset.cheeseId = cheese.id;

        if (selectedCheeses.some(c => c.id === cheese.id)) {
            card.classList.add('selected');
        }

        if (selectedCheeses.length >= MAX_SELECTION && !selectedCheeses.some(c => c.id === cheese.id)) {
            card.classList.add('disabled');
        }

        card.innerHTML = `
            <div class="cheese-icon">${cheese.icon}</div>
            <div class="cheese-name">${cheese.name}</div>
            <div class="cheese-type">${cheese.type}</div>
        `;

        card.addEventListener('click', () => toggleCheeseSelection(cheese));
        grid.appendChild(card);
    });
}

// Toggle cheese selection
function toggleCheeseSelection(cheese) {
    const index = selectedCheeses.findIndex(c => c.id === cheese.id);

    if (index > -1) {
        // Remove from selection
        selectedCheeses.splice(index, 1);
    } else {
        // Add to selection if not at max
        if (selectedCheeses.length < MAX_SELECTION) {
            selectedCheeses.push(cheese);
        }
    }

    renderCheeseGrid();
    renderComparison();
}

// Render comparison section
function renderComparison() {
    const container = document.getElementById('comparisonContainer');

    if (selectedCheeses.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <p>Select up to 3 cheeses above to compare them</p>
            </div>
        `;
        return;
    }

    container.innerHTML = '';

    selectedCheeses.forEach(cheese => {
        const card = document.createElement('div');
        card.className = 'comparison-card';

        card.innerHTML = `
            <div class="comparison-header">
                <div class="comparison-icon">${cheese.icon}</div>
                <div class="comparison-name">${cheese.name}</div>
                <div class="comparison-type">${cheese.type} Cheese</div>
            </div>
            <div class="comparison-details">
                <div class="detail-row">
                    <span class="detail-label">Origin:</span>
                    <span class="detail-value">${cheese.origin}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Milk Type:</span>
                    <span class="detail-value">${cheese.milkType}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Flavor:</span>
                    <span class="detail-value">${cheese.flavor}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Texture:</span>
                    <span class="detail-value">${cheese.texture}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Age Range:</span>
                    <span class="detail-value">${cheese.ageRange}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Color:</span>
                    <span class="detail-value">${cheese.color}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Best Uses:</span>
                    <span class="detail-value">${cheese.bestUses}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Wine Pairing:</span>
                    <span class="detail-value">${cheese.pairingWine}</span>
                </div>
            </div>
        `;

        container.appendChild(card);
    });
}

// Setup event listeners
function setupEventListeners() {
    const clearBtn = document.getElementById('clearBtn');
    clearBtn.addEventListener('click', () => {
        selectedCheeses = [];
        renderCheeseGrid();
        renderComparison();
    });
}
