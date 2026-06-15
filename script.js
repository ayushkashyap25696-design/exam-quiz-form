// Quiz Questions - General Knowledge (10 Questions)
const generalQuestions = [
    {
        question: "What is the capital of France?",
        options: ["London", "Berlin", "Paris", "Madrid"],
        correctAnswer: 2
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        correctAnswer: 1
    },
    {
        question: "What is the largest ocean on Earth?",
        options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
        correctAnswer: 3
    },
    {
        question: "Who wrote 'Romeo and Juliet'?",
        options: ["Jane Austen", "Mark Twain", "William Shakespeare", "Charles Dickens"],
        correctAnswer: 2
    },
    {
        question: "What is the chemical symbol for Gold?",
        options: ["Go", "Au", "Gd", "Ag"],
        correctAnswer: 1
    },
    {
        question: "Which is the largest continent by area?",
        options: ["Africa", "Europe", "Asia", "North America"],
        correctAnswer: 2
    },
    {
        question: "How many sides does a hexagon have?",
        options: ["5", "6", "7", "8"],
        correctAnswer: 1
    },
    {
        question: "Who is the author of 'To Kill a Mockingbird'?",
        options: ["Harper Lee", "George Orwell", "F. Scott Fitzgerald", "Ernest Hemingway"],
        correctAnswer: 0
    },
    {
        question: "What is the smallest prime number?",
        options: ["0", "1", "2", "3"],
        correctAnswer: 2
    },
    {
        question: "Which element has the chemical symbol Fe?",
        options: ["Fluorine", "Francium", "Iron", "Fermium"],
        correctAnswer: 2
    }
];

// Biology Questions
const biologyQuestions = [
    {
        question: "What is the basic unit of life?",
        options: ["Atom", "Cell", "Molecule", "Tissue"],
        correctAnswer: 1
    },
    {
        question: "Which organelle is responsible for photosynthesis?",
        options: ["Mitochondria", "Chloroplast", "Nucleus", "Ribosome"],
        correctAnswer: 1
    },
    {
        question: "What is the largest organ in the human body?",
        options: ["Brain", "Heart", "Liver", "Skin"],
        correctAnswer: 3
    },
    {
        question: "How many chromosomes do humans have?",
        options: ["23", "46", "48", "52"],
        correctAnswer: 1
    },
    {
        question: "Which blood type is universal donor?",
        options: ["A", "B", "AB", "O"],
        correctAnswer: 3
    },
    {
        question: "What is the process by which plants make their own food?",
        options: ["Respiration", "Photosynthesis", "Fermentation", "Decomposition"],
        correctAnswer: 1
    },
    {
        question: "Which hormone regulates blood sugar levels?",
        options: ["Adrenaline", "Insulin", "Cortisol", "Thyroxine"],
        correctAnswer: 1
    },
    {
        question: "What is the study of living organisms called?",
        options: ["Geology", "Biology", "Astronomy", "Chemistry"],
        correctAnswer: 1
    },
    {
        question: "How many chambers does a human heart have?",
        options: ["2", "3", "4", "5"],
        correctAnswer: 2
    },
    {
        question: "Which protein carries oxygen in blood?",
        options: ["Collagen", "Hemoglobin", "Keratin", "Elastin"],
        correctAnswer: 1
    }
];

// Chemistry Questions
const chemistryQuestions = [
    {
        question: "What is the chemical formula for water?",
        options: ["H2O", "CO2", "O2", "H2O2"],
        correctAnswer: 0
    },
    {
        question: "What is the most abundant element in the universe?",
        options: ["Oxygen", "Carbon", "Hydrogen", "Nitrogen"],
        correctAnswer: 2
    },
    {
        question: "What is the atomic number of Carbon?",
        options: ["4", "6", "8", "12"],
        correctAnswer: 1
    },
    {
        question: "What is the pH of pure water?",
        options: ["5", "6", "7", "8"],
        correctAnswer: 2
    },
    {
        question: "Which metal is liquid at room temperature?",
        options: ["Iron", "Mercury", "Gold", "Silver"],
        correctAnswer: 1
    },
    {
        question: "What is the process of gaining electrons?",
        options: ["Oxidation", "Reduction", "Sublimation", "Evaporation"],
        correctAnswer: 1
    },
    {
        question: "What is the chemical formula for salt?",
        options: ["NaCl", "KCl", "MgCl", "CaCl"],
        correctAnswer: 0
    },
    {
        question: "How many valence electrons does Oxygen have?",
        options: ["4", "5", "6", "7"],
        correctAnswer: 2
    },
    {
        question: "What is the heaviest naturally occurring element?",
        options: ["Plutonium", "Uranium", "Thorium", "Americium"],
        correctAnswer: 1
    },
    {
        question: "What is the chemical formula for carbon dioxide?",
        options: ["C2O", "CO", "CO2", "C2O2"],
        correctAnswer: 2
    }
];

// Physics Questions
const physicsQuestions = [
    {
        question: "What is the SI unit of force?",
        options: ["Joule", "Newton", "Watt", "Pascal"],
        correctAnswer: 1
    },
    {
        question: "What is the speed of light?",
        options: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "600,000 km/s"],
        correctAnswer: 0
    },
    {
        question: "What is the formula for kinetic energy?",
        options: ["E = mc²", "E = mgh", "E = ½mv²", "E = qV"],
        correctAnswer: 2
    },
    {
        question: "What is the acceleration due to gravity?",
        options: ["9.8 m/s²", "19.6 m/s²", "4.9 m/s²", "14.7 m/s²"],
        correctAnswer: 0
    },
    {
        question: "What is Newton's first law of motion?",
        options: ["F = ma", "Objects at rest stay at rest", "Action-reaction", "Energy conservation"],
        correctAnswer: 1
    },
    {
        question: "What is the SI unit of energy?",
        options: ["Watt", "Joule", "Newton", "Pascal"],
        correctAnswer: 1
    },
    {
        question: "What is the wavelength of visible light range?",
        options: ["400-700 nm", "100-400 nm", "700-1000 nm", "200-500 nm"],
        correctAnswer: 0
    },
    {
        question: "What is the relationship between voltage and current?",
        options: ["Ohm's Law", "Coulomb's Law", "Faraday's Law", "Ampere's Law"],
        correctAnswer: 0
    },
    {
        question: "What is the SI unit of pressure?",
        options: ["Newton", "Joule", "Pascal", "Watt"],
        correctAnswer: 2
    },
    {
        question: "What is the period of Earth's orbit around the Sun?",
        options: ["365 days", "366 days", "360 days", "370 days"],
        correctAnswer: 0
    }
];

// History Questions
const historyQuestions = [
    {
        question: "In which year did World War II end?",
        options: ["1943", "1944", "1945", "1946"],
        correctAnswer: 2
    },
    {
        question: "Who was the first President of the United States?",
        options: ["John Adams", "Thomas Jefferson", "George Washington", "James Madison"],
        correctAnswer: 2
    },
    {
        question: "In which year did the Titanic sink?",
        options: ["1910", "1911", "1912", "1913"],
        correctAnswer: 2
    },
    {
        question: "Who wrote the Declaration of Independence?",
        options: ["Benjamin Franklin", "Thomas Jefferson", "John Adams", "James Madison"],
        correctAnswer: 1
    },
    {
        question: "In which year did the Berlin Wall fall?",
        options: ["1987", "1988", "1989", "1990"],
        correctAnswer: 2
    },
    {
        question: "Who was the first European to reach India by sea?",
        options: ["Christopher Columbus", "Vasco da Gama", "Ferdinand Magellan", "Bartolomeu Dias"],
        correctAnswer: 1
    },
    {
        question: "In which year did India gain independence?",
        options: ["1945", "1946", "1947", "1948"],
        correctAnswer: 2
    },
    {
        question: "Who was the leader of Nazi Germany?",
        options: ["Benito Mussolini", "Adolf Hitler", "Francisco Franco", "Joseph Stalin"],
        correctAnswer: 1
    },
    {
        question: "In which year was the Magna Carta signed?",
        options: ["1115", "1215", "1315", "1415"],
        correctAnswer: 1
    },
    {
        question: "Who discovered America?",
        options: ["Leif Erikson", "Christopher Columbus", "Amerigo Vespucci", "John Cabot"],
        correctAnswer: 1
    }
];

// Geography Questions
const geographyQuestions = [
    {
        question: "What is the capital of Japan?",
        options: ["Osaka", "Kyoto", "Tokyo", "Yokohama"],
        correctAnswer: 2
    },
    {
        question: "Which is the longest river in the world?",
        options: ["Amazon", "Nile", "Yangtze", "Mississippi"],
        correctAnswer: 1
    },
    {
        question: "What is the smallest country in the world?",
        options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
        correctAnswer: 1
    },
    {
        question: "Which continent is the coldest?",
        options: ["Arctic", "Antarctica", "Greenland", "Siberia"],
        correctAnswer: 1
    },
    {
        question: "What is the capital of Australia?",
        options: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
        correctAnswer: 2
    },
    {
        question: "Which mountain range has Mount Everest?",
        options: ["Alps", "Andes", "Himalayas", "Rockies"],
        correctAnswer: 2
    },
    {
        question: "What is the most populous country?",
        options: ["India", "China", "USA", "Indonesia"],
        correctAnswer: 0
    },
    {
        question: "Which desert is the largest in the world?",
        options: ["Sahara", "Arabian", "Kalahari", "Antarctic"],
        correctAnswer: 0
    },
    {
        question: "What is the capital of Brazil?",
        options: ["Rio de Janeiro", "São Paulo", "Brasília", "Salvador"],
        correctAnswer: 2
    },
    {
        question: "Which lake is the deepest in the world?",
        options: ["Baikal", "Tanganyika", "Superior", "Victoria"],
        correctAnswer: 0
    }
];

// Question Sets by Subject
const allQuestions = {
    general: generalQuestions,
    biology: biologyQuestions,
    chemistry: chemistryQuestions,
    physics: physicsQuestions,
    history: historyQuestions,
    geography: geographyQuestions
};

// Global Variables
let currentQuestionIndex = 0;
let userAnswers = [];
let score = 0;
let loggedInUser = null;
let currentSubject = null;
let quizQuestions = [];

// Demo user accounts (in real application, use backend/database)
const demoUsers = [
    { email: "user@example.com", password: "password123", name: "Demo User" },
    { email: "admin@example.com", password: "admin123", name: "Admin User" }
];

// Check if user is already logged in on page load
function checkLoginStatus() {
    const storedUser = localStorage.getItem('loggedInUser');
    if (storedUser) {
        loggedInUser = JSON.parse(storedUser);
        showSubjectSection();
    } else {
        showLoginSection();
    }
}

// Show Login Section
function showLoginSection() {
    document.getElementById('loginSection').style.display = 'flex';
    document.getElementById('subjectSection').style.display = 'none';
    document.getElementById('quizSection').style.display = 'none';
}

// Show Quiz Section
function showQuizSection() {
    document.getElementById('loginSection').style.display = 'none';
    document.getElementById('subjectSection').style.display = 'none';
    document.getElementById('quizSection').style.display = 'block';
    document.getElementById('userNameDisplay').textContent = loggedInUser.name;
    initializeQuiz();
}

// Show Subject Section
function showSubjectSection() {
    document.getElementById('loginSection').style.display = 'none';
    document.getElementById('subjectSection').style.display = 'flex';
    document.getElementById('quizSection').style.display = 'none';
    document.getElementById('userNameDisplay2').textContent = loggedInUser.name;
}

// Select Subject and Start Quiz
function selectSubject(subject) {
    // Map subject names
    const subjectNames = {
        general: 'General Knowledge',
        biology: 'Biology',
        chemistry: 'Chemistry',
        physics: 'Physics',
        history: 'History',
        geography: 'Geography'
    };
    
    // Show confirmation dialog
    const confirmed = confirm(
        `You are about to start the ${subjectNames[subject]} Quiz Exam.\n\n` +
        `This exam contains 10 questions.\n` +
        `All questions must be answered before submission.\n\n` +
        `Do you want to proceed?`
    );
    
    if (confirmed) {
        currentSubject = subject;
        quizQuestions = allQuestions[subject];
        showQuizSection();
        document.getElementById('quizTitle').textContent = subjectNames[subject] + ' Quiz';
        document.getElementById('subjectBadge').textContent = subjectNames[subject];
    }
}

// Back to Subject Selection
function backToSubjects() {
    if (confirm('Are you sure? Your quiz progress will be lost.')) {
        currentQuestionIndex = 0;
        userAnswers = [];
        score = 0;
        currentSubject = null;
        document.getElementById('resultsSection').style.display = 'none';
        document.getElementById('submitSection').style.display = 'none';
        document.querySelector('.quiz-container').style.display = 'block';
        showSubjectSection();
    }
}

// Handle Login
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const name = document.getElementById('name').value.trim();
    
    // Validate inputs
    if (!email || !password || !name) {
        alert('Please fill in all fields!');
        return;
    }
    
    // Check if user exists in demo users
    const user = demoUsers.find(u => u.email === email && u.password === password);
    
    if (user) {
        // User found in demo accounts
        loggedInUser = { email: email, name: name, loginTime: new Date().toLocaleString() };
        localStorage.setItem('loggedInUser', JSON.stringify(loggedInUser));
        document.getElementById('loginForm').reset();
        showQuizSection();
    } else if (email && password && name) {
        // Allow any email/password combination (simple registration)
        loggedInUser = { email: email, name: name, loginTime: new Date().toLocaleString() };
        localStorage.setItem('loggedInUser', JSON.stringify(loggedInUser));
        document.getElementById('loginForm').reset();
        showQuizSection();
    } else {
        alert('Invalid credentials! Please try again or use demo credentials.');
    }
}

// Handle Logout
function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('loggedInUser');
        loggedInUser = null;
        currentQuestionIndex = 0;
        userAnswers = [];
        score = 0;
        currentSubject = null;
        quizQuestions = [];
        document.getElementById('loginForm').reset();
        showLoginSection();
    }
}

// Initialize Quiz
function initializeQuiz() {
    currentQuestionIndex = 0;
    userAnswers = new Array(quizQuestions.length).fill(null);
    score = 0;
    displayQuestion();
    updateNavigationButtons();
    document.getElementById('resultsSection').style.display = 'none';
    document.getElementById('submitSection').style.display = 'none';
    document.querySelector('.quiz-container').style.display = 'block';
}

// Display Current Question
function displayQuestion() {
    const question = quizQuestions[currentQuestionIndex];
    
    // Update question text
    document.getElementById('question').textContent = question.question;
    
    // Update options
    question.options.forEach((option, index) => {
        document.getElementById(`option${index}`).textContent = option;
    });
    
    // Clear radio button selection
    const radioButtons = document.querySelectorAll('input[type="radio"]');
    radioButtons.forEach(radio => radio.checked = false);
    
    // Check if user already answered this question
    if (userAnswers[currentQuestionIndex] !== null) {
        radioButtons[userAnswers[currentQuestionIndex]].checked = true;
    }
    
    // Update question counter
    document.getElementById('currentQuestion').textContent = 
        `Question ${currentQuestionIndex + 1} of ${quizQuestions.length}`;
    
    // Update score display
    calculateCurrentScore();
}

// Get Selected Answer
function getSelectedAnswer() {
    const radioButtons = document.querySelectorAll('input[type="radio"]');
    for (let i = 0; i < radioButtons.length; i++) {
        if (radioButtons[i].checked) {
            return i;
        }
    }
    return null;
}

// Calculate Current Score
function calculateCurrentScore() {
    let currentScore = 0;
    userAnswers.forEach((answer, index) => {
        if (answer === quizQuestions[index].correctAnswer) {
            currentScore++;
        }
    });
    score = currentScore;
    document.getElementById('scoreDisplay').textContent = `Score: ${score}`;
}

// Next Question
function nextQuestion() {
    const selectedAnswer = getSelectedAnswer();
    
    if (selectedAnswer === null) {
        alert('Please select an option before proceeding!');
        return;
    }
    
    // Store user's answer
    userAnswers[currentQuestionIndex] = selectedAnswer;
    
    // Check if this is the last question
    if (currentQuestionIndex === quizQuestions.length - 1) {
        // Show submit button
        document.getElementById('submitSection').style.display = 'block';
        alert('You reached the last question. Click Submit Quiz to finish.');
        return;
    }
    
    currentQuestionIndex++;
    displayQuestion();
    updateNavigationButtons();
}

// Previous Question
function previousQuestion() {
    const selectedAnswer = getSelectedAnswer();
    
    if (selectedAnswer !== null) {
        userAnswers[currentQuestionIndex] = selectedAnswer;
    }
    
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        displayQuestion();
        updateNavigationButtons();
        document.getElementById('submitSection').style.display = 'none';
    }
}

// Update Navigation Buttons
function updateNavigationButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    // Disable previous button on first question
    prevBtn.disabled = currentQuestionIndex === 0;
    
    // Change next button text on last question
    if (currentQuestionIndex === quizQuestions.length - 1) {
        nextBtn.textContent = 'Finish →';
    } else {
        nextBtn.textContent = 'Next →';
    }
}

// Submit Quiz and Calculate Results
function submitQuiz() {
    const selectedAnswer = getSelectedAnswer();
    
    if (selectedAnswer !== null) {
        userAnswers[currentQuestionIndex] = selectedAnswer;
    }
    
    // Hide quiz container and show results
    document.querySelector('.quiz-container').style.display = 'none';
    document.getElementById('submitSection').style.display = 'none';
    document.getElementById('resultsSection').style.display = 'block';
    
    // Calculate final score
    let finalScore = 0;
    quizQuestions.forEach((question, index) => {
        if (userAnswers[index] === question.correctAnswer) {
            finalScore++;
        }
    });
    
    score = finalScore;
    
    // Display results
    displayResults(finalScore);
}

// Display Results
function displayResults(finalScore) {
    const totalQuestions = quizQuestions.length;
    const percentage = Math.round((finalScore / totalQuestions) * 100);
    
    document.getElementById('finalScore').textContent = finalScore;
    document.getElementById('totalQuestions').textContent = totalQuestions;
    document.getElementById('percentage').textContent = percentage;
    
    // Display detailed results for each question
    const resultsDetails = document.getElementById('resultsDetails');
    resultsDetails.innerHTML = '<h3 style="text-align: left; margin-bottom: 20px;">Review Your Answers:</h3>';
    
    quizQuestions.forEach((question, index) => {
        const userAnswer = userAnswers[index];
        const isCorrect = userAnswer === question.correctAnswer;
        
        const resultHTML = `
            <div class="result-item ${isCorrect ? 'correct' : 'incorrect'}">
                <p class="result-question">Q${index + 1}: ${question.question}</p>
                <p><strong>Your Answer:</strong> ${userAnswer !== null ? question.options[userAnswer] : 'Not answered'}</p>
                <p><strong>Correct Answer:</strong> ${question.options[question.correctAnswer]}</p>
                <p class="result-status ${isCorrect ? 'correct-status' : 'incorrect-status'}">
                    ${isCorrect ? '✓ Correct' : '✗ Incorrect'}
                </p>
            </div>
        `;
        
        resultsDetails.innerHTML += resultHTML;
    });
}

// Restart Quiz
function restartQuiz() {
    // Ask if user wants to restart same subject or choose another
    const choice = confirm('Do you want to take the quiz again with the same subject?\n\nOK = Same Subject\nCancel = Choose Different Subject');
    
    if (choice) {
        // Restart same subject
        currentQuestionIndex = 0;
        userAnswers = [];
        score = 0;
        quizQuestions = allQuestions[currentSubject];
        displayQuestion();
        updateNavigationButtons();
        document.getElementById('resultsSection').style.display = 'none';
        document.getElementById('submitSection').style.display = 'none';
        document.querySelector('.quiz-container').style.display = 'block';
    } else {
        // Go back to subject selection
        currentQuestionIndex = 0;
        userAnswers = [];
        score = 0;
        currentSubject = null;
        quizQuestions = [];
        document.getElementById('resultsSection').style.display = 'none';
        document.getElementById('submitSection').style.display = 'none';
        document.querySelector('.quiz-container').style.display = 'block';
        showSubjectSection();
    }
}

// Start Quiz on Page Load
document.addEventListener('DOMContentLoaded', function() {
    // Check login status first
    checkLoginStatus();
    
    // Add event listener for radio buttons to update answers
    const radioButtons = document.querySelectorAll('input[type="radio"]');
    radioButtons.forEach(radio => {
        radio.addEventListener('change', function() {
            userAnswers[currentQuestionIndex] = parseInt(this.value);
            calculateCurrentScore();
        });
    });
});
