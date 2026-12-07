/*
 * Prompt Quizzer - A Quiz Game
 * Course : CSE102 - Web Development I (HTML, CSS, JavaScript Basics)
 * Unit 4 : JavaScript Essentials (CO3)
 *
 * Runs entirely in the browser console (no HTML or DOM needed).
 * Paste this whole file into the console and press Enter.
 */

// 1. Quiz Questions Array: each item is an object with a question, an answer and a hint
const quizQuestions = [
  {
    question: "Which HTML tag is used to create a hyperlink?",
    answer: "a",
    hint: "It is a single-letter tag, the 'anchor' tag."
  },
  {
    question: "Which semantic HTML5 tag holds the main navigation links of a page?",
    answer: "nav",
    hint: "It is short for 'navigation'."
  },
  {
    question: "Which CSS property changes the text colour of an element?",
    answer: "color",
    hint: "Not 'text-color'; it is a single word."
  },
  {
    question: "Which CSS display value makes an element a flex container?",
    answer: "flex",
    hint: "Flexbox is the layout module that uses it."
  },
  {
    question: "Which keyword declares a block-scoped variable that CAN be reassigned in JavaScript?",
    answer: "let",
    hint: "It is a three-letter keyword; 'const' cannot be reassigned."
  },
  {
    question: "Which array method creates a new array by transforming every element?",
    answer: "map",
    hint: "It is a higher-order method, not filter or reduce."
  },
  {
    question: "What does typeof 42 return in JavaScript?",
    answer: "number",
    hint: "JavaScript has a single numeric type for integers and decimals."
  },
  {
    question: "Which loop is used in this quiz to go through the questions one by one?",
    answer: "for",
    hint: "It uses an index counter such as i."
  },
  {
    question: "Which CSS rule applies different styles at different screen widths?",
    answer: "media query",
    hint: "It starts with @media."
  },
  {
    question: "Which JavaScript method removes spaces from both ends of a string?",
    answer: "trim",
    hint: "You used it to clean the answers in this very quiz."
  }
];

// Helper: clean user input (handles Cancel -> null, extra spaces, capital letters)
function normalizeInput(input) {
  if (input === null) {
    return "";
  }
  return input.toLowerCase().trim();
}

// Helper: compare a user's answer with the correct answer
function isCorrect(userInput, correctAnswer) {
  return normalizeInput(userInput) === correctAnswer.toLowerCase().trim();
}

// Helper: performance message based on the percentage scored
function getPerformanceMessage(score, total) {
  const percentage = (score / total) * 100;
  if (percentage === 100) {
    return "Perfect score! Excellent work.";
  } else if (percentage >= 70) {
    return "Great job! You know your web basics.";
  } else if (percentage >= 40) {
    return "Good effort. Review the topics you missed and try again.";
  } else {
    return "Keep practising. Revisit HTML, CSS and JavaScript basics and try again.";
  }
}

// 2. Function to run the quiz
function runQuiz() {
  // 3. Score initialization
  let score = 0;
  const total = quizQuestions.length;

  alert("Welcome to Prompt Quizzer!\nYou will be asked " + total + " questions. Good luck!");

  // 4. Loop through the questions
  for (let i = 0; i < total; i++) {
    const current = quizQuestions[i];

    // 5. Prompt for user input
    const userInput = prompt("Question " + (i + 1) + " of " + total + ":\n\n" + current.question);

    // 6 & 7. Normalize the input and check the answer
    if (isCorrect(userInput, current.answer)) {
      score++;
      // 8. Immediate feedback (correct)
      alert("Correct! Current score: " + score + "/" + (i + 1));
    } else {
      // 8. Immediate feedback (wrong): show the correct answer plus a hint
      alert(
        "Wrong!\nThe correct answer is: " + current.answer +
        "\nHint: " + current.hint +
        "\nCurrent score: " + score + "/" + (i + 1)
      );
    }
  }

  // 9. Display the final score and performance summary
  const percentage = Math.round((score / total) * 100);
  alert(
    "Quiz finished!\n\nFinal score: " + score + " out of " + total +
    " (" + percentage + "%)\n" + getPerformanceMessage(score, total)
  );

  console.log("Final score: " + score + "/" + total + " (" + percentage + "%)");
  return score;
}

// Start the quiz, with a restart option
let playAgain = true;
while (playAgain) {
  runQuiz();
  playAgain = confirm("Do you want to play again?");
}
console.log("Thanks for playing Prompt Quizzer!");
