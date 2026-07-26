document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- Mobile nav toggle ---------- */
var navToggle = document.getElementById('navToggle');
var siteNav = document.getElementById('siteNav');

navToggle.addEventListener('click', function () {
  siteNav.classList.toggle('open');
});

siteNav.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    siteNav.classList.remove('open');
  });
});

/* ---------- Doctor data ---------- */
var doctor = {
  name: 'Dr. Shashank Raj Pokharel',
  specialization: 'Neuropsychiatrist',
  nmc: '14450',
  mbbs: 'MBBS from Manipal College of Medical Sciences (MCOMS), Pokhara, Nepal',
  md: 'MD in Psychiatry from B.P. Koirala Institute of Health Sciences (BPKIHS), Ghopa, Dharan, Nepal',
  phone: '980-4313744',
  email: 'shashankpokharel744@gmail.com',
  schedule: [
    { time: '9:00 AM to 10:00 AM', places: ['Kripa Pharmacy', 'Nava Durga Pharmacy', 'Panta Pharmacy', 'Jhapa Chowk'] },
    { time: '10:00 AM to 11:00 AM', places: ['Timsina Pharmacy'] },
    { time: '12:30 PM to 1:30 PM', places: ['Timsina Pharmacy', 'Kripa Pharmacy', 'Nava Durga Pharmacy'] },
    { time: '2:00 PM to 5:00 PM', places: ['Kankai Hospital, Birtamode (Medical Director)'] }
  ],
  experience: [
    { years: '2008 - 2014', place: 'Manipal College of Medical Sciences, Pokhara' },
    { years: '2016 - 2020', place: 'B.P. Koirala Institute of Health Sciences (BPKIHS), Dharan' },
    { years: '2020 - 2021', place: 'Ilam Hospital, Ilam' },
    { years: '2021 - 2023', place: 'Mechi Zonal Hospital (Mechi Anchal Hospital), Bhadrapur' },
    { years: '2022 - 2026', place: 'Kankai Hospital, Birtamode — Medical Director' }
  ],
  article: {
    title: 'World Suicide Prevention Day 2020',
    source: 'The Himalayan Times',
    url: 'https://thehimalayantimes.com/kathmandu/world-suicide-prevention-day-2020'
  }
};

function scheduleText() {
  return doctor.schedule
    .map(function (s) {
      return s.time + ' — ' + s.places.join(' & ');
    })
    .join('\n');
}

function experienceText() {
  return doctor.experience
    .map(function (e) {
      return e.years + ' — ' + e.place;
    })
    .join('\n');
}

function placesText() {
  var all = [];
  doctor.schedule.forEach(function (s) {
    s.places.forEach(function (p) {
      if (all.indexOf(p) === -1) all.push(p);
    });
  });
  return all.join('\n');
}

/* ---------- Chatbot rules ---------- */
var rules = [
  {
    keywords: ['hi', 'hello', 'hey', 'namaste'],
    reply: function () {
      return 'Hello! I can tell you about ' + doctor.name + '’s timing, location, or contact details. What would you like to know?';
    }
  },
  {
    keywords: ['time', 'timing', 'hour', 'when', 'schedule', 'open', 'available', 'availability'],
    reply: function () {
      return doctor.name + '’s working hours:\n' + scheduleText();
    }
  },
  {
    keywords: ['where', 'location', 'hospital', 'pharmacy', 'meet', 'place', 'address', 'clinic'],
    reply: function () {
      return 'You can meet ' + doctor.name + ' at:\n' + scheduleText();
    }
  },
  {
    keywords: ['contact', 'phone', 'number', 'call', 'email', 'mail'],
    reply: function () {
      return 'You can reach ' + doctor.name + ' at:\nPhone: ' + doctor.phone + '\nEmail: ' + doctor.email;
    }
  },
  {
    keywords: ['qualification', 'degree', 'mbbs', 'md', 'education', 'study', 'nmc', 'registration'],
    reply: function () {
      return doctor.name + '’s qualifications:\n' + doctor.mbbs + '\n' + doctor.md + '\nNMC Registration No: ' + doctor.nmc;
    }
  },
  {
    keywords: ['specialize', 'specializes', 'specializing', 'specialization', 'specialty', 'psychiatry', 'psychiatric', 'psychiatrist', 'neuro', 'neurological', 'expert', 'field'],
    reply: function () {
      return doctor.name + ' is a ' + doctor.specialization + ', specializing in neurological and psychiatric conditions.';
    }
  },
  {
    keywords: ['experience', 'career', 'worked', 'work', 'hospitals', 'history', 'timeline'],
    reply: function () {
      return doctor.name + '’s work experience:\n' + experienceText();
    }
  },
  {
    keywords: ['article', 'publication', 'publications', 'media', 'press', 'news', 'suicide', 'himalayan'],
    reply: function () {
      return doctor.name + ' was featured in ' + doctor.article.source + ': "' + doctor.article.title + '"\n' + doctor.article.url;
    }
  },
  {
    keywords: ['who', 'name'],
    reply: function () {
      return 'This is the assistant for ' + doctor.name + ', a ' + doctor.specialization + ' (NMC Reg. No: ' + doctor.nmc + ').';
    }
  },
  {
    keywords: ['thanks', 'thank'],
    reply: function () {
      return 'You’re welcome! Feel free to ask anything else about timing, location, or contact details.';
    }
  }
];

function hasKeyword(text, keyword) {
  var pattern = new RegExp('(^|[^a-z])' + keyword + '($|[^a-z])', 'i');
  return pattern.test(text);
}

function getBotReply(message) {
  var text = message.toLowerCase();
  for (var i = 0; i < rules.length; i++) {
    var rule = rules[i];
    for (var j = 0; j < rule.keywords.length; j++) {
      if (hasKeyword(text, rule.keywords[j])) {
        return rule.reply();
      }
    }
  }
  return 'I’m not sure about that. You can ask me about his timing, location/hospital, qualifications, or contact details.';
}

/* ---------- Chatbot UI ---------- */
var chatbotToggle = document.getElementById('chatbotToggle');
var chatbotWindow = document.getElementById('chatbotWindow');
var chatbotClose = document.getElementById('chatbotClose');
var chatbotMessages = document.getElementById('chatbotMessages');
var chatbotForm = document.getElementById('chatbotForm');
var chatbotInput = document.getElementById('chatbotInput');
var chatbotQuick = document.getElementById('chatbotQuick');

var quickQuestions = ['What is his timing?', 'Where can I meet him?', 'Contact details?', 'Work experience?'];

function addMessage(text, sender) {
  var div = document.createElement('div');
  div.className = 'msg ' + (sender === 'user' ? 'msg-user' : 'msg-bot');
  div.textContent = text;
  chatbotMessages.appendChild(div);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function renderQuickQuestions() {
  chatbotQuick.innerHTML = '';
  quickQuestions.forEach(function (q) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'quick-btn';
    btn.textContent = q;
    btn.addEventListener('click', function () {
      handleUserMessage(q);
    });
    chatbotQuick.appendChild(btn);
  });
}

function handleUserMessage(text) {
  if (!text.trim()) return;
  addMessage(text, 'user');
  var reply = getBotReply(text);
  setTimeout(function () {
    addMessage(reply, 'bot');
  }, 300);
}

chatbotToggle.addEventListener('click', function () {
  var isOpen = chatbotWindow.classList.toggle('open');
  if (isOpen && chatbotMessages.children.length === 0) {
    addMessage('Hi, I’m the virtual assistant for ' + doctor.name + '. Ask me about timing, location, or contact details.', 'bot');
    renderQuickQuestions();
  }
});

chatbotClose.addEventListener('click', function () {
  chatbotWindow.classList.remove('open');
});

chatbotForm.addEventListener('submit', function (e) {
  e.preventDefault();
  var value = chatbotInput.value;
  chatbotInput.value = '';
  handleUserMessage(value);
});
