/* script.js */

// State Management
const state = {
    crowdLevel: 'Low', // Low, Medium, High
    totalPeople: 15,
    avgWaitTime: 5, // minutes
    queues: {
        deposit: 5,
        withdrawal: 4,
        loan: 2
    },
    activeToken: null,
    totalServed: 0,
    lastTokenNumber: 100
};

// DOM Elements
const elements = {
    // Navigation
    navLinks: document.querySelectorAll('.nav-link'),
    sections: document.querySelectorAll('.page-section'),

    // Crowd Status
    crowdLevelText: document.getElementById('crowd-level-text'),
    crowdLevelIndicator: document.getElementById('crowd-level-indicator'),
    crowdLevelCard: document.getElementById('crowd-level-card'),
    totalPeople: document.getElementById('total-people'),
    avgWaitTime: document.getElementById('avg-wait-time'),
    depositCount: document.getElementById('deposit-count'),
    withdrawalCount: document.getElementById('withdrawal-count'),
    loanCount: document.getElementById('loan-count'),
    depositBar: document.getElementById('deposit-bar'),
    withdrawalBar: document.getElementById('withdrawal-bar'),
    loanBar: document.getElementById('loan-bar'),

    // Booking
    bookingForm: document.getElementById('booking-form'),
    confirmationBox: document.getElementById('booking-confirmation'),
    userTokenNumber: document.getElementById('user-token-number'),
    userWaitTime: document.getElementById('user-wait-time'),

    // Staff Dashboard
    staffWaitingCount: document.getElementById('staff-waiting-count'),
    staffActiveCount: document.getElementById('staff-active-count'),
    currentServingToken: document.getElementById('current-serving-token')
};

// Navigation Function
function navigateTo(pageId) {
    // Update Active Link
    elements.navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.id === `nav-${pageId}`) {
            link.classList.add('active');
        }
    });

    // Show Section
    elements.sections.forEach(section => {
        section.classList.add('hidden');
        section.classList.remove('active');
        if (section.id === pageId) {
            section.classList.remove('hidden');
            section.classList.add('active');
        }
    });
}

// Logic to Update UI based on State
function updateDashboard() {
    // Update Crowd Status Page
    state.totalPeople = state.queues.deposit + state.queues.withdrawal + state.queues.loan + 5; // +5 random roamers

    // Calculate Crowd Level
    if (state.totalPeople < 10) {
        state.crowdLevel = 'Low';
        elements.crowdLevelIndicator.style.backgroundColor = '#28a745'; // Green
        elements.crowdLevelCard.style.borderLeftColor = '#28a745';
    } else if (state.totalPeople < 25) {
        state.crowdLevel = 'Medium';
        elements.crowdLevelIndicator.style.backgroundColor = '#ffc107'; // Yellow
        elements.crowdLevelCard.style.borderLeftColor = '#ffc107';
        elements.crowdLevelIndicator.style.color = '#333';
    } else {
        state.crowdLevel = 'High';
        elements.crowdLevelIndicator.style.backgroundColor = '#dc3545'; // Red
        elements.crowdLevelCard.style.borderLeftColor = '#dc3545';
        elements.crowdLevelIndicator.style.color = '#fff';
    }

    elements.crowdLevelText.textContent = state.crowdLevel;
    elements.totalPeople.textContent = state.totalPeople;

    // Calculate Wait Time (Simulated: 2 mins per person in longest queue)
    const maxQueue = Math.max(state.queues.deposit, state.queues.withdrawal, state.queues.loan);
    state.avgWaitTime = maxQueue * 3;
    elements.avgWaitTime.textContent = `${state.avgWaitTime} mins`;

    // Update Queues & Progress Bars
    elements.depositCount.textContent = `${state.queues.deposit} waiting`;
    elements.withdrawalCount.textContent = `${state.queues.withdrawal} waiting`;
    elements.loanCount.textContent = `${state.queues.loan} waiting`;

    // Max capacity for bars assumed to be 30 for visualization
    const maxCapacity = 30;
    elements.depositBar.style.width = `${Math.min((state.queues.deposit / maxCapacity) * 100, 100)}%`;
    elements.withdrawalBar.style.width = `${Math.min((state.queues.withdrawal / maxCapacity) * 100, 100)}%`;
    elements.loanBar.style.width = `${Math.min((state.queues.loan / maxCapacity) * 100, 100)}%`;

    // Update Staff Dashboard
    const totalWaiting = state.queues.deposit + state.queues.withdrawal + state.queues.loan;
    elements.staffWaitingCount.textContent = totalWaiting;
    elements.staffActiveCount.textContent = state.activeToken ? 1 : 0;

    if (state.activeToken) {
        elements.currentServingToken.textContent = `#${state.activeToken}`;
    } else {
        elements.currentServingToken.textContent = "---";
    }
}

// Handle Token Booking
function handleBooking(event) {
    event.preventDefault();

    const serviceType = document.getElementById('service-type').value;

    if (serviceType && state.queues.hasOwnProperty(serviceType)) {
        // Increment queue
        state.queues[serviceType]++;
        state.lastTokenNumber++;

        // Show confirmation
        elements.bookingForm.classList.add('hidden');
        elements.confirmationBox.classList.remove('hidden');

        elements.userTokenNumber.textContent = `#${state.lastTokenNumber}`;
        elements.userWaitTime.textContent = state.queues[serviceType] * 3; // Est. time

        updateDashboard();
    }
}

// Staff Action: Call Next Token
function callNextToken() {
    // Determine which queue has people (Priority: Loan > Deposit > Withdrawal for this example, or just Round Robin)
    // Simple logic: pick the largest queue
    let targetQueue = null;
    let max = -1;

    for (const [key, value] of Object.entries(state.queues)) {
        if (value > 0 && value > max) {
            max = value;
            targetQueue = key;
        }
    }

    if (targetQueue) {
        state.queues[targetQueue]--;

        // Logic to simulate a "real" token number from the pool. 
        // Since we don't have a real list, we'll just increment a "served" counter and make a fake ID.
        state.totalServed++;
        state.activeToken = 100 + state.totalServed;

        updateDashboard();
    } else {
        alert("No customers in queue!");
        state.activeToken = null;
        updateDashboard();
    }
}

// Simulate Real-time Updates
function simulateCrowd() {
    setInterval(() => {
        // 50% chance to change a random queue count
        if (Math.random() > 0.5) {
            const queues = ['deposit', 'withdrawal', 'loan'];
            const randomQueue = queues[Math.floor(Math.random() * queues.length)];

            // 50% chance to add or remove
            if (Math.random() > 0.5) {
                state.queues[randomQueue]++;
            } else if (state.queues[randomQueue] > 0) {
                state.queues[randomQueue]--;
            }
            updateDashboard();
        }
    }, 5000); // Update every 5 seconds
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateDashboard();
    simulateCrowd();
});
