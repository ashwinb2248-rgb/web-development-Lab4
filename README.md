# Prompt Quizzer – A Quiz Game

**Course:** CSE102 – Web Development I (HTML, CSS, JavaScript Basics)
**Unit 4 Lab Assignment:** Prompt Quizzer – A Quiz Game (CO3, L3 – Apply)

A console-based JavaScript quiz game. It asks questions with `prompt()`, gives
feedback with `alert()`, tracks the score, and shows the final result. No HTML
or DOM manipulation is used.

## Features
- 10 questions on HTML, CSS and JavaScript stored in the `quizQuestions` array (objects with `question`, `answer`, `hint`)
- `runQuiz()` function holds all the quiz logic
- `for` loop goes through the questions one by one
- Input is cleaned with `toLowerCase()` and `trim()`, so `"  NAV "` and `"nav"` are both accepted
- Immediate feedback after every answer; wrong answers show the correct answer and a hint
- `score` variable tracks performance; final score and percentage shown at the end
- Score-based performance message (`getPerformanceMessage()`)
- Restart option using `confirm()`
- Reusable helper functions: `normalizeInput()`, `isCorrect()`, `getPerformanceMessage()`

## How to Run
1. Open any browser (Chrome, Edge or Firefox).
2. Open the console: press `F12` (or `Ctrl+Shift+J` / `Cmd+Option+J`) and select the **Console** tab.
3. Copy the full contents of `quiz.js`, paste into the console and press **Enter**.
4. Answer each prompt, read the feedback, and check your final score.

> Tip: if you paste the code a second time in the same tab, the console may report
> that `quizQuestions` is already declared. Refresh the page and paste again.

## Sample Output
```
Question 1 of 10:
Which HTML tag is used to create a hyperlink?    -> user types: A
Correct! Current score: 1/1
...
Quiz finished!
Final score: 9 out of 10 (90%)
Great job! You know your web basics.
```

## Concepts Practised
Arrays and objects · `for` loops · `if/else` · functions · `prompt()` / `alert()` / `confirm()` ·
string methods (`toLowerCase`, `trim`) · score counter · browser console

## Files
| File | Description |
|------|-------------|
| `quiz.js` | Quiz game source code |
| `README.md` | Project documentation |

## Submission Checklist
- [x] `quiz.js` with at least 5 questions (10 included)
- [x] Working score display
- [x] `README.md`
- [ ] Push to GitHub and share the repository link with faculty:
  ```
  git init
  git add quiz.js README.md
  git commit -m "Add Prompt Quizzer quiz game"
  git branch -M main
  git remote add origin <your-repo-url>
  git push -u origin main
  ```

## Author
Name: ______________  Roll No.: ______________  Section: ______________
