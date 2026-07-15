// ============================================
// STUDENT DASHBOARD - Complete JavaScript
// ============================================

// ===== 1. LIVE CLOCK & GREETING =====
function updateClock() {
  const now = new Date();
  const timeStr = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  document.getElementById("liveTime").textContent = `🕐 ${timeStr}`;
}
setInterval(updateClock, 1000);
updateClock();

// ===== 2. USER GREETING & LOGIN =====
let currentUser = null;

document.getElementById("loginBtn").addEventListener("click", () => {
  document.getElementById("loginModal").classList.add("show");
});

document.querySelector(".close-modal").addEventListener("click", () => {
  document.getElementById("loginModal").classList.remove("show");
});

document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("studentName").value;
  const email = document.getElementById("studentEmail").value;

  currentUser = { name, email };
  document.getElementById("userGreeting").textContent = `👋 ${name}`;
  document.getElementById("loginBtn").textContent = "Logout";
  document.getElementById("loginModal").classList.remove("show");

  // Update streak
  updateStreak();
});

// ===== 3. STUDY STREAK (Local Storage) =====
function updateStreak() {
  let streak = localStorage.getItem("studyStreak") || 0;
  const lastDate = localStorage.getItem("lastStudyDate");
  const today = new Date().toDateString();

  if (lastDate === today) {
    // Already logged today
  } else if (lastDate && new Date(lastDate) < new Date(today) - 86400000) {
    // Missed a day, reset streak
    streak = 0;
  } else {
    streak = parseInt(streak) + 1;
    localStorage.setItem("studyStreak", streak);
  }

  localStorage.setItem("lastStudyDate", today);
  document.getElementById("studyStreak").textContent =
    `🔥 ${streak} days streak`;
}

// Initialize streak
updateStreak();

// ===== 4. TO-DO LIST =====
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";
    li.innerHTML = `
            <span onclick="toggleTask(${index})">${task.text}</span>
            <button class="delete-task" onclick="deleteTask(${index})">✕</button>
        `;
    taskList.appendChild(li);
  });

  document.getElementById("taskCount").textContent = `${tasks.length} tasks`;
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

document.getElementById("addTaskBtn").addEventListener("click", () => {
  const input = document.getElementById("taskInput");
  const text = input.value.trim();
  if (text) {
    tasks.push({ text, completed: false });
    renderTasks();
    input.value = "";
    input.focus();
  }
});

document.getElementById("taskInput").addEventListener("keypress", (e) => {
  if (e.key === "Enter") document.getElementById("addTaskBtn").click();
});

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

renderTasks();

// ===== 5. QUIZ GAME =====
const questions = [
  {
    question: "What does CSS stand for?",
    options: [
      "Cascading Style Sheets",
      "Creative Style System",
      "Computer Style Sheets",
      "Colorful Style Sheets",
    ],
    correct: 0,
  },
  {
    question: "Which programming language is used for web development?",
    options: ["Python", "Java", "JavaScript", "C++"],
    correct: 2,
  },
  {
    question: "What is the capital of France?",
    options: ["London", "Paris", "Berlin", "Madrid"],
    correct: 1,
  },
  {
    question: "What is 7 × 8?",
    options: ["48", "56", "64", "72"],
    correct: 1,
  },
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Hyper Transfer Markup Language",
      "Home Tool Markup Language",
    ],
    correct: 0,
  },
];

let currentQuestionIndex = 0;
let score = 0;
let answered = false;

function loadQuestion() {
  const q = questions[currentQuestionIndex];
  document.getElementById("questionDisplay").innerHTML = `
        <p class="question-text">${q.question}</p>
        <div class="options" id="optionsContainer">
            ${q.options
              .map(
                (opt, idx) => `
                <button class="option-btn" onclick="checkAnswer(${idx})">${opt}</button>
            `,
              )
              .join("")}
        </div>
    `;
  answered = false;
}

document.getElementById("newQuestionBtn").addEventListener("click", () => {
  currentQuestionIndex = (currentQuestionIndex + 1) % questions.length;
  loadQuestion();
  document.getElementById("scoreDisplay").textContent = `Score: ${score}`;
});

function checkAnswer(selected) {
  if (answered) return;
  answered = true;

  const q = questions[currentQuestionIndex];
  const buttons = document.querySelectorAll(".option-btn");

  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.correct) {
      btn.classList.add("correct");
    } else if (idx === selected && selected !== q.correct) {
      btn.classList.add("wrong");
    }
  });

  if (selected === q.correct) {
    score++;
    document.getElementById("scoreDisplay").textContent = `Score: ${score}`;
  }
}

// Load first question
loadQuestion();

// ===== 6. STUDY TIMER =====
let timerInterval = null;
let minutes = 25;
let seconds = 0;
let isRunning = false;

function updateTimerDisplay() {
  document.getElementById("timerMinutes").textContent = String(
    minutes,
  ).padStart(2, "0");
  document.getElementById("timerSeconds").textContent = String(
    seconds,
  ).padStart(2, "0");
}

function startTimer() {
  if (isRunning) return;
  isRunning = true;
  document.getElementById("timerStatus").textContent = "▶️ Running";
  document.getElementById("timerStatus").style.color = "#2ecc71";

  timerInterval = setInterval(() => {
    if (seconds === 0) {
      if (minutes === 0) {
        clearInterval(timerInterval);
        isRunning = false;
        document.getElementById("timerStatus").textContent = "⏰ Done!";
        document.getElementById("timerStatus").style.color = "#e74c3c";
        alert("🎉 Study session complete! Take a break!");
        return;
      }
      minutes--;
      seconds = 59;
    } else {
      seconds--;
    }
    updateTimerDisplay();
  }, 1000);
}

document.getElementById("startTimer").addEventListener("click", () => {
  if (isRunning) {
    clearInterval(timerInterval);
    isRunning = false;
    document.getElementById("timerStatus").textContent = "⏸️ Paused";
    document.getElementById("timerStatus").style.color = "#f39c12";
  } else {
    startTimer();
  }
});

document.getElementById("resetTimer").addEventListener("click", () => {
  clearInterval(timerInterval);
  isRunning = false;
  minutes = 25;
  seconds = 0;
  updateTimerDisplay();
  document.getElementById("timerStatus").textContent = "⏸️ Paused";
  document.getElementById("timerStatus").style.color = "#f39c12";
});

document.getElementById("setPomodoro").addEventListener("click", () => {
  clearInterval(timerInterval);
  isRunning = false;
  minutes = 25;
  seconds = 0;
  updateTimerDisplay();
  document.getElementById("timerStatus").textContent = "🍅 Pomodoro Ready";
  document.getElementById("timerStatus").style.color = "#3498db";
});

// ===== 7. MOTIVATIONAL QUOTES =====
const quotes = [
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
  },
  {
    text: "Education is the most powerful weapon to change the world.",
    author: "Nelson Mandela",
  },
  {
    text: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt",
  },
  {
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill",
  },
  {
    text: "The only impossible journey is the one you never begin.",
    author: "Tony Robbins",
  },
  {
    text: "It does not matter how slowly you go as long as you do not stop.",
    author: "Confucius",
  },
  {
    text: "The beautiful thing about learning is that nobody can take it away from you.",
    author: "B.B. King",
  },
  {
    text: "Strive not to be a success, but rather to be of value.",
    author: "Albert Einstein",
  },
  {
    text: "The mind is not a vessel to be filled, but a fire to be kindled.",
    author: "Plutarch",
  },
  {
    text: "You are never too old to set another goal or to dream a new dream.",
    author: "C.S. Lewis",
  },
];

let quoteIndex = 0;

function loadQuote() {
  const quote = quotes[quoteIndex];
  document.getElementById("quoteDisplay").textContent = `"${quote.text}"`;
  document.getElementById("quoteAuthor").textContent = `- ${quote.author}`;
  document.getElementById("quoteCount").textContent =
    `${quoteIndex + 1}/${quotes.length}`;
}

document.getElementById("newQuoteBtn").addEventListener("click", () => {
  quoteIndex = (quoteIndex + 1) % quotes.length;
  loadQuote();
});

loadQuote();

// ===== 8. THEME CHANGER =====
document.querySelectorAll(".theme-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const theme = btn.dataset.theme;
    document.body.className = theme;
    document.getElementById("themeName").textContent =
      theme.charAt(0).toUpperCase() + theme.slice(1);

    // Update active state
    document
      .querySelectorAll(".theme-btn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    // Save to localStorage
    localStorage.setItem("theme", theme);
  });
});

// Load saved theme
const savedTheme = localStorage.getItem("theme") || "light";
document.querySelector(`[data-theme="${savedTheme}"]`)?.click();

// Brightness control
document.getElementById("brightnessSlider").addEventListener("input", (e) => {
  const value = e.target.value;
  document.body.style.filter = `brightness(${value}%)`;
  document.getElementById("brightnessValue").textContent = `${value}%`;
});

// ===== 9. GRADE CALCULATOR =====
function calculateGrade() {
  const s1 = parseFloat(document.getElementById("score1").value);
  const s2 = parseFloat(document.getElementById("score2").value);
  const s3 = parseFloat(document.getElementById("score3").value);

  if (isNaN(s1) || isNaN(s2) || isNaN(s3)) {
    alert("Please enter all three scores!");
    return;
  }

  const avg = (s1 + s2 + s3) / 3;
  let grade, emoji, color;

  if (avg >= 90) {
    grade = "A+";
    emoji = "🌟";
    color = "#2ecc71";
  } else if (avg >= 80) {
    grade = "A";
    emoji = "⭐";
    color = "#27ae60";
  } else if (avg >= 70) {
    grade = "B";
    emoji = "📘";
    color = "#3498db";
  } else if (avg >= 60) {
    grade = "C";
    emoji = "📙";
    color = "#f39c12";
  } else if (avg >= 50) {
    grade = "D";
    emoji = "📕";
    color = "#e67e22";
  } else {
    grade = "F";
    emoji = "💔";
    color = "#e74c3c";
  }

  document.getElementById("gradeResult").textContent = `${emoji} ${grade}`;
  document.getElementById("gradeResult").style.color = color;

  const details = document.getElementById("gradeDetails");
  details.innerHTML = `
        <h3 style="color: ${color}">${emoji} Grade: ${grade}</h3>
        <p>Average: ${avg.toFixed(1)}%</p>
        <p>Scores: ${s1}%, ${s2}%, ${s3}%</p>
        <p>${avg >= 50 ? "🎉 Congratulations! You passed!" : "📚 Keep studying! You can do it!"}</p>
    `;
  details.classList.add("show");
}

document
  .getElementById("calculateGrade")
  .addEventListener("click", calculateGrade);

document.getElementById("clearScores").addEventListener("click", () => {
  document
    .querySelectorAll(".grade-inputs input")
    .forEach((inp) => (inp.value = ""));
  document.getElementById("gradeResult").textContent = "-";
  document.getElementById("gradeDetails").classList.remove("show");
});

// Allow Enter key in grade inputs
document.querySelectorAll(".grade-inputs input").forEach((inp) => {
  inp.addEventListener("keypress", (e) => {
    if (e.key === "Enter") calculateGrade();
  });
});

// ===== 10. KEYBOARD SHORTCUTS =====
document.addEventListener("keydown", (e) => {
  // Ctrl + N: New Quote
  if (e.ctrlKey && e.key === "n") {
    e.preventDefault();
    document.getElementById("newQuoteBtn").click();
  }
  // Ctrl + Q: New Question
  if (e.ctrlKey && e.key === "q") {
    e.preventDefault();
    document.getElementById("newQuestionBtn").click();
  }
  // Ctrl + Space: Toggle Timer
  if (e.ctrlKey && e.key === " ") {
    e.preventDefault();
    document.getElementById("startTimer").click();
  }
});

// ===== 11. LOCAL STORAGE CLEANUP =====
// Clear old streak if user hasn't logged in (optional)
console.log("🚀 Student Dashboard loaded successfully!");

// ===== 12. PROGRESS SAVING =====
// Save quiz score and task completion status periodically
setInterval(() => {
  localStorage.setItem("quizScore", score);
}, 30000);

// Load saved quiz score
const savedScore = localStorage.getItem("quizScore");
if (savedScore) {
  score = parseInt(savedScore);
  document.getElementById("scoreDisplay").textContent = `Score: ${score}`;
}
