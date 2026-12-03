# Lab 4 – JavaScript Console Quiz Game

## Description
A quiz game that runs in the browser console. It stores questions in the `quizQuestions` array, loops through them with a `for` loop,
asks with `prompt()`, compares answers using `toLowerCase()` and `trim()`, gives feedback with `alert()`, tracks a `score` variable
and shows the final score. All logic is inside the `runQuiz()` function.

## Features
- 7 questions (minimum required is 5), including a multiple-choice question
- Hints on wrong answers
- 20-second timer per question
- Score-based message, high score saved with `localStorage`, and a restart option

## How to run
1. Open Google Chrome and open any web page.
2. Press **F12** and click the **Console** tab.
3. Copy everything from `quiz.js`, paste it into the console and press **Enter**.
   (If Chrome blocks pasting, type `allow pasting` and press Enter first.)
4. Answer each prompt and read the alerts. The final score appears at the end.
