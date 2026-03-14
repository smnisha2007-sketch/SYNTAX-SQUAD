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



// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
  initCategories();
  initFeatured();
});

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
  const langNames = { 'en-IN': 'English', 'hi-IN': 'हिन्दी', 'ta-IN': 'தமிழ்' };
  updateVAStatus(`${langNames[currentLang]}`);
  updateSuggestions();
  updateWelcomeMessage();
  updateInputPlaceholder();
}

// Update status text
function updateVAStatus(text) {
  document.getElementById('va-status').textContent = text;
}

// Update suggestion chips based on selected language
function updateSuggestions() {
  const lang = getLang();
  const container = document.getElementById('va-suggestions');
  container.innerHTML = lang.suggestions.map(s =>
    `<button class="va-chip" onclick="useSuggestion('${s.text.replace(/'/g, "\\'")}')"> ${s.icon} ${s.label}</button>`
  ).join('');
}

// Update welcome message when language changes
function updateWelcomeMessage() {
  const lang = getLang();
  const container = document.getElementById('va-messages');
  // Replace the initial welcome message
  const firstMsg = container.querySelector('.va-msg--bot .va-msg__content');
  if (firstMsg) {
    firstMsg.innerHTML = lang.welcomeHTML;
  }
}

// Update input placeholder
function updateInputPlaceholder() {
  const lang = getLang();
  document.getElementById('va-input').placeholder = lang.inputPlaceholder;
  const stopBtn = document.getElementById('va-stop-btn');
  if (stopBtn) stopBtn.textContent = lang.stopBtn;
  const listenText = document.querySelector('.va-listening__text');
  if (listenText) listenText.textContent = lang.listeningText;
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
    updateVAStatus(getLang().listening);
  };

  recognition.onresult = (event) => {
    let transcript = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript;
    }
    document.getElementById('va-input').value = transcript;
    // Auto-detect language from Tamil/Hindi script in transcript
    if (event.results[event.results.length - 1].isFinal) {
      autoDetectLanguage(transcript);
      stopListeningUI();
      if (transcript.trim()) {
        sendVoiceChat();
      }
    }
  };

  recognition.onerror = (event) => {
    const lang = getLang();
    console.error('Speech recognition error:', event.error);
    stopListeningUI();
    if (event.error === 'no-speech') {
      updateVAStatus(lang.noSpeech);
    } else if (event.error === 'not-allowed') {
      updateVAStatus(lang.micDenied);
      addVAMessage(lang.micWarning, 'bot');
    } else {
      updateVAStatus(lang.micError);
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
    addVAMessage(getLang().noSupport, 'bot');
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

// Auto-detect language from text script
function autoDetectLanguage(text) {
  const tamilPattern = /[\u0B80-\u0BFF]/;
  const hindiPattern = /[\u0900-\u097F]/;
  if (tamilPattern.test(text) && currentLang !== 'ta-IN') {
    currentLang = 'ta-IN';
    document.getElementById('va-lang').value = 'ta-IN';
    updateSuggestions();
    updateInputPlaceholder();
  } else if (hindiPattern.test(text) && currentLang !== 'hi-IN') {
    currentLang = 'hi-IN';
    document.getElementById('va-lang').value = 'hi-IN';
    updateSuggestions();
    updateInputPlaceholder();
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
  updateVAStatus(getLang().readyToHelp);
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
    // Slower rate for Tamil for clearer pronunciation
    utterance.rate = currentLang === 'ta-IN' ? 0.85 : 0.95;
    utterance.pitch = 1.05;
    utterance.volume = 1;

    // Find the best voice for the selected language
    const voices = window.speechSynthesis.getVoices();
    const langCode = currentLang.split('-')[0];
    // Prefer exact locale match first, then language family match
    let bestVoice = voices.find(v => v.lang === currentLang);
    if (!bestVoice) bestVoice = voices.find(v => v.lang.startsWith(langCode));
    if (bestVoice) utterance.voice = bestVoice;

    const lang = getLang();
    if (i === 0) {
      utterance.onstart = () => updateVAStatus(lang.speaking);
    }
    if (i === chunks.length - 1) {
      utterance.onend = () => updateVAStatus(lang.readyToHelp);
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
  // Auto-detect language from typed text
  autoDetectLanguage(msg);
  addVAMessage(msg, 'user');
  showTyping();
  const lang = getLang();
  updateVAStatus(lang.thinking);

  setTimeout(() => {
    removeTyping();
    processVoiceQuery(msg);
    updateVAStatus(lang.readyToHelp);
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
  const lang = getLang();

  // Greeting detection (language-aware)
  const greetPattern = GREETING_PATTERNS[currentLang] || GREETING_PATTERNS['en-IN'];
  if (greetPattern.test(lower.trim())) {
    addVAMessage(lang.greetingHTML, 'bot', true);
    speakText(lang.greetingSpeech);
    return;
  }

  // Thank you detection (language-aware)
  const thankPattern = THANK_PATTERNS[currentLang] || THANK_PATTERNS['en-IN'];
  if (thankPattern.test(lower)) {
    addVAMessage(lang.thankHTML, 'bot', true);
    speakText(lang.thankSpeech);
    return;
  }

  // How-to / step-by-step guide request (language-aware)
  const guidePattern = GUIDE_PATTERNS[currentLang] || GUIDE_PATTERNS['en-IN'];
  if (guidePattern.test(lower)) {
    addVAMessage(lang.guideHTML, 'bot', true);
    speakText(lang.guideSpeech);
    return;
  }

  // Extract profile information (with multilingual keyword support)
  const profile = extractProfile(lower);
  // Also extract from native script keywords for Tamil/Hindi
  extractMultilingualProfile(msg, profile);

  // Match schemes
  let matches = matchSchemes(profile, lower);

  if (matches.length > 0) {
    const displayCount = Math.min(matches.length, 6);
    const displayed = matches.slice(0, displayCount);

    let replyHTML = `<p>${lang.foundSchemes(matches.length)}</p>`;

    displayed.forEach(s => {
      const badge = s.government === 'Central' ? '🇮🇳 Central' : '🏛️ Tamil Nadu';
      replyHTML += `<div class="va-scheme-card" onclick="openScheme(${s.id})">
        <strong>${badge} ${s.name}</strong>
        <p>💰 ${s.benefits.substring(0, 100)}${s.benefits.length > 100 ? '...' : ''}</p>
      </div>`;
    });

    if (matches.length > displayCount) {
      replyHTML += `<p>${lang.moreSchemes(matches.length - displayCount)}</p>`;
    }

    replyHTML += `<p>${lang.clickDetails}</p>`;
    addVAMessage(replyHTML, 'bot', true);

    const names = displayed.slice(0, 3).map(s => s.name).join(', ');
    speakText(lang.foundSpeech(matches.length, names));

  } else if (hasAnyProfileInfo(profile)) {
    addVAMessage(lang.noMatchHTML, 'bot', true);
    speakText(lang.noMatchSpeech);
  } else {
    addVAMessage(lang.fallbackHTML, 'bot', true);
    speakText(lang.fallbackSpeech);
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

  // Age extraction (supports Tamil/Hindi age terms)
  const ageMatch = text.match(/(\d+)\s*(?:year|yr|age|sal|vayasu|வயது|வயசு|साल|वर्ष)/);
  if (ageMatch) profile.age = parseInt(ageMatch[1]);
  if (!profile.age) {
    const numMatch = text.match(/(?:age|aged|i am|i'm|எனக்கு|நான்|मैं|मेरा)\s*(\d+)/);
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

// Extract profile from native Tamil/Hindi script keywords
function extractMultilingualProfile(originalText, profile) {
  // Select keyword set based on current language
  let keywords = null;
  if (currentLang === 'ta-IN') keywords = TAMIL_KEYWORDS;
  else if (currentLang === 'hi-IN') keywords = HINDI_KEYWORDS;
  else return; // English already handled by extractProfile

  if (keywords.student.test(originalText)) { profile.isStudent = true; profile.category = profile.category || 'student'; }
  if (keywords.farmer.test(originalText)) { profile.isFarmer = true; profile.category = profile.category || 'farmer'; }
  if (keywords.women.test(originalText)) { profile.isWoman = true; profile.gender = 'female'; profile.category = profile.category || 'women'; }
  if (keywords.health.test(originalText)) { profile.category = profile.category || 'health'; }
  if (keywords.senior.test(originalText)) { profile.isSenior = true; profile.category = profile.category || 'senior'; }
  if (keywords.disability.test(originalText)) { profile.isDisabled = true; profile.category = profile.category || 'disability'; }
  if (keywords.selfEmployed.test(originalText)) { profile.isSelfEmployed = true; profile.category = profile.category || 'self_employed'; }
  if (keywords.housing.test(originalText)) { profile.category = profile.category || 'housing'; }
  if (keywords.child.test(originalText)) { profile.category = profile.category || 'child'; }
  if (keywords.girlChild.test(originalText)) { profile.category = profile.category || 'girl_child'; }

  // Tamil state detection
  if (/தமிழ்நாடு|தமிழ்நாட்டில்|சென்னை|மதுரை|கோயம்புத்தூர்/.test(originalText)) {
    profile.state = 'Tamil Nadu';
  }
  // Tamil gender detection
  if (/பெண்|பொண்ணு|அம்மா/.test(originalText)) {
    profile.gender = 'female'; profile.isWoman = true;
  } else if (/ஆண்|பையன்/.test(originalText)) {
    profile.gender = 'male';
  }
  // Tamil age extraction
  const taAgeMatch = originalText.match(/(\d+)\s*(?:வயது|வயசு)/);
  if (taAgeMatch && !profile.age) profile.age = parseInt(taAgeMatch[1]);

  // Hindi state detection
  if (/तमिल\s*नाडु|तमिलनाडु|चेन्नई/.test(originalText)) {
    profile.state = 'Tamil Nadu';
  }
  // Hindi gender detection
  if (/महिला|औरत|लड़की|माता/.test(originalText)) {
    profile.gender = 'female'; profile.isWoman = true;
  } else if (/पुरुष|आदमी|लड़का/.test(originalText)) {
    profile.gender = 'male';
  }
  // Hindi age extraction
  const hiAgeMatch = originalText.match(/(\d+)\s*(?:साल|वर्ष)/);
  if (hiAgeMatch && !profile.age) profile.age = parseInt(hiAgeMatch[1]);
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
