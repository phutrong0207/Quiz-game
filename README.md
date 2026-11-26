# Vaping Quiz

A short, interactive quiz game about vaping for secondary school students (KS3–KS4).
It runs in the browser, needs no installation, and gives kind feedback with an explanation after every answer.

> This is a learning project. I built it while learning JavaScript to practise DOM manipulation, events and data-driven design.

## Features
- **3 true-or-false questions**, loaded from a data array
- **Instant feedback:** green for correct, red for incorrect, with a short explanation
- **Score counter** that updates as you play
- **Progress indicator** ("Question 2 of 3")
- **Buttons lock after an answer**, so each question can only be answered once
- **Finish screen** showing the final score

## How to run it
1. Download or clone this repository.
2. Open `index.html` in any modern browser (Chrome, Edge, Firefox).

Or, in VS Code, right-click `index.html` → **Open with Live Server**.

## Project structure
```
vaping-quiz/
├── index.html   # page structure: question, answer buttons, feedback, score
├── style.css    # styling: card layout, button colours, hidden/correct/wrong states
└── script.js    # game logic: questions, answer checking, score, next question
```

## How it works
- The questions are stored as an **array of objects** in `script.js`:
  ```js
  { text: "Vapes contain nicotine. True or false?",
    correct: "True",
    explanation: "Most vapes contain nicotine, which is addictive." }
  ```
- `showQuestion()` displays the current question and resets the buttons and feedback.
- Each answer button has a **click listener** that compares the chosen answer with `questions[current].correct`, shows feedback and updates the score.
- The **Next** button moves to the next question, or shows the finish screen when there are none left.

## Add your own questions
Add a new object to the `questions` array in `script.js`, with the same shape:
```js
{
  text: "Your question here. True or false?",
  correct: "True",          // must match a button's text exactly
  explanation: "A short, kind explanation."
}
```
No other code needs to change: the progress text and the finish screen update automatically.

## What I learned
- Selecting and changing elements with the DOM (`getElementById`, `querySelectorAll`, `textContent`, `classList`)
- Handling clicks with `addEventListener`
- **Event-driven programming:** setting up listeners once instead of looping and waiting
- Storing content as **data** (an array of objects) instead of hard-coding it
- Using `let` and `const` correctly, strict equality (`===`), and template strings

## Ideas for the future
- A **Play again** button
- More question types: multiple choice, myth or fact, drag and drop, branching scenarios
- **Accessibility:** a read-aloud button, keyboard focus on new content, a coloured reading overlay
- Saving progress with `localStorage`
- Loading questions from a JSON file

## Credits
- **JavaScript game logic:** written by me (Trong) while learning JavaScript.
- **HTML/CSS starter template:** provided by an AI tutor (Claude) and adapted by me.
- **Content note:** the quiz is for education only and isn't medical advice. For help with vaping or nicotine, see the [NHS website](https://www.nhs.uk/better-health/quit-smoking/).
