// ===== STATE =====
let currentPage = 'home';
let selectedAgeGroup = null;
let eligibleSchemes = [];
let currentResultFilter = 'all';

// ===== NAVIGATION =====
function showPage(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-' + page).classList.add('active');
    document.querySelectorAll('.nav__link').forEach(l => l.classList.remove('active'));
    const link = document.querySelector(`.nav__link[data-page="${page}"]`);
    if (link) link.classList.add('active');
    currentPage = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.getElementById('main-nav').classList.remove('open');
    if (page === 'all-schemes') renderAllSchemes();
    if (page === 'eligibility') resetEligibility();
}

// Mobile nav toggle
document.getElementById('nav-toggle').addEventListener('click', () => {
    document.getElementById('main-nav').classList.toggle('open');
});

// Header scroll effect
window.addEventListener('scroll', () => {
    document.getElementById('header').classList.toggle('scrolled', window.scrollY > 20);
});

// ===== CATEGORIES =====
const CATEGORIES = [
    { icon: '🎓', name: 'Education', filter: 'Education' },
    { icon: '🌾', name: 'Agriculture', filter: 'Agriculture' },
    { icon: '👩', name: 'Women Welfare', filter: 'Women Welfare' },
    { icon: '🏥', name: 'Health', filter: 'Health' },
    { icon: '🏠', name: 'Housing', filter: 'Housing' },
    { icon: '💼', name: 'Employment', filter: 'Employment' },
    { icon: '👶', name: 'Child Welfare', filter: 'Child Welfare' },
    { icon: '♿', name: 'Disability', filter: 'Disability' },
    { icon: '🏦', name: 'Insurance', filter: 'Insurance' },
    { icon: '🧓', name: 'Pension', filter: 'Pension' },
    { icon: '👧', name: 'Girl Child', filter: 'Girl Child' },
    { icon: '🛠️', name: 'Self Employment', filter: 'Self Employment' },
];

function initCategories() {
    const grid = document.getElementById('cat-grid');
    grid.innerHTML = CATEGORIES.map(c => {
        const count = SCHEMES_DB.filter(s => s.category === c.filter).length;
        return `<div class="cat-card" onclick="filterByCategory('${c.filter}')">
      <div class="cat-card__icon">${c.icon}</div>
      <div class="cat-card__name">${c.name}</div>
      <div class="cat-card__count">${count} Scheme${count !== 1 ? 's' : ''}</div>
    </div>`;
    }).join('');
}

function filterByCategory(cat) {
    showPage('all-schemes');
    document.getElementById('cat-filter').value = cat;
    searchSchemes();
}

// ===== FEATURED SCHEMES =====
function initFeatured() {
    const featured = SCHEMES_DB.filter(s => [1, 3, 5, 26, 30, 32].includes(s.id));
    document.getElementById('featured-grid').innerHTML = featured.map(s => schemeCardHTML(s)).join('');
}

// ===== SCHEME CARD HTML =====
function schemeCardHTML(s) {
    const badgeClass = s.government === 'Central' ? 'central' : 'state';
    const tags = s.tags.slice(0, 3).map(t => `<span class="scheme-card__tag">${t}</span>`).join('');
    return `<div class="scheme-card" onclick="openScheme(${s.id})">
    <div class="scheme-card__header">
      <span class="scheme-card__badge scheme-card__badge--${badgeClass}">${s.government}</span>
      <span class="scheme-card__category">${s.category}</span>
    </div>
    <div class="scheme-card__title">${s.name}</div>
    <div class="scheme-card__desc">${s.description}</div>
    <div class="scheme-card__footer">
      <div class="scheme-card__tags">${tags}</div>
      <span class="btn btn--sm btn--primary">View →</span>
    </div>
  </div>`;
}

// ===== MODAL =====
function openScheme(id) {
    const s = SCHEMES_DB.find(x => x.id === id);
    if (!s) return;
    const badgeClass = s.government === 'Central' ? 'scheme-card__badge--central' : 'scheme-card__badge--state';
    document.getElementById('modal-badge').className = 'modal__badge ' + badgeClass;
    document.getElementById('modal-badge').textContent = s.government + ' Government';
    document.getElementById('modal-title').textContent = s.name;
    document.getElementById('modal-desc').textContent = s.description;
    document.getElementById('modal-benefits').textContent = s.benefits;
    document.getElementById('modal-eligibility').textContent = s.eligibility;
    document.getElementById('modal-docs').innerHTML = s.documents.map(d => `<li>${d}</li>`).join('');
    document.getElementById('modal-link').href = s.link;
    document.getElementById('scheme-modal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('scheme-modal').classList.remove('active');
    document.body.style.overflow = '';
}
document.getElementById('scheme-modal').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeModal();
});

// ===== ALL SCHEMES =====
function renderAllSchemes() {
    const cats = [...new Set(SCHEMES_DB.map(s => s.category))].sort();
    const catFilter = document.getElementById('cat-filter');
    if (catFilter.options.length <= 1) {
        cats.forEach(c => { const o = document.createElement('option'); o.value = c; o.textContent = c; catFilter.appendChild(o); });
    }
    searchSchemes();
}

function searchSchemes() {
    const query = document.getElementById('search-input').value.toLowerCase();
    const gov = document.getElementById('gov-filter').value;
    const cat = document.getElementById('cat-filter').value;
    let filtered = SCHEMES_DB.filter(s => {
        if (query && !s.name.toLowerCase().includes(query) && !s.description.toLowerCase().includes(query) && !s.tags.some(t => t.includes(query))) return false;
        if (gov !== 'all' && s.government !== gov) return false;
        if (cat !== 'all' && s.category !== cat) return false;
        return true;
    });
    document.getElementById('all-schemes-grid').innerHTML = filtered.length
        ? filtered.map(s => schemeCardHTML(s)).join('')
        : `<div class="no-results"><div class="no-results__icon">🔍</div><div class="no-results__title">No schemes found</div><div class="no-results__desc">Try adjusting your search or filters</div></div>`;
}

// ===== ELIGIBILITY CHECKER =====
function resetEligibility() {
    selectedAgeGroup = null;
    eligibleSchemes = [];
    goToStep(1);
    document.querySelectorAll('.age-card').forEach(c => c.classList.remove('selected'));
}

function selectAgeGroup(group) {
    selectedAgeGroup = group;
    document.querySelectorAll('.age-card').forEach(c => c.classList.remove('selected'));
    document.getElementById('age-' + group).classList.add('selected');
    setTimeout(() => {
        buildForm(group);
        goToStep(2);
    }, 300);
}

function goToStep(step) {
    document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
    document.getElementById('step-' + step).classList.add('active');
    document.querySelectorAll('.progress-bar__step').forEach(s => {
        const sNum = parseInt(s.dataset.step);
        s.classList.remove('active', 'done');
        if (sNum === step) s.classList.add('active');
        else if (sNum < step) s.classList.add('done');
    });
}

function buildForm(group) {
    const f = document.getElementById('form-fields');
    let html = '';

    if (group === 'under3') {
        document.getElementById('form-title').textContent = 'Child Details (Under 3 Years)';
        html = `
      <div class="form-section-title">👶 Child Details</div>
      <div class="form-row">
        <div class="form-group"><label>Child Name</label><input type="text" name="name" required placeholder="Enter child's name"></div>
        <div class="form-group"><label>Parent Name</label><input type="text" name="parent" required placeholder="Enter parent's name"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Date of Birth</label><input type="date" name="dob" required></div>
        <div class="form-group"><label>Gender</label><select name="gender" required><option value="">Select Gender</option><option value="male">Male</option><option value="female">Female</option><option value="other">Other</option></select></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Caste Category</label><select name="caste" required><option value="">Select Category</option><option value="general">General</option><option value="obc">OBC</option><option value="sc">SC</option><option value="st">ST</option></select></div>
        <div class="form-group"><label>State</label><select name="state" required><option value="">Select State</option><option value="Tamil Nadu">Tamil Nadu</option><option value="Other">Other State</option></select></div>
      </div>
      <div class="form-group"><label>District</label><input type="text" name="district" placeholder="Enter district name"></div>`;
    } else if (group === 'under18') {
        document.getElementById('form-title').textContent = 'Student Details (Under 18 Years)';
        html = `
      <div class="form-section-title">🧑‍🎓 Student Details</div>
      <div class="form-row">
        <div class="form-group"><label>Name</label><input type="text" name="name" required placeholder="Enter your name"></div>
        <div class="form-group"><label>Age</label><input type="number" name="age" min="3" max="17" required placeholder="Enter age"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Gender</label><select name="gender" required><option value="">Select Gender</option><option value="male">Male</option><option value="female">Female</option><option value="other">Other</option></select></div>
        <div class="form-group"><label>Education Level</label><select name="education" required><option value="">Select Level</option><option value="primary">Primary (1-5)</option><option value="middle">Middle (6-8)</option><option value="secondary">Secondary (9-10)</option><option value="higher_secondary">Higher Secondary (11-12)</option></select></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>School Type</label><select name="school_type"><option value="">Select Type</option><option value="government">Government School</option><option value="aided">Government Aided</option><option value="private">Private School</option></select></div>
        <div class="form-group"><label>Caste Category</label><select name="caste" required><option value="">Select Category</option><option value="general">General</option><option value="obc">OBC</option><option value="sc">SC</option><option value="st">ST</option></select></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>State</label><select name="state" required><option value="">Select State</option><option value="Tamil Nadu">Tamil Nadu</option><option value="Other">Other State</option></select></div>
        <div class="form-group"><label>District</label><input type="text" name="district" placeholder="Enter district name"></div>
      </div>`;
    } else {
        document.getElementById('form-title').textContent = 'Your Details (Above 18 Years)';
        html = `
      <div class="form-section-title">👤 Basic Information</div>
      <div class="form-row">
        <div class="form-group"><label>Name</label><input type="text" name="name" required placeholder="Enter your name"></div>
        <div class="form-group"><label>Age</label><input type="number" name="age" min="18" max="120" required placeholder="Enter your age"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Gender</label><select name="gender" required><option value="">Select Gender</option><option value="male">Male</option><option value="female">Female</option><option value="other">Other</option></select></div>
        <div class="form-group"><label>Education</label><select name="education"><option value="">Select Education</option><option value="no_education">No Formal Education</option><option value="primary">Primary</option><option value="secondary">Secondary</option><option value="higher_secondary">Higher Secondary</option><option value="graduate">Graduate</option><option value="post_graduate">Post Graduate</option></select></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Caste Category</label><select name="caste" required><option value="">Select Category</option><option value="general">General</option><option value="obc">OBC</option><option value="sc">SC</option><option value="st">ST</option></select></div>
        <div class="form-group"><label>State</label><select name="state" required><option value="">Select State</option><option value="Tamil Nadu">Tamil Nadu</option><option value="Other">Other State</option></select></div>
      </div>
      <div class="form-group"><label>District</label><input type="text" name="district" placeholder="Enter district name"></div>

      <div class="form-section-title">💼 Employment Information</div>
      <div class="form-row">
        <div class="form-group"><label>Employment Status</label><select name="employment" required><option value="">Select Status</option><option value="employed">Employed</option><option value="unemployed">Unemployed</option><option value="self_employed">Self Employed</option><option value="retired">Retired</option></select></div>
        <div class="form-group"><label>Occupation</label><select name="occupation"><option value="">Select Occupation</option><option value="farmer">Farmer</option><option value="government">Government Employee</option><option value="private">Private Sector</option><option value="self_employed">Self Employed / Business</option><option value="daily_wage">Daily Wage Worker</option><option value="other">Other</option></select></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Monthly Salary (₹)</label><input type="number" name="salary" min="0" placeholder="Enter monthly salary"></div>
        <div class="form-group"><label>Annual Family Income (₹)</label><input type="number" name="income" min="0" placeholder="Enter annual family income"></div>
      </div>

      <div class="form-section-title">📌 Additional Information</div>
      <div class="checkbox-group"><input type="checkbox" id="is_farmer" name="is_farmer"><label for="is_farmer">I am a Farmer</label></div>
      <div class="checkbox-group"><input type="checkbox" id="is_student" name="is_student"><label for="is_student">I am a Student</label></div>
      <div class="checkbox-group"><input type="checkbox" id="is_self_employed" name="is_self_employed"><label for="is_self_employed">I am Self Employed</label></div>
      <div class="checkbox-group"><input type="checkbox" id="has_disability" name="has_disability"><label for="has_disability">I have a Disability</label></div>
      <div class="checkbox-group"><input type="checkbox" id="is_woman_special" name="is_woman_special"><label for="is_woman_special">I am a Widow / Single Mother / Destitute Woman</label></div>`;
    }
    f.innerHTML = html;
}

// ===== FORM SUBMISSION & MATCHING =====
function submitForm(e) {
    e.preventDefault();
    const fd = new FormData(e.target);
    const data = Object.fromEntries(fd.entries());

    // Parse age
    let age = 0;
    if (selectedAgeGroup === 'under3') {
        const dob = new Date(data.dob);
        const today = new Date();
        age = (today - dob) / (365.25 * 24 * 60 * 60 * 1000);
        if (age < 0) age = 0;
    } else {
        age = parseInt(data.age) || 0;
    }

    const gender = data.gender || 'all';
    const caste = data.caste || 'all';
    const state = data.state || 'Other';
    const income = parseInt(data.income) || (parseInt(data.salary) || 0) * 12;
    const occupation = data.occupation || '';
    const isFarmer = data.is_farmer === 'on' || occupation === 'farmer';
    const isStudent = data.is_student === 'on' || selectedAgeGroup === 'under18';
    const isSelfEmployed = data.is_self_employed === 'on' || occupation === 'self_employed';
    const hasDisability = data.has_disability === 'on';
    const isWomanSpecial = data.is_woman_special === 'on';

    eligibleSchemes = SCHEMES_DB.filter(scheme => {
        // Age check
        if (age < scheme.min_age || age > scheme.max_age) return false;

        // Gender check
        if (scheme.gender !== 'all' && scheme.gender !== gender) return false;

        // State check
        if (scheme.state !== 'all') {
            if (state === 'Other' && scheme.state !== 'all') return false;
            if (state !== 'Other' && scheme.state !== state) return false;
        }

        // Caste check
        if (scheme.caste_category !== 'all' && scheme.caste_category !== caste) return false;

        // Income check (only for adults with income data)
        if (selectedAgeGroup === 'above18' && scheme.income_limit < 99999999) {
            if (income > 0 && income > scheme.income_limit) return false;
        }

        // Occupation check
        if (scheme.occupation !== 'all') {
            if (scheme.occupation === 'farmer' && !isFarmer) return false;
            if (scheme.occupation === 'self_employed' && !isSelfEmployed) return false;
        }

        // Student-only schemes
        if (scheme.student_status && !isStudent && selectedAgeGroup !== 'under18') return false;

        // Disability schemes
        if (scheme.disability_status && !hasDisability) return false;

        // Women-specific schemes
        if (scheme.is_women && gender !== 'female') return false;

        // For children under 3, only show child-relevant schemes
        if (selectedAgeGroup === 'under3') {
            const childTags = ['child welfare', 'nutrition', 'health', 'vaccination', 'girl child'];
            if (!scheme.tags.some(t => childTags.includes(t))) return false;
        }

        // For under 18, focus on education/student schemes
        if (selectedAgeGroup === 'under18') {
            const youthTags = ['education', 'student', 'scholarship', 'child welfare', 'girl child', 'bicycle', 'laptop', 'nutrition', 'health', 'vaccination', 'food', 'insurance'];
            if (!scheme.tags.some(t => youthTags.includes(t))) return false;
        }

        return true;
    });

    renderResults();
    goToStep(3);
}

function renderResults() {
    let filtered = eligibleSchemes;
    if (currentResultFilter !== 'all') {
        if (currentResultFilter === 'Central' || currentResultFilter === 'Tamil Nadu') {
            filtered = filtered.filter(s => s.government === currentResultFilter);
        } else if (currentResultFilter === 'student') {
            filtered = filtered.filter(s => s.tags.some(t => ['education', 'student', 'scholarship'].includes(t)));
        } else if (currentResultFilter === 'farmer') {
            filtered = filtered.filter(s => s.tags.includes('farmer'));
        } else if (currentResultFilter === 'women') {
            filtered = filtered.filter(s => s.tags.includes('women') || s.is_women);
        } else if (currentResultFilter === 'disability') {
            filtered = filtered.filter(s => s.tags.includes('disability'));
        }
    }

    document.getElementById('results-count').innerHTML = `<strong>${filtered.length}</strong> scheme${filtered.length !== 1 ? 's' : ''} found for you`;
    document.getElementById('results-grid').innerHTML = filtered.length
        ? filtered.map(s => schemeCardHTML(s)).join('')
        : `<div class="no-results"><div class="no-results__icon">😔</div><div class="no-results__title">No schemes match this filter</div><div class="no-results__desc">Try selecting a different filter category</div></div>`;
}

function filterResults(filter) {
    currentResultFilter = filter;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    document.querySelector(`.filter-btn[data-filter="${filter}"]`).classList.add('active');
    renderResults();
}

// ===== AI VOICE ASSISTANT =====
let vaIsOpen = false;
let vaIsListening = false;
let recognition = null;
let currentLang = 'en-IN';
let conversationContext = {};

// Toggle Voice Assistant Panel
function toggleVoiceAssistant() {
    vaIsOpen = !vaIsOpen;
    document.getElementById('va-panel').classList.toggle('open', vaIsOpen);
    if (!vaIsOpen && vaIsListening) {
        stopListening();
    }
}

// Change voice language
function changeVoiceLang() {
    currentLang = document.getElementById('va-lang').value;
    const langNames = { 'en-IN': 'English', 'hi-IN': 'Hindi', 'ta-IN': 'Tamil' };
    updateVAStatus(`Language: ${langNames[currentLang]}`);
}

// Update status text
function updateVAStatus(text) {
    document.getElementById('va-status').textContent = text;
}

// ===== SPEECH RECOGNITION =====
function initSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
        console.warn('Speech Recognition not supported');
        return null;
    }
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = currentLang;

    recognition.onstart = () => {
        vaIsListening = true;
        document.getElementById('va-listening').style.display = 'flex';
        document.getElementById('va-mic-btn').classList.add('active');
        document.getElementById('voice-fab').classList.add('listening');
        updateVAStatus('🔴 Listening...');
    };

    recognition.onresult = (event) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
            transcript += event.results[i][0].transcript;
        }
        document.getElementById('va-input').value = transcript;
        if (event.results[event.results.length - 1].isFinal) {
            stopListeningUI();
            if (transcript.trim()) {
                sendVoiceChat();
            }
        }
    };

    recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        stopListeningUI();
        if (event.error === 'no-speech') {
            updateVAStatus('No speech detected. Try again.');
        } else if (event.error === 'not-allowed') {
            updateVAStatus('Microphone access denied');
            addVAMessage('⚠️ Please allow microphone access in your browser settings to use voice input.', 'bot');
        } else {
            updateVAStatus('Error occurred. Try again.');
        }
    };

    recognition.onend = () => {
        stopListeningUI();
    };

    return recognition;
}

function toggleVoiceRecognition() {
    if (vaIsListening) {
        stopListening();
    } else {
        startListening();
    }
}

function startListening() {
    if (!recognition) {
        initSpeechRecognition();
    }
    if (!recognition) {
        addVAMessage('⚠️ Sorry, your browser does not support voice recognition. Please type your question instead.', 'bot');
        return;
    }
    recognition.lang = currentLang;
    try {
        recognition.start();
        if (!vaIsOpen) {
            toggleVoiceAssistant();
        }
    } catch (e) {
        console.error('Recognition start error:', e);
    }
}

function stopListening() {
    if (recognition) {
        try {
            recognition.stop();
        } catch (e) { }
    }
    stopListeningUI();
}

function stopListeningUI() {
    vaIsListening = false;
    document.getElementById('va-listening').style.display = 'none';
    document.getElementById('va-mic-btn').classList.remove('active');
    document.getElementById('voice-fab').classList.remove('listening');
    updateVAStatus('Ready to help');
}

// ===== TEXT-TO-SPEECH =====
function speakText(text) {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const cleanText = text.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
    if (!cleanText) return;

    // Split long text into smaller chunks for better TTS
    const chunks = splitTextForTTS(cleanText);
    chunks.forEach((chunk, i) => {
        const utterance = new SpeechSynthesisUtterance(chunk);
        utterance.lang = currentLang;
        utterance.rate = 0.95;
        utterance.pitch = 1.05;
        utterance.volume = 1;

        // Try to find a good voice for the language
        const voices = window.speechSynthesis.getVoices();
        const langVoice = voices.find(v => v.lang.startsWith(currentLang.split('-')[0]));
        if (langVoice) utterance.voice = langVoice;

        if (i === 0) {
            utterance.onstart = () => updateVAStatus('🔊 Speaking...');
        }
        if (i === chunks.length - 1) {
            utterance.onend = () => updateVAStatus('Ready to help');
        }
        window.speechSynthesis.speak(utterance);
    });
}

function splitTextForTTS(text) {
    const maxChunkLength = 200;
    if (text.length <= maxChunkLength) return [text];
    const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
    const chunks = [];
    let currentChunk = '';
    sentences.forEach(sentence => {
        if ((currentChunk + sentence).length > maxChunkLength && currentChunk) {
            chunks.push(currentChunk.trim());
            currentChunk = sentence;
        } else {
            currentChunk += sentence;
        }
    });
    if (currentChunk.trim()) chunks.push(currentChunk.trim());
    return chunks;
}

// ===== MESSAGES =====
function addVAMessage(content, type, isHTML = false) {
    const container = document.getElementById('va-messages');
    const div = document.createElement('div');
    div.className = `va-msg va-msg--${type}`;

    const avatar = document.createElement('div');
    avatar.className = 'va-msg__avatar';
    avatar.textContent = type === 'bot' ? '🤖' : '👤';

    const contentDiv = document.createElement('div');
    contentDiv.className = 'va-msg__content';
    if (isHTML) {
        contentDiv.innerHTML = content;
    } else {
        contentDiv.innerHTML = `<p>${content}</p>`;
    }

    div.appendChild(avatar);
    div.appendChild(contentDiv);
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
}

function showTyping() {
    const container = document.getElementById('va-messages');
    const div = document.createElement('div');
    div.className = 'va-msg va-msg--bot';
    div.id = 'va-typing-indicator';
    div.innerHTML = `
    <div class="va-msg__avatar">🤖</div>
    <div class="va-msg__content">
      <div class="va-typing"><span></span><span></span><span></span></div>
    </div>`;
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
}

function removeTyping() {
    const el = document.getElementById('va-typing-indicator');
    if (el) el.remove();
}

// ===== SEND MESSAGE =====
function sendVoiceChat() {
    const input = document.getElementById('va-input');
    const msg = input.value.trim();
    if (!msg) return;
    input.value = '';
    addVAMessage(msg, 'user');
    showTyping();
    updateVAStatus('Thinking...');

    setTimeout(() => {
        removeTyping();
        processVoiceQuery(msg);
        updateVAStatus('Ready to help');
    }, 800 + Math.random() * 600);
}

// Quick suggestion
function useSuggestion(text) {
    document.getElementById('va-input').value = text;
    if (!vaIsOpen) toggleVoiceAssistant();
    sendVoiceChat();
}

// ===== AI PROCESSING ENGINE =====
function processVoiceQuery(msg) {
    const lower = msg.toLowerCase();

    // Greeting detection
    if (/^(hi|hello|hey|namaste|vanakkam|namaskar|help|hola)[\s!.,]?$/i.test(lower.trim())) {
        const reply = `<p>Hello! 👋 I'm your <strong>My Rights Assistant</strong>.</p>
      <p>I can help you find government schemes. You can ask me questions like:</p>
      <p>• "Schemes for students"</p>
      <p>• "I am a 25 year old farmer from Tamil Nadu"</p>
      <p>• "Government schemes for women entrepreneurs"</p>
      <p>Or tap a suggestion button below! 👇</p>`;
        addVAMessage(reply, 'bot', true);
        speakText('Hello! I am your My Rights Assistant. I can help you find government schemes. Tell me about yourself or ask about schemes for students, farmers, women, or any category.');
        return;
    }

    // Thank you detection
    if (/\b(thank|thanks|dhanyavaad|nandri)\b/i.test(lower)) {
        const reply = `<p>You're welcome! 😊</p><p>Feel free to ask me anything else about government schemes. I'm always here to help!</p>`;
        addVAMessage(reply, 'bot', true);
        speakText("You're welcome! Feel free to ask me anything else about government schemes.");
        return;
    }

    // How-to / step-by-step guide request
    if (/\b(how to apply|how do i|step by step|guide|process|procedure)\b/i.test(lower)) {
        const reply = `<p><strong>📋 How to Find & Apply for Schemes:</strong></p>
      <p><strong>Step 1:</strong> Tell me about yourself (age, gender, occupation, state)</p>
      <p><strong>Step 2:</strong> I'll find matching schemes for you</p>
      <p><strong>Step 3:</strong> Click on any scheme to view full details</p>
      <p><strong>Step 4:</strong> Use the "Apply Online" link to apply on the official website</p>
      <p>You can also use our <strong>Eligibility Checker</strong> for a detailed match! 🎯</p>`;
        addVAMessage(reply, 'bot', true);
        speakText('Here is a step by step guide. Step 1, Tell me about yourself. Step 2, I will find matching schemes. Step 3, Click on any scheme for details. Step 4, Use the Apply Online link. You can also use our Eligibility Checker.');
        return;
    }

    // Extract profile information from the message
    const profile = extractProfile(lower);

    // Match schemes
    let matches = matchSchemes(profile, lower);

    if (matches.length > 0) {
        // Limit and display results
        const displayCount = Math.min(matches.length, 6);
        const displayed = matches.slice(0, displayCount);

        let replyHTML = `<p>I found <strong>${matches.length} scheme${matches.length > 1 ? 's' : ''}</strong> for you! Here are the top results:</p>`;

        displayed.forEach(s => {
            const badge = s.government === 'Central' ? '🇮🇳 Central' : '🏛️ Tamil Nadu';
            replyHTML += `<div class="va-scheme-card" onclick="openScheme(${s.id})">
        <strong>${badge} ${s.name}</strong>
        <p>💰 ${s.benefits.substring(0, 100)}${s.benefits.length > 100 ? '...' : ''}</p>
      </div>`;
        });

        if (matches.length > displayCount) {
            replyHTML += `<p>...and ${matches.length - displayCount} more! Use the <strong>Eligibility Checker</strong> for complete results. 📋</p>`;
        }

        replyHTML += `<p>🔍 <em>Click any scheme to view full details and apply!</em></p>`;
        addVAMessage(replyHTML, 'bot', true);

        // Speak summary
        const speechText = `I found ${matches.length} schemes for you. The top results include: ${displayed.slice(0, 3).map(s => s.name).join(', ')}. Click on any scheme for more details.`;
        speakText(speechText);

    } else if (hasAnyProfileInfo(profile)) {
        const reply = `<p>I couldn't find exact matches based on your query. 😔</p>
      <p>Try providing more details like:</p>
      <p>• Your <strong>age</strong> (e.g. "I am 25 years old")</p>
      <p>• Your <strong>occupation</strong> (student, farmer, self-employed)</p>
      <p>• Your <strong>state</strong> (e.g. "from Tamil Nadu")</p>
      <p>Or try our quick suggestions below! 👇</p>`;
        addVAMessage(reply, 'bot', true);
        speakText("I couldn't find exact matches. Try providing more details like your age, occupation, or state.");
    } else {
        // No recognizable info — guide the user
        const reply = `<p>I'd love to help! 🤝</p>
      <p>Please tell me about yourself so I can find the best schemes. For example:</p>
      <p>• <em>"I am a 30 year old farmer from Tamil Nadu"</em></p>
      <p>• <em>"Schemes for women entrepreneurs"</em></p>
      <p>• <em>"Education scholarships for students"</em></p>
      <p>You can also tap any <strong>suggestion button</strong> below for quick results.</p>`;
        addVAMessage(reply, 'bot', true);
        speakText("Please tell me about yourself. For example, say: I am a 30 year old farmer from Tamil Nadu. Or you can ask about schemes for students, women, or any category.");
    }
}

// ===== PROFILE EXTRACTION (NLP) =====
function extractProfile(text) {
    const profile = {
        age: null,
        gender: 'all',
        state: 'all',
        isStudent: false,
        isFarmer: false,
        isDisabled: false,
        isWoman: false,
        isSelfEmployed: false,
        isSenior: false,
        category: null
    };

    // Age extraction
    const ageMatch = text.match(/(\d+)\s*(?:year|yr|age|sal|vayasu)/);
    if (ageMatch) profile.age = parseInt(ageMatch[1]);
    if (!profile.age) {
        const numMatch = text.match(/(?:age|aged|i am|i'm)\s*(\d+)/);
        if (numMatch) profile.age = parseInt(numMatch[1]);
    }

    // Gender extraction (includes regional terms)
    if (/\b(female|woman|women|girl|mahila|pen|lady|ladies|she|her|ponnu)\b/.test(text)) {
        profile.gender = 'female';
        profile.isWoman = true;
    } else if (/\b(male|man|men|boy|aan|he|his)\b/.test(text)) {
        profile.gender = 'male';
    }

    // State extraction
    if (/tamil\s*nadu|tn\b|chennai|madurai|coimbatore|trichy|salem|tirunelveli|tamilnadu/.test(text)) {
        profile.state = 'Tamil Nadu';
    }

    // Occupation/Category keywords (includes regional / transliterated terms)
    if (/student|study|college|school|education|scholar|vidyarthi|padhai|padippu|maanavar/.test(text)) {
        profile.isStudent = true;
        profile.category = 'student';
    }
    if (/farmer|farm|agriculture|crop|land|kisan|vivasaayi|uzhavar|khet/.test(text)) {
        profile.isFarmer = true;
        profile.category = 'farmer';
    }
    if (/disab|handicap|differently\s*abled|viklang|maatru\s*thiranali/.test(text)) {
        profile.isDisabled = true;
        profile.category = 'disability';
    }
    if (/self\s*employ|business|entrepreneur|startup|vendor|udyami|vyapaari|thozhil/.test(text)) {
        profile.isSelfEmployed = true;
        profile.category = 'self_employed';
    }
    if (/senior|elderly|old\s*age|pension|retired|vriddh|muthiyor/.test(text)) {
        profile.isSenior = true;
        profile.category = 'senior';
    }
    if (/health|hospital|medical|insurance|bima|kaapeettu|swasthya/.test(text)) {
        profile.category = profile.category || 'health';
    }
    if (/housing|home|house|ghar|veedu|awas/.test(text)) {
        profile.category = profile.category || 'housing';
    }
    if (/child|baby|infant|bacha|kuzhanthai/.test(text)) {
        profile.category = profile.category || 'child';
    }
    if (/girl\s*child|daughter|beti|magal/.test(text)) {
        profile.category = profile.category || 'girl_child';
    }
    if (/widow|vidhwa|manaivi\s*izhantha/.test(text)) {
        profile.isWoman = true;
        profile.gender = 'female';
        profile.category = profile.category || 'widow';
    }
    if (/maternity|pregnant|garbhvati|karppini/.test(text)) {
        profile.isWoman = true;
        profile.gender = 'female';
        profile.category = profile.category || 'maternity';
    }

    return profile;
}

function hasAnyProfileInfo(profile) {
    return profile.age || profile.gender !== 'all' || profile.state !== 'all' ||
        profile.isStudent || profile.isFarmer || profile.isDisabled ||
        profile.isWoman || profile.isSelfEmployed || profile.isSenior || profile.category;
}

// ===== SCHEME MATCHING =====
function matchSchemes(profile, rawText) {
    let matches = SCHEMES_DB.filter(s => {
        // Age filter
        if (profile.age !== null && (profile.age < s.min_age || profile.age > s.max_age)) return false;

        // Gender filter
        if (s.gender !== 'all' && profile.gender !== 'all' && s.gender !== profile.gender) return false;

        // State filter
        if (s.state !== 'all' && profile.state !== 'all' && s.state !== profile.state) return false;

        // Disability specific
        if (s.disability_status && !profile.isDisabled) return false;

        // Women specific
        if (s.is_women && !profile.isWoman && profile.gender !== 'female') return false;

        // Occupation based
        if (s.occupation === 'farmer' && !profile.isFarmer) return false;
        if (s.occupation === 'self_employed' && !profile.isSelfEmployed) return false;

        return true;
    });

    // Category-specific filtering for relevance
    if (profile.category) {
        const categoryMatches = matches.filter(s => {
            switch (profile.category) {
                case 'student':
                    return s.tags.some(t => ['education', 'student', 'scholarship', 'laptop', 'bicycle'].includes(t)) || s.student_status;
                case 'farmer':
                    return s.tags.includes('farmer') || s.tags.includes('agriculture');
                case 'disability':
                    return s.tags.includes('disability') || s.disability_status;
                case 'self_employed':
                    return s.tags.some(t => ['self employed', 'business', 'startup', 'vendor'].includes(t));
                case 'senior':
                    return s.tags.some(t => ['pension', 'elderly'].includes(t));
                case 'health':
                    return s.tags.some(t => ['health', 'insurance'].includes(t));
                case 'housing':
                    return s.tags.includes('housing');
                case 'child':
                    return s.tags.some(t => ['child welfare', 'nutrition', 'vaccination'].includes(t));
                case 'girl_child':
                    return s.tags.some(t => ['girl child', 'child welfare'].includes(t));
                case 'widow':
                    return s.tags.some(t => ['widow', 'pension', 'women'].includes(t));
                case 'maternity':
                    return s.tags.some(t => ['maternity', 'health', 'women'].includes(t));
                default:
                    return true;
            }
        });
        if (categoryMatches.length > 0) matches = categoryMatches;
    }

    // Also do text search against the raw query
    if (matches.length === 0) {
        const words = rawText.split(/\s+/).filter(w => w.length > 2);
        matches = SCHEMES_DB.filter(s => {
            const searchable = `${s.name} ${s.description} ${s.category} ${s.tags.join(' ')}`.toLowerCase();
            return words.some(w => searchable.includes(w));
        });
    }

    // Score and sort by relevance
    matches.sort((a, b) => {
        let scoreA = 0, scoreB = 0;
        if (profile.isStudent) {
            if (a.tags.some(t => ['education', 'student', 'scholarship'].includes(t))) scoreA += 3;
            if (b.tags.some(t => ['education', 'student', 'scholarship'].includes(t))) scoreB += 3;
        }
        if (profile.isFarmer) {
            if (a.tags.includes('farmer')) scoreA += 3;
            if (b.tags.includes('farmer')) scoreB += 3;
        }
        if (profile.isWoman || profile.gender === 'female') {
            if (a.tags.includes('women') || a.is_women) scoreA += 2;
            if (b.tags.includes('women') || b.is_women) scoreB += 2;
        }
        if (profile.state === 'Tamil Nadu') {
            if (a.state === 'Tamil Nadu') scoreA += 1;
            if (b.state === 'Tamil Nadu') scoreB += 1;
        }
        return scoreB - scoreA;
    });

    return matches;
}

// Legacy chatbot support — redirect to new voice assistant
function toggleChat() { toggleVoiceAssistant(); }
function sendChat() { sendVoiceChat(); }

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    initCategories();
    initFeatured();
});
