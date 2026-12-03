document.addEventListener("DOMContentLoaded", function () {
    initThemeToggle();
    initContactForm();
    initNutritionQuiz();
});

function initThemeToggle() {
    var themeBtn = document.getElementById("themeToggleBtn");
    if (!themeBtn) return;

    var savedTheme = localStorage.getItem("nutriwise-theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark-theme");
        themeBtn.textContent = "☀️ Light";
        themeBtn.setAttribute("aria-pressed", "true");
    } else {
        themeBtn.setAttribute("aria-pressed", "false");
    }

    themeBtn.addEventListener("click", function () {
        document.body.classList.toggle("dark-theme");
        var isDark = document.body.classList.contains("dark-theme");

        if (isDark) {
            themeBtn.textContent = "☀️ Light";
            themeBtn.setAttribute("aria-pressed", "true");
            localStorage.setItem("nutriwise-theme", "dark");
        } else {
            themeBtn.textContent = "🌙 Dark";
            themeBtn.setAttribute("aria-pressed", "false");
            localStorage.setItem("nutriwise-theme", "light");
        }
    });
}

function initContactForm() {
    var contactForm = document.getElementById("feedbackForm");
    if (!contactForm) return;

    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        var nameInput = document.getElementById("userName");
        var emailInput = document.getElementById("userEmail");
        var messageInput = document.getElementById("userMessage");
        var statusMsg = document.getElementById("formStatus");

        var nameVal = nameInput ? nameInput.value.trim() : "";
        var emailVal = emailInput ? emailInput.value.trim() : "";
        var msgVal = messageInput ? messageInput.value.trim() : "";

        if (!nameVal || !emailVal || !msgVal) {
            statusMsg.style.display = "block";
            statusMsg.style.backgroundColor = "#FEE2E2";
            statusMsg.style.color = "#DC2626";
            statusMsg.textContent = "⚠️ Please fill in all required fields.";
            return;
        }

        if (!emailInput || !emailInput.checkValidity()) {
            statusMsg.style.display = "block";
            statusMsg.style.backgroundColor = "#FEE2E2";
            statusMsg.style.color = "#DC2626";
            statusMsg.textContent = "⚠️ Please enter a valid email address.";
            return;
        }

        statusMsg.style.display = "block";
        statusMsg.style.backgroundColor = "#DCFCE7";
        statusMsg.style.color = "#16A34A";
        statusMsg.textContent = "✅ Thanks, " + nameVal + ". The form passed local validation. This demo does not send or store messages.";

        contactForm.reset();
    });
}

function initNutritionQuiz() {
    var quizBtn = document.getElementById("submitQuizBtn");
    if (!quizBtn) return;

    quizBtn.addEventListener("click", function () {
        var score = 0;
        var total = 3;

        var q1 = document.querySelector('input[name="q1"]:checked');
        var q2 = document.querySelector('input[name="q2"]:checked');
        var q3 = document.querySelector('input[name="q3"]:checked');

        var feedbackBox = document.getElementById("quizFeedback");
        if (!feedbackBox) return;

        if (!q1 || !q2 || !q3) {
            feedbackBox.style.display = "block";
            feedbackBox.style.backgroundColor = "#FEF3C7";
            feedbackBox.style.color = "#D97706";
            feedbackBox.textContent = "Please answer all 3 questions before submitting!";
            return;
        }

        if (q1.value === "b") score++;
        if (q2.value === "b") score++;
        if (q3.value === "a") score++;

        feedbackBox.style.display = "block";
        if (score === 3) {
            feedbackBox.style.backgroundColor = "#DCFCE7";
            feedbackBox.style.color = "#16A34A";
            feedbackBox.textContent = "🎉 Excellent! Perfect Score: 3/3. You have great nutrition awareness!";
        } else if (score >= 1) {
            feedbackBox.style.backgroundColor = "#FEF3C7";
            feedbackBox.style.color = "#D97706";
            feedbackBox.textContent = "👍 Good effort! You scored " + score + "/3. Review the guide above to master the concepts.";
        } else {
            feedbackBox.style.backgroundColor = "#FEE2E2";
            feedbackBox.style.color = "#DC2626";
            feedbackBox.textContent = "Score: " + score + "/3. Read the balanced diet plate guide above and try again!";
        }
    });
}
