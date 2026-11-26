const buttons = document.querySelectorAll(".answer");
const feedback = document.getElementById("feedback");
const scoreTxt = document.getElementById("score");
const progress = document.getElementById("progress");
const questionTxt = document.getElementById("question");
const next = document.getElementById("next");
let score = 0;
let current = 0;
const questions = [
    {
        text: "Vapes contain nicotine. True or false?",
        correct: "True",
        explanation: "Most vapes contain nicotine, which is addictive."
    },
    {
        text: "Vaping is completely safe for teenagers. True or false?",
        correct: "False",
        explanation: "Vaping makes them addicted to nicotine, which is not safe."
    },
    {
        text: "You can get addicted to vaping quickly. True or false?",
        correct: "True",
        explanation: "Vaping is very addictive."
    }
]

function showQuestion(){
    questionTxt.textContent = questions[current].text;
    progress.textContent = `Question ${current + 1} of ${questions.length}`;
    next.classList.add("hidden");
    feedback.classList.remove("correct");
    feedback.classList.remove("wrong");
    feedback.classList.add("hidden");
    for (let j = 0; j < buttons.length; j++) {
        buttons[j].disabled = false;
        buttons[j].classList.remove("wrong");
        buttons[j].classList.remove("correct");
    }
}
    
buttons.forEach(b => {
    b.addEventListener("click", (event) => {
        const chosen = b.textContent;
        if (chosen === questions[current].correct) {
            feedback.textContent = "Correct! " + questions[current].explanation;
            feedback.classList.add("correct");
            b.classList.add("correct");
            score = score + 1;
            scoreTxt.textContent = `Score: ${score}`;
        }
        else {
            feedback.textContent = "Wrong! " + questions[current].explanation;
            feedback.classList.add("wrong");
            b.classList.add("wrong");
        }
        for (let j = 0; j < buttons.length; j++) {
                buttons[j].disabled = true;
            }
        feedback.classList.remove("hidden");
        next.classList.remove("hidden");
    });
});
next.addEventListener("click", (event) => {
    current ++;   
    if (current === questions.length){
        questionTxt.textContent = `Quiz finished! You scored ${score} out of ${questions.length}`;
        for (let j = 0; j < buttons.length; j++) {
            buttons[j].classList.add("hidden");
        }
        progress.classList.add("hidden");
        next.classList.add("hidden");
        feedback.classList.add("hidden");
        return;
    }
    showQuestion();
});

showQuestion();