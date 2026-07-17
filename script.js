/* ======================================
   JLPT MASTER
   script.js
====================================== */

// Current page
let currentPage = "dashboard";

// =============================
// Page Navigation
// =============================

function showPage(pageName) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageName).classList.add("active");
    currentPage = pageName;
}

// =============================
// Render Vocabulary
// =============================

function loadVocabulary(list = vocabulary) {

    const container = document.getElementById("vocabularyList");

    container.innerHTML = "";

    list.forEach(word => {

        container.innerHTML += `
        <div class="word-card">

            <h2>${word.japanese}</h2>

            <h3>${word.hiragana}</h3>

            <p><strong>Romaji:</strong> ${word.romaji}</p>

            <p><strong>Meaning:</strong> ${word.english}</p>

            <hr>

            <p><strong>Example</strong></p>

            <p>${word.example}</p>

            <p>${word.exampleRomaji}</p>

            <p>${word.translation}</p>

            <button onclick="speak('${word.japanese}')">
                🔊 Listen
            </button>

            <button onclick="addFavorite('${word.japanese}')">
                ❤️ Favorite
            </button>

        </div>
        `;
    });

}

// =============================
// Render Kanji
// =============================

function loadKanji() {

    const container = document.getElementById("kanjiList");

    container.innerHTML = "";

    kanji.forEach(item => {

        container.innerHTML += `
        <div class="kanji-card">

            <div class="kanji">${item.kanji}</div>

            <p><strong>Meaning:</strong> ${item.meaning}</p>

            <p><strong>Onyomi:</strong> ${item.onyomi}</p>

            <p><strong>Kunyomi:</strong> ${item.kunyomi}</p>

            <p><strong>Example:</strong> ${item.example}</p>

            <p>${item.romaji}</p>

            <button onclick="speak('${item.example}')">
                🔊 Listen
            </button>

        </div>
        `;
    });

}

// =============================
// Search Vocabulary
// =============================

function searchVocabulary() {

    const text = document
        .getElementById("searchVocabulary")
        .value
        .toLowerCase();

    const filtered = vocabulary.filter(word =>

        word.japanese.includes(text) ||

        word.hiragana.includes(text) ||

        word.romaji.toLowerCase().includes(text) ||

        word.english.toLowerCase().includes(text)

    );

    loadVocabulary(filtered);

}

// =============================
// Speech
// =============================

function speak(text) {

    if (!window.speechSynthesis) {

        alert("Speech is not supported in this browser.");

        return;

    }

    speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = "ja-JP";

    speech.rate = 0.9;

    speech.pitch = 1;

    speech.volume = 1;

    speechSynthesis.speak(speech);

}

// =============================
// Dark Mode
// =============================

function toggleDarkMode() {

    document.body.classList.toggle("dark");

    localStorage.setItem(
        "theme",
        document.body.classList.contains("dark")
    );

}

// Restore theme

if (localStorage.getItem("theme") === "true") {

    document.body.classList.add("dark");

}

// =============================
// Favorites
// =============================

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

function addFavorite(word) {

    if (!favorites.includes(word)) {

        favorites.push(word);

        localStorage.setItem(
            "favorites",
            JSON.stringify(favorites)
        );

        alert(word + " added to Favorites ❤️");

    } else {

        alert("Already in Favorites");

    }

}

// =============================
// Statistics
// =============================

function updateDashboard() {

    const cards = document.querySelectorAll(".card p");

    if (cards.length >= 3) {

        cards[0].innerHTML =
            vocabulary.length + " Words";

        cards[1].innerHTML =
            kanji.length + " Kanji";

        cards[2].innerHTML =
            favorites.length + " Favorites";

    }

}

// =============================
// Init
// =============================

window.onload = function () {

    loadVocabulary();

    loadKanji();

    updateDashboard();

};  