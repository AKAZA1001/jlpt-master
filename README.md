# Master Japanese — JLPT N5 & N4 Learning Portal

Master Japanese is a premium, glassmorphic React + TypeScript educational portal designed to help students study JLPT N5 and N4 Japanese levels. The application is highly interactive and features pronunciation tools, tracing canvases, multiple-choice quizzes, listening practices, and study charts.

---

## 🚀 Key Features

1. **Dashboard (🏠)**: Quick links to all 10 study widgets and core stats counters matching your visual blueprints.
2. **Hiragana Chart (あ)**: Learn the basic 46 phonetic characters with audio pronunciation clicks.
3. **Katakana Chart (ア)**: Learn script for foreign loan words with audio pronunciation clicks.
4. **Vocabulary List (📖)**: Study N5 & N4 vocabulary, grouped dynamically into categories (Greetings, Numbers, Food, Family, Time, Verbs, Adjectives). Toggle the *Show Romaji* checkbox to hide/show spelling aids.
5. **Kanji Grid (漢)**: Study 249 kanji characters with Onyomi, Kunyomi readings, meanings, and an interactive HTML5 calligraphy drawing board canvas.
6. **Grammar Accordions (📝)**: Explanations and examples for 20 core grammar patterns (X is Y, conditional ば, permission てもいい, etc.) complete with study tips and speaker audio buttons.
7. **Listening Practice (🎧)**: Dictation drills where you listen to spoken vocabulary and select the correct translation choice.
8. **Flashcards (🃏)**: SRS card drills to study vocabulary or kanji with interactive 3D card flips.
9. **Quiz Mode (✏️)**: Custom settings to configure multiple-choice tests across kana, vocabulary, kanji, or grammar.
10. **Progress Statistics (📊)**: Monitor completion charts, weekly minutes studied, and unlock milestone badges (e.g. "Streak Master").

---

## 🛠️ Technology Stack
- **Framework**: React 18, TypeScript, Vite 8
- **Styling**: Modern Vanilla CSS variables with dark theme support
- **Icons**: Lucide Icons
- **Speech**: Web Speech Synthesis API (TTS)

---

## 📦 How to Run Locally

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Start local development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.
3. **Compile build production bundle**:
   ```bash
   npm run build
   ```

---

## 🐙 How to Deploy to GitHub

I have initialized a local Git repository and committed all your changes. To push this repository to your GitHub account, follow these simple steps:

1. **Create a new repository on GitHub**:
   - Go to [github.com/new](https://github.com/new).
   - Name your repository (e.g. `jlpt-master`).
   - Leave it empty (do **NOT** check "Add a README", "Add .gitignore", or "Choose a license" since they are already present locally).
   - Click **Create repository**.

2. **Add Remote & Push**:
   Open a terminal in this project folder and run:
   ```bash
   # 1. Rename the default branch to main
   git branch -M main

   # 2. Add your GitHub repository as the remote origin
   # (Replace '<your-username>' and '<repo-name>' with your actual account details)
   git remote add origin https://github.com/<your-username>/<repo-name>.git

   # 3. Push your committed code to GitHub
   git push -u origin main
   ```
