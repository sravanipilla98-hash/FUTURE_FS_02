// 1. Load any saved leads from the browser's memory when the page first opens
document.addEventListener('DOMContentLoaded', loadLeads);

document.getElementById('addLeadBtn').addEventListener('click', function() {
    const name = document.getElementById('clientName').value.trim();
    const email = document.getElementById('clientEmail').value.trim();
    const status = document.getElementById('clientStatus').value;
    const notes = document.getElementById('clientNotes').value.trim();

    if (name === '' || email === '') {
        alert('Please fill in both Name and Email');
        return;
    }

    // 2. Create the lead data object
    const leadData = { name, email, status, notes };

    // 3. Save it to localStorage
    saveLeadToStorage(leadData);

    // 4. Render it on the screen
    renderLeadCard(leadData);

    // 5. Clear form inputs
    document.getElementById('clientName').value = '';
    document.getElementById('clientEmail').value = '';
    document.getElementById('clientNotes').value = '';
    document.getElementById('clientStatus').value = 'New';
});

// Function to draw a card on the screen
function renderLeadCard(lead) {
    const leadsList = document.getElementById('leadsList');
    const leadCard = document.createElement('div');
    leadCard.className = 'lead-card';

    leadCard.innerHTML = `
        <p><strong>Name:</strong> ${lead.name}</p>
        <p><strong>Email:</strong> ${lead.email}</p>
        <p><strong>Status:</strong> ${lead.status}</p>
        <p><strong>Notes:</strong> ${lead.notes ? lead.notes : 'No notes.'}</p>
    `;
    leadsList.appendChild(leadCard);
}

// Function to save data into browser storage
function saveLeadToStorage(lead) {
    let leads = localStorage.getItem('crmLeads') ? JSON.parse(localStorage.getItem('crmLeads')) : [];
    leads.push(lead);
    localStorage.setItem('crmLeads', JSON.stringify(leads));
}

// Function to load data back out of storage when refreshing
function loadLeads() {
    let leads = localStorage.getItem('crmLeads') ? JSON.parse(localStorage.getItem('crmLeads')) : [];
    leads.forEach(function(lead) {
        renderLeadCard(lead);
    });
}