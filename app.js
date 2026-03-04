// ─── THEME ────────────────────────────────────────────────────────────────────
(function () {
  if (localStorage.getItem("siteTema") === "acik") {
    document.body.classList.add("light-theme");
  }
})();

function toggleTheme() {
  document.body.classList.toggle("light-theme");
  localStorage.setItem("siteTema",
    document.body.classList.contains("light-theme") ? "acik" : "koyu"
  );
}

// ─── BANDS DATA ───────────────────────────────────────────────────────────────
const bands = [
  {
    name: "The Cranberries",
    leadSinger: "Dolores O'Riordan",
    formedYear: 1989,
    hitSongs: ["Zombie", "Linger", "Dreams"],
    imageUrl: "https://ichef.bbci.co.uk/ace/ws/640/cpsprodpb/17571/production/_99610659_9d7f2d91-14ea-474b-a453-557785bcb669.jpg.webp",
  },
  {
    name: "Dire Straits",
    leadSinger: "Mark Knopfler",
    formedYear: 1977,
    hitSongs: ["Sultans of Swing", "Money for Nothing", "Brothers in Arms"],
    imageUrl: "https://www.udiscovermusic.com/wp-content/uploads/2020/11/Mark-Knopfler-GettyImages-88426318-1000x600.jpg",
  },
  {
    name: "Green Day",
    leadSinger: "Billie Joe Armstrong",
    formedYear: 1987,
    hitSongs: ["Boulevard of Broken Dreams", "American Idiot", "Wake Me Up When September Ends"],
    imageUrl: "https://www.billboard.com/wp-content/uploads/2025/04/green-day-uk-portrait-2005-billboard-1548.jpg",
  },
  {
    name: "Metallica",
    leadSinger: "James Hetfield",
    formedYear: 1981,
    hitSongs: ["Enter Sandman", "Master of Puppets", "Nothing Else Matters"],
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Metallica_at_The_O2_Arena_London_2008.jpg/1200px-Metallica_at_The_O2_Arena_London_2008.jpg",
  },
  {
    name: "Nirvana",
    leadSinger: "Kurt Cobain",
    formedYear: 1987,
    hitSongs: ["Smells Like Teen Spirit", "Come As You Are", "Heart-Shaped Box"],
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Nirvana_around_1992.jpg/1200px-Nirvana_around_1992.jpg",
  },
  {
    name: "Rage Against the Machine",
    leadSinger: "Zack de la Rocha",
    formedYear: 1991,
    hitSongs: ["Killing in the Name", "Bulls on Parade", "Wake Up"],
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Rage_Against_the_Machine_-_de_la_Rocha.jpg/800px-Rage_Against_the_Machine_-_de_la_Rocha.jpg",
  },
  {
    name: "AC/DC",
    leadSinger: "Brian Johnson",
    formedYear: 1973,
    hitSongs: ["Highway to Hell", "Back in Black", "Thunderstruck"],
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/AC_DC_band_2015.jpg/1200px-AC_DC_band_2015.jpg",
  },
  {
    name: "Foo Fighters",
    leadSinger: "Dave Grohl",
    formedYear: 1994,
    hitSongs: ["Everlong", "Best of You", "The Pretender"],
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Foo_Fighters_-_Rock_in_Rio_2019.jpg/1200px-Foo_Fighters_-_Rock_in_Rio_2019.jpg",
  },
];

// ─── MOOD RECOMMENDER ─────────────────────────────────────────────────────────
const moodBuckets = [
  { min: 0, max: 20, mood: "😌 Chill", color: "#61dafb", songs: [
    { title: "Brothers in Arms", artist: "Dire Straits" },
    { title: "Linger", artist: "The Cranberries" },
    { title: "Nothing Else Matters", artist: "Metallica" },
    { title: "Romeo and Juliet", artist: "Dire Straits" },
    { title: "Come As You Are", artist: "Nirvana" },
  ]},
  { min: 21, max: 45, mood: "😔 Melancholic", color: "#a78bfa", songs: [
    { title: "Ode to My Family", artist: "The Cranberries" },
    { title: "Dreams", artist: "The Cranberries" },
    { title: "Heart-Shaped Box", artist: "Nirvana" },
    { title: "Wake Me Up When September Ends", artist: "Green Day" },
    { title: "Boulevard of Broken Dreams", artist: "Green Day" },
  ]},
  { min: 46, max: 70, mood: "😄 Happy", color: "#2dca76", songs: [
    { title: "Walk of Life", artist: "Dire Straits" },
    { title: "Sultans of Swing", artist: "Dire Straits" },
    { title: "Everlong", artist: "Foo Fighters" },
    { title: "Best of You", artist: "Foo Fighters" },
    { title: "American Idiot", artist: "Green Day" },
  ]},
  { min: 71, max: 100, mood: "⚡ Energetic", color: "#eb6594", songs: [
    { title: "Enter Sandman", artist: "Metallica" },
    { title: "Killing in the Name", artist: "Rage Against the Machine" },
    { title: "Thunderstruck", artist: "AC/DC" },
    { title: "Highway to Hell", artist: "AC/DC" },
    { title: "Smells Like Teen Spirit", artist: "Nirvana" },
    { title: "Bulls on Parade", artist: "Rage Against the Machine" },
    { title: "The Pretender", artist: "Foo Fighters" },
    { title: "Master of Puppets", artist: "Metallica" },
  ]},
];

function getMoodBucket(val) {
  return moodBuckets.find(b => val >= b.min && val <= b.max);
}

function updateMoodLabel() {
  const slider = document.getElementById("moodSlider");
  const label  = document.getElementById("moodLabel");
  if (!slider || !label) return;
  const bucket = getMoodBucket(parseInt(slider.value));
  label.textContent = bucket.mood;
  label.style.color = bucket.color;
}

function recommendByMood() {
  const slider = document.getElementById("moodSlider");
  const result = document.getElementById("moodResult");
  if (!slider || !result) return;
  const bucket = getMoodBucket(parseInt(slider.value));
  const pick   = bucket.songs[Math.floor(Math.random() * bucket.songs.length)];
  result.innerHTML = `
    <div class="mood-pick" style="border-color:${bucket.color}20;background:${bucket.color}0d">
      <div class="mood-pick-badge" style="background:${bucket.color}22;color:${bucket.color}">${bucket.mood}</div>
      <div class="mood-pick-title">🎵 ${pick.title}</div>
      <div class="mood-pick-artist">${pick.artist}</div>
    </div>
  `;
}

// ─── TRIVIA QUIZ ──────────────────────────────────────────────────────────────
const allQuestions = [
  { q: "Which band recorded 'Sultans of Swing'?", options: ["The Cranberries", "Dire Straits", "Nirvana", "AC/DC"], answer: 1 },
  { q: "Who was the lead singer of The Cranberries?", options: ["Courtney Love", "Shirley Manson", "Dolores O'Riordan", "Alanis Morissette"], answer: 2 },
  { q: "In what year did Metallica form?", options: ["1977", "1981", "1985", "1989"], answer: 1 },
  { q: "Which band's breakthrough was 'Smells Like Teen Spirit'?", options: ["Green Day", "Foo Fighters", "Rage Against the Machine", "Nirvana"], answer: 3 },
  { q: "'Killing in the Name' is by which band?", options: ["Metallica", "AC/DC", "Rage Against the Machine", "Foo Fighters"], answer: 2 },
  { q: "Dave Grohl founded Foo Fighters after leaving which band?", options: ["Pearl Jam", "Nirvana", "Soundgarden", "Alice in Chains"], answer: 1 },
  { q: "AC/DC's 'Back in Black' was dedicated to which late vocalist?", options: ["Bon Scott", "Cliff Burton", "Layne Staley", "Kurt Cobain"], answer: 0 },
  { q: "Which Cranberries song has a loud 'zombie' chant in the chorus?", options: ["Linger", "Dreams", "Zombie", "Ode to My Family"], answer: 2 },
  { q: "Mark Knopfler is famous for playing guitar with his…", options: ["A pick", "Fingers", "A slide", "A bow"], answer: 1 },
  { q: "Which AC/DC song opens with the iconic 'dun-dun-dun' riff?", options: ["Back in Black", "Highway to Hell", "Thunderstruck", "You Shook Me All Night Long"], answer: 2 },
  { q: "Rage Against the Machine's genre is best described as…", options: ["Pop punk", "Grunge", "Rap metal", "Folk rock"], answer: 2 },
  { q: "Green Day's 'American Idiot' is which type of release?", options: ["Single", "EP", "Concept album", "Live album"], answer: 2 },
];

let quizState = { current: 0, score: 0, answered: false, questions: [] };

function shuffleArray(arr) { return [...arr].sort(() => Math.random() - 0.5); }

function startQuiz() {
  quizState = { current: 0, score: 0, answered: false, questions: shuffleArray(allQuestions).slice(0, 7) };
  renderQuestion();
}

function renderQuestion() {
  const box = document.getElementById("quizBox");
  if (!box) return;
  const { current, score, questions } = quizState;

  if (current >= questions.length) {
    const pct   = Math.round((score / questions.length) * 100);
    const emoji = pct >= 80 ? "🏆" : pct >= 50 ? "🎸" : "🥁";
    const msg   = pct >= 80 ? "Rock legend! You know your music." : pct >= 50 ? "Solid knowledge! Keep listening." : "Time to explore more music! 🎧";
    box.innerHTML = `
      <div class="quiz-result">
        <div class="quiz-result-emoji">${emoji}</div>
        <div class="quiz-result-score">${score} <span style="color:var(--muted);font-size:1.5rem">/ ${questions.length}</span></div>
        <div class="quiz-result-pct">${pct}% correct</div>
        <p class="quiz-result-msg">${msg}</p>
        <button class="quiz-start-btn" onclick="startQuiz()">Play Again ↺</button>
      </div>
    `;
    return;
  }

  const q = questions[current];
  quizState.answered = false;

  box.innerHTML = `
    <div class="quiz-header">
      <span class="quiz-progress">Q${current + 1} / ${questions.length}</span>
      <span class="quiz-score-live">⭐ ${score}</span>
    </div>
    <div class="quiz-track">
      <div class="quiz-track-fill" style="width:${(current / questions.length) * 100}%"></div>
    </div>
    <div class="quiz-question">${q.q}</div>
    <div class="quiz-options">
      ${q.options.map((opt, i) => `
        <button class="quiz-option" onclick="selectAnswer(${i})" data-index="${i}">
          <span class="quiz-opt-letter">${String.fromCharCode(65 + i)}</span>
          <span>${opt}</span>
        </button>`).join("")}
    </div>
    <div id="quizFeedback" class="quiz-feedback"></div>
  `;
}

function selectAnswer(chosen) {
  if (quizState.answered) return;
  quizState.answered = true;
  const q       = quizState.questions[quizState.current];
  const correct = q.answer;
  const isRight = chosen === correct;
  if (isRight) quizState.score++;

  document.querySelectorAll(".quiz-option").forEach((btn, i) => {
    btn.disabled = true;
    if (i === correct) btn.classList.add("correct");
    else if (i === chosen && !isRight) btn.classList.add("wrong");
  });

  const fb = document.getElementById("quizFeedback");
  fb.textContent = isRight ? "✅ Correct!" : `❌ Answer: ${q.options[correct]}`;
  fb.className   = "quiz-feedback " + (isRight ? "fb-correct" : "fb-wrong");

  setTimeout(() => { quizState.current++; renderQuestion(); }, 1500);
}

// ─── RANDOM SONG ──────────────────────────────────────────────────────────────
function randomSong() {
  const songs = [
    "Dire Straits — Sultans of Swing", "The Cranberries — Linger",
    "Dire Straits — Money for Nothing", "The Cranberries — Dreams",
    "Dire Straits — Walk of Life", "The Cranberries — Ode to My Family",
    "Dire Straits — Romeo and Juliet",
  ];
  const el = document.getElementById("songResult");
  if (confirm("Are you ready for a random masterpiece?")) {
    el.textContent = `🎵  ${songs[Math.floor(Math.random() * songs.length)]}  🎵\n\nhave fun!`;
  } else {
    el.textContent = "maybe next time then…";
  }
}

// ─── BAND CARD HELPERS ────────────────────────────────────────────────────────
function renderBandCard(band, container) {
  container.style.display = "block";
  container.innerHTML = `
    <div class="band-inner">
      <img src="${band.imageUrl}" alt="${band.name}">
      <div>
        <h2>${band.name}</h2>
        <p><span class="label">🎤 Vocal:</span> ${band.leadSinger}</p>
        <p><span class="label">📅 Since:</span> ${band.formedYear}</p>
        <p class="label" style="margin-top:0.4rem">🎧 Best songs:</p>
        <ul>${band.hitSongs.map(s => `<li>${s}</li>`).join("")}</ul>
      </div>
    </div>
    <button onclick="closeBandProfile()" style="width:100%;margin-top:1rem;padding:0.6rem;border-radius:8px;background:var(--red);color:white;font-weight:600;cursor:pointer;border:none;font-family:inherit">
      Close ✕
    </button>
  `;
}

let currentBandIndex = parseInt(localStorage.getItem("kayitliSira") || "0");

function showBandProfile() {
  renderBandCard(bands[currentBandIndex], document.getElementById("bandCard"));
  currentBandIndex = (currentBandIndex + 1) % bands.length;
  localStorage.setItem("kayitliSira", currentBandIndex);
}

function closeBandProfile() {
  const c = document.getElementById("bandCard");
  if (c) c.style.display = "none";
}

function searchBand() {
  const query = document.getElementById("searchInput").value.toLowerCase().trim();
  const card  = document.getElementById("bandCard");
  if (!query) { card.style.display = "none"; return; }
  const found = bands.find(b => b.name.toLowerCase().includes(query));
  if (found) {
    renderBandCard(found, card);
  } else {
    card.style.display = "block";
    card.innerHTML = `<p style="color:var(--red);text-align:center;padding:0.5rem">No band found for "<em>${query}</em>" 🎸</p>`;
  }
}

// ─── iTunes API ───────────────────────────────────────────────────────────────
async function fetchFromAPI() {
  const name    = document.getElementById("apiSearchInput").value.trim();
  const resultBox = document.getElementById("apiResult");
  if (!name) { resultBox.innerHTML = `<p class="error-msg">Please type an artist name first.</p>`; return; }
  resultBox.innerHTML = `<p class="status-msg">🎵 Searching…</p>`;
  try {
    const res  = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(name)}&entity=song&limit=5`);
    const data = await res.json();
    if (!data.results.length) { resultBox.innerHTML = `<p class="error-msg">No results for "${name}".</p>`; return; }
    resultBox.innerHTML = data.results.map((song, i) => `
      <div class="api-track" style="animation-delay:${i * 0.07}s">
        <img src="${song.artworkUrl100}" alt="${song.trackName}">
        <div>
          <div class="track-name">${song.trackName}</div>
          <div class="track-album">${song.artistName} · ${song.collectionName}</div>
        </div>
      </div>`).join("");
  } catch { resultBox.innerHTML = `<p class="error-msg">Connection error — check your internet.</p>`; }
}

// ─── COUNTRY API ──────────────────────────────────────────────────────────────
async function fetchCountry() {
  const name      = document.getElementById("countryInput").value.trim();
  const resultBox = document.getElementById("countryResult");
  if (!name) { resultBox.innerHTML = `<p class="error-msg">Enter a country name.</p>`; return; }
  resultBox.innerHTML = `<p class="status-msg">🌍 Searching…</p>`;
  try {
    const res = await fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(name)}`);
    if (!res.ok) { resultBox.innerHTML = `<p class="error-msg">Country not found!</p>`; return; }
    const c = (await res.json())[0];
    resultBox.innerHTML = `
      <div class="country-card">
        <img src="${c.flags.png}" alt="${c.name.common} flag">
        <div>
          <h3>${c.name.common}</h3>
          <p><strong>🏛️ Capital:</strong> ${c.capital ? c.capital[0] : "N/A"}</p>
          <p><strong>👥 Population:</strong> ${c.population.toLocaleString()}</p>
          <p><strong>🌐 Region:</strong> ${c.region}</p>
        </div>
      </div>
      <button onclick="closeCountryCard()" style="width:100%;margin-top:0.6rem;padding:0.5rem;background:var(--red);color:white;border:none;border-radius:8px;font-weight:600;cursor:pointer;font-family:inherit">Close ✕</button>
    `;
  } catch { resultBox.innerHTML = `<p class="error-msg">Error! Check your connection.</p>`; }
}

function closeCountryCard() {
  document.getElementById("countryResult").innerHTML = "";
  document.getElementById("countryInput").value = "";
}

// ─── CONTACT FORM ─────────────────────────────────────────────────────────────
function sendMessage() {
  const name = document.getElementById("nameBox")?.value.trim();
  const msg  = document.getElementById("messageBox")?.value.trim();
  const fb   = document.getElementById("feedback");
  if (!fb) return;
  if (!name) { fb.textContent = "Please enter your name!"; fb.className = "error"; fb.style.display = "block"; return; }
  if (!msg)  { fb.textContent = "Don't forget to write a song recommendation!"; fb.className = "error"; fb.style.display = "block"; return; }
  fb.textContent = `Thanks ${name}! We got your message 🎵`;
  fb.className = "success";
  fb.style.display = "block";
  setTimeout(() => {
    document.getElementById("nameBox").value = "";
    document.getElementById("messageBox").value = "";
    fb.style.display = "none";
  }, 3000);
}
function message() { sendMessage(); }