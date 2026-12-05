document.addEventListener("DOMContentLoaded", () => {
    const quizContent = document.getElementById("quizContent");

    if (!quizContent) return;

    const questions = [
        {
            question: "У якому році зафіксовано першу відому письмову згадку про Чернівці?",
            answers: ["1241", "1408", "1775", "1848"],
            correct: 1,
            explanation: "1408 рік — дата документа молдавського господаря Олександра Доброго."
        },
        {
            question: "Хто створив проєкт Резиденції митрополитів Буковини і Далмації?",
            answers: ["Адольф Марін", "Йозеф Главка", "Фельнер і Гельмер", "Алоїз Бурліц"],
            correct: 1,
            explanation: "Проєкт ансамблю розробив чеський архітектор Йозеф Главка."
        },
        {
            question: "У які роки споруджували Резиденцію митрополитів?",
            answers: ["1843—1847", "1864—1882", "1875—1890", "1904—1905"],
            correct: 1,
            explanation: "UNESCO датує створення ансамблю 1864—1882 роками."
        },
        {
            question: "Який об’єкт Чернівців внесено до Списку всесвітньої спадщини UNESCO?",
            answers: ["Ратуша", "Будинок-корабель", "Резиденція митрополитів", "Філармонія"],
            correct: 2,
            explanation: "Резиденцію внесено до Списку UNESCO у 2011 році."
        },
        {
            question: "Хто спроєктував Чернівецьку ратушу?",
            answers: ["Адольф Марін", "Йозеф Главка", "Карл Йобст", "Еміль фон Реґіус"],
            correct: 0,
            explanation: "Офіційний туристичний портал називає архітектором Адольфа Маріна."
        },
        {
            question: "Коли відкрили Чернівецький міський театр?",
            answers: ["1877", "1882", "1905", "1918"],
            correct: 2,
            explanation: "Театр урочисто відкрили 3 жовтня 1905 року."
        },
        {
            question: "Яке архітектурне бюро створило проєкт театру?",
            answers: ["Fellner & Helmer", "Atelier Le Corbusier", "Bauhaus", "Майстерня Главки"],
            correct: 0,
            explanation: "Проєкт театру виконало віденське бюро Fellner & Helmer."
        },
        {
            question: "Якою була попередня назва вулиці Ольги Кобилянської?",
            answers: ["Панська", "Ринкова", "Університетська", "Театральна"],
            correct: 0,
            explanation: "Вулиця раніше була відома як Панська."
        },
        {
            question: "Для якої установи спорудили будинок нинішньої філармонії?",
            answers: ["Міської ради", "Музичного товариства", "Університету", "Торгової палати"],
            correct: 1,
            explanation: "Будівлю відкрили в 1877 році для Музичного товариства."
        },
        {
            question: "Що означає збереження архітектурної спадщини?",
            answers: [
                "Заміна старих фасадів новими",
                "Збереження автентичності та історичного контексту",
                "Заборона будь-якого використання будівель",
                "Лише фотографування пам’яток"
            ],
            correct: 1,
            explanation: "Охорона спадщини передбачає фахове збереження автентичних матеріалів, деталей і контексту."
        }
    ];

    const questionTitle = document.getElementById("quizQuestion");
    const answerList = document.getElementById("quizAnswers");
    const feedback = document.getElementById("quizFeedback");
    const progress = document.getElementById("quizProgress");
    const progressBar = document.getElementById("quizProgressBar");
    const nextButton = document.getElementById("quizNext");
    const resultPanel = document.getElementById("quizResult");
    const scoreText = document.getElementById("quizScore");
    const restartButton = document.getElementById("quizRestart");

    let currentQuestion = 0;
    let score = 0;
    let hasAnswered = false;

    function showQuestion() {
        hasAnswered = false;

        const item = questions[currentQuestion];

        questionTitle.textContent = item.question;
        answerList.replaceChildren();
        feedback.textContent = "";
        feedback.className = "quiz-feedback";
        nextButton.hidden = true;

        progress.textContent =
            `ПИТАННЯ ${currentQuestion + 1} / ${questions.length}`;
        progressBar.style.width =
            `${(currentQuestion + 1) / questions.length * 100}%`;

        item.answers.forEach((answer, index) => {
            const button = document.createElement("button");

            button.type = "button";
            button.className = "quiz-answer";
            button.textContent = answer;
            button.addEventListener("click", () => checkAnswer(index, button));

            answerList.append(button);
        });
    }

    function checkAnswer(selectedIndex, selectedButton) {
        if (hasAnswered) return;

        hasAnswered = true;

        const item = questions[currentQuestion];

        answerList.querySelectorAll("button").forEach((button, index) => {
            button.disabled = true;

            if (index === item.correct) {
                button.classList.add("correct");
            }
        });

        if (selectedIndex === item.correct) {
            window.ArchSound?.play("correct");
            score++;
            selectedButton.classList.add("correct");
            feedback.classList.add("is-correct");
            feedback.textContent = `Правильно! ${item.explanation}`;
        } else {
            window.ArchSound?.play("incorrect");
            selectedButton.classList.add("incorrect");
            feedback.classList.add("is-incorrect");
            feedback.textContent = `Не зовсім. ${item.explanation}`;
        }

        nextButton.hidden = false;
        nextButton.textContent = currentQuestion === questions.length - 1
            ? "ПОКАЗАТИ РЕЗУЛЬТАТ →"
            : "НАСТУПНЕ ПИТАННЯ →";
    }

    nextButton.addEventListener("click", () => {
        if (!hasAnswered) return;

        currentQuestion++;

        if (currentQuestion < questions.length) {
            showQuestion();
            return;
        }

        quizContent.hidden = true;
        feedback.hidden = true;
        nextButton.hidden = true;
        resultPanel.hidden = false;
        scoreText.textContent = `${score} із ${questions.length}`;
    });

    restartButton.addEventListener("click", () => {
        currentQuestion = 0;
        score = 0;
        quizContent.hidden = false;
        feedback.hidden = false;
        resultPanel.hidden = true;
        showQuestion();
    });

    showQuestion();
});
