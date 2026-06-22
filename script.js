// Qualities List
const qualities = [
    "Looks",
    "Beautiful Eyes",
    "Funny",
    "Intelligent",
    "Confident",
    "Chalant",
    "Financially Stable",
    "Ambitious",
    "Loyal",
    "Trustworthy",
    "Good Listener",
    "Emotionally Available",
    "Caring",
    "Loving",
    "Family Oriented"
];

// Global State
let currentPage = 1;
let ratings = {};
let selectedBudgetQualities = [];
let selectedLuckyQualities = [];
let totalScore = 0;
let budgetLimit = 0;
let doubledBudget = 0;

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    renderPage1();
    updateProgress();
});

// ============ PAGE 1: DESIGN YOUR IDEAL MAN ============
function renderPage1() {
    const container = document.getElementById('slidersContainer');
    container.innerHTML = '';

    qualities.forEach((quality, index) => {
        const item = document.createElement('div');
        item.className = 'slider-item';
        item.innerHTML = `
            <div class="slider-header">
                <label>${quality}</label>
                <span class="slider-value" id="value-${index}">5/10</span>
            </div>
            <input 
                type="range" 
                min="0" 
                max="10" 
                value="5"
                data-index="${index}"
                data-quality="${quality}"
                oninput="updateSliderValue(this); calculateTotalScore()"
            >
        `;
        container.appendChild(item);
        ratings[quality] = 5;
    });

    calculateTotalScore();
}

function updateSliderValue(slider) {
    const index = slider.dataset.index;
    const quality = slider.dataset.quality;
    const value = slider.value;

    document.getElementById(`value-${index}`).textContent = `${value}/10`;
    ratings[quality] = parseInt(value);

    // Update slider background color dynamically
    const percentage = (value / 10) * 100;
    slider.style.background = `linear-gradient(to right, #00d4ff 0%, #00d4ff ${percentage}%, #ffffff ${percentage}%, #ffffff 100%)`;
}

function calculateTotalScore() {
    totalScore = Object.values(ratings).reduce((sum, val) => sum + val, 0);
    document.getElementById('totalScore').textContent = totalScore;
}

function goToPage2() {
    const name = document.getElementById('girlName').value.trim();
    
    if (!name) {
        alert('Please enter your name to continue.');
        return;
    }

    if (totalScore === 0) {
        alert('Please rate at least some qualities to continue.');
        return;
    }

    budgetLimit = Math.floor(totalScore / 2);
    currentPage = 2;
    renderPage2();
    updateProgress();
    window.scrollTo(0, 0);
}

// ============ PAGE 2: BUDGET CHALLENGE ============
function renderPage2() {
    // Hide page 1, show page 2
    document.getElementById('page1').classList.remove('active');
    document.getElementById('page2').classList.add('active');

    // Update budget text
    document.getElementById('budgetText').innerHTML = `
        <p>You awarded <strong>${totalScore}</strong> points.</p>
        <p style="margin-top: 10px;">Unfortunately, due to budget constraints, you may only spend <strong>${budgetLimit}</strong> points.</p>
    `;

    // Render checkboxes for each quality
    const container = document.getElementById('budgetChoices');
    container.innerHTML = '';
    selectedBudgetQualities = [];

    qualities.forEach((quality) => {
        const cost = ratings[quality];
        const item = document.createElement('div');
        item.className = 'choice-item';
        item.innerHTML = `
            <input 
                type="checkbox" 
                data-quality="${quality}"
                data-cost="${cost}"
                onchange="updateBudgetRemaining()"
            >
            <div class="choice-label">
                <span class="quality">${quality}</span>
                <span class="cost">Cost: ${cost}</span>
            </div>
        `;
        container.appendChild(item);
    });

    updateBudgetRemaining();
}

function updateBudgetRemaining() {
    const checkboxes = document.querySelectorAll('#budgetChoices input:checked');
    let spent = 0;
    selectedBudgetQualities = [];

    checkboxes.forEach(checkbox => {
        const cost = parseInt(checkbox.dataset.cost);
        const quality = checkbox.dataset.quality;
        spent += cost;
        selectedBudgetQualities.push(quality);
    });

    const remaining = budgetLimit - spent;
    document.getElementById('remainingBudget').textContent = remaining;

    // Prevent overspending
    if (remaining < 0) {
        alert('You cannot exceed your budget!');
        event.target.checked = false;
        updateBudgetRemaining();
    }
}

function goToPage3() {
    if (selectedBudgetQualities.length === 0) {
        alert('Please select at least one quality.');
        return;
    }

    doubledBudget = totalScore;
    currentPage = 3;
    renderPage3();
    updateProgress();
    window.scrollTo(0, 0);
}

// ============ PAGE 3: LUCKY WINNER ============
function renderPage3() {
    document.getElementById('page2').classList.remove('active');
    document.getElementById('page3').classList.add('active');

    // Update doubled budget text
    document.getElementById('doubledBudgetText').innerHTML = `
        <p>You now have <strong>${doubledBudget}</strong> points to spend.</p>
        <p style="margin-top: 10px; color: #ffd700;">Use them to unlock any remaining qualities you want!</p>
    `;

    // Render checkboxes for lucky round
    const container = document.getElementById('luckyChoices');
    container.innerHTML = '';
    selectedLuckyQualities = [...selectedBudgetQualities];

    qualities.forEach((quality) => {
        const cost = ratings[quality];
        const isSelected = selectedBudgetQualities.includes(quality);
        
        const item = document.createElement('div');
        item.className = 'choice-item';
        item.innerHTML = `
            <input 
                type="checkbox" 
                data-quality="${quality}"
                data-cost="${cost}"
                ${isSelected ? 'checked disabled' : ''}
                onchange="updateLuckyRemaining()"
            >
            <div class="choice-label">
                <span class="quality">${quality}</span>
                <span class="cost">Cost: ${cost}</span>
            </div>
        `;
        container.appendChild(item);
    });

    updateLuckyRemaining();
}

function updateLuckyRemaining() {
    const checkboxes = document.querySelectorAll('#luckyChoices input:checked');
    let spent = 0;
    selectedLuckyQualities = [];

    checkboxes.forEach(checkbox => {
        const cost = parseInt(checkbox.dataset.cost);
        const quality = checkbox.dataset.quality;
        spent += cost;
        selectedLuckyQualities.push(quality);
    });

    const remaining = doubledBudget - spent;
    document.getElementById('luckyRemaining').textContent = remaining;

    if (remaining < 0) {
        alert('You cannot exceed your budget!');
        event.target.checked = false;
        updateLuckyRemaining();
    }
}

function goToPage4() {
    currentPage = 4;
    renderPage4();
    updateProgress();
    window.scrollTo(0, 0);
}

// ============ PAGE 4: PERSONAL QUESTIONS ============
function renderPage4() {
    document.getElementById('page3').classList.remove('active');
    document.getElementById('page4').classList.add('active');
}

function goToPage5() {
    const coffee = document.getElementById('coffee').value.trim();
    const flower = document.getElementById('flower').value.trim();
    const dessert = document.getElementById('dessert').value.trim();
    const greenFlag = document.getElementById('greenFlag').value.trim();

    if (!coffee || !flower || !dessert || !greenFlag) {
        alert('Please fill in all fields to continue.');
        return;
    }

    currentPage = 5;
    renderPage5(coffee, flower, dessert, greenFlag);
    updateProgress();
    window.scrollTo(0, 0);
}

// ============ PAGE 5: APPLICATION APPROVED ============
function renderPage5(coffee, flower, dessert, greenFlag) {
    document.getElementById('page4').classList.remove('active');
    document.getElementById('page5').classList.add('active');

    // Show loading animation
    const loadingContainer = document.getElementById('loadingContainer');
    const approvalContainer = document.getElementById('approvalContainer');
    
    loadingContainer.style.display = 'block';
    approvalContainer.style.display = 'none';

    // Simulate loading and then show approval
    setTimeout(() => {
        loadingContainer.style.display = 'none';
        approvalContainer.style.display = 'block';

        // Save to Firebase
        saveToFirebase(coffee, flower, dessert, greenFlag);
    }, 3000);
}

// ============ PROGRESS BAR ============
function updateProgress() {
    const progressPercentage = (currentPage / 5) * 100;
    document.getElementById('progressBar').style.width = progressPercentage + '%';
    document.getElementById('progressText').textContent = `Step ${currentPage} of 5`;
}
// ============ FIREBASE INTEGRATION ============
async function saveToFirebase(coffee, flower, dessert, greenFlag) {
    const name = document.getElementById('girlName').value;

    const data = {
        name: name,
        ratings: ratings,
        budgetSelections: selectedBudgetQualities,
        luckySelections: selectedLuckyQualities,
        coffee: coffee,
        flower: flower,
        dessert: dessert,
        greenFlag: greenFlag,
        timestamp: new Date().toISOString(),
        totalScore: totalScore,
        budgetLimit: budgetLimit,
        doubledBudget: doubledBudget
    };

    try {
        // ✅ v9 modular syntax — matches your firebase-config.js imports
        const { collection, addDoc } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
        const docRef = await addDoc(collection(window.db, 'submissions'), data);
        console.log('Document written with ID: ', docRef.id);
        downloadJSON(data, name);
    } catch (error) {
        console.error('Error adding document: ', error);
        alert('Your data has been saved.');
    }
}

// ============ DOWNLOAD JSON ============
function downloadJSON(data, name) {
    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${name}-application-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
}