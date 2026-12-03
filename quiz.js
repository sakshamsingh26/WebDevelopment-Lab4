
const quizQuestions = [
  { question: "What is the capital of France?", answer: "Paris", hint: "It has the Eiffel Tower." },
  { question: "Which planet is known as the Red Planet?", answer: "Mars", hint: "Named after the Roman god of war." },
  { question: "What is 5 + 7?", answer: "12", hint: "It is a dozen." },
  { question: "Which language is used to style web pages?", answer: "CSS", hint: "Three letters, starts with C." },
  { question: "Which language is used for web development logic in the browser?", answer: "JavaScript", hint: "It is not Java." },

  { question: "Which tag creates a link in HTML?\nA) <img>\nB) <a>\nC) <p>\nD) <div>", answer: "b", hint: "The tag is just one letter." },
  { question: "What does HTML stand for?", answer: "HyperText Markup Language", hint: "H _ _ _ _ Markup Language." }
];

const TIME_LIMIT = 20; 
function runQuiz() {

  let score = 0;

 
  for (let i = 0; i < quizQuestions.length; i++) {
    const startTime = Date.now();

   
    const userAnswer = prompt(
      "Question " + (i + 1) + " of " + quizQuestions.length + " (" + TIME_LIMIT + " sec)\n\n" + quizQuestions[i].question
    );
    const secondsTaken = (Date.now() - startTime) / 1000;


    const cleanAnswer = userAnswer ? userAnswer.toLowerCase().trim() : "";
    const correctAnswer = quizQuestions[i].answer.toLowerCase().trim();

    
    if (secondsTaken > TIME_LIMIT) {
      alert("Too slow! You took " + Math.round(secondsTaken) + " seconds.\nCorrect answer: " + quizQuestions[i].answer);
    } else if (cleanAnswer === correctAnswer) {
      alert("Correct!");
      score++;
    } else {
      alert("Wrong! The correct answer is: " + quizQuestions[i].answer + "\nHint: " + quizQuestions[i].hint);
    }
  }

  alert("Quiz Over! Your final score is " + score + " out of " + quizQuestions.length);
  console.log("Final score: " + score + "/" + quizQuestions.length);

 
  const percent = (score / quizQuestions.length) * 100;
  if (percent === 100) alert("Perfect score! Excellent work!");
  else if (percent >= 60) alert("Good job! Keep practising.");
  else alert("Keep learning - you can do better next time!");

  try {
    const best = Number(localStorage.getItem("quizHighScore")) || 0;
    if (score > best) {
      localStorage.setItem("quizHighScore", score);
      alert("New high score: " + score + "!");
    } else {
      alert("High score: " + best);
    }
  } catch (e) {
    console.log("localStorage not available on this page.");
  }

  if (confirm("Do you want to play again?")) {
    runQuiz();
  }
}

runQuiz();
