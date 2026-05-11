// 1. Banca de întrebări și răspunsuri (Array of objects)
const qaBank = [
    { question: "salut", answer: "Salutare! Bine ai venit pe portofoliul meu. Cum te pot ajuta?" },
    { question: "buna", answer: "Bună! Cu ce îți pot fi de folos astăzi?" },
    { question: "proiecte", answer: "Cele mai recente proiecte ale mele includ un Portofoliu Web și un Card Personal. Le poți vedea detaliate pe pagina de Prezentare." },
    { question: "contact", answer: "Mă poți contacta oricând la adresa roberta.racz06@e-uvt.ro sau mă găsești pe GitHub!" },
    { question: "abilitati", answer: "În prezent lucrez cu HTML, CSS, JavaScript, C++ și folosesc utilitare precum Git, GitHub și Figma." },
    { question: "ce faci", answer: "Sunt un asistent virtual scris în JavaScript! Te ajut să navighezi portofoliul Robertei." }
];

// 2. Selectarea elementelor de pe ecran (DOM Elements)
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const chatDisplay = document.getElementById('chat-display');

// 3. Funcția care creează o bulă de mesaj și o adaugă pe ecran
function addMessage(text, sender) {
    // Cerința baremului: folosirea document.createElement
    const messageDiv = document.createElement('div');
    
    // Adăugăm clasele necesare
    messageDiv.classList.add('message');
    if (sender === 'user') {
        messageDiv.classList.add('user-message');
    } else {
        messageDiv.classList.add('bot-message');
    }
    
    messageDiv.textContent = text;
    
    //  folosirea appendChild
    chatDisplay.appendChild(messageDiv);
    
    // Cerința baremului: scroll automat spre ultimul mesaj
    chatDisplay.scrollTop = chatDisplay.scrollHeight;
}

// 4. Funcția care decide ce răspunde bot-ul
function getBotResponse(userText) {
    // Transformăm textul utilizatorului în litere mici pentru a-l compara mai ușor
    const lowerText = userText.toLowerCase();
    
    // Căutăm cuvântul prin array-ul nostru
    for (let item of qaBank) {
        if (lowerText.includes(item.question)) {
            return item.answer;
        }
    }
    
    // Feedback/Răspuns default dacă nu găsește nimic
    return "Nu am înțeles exact. Încearcă să mă întrebi despre 'proiecte', 'contact' sau 'abilități'.";
}

// 5. Trimitere formular
chatForm.addEventListener('submit', function(event) {
    // Oprim reîncărcarea paginii când apăsăm butonul
    event.preventDefault();
    
    const userText = chatInput.value.trim();
    
    if (userText !== "") {
        // Afișăm pe ecran ce a scris utilizatorul
        addMessage(userText, 'user');
        
        // Cerința baremului: curățarea input-ului după trimitere
        chatInput.value = '';
        
        // timp de gândire pentru bot
        setTimeout(() => {
            const botReply = getBotResponse(userText);
            addMessage(botReply, 'bot');
        }, 500);
    }
});