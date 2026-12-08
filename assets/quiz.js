(function () {
  "use strict";

  function setupQuiz(quiz) {
    var questions = Array.prototype.slice.call(quiz.querySelectorAll(".quiz-question"));
    var scoreEl = quiz.querySelector("[data-quiz-score]");
    var resetEl = quiz.querySelector("[data-quiz-reset]");
    var answered = 0;
    var correct = 0;

    function updateScore() {
      if (!scoreEl) return;
      scoreEl.textContent = correct + " / " + answered + " corretas";
    }

    questions.forEach(function (question) {
      var options = Array.prototype.slice.call(question.querySelectorAll(".quiz-option"));
      var feedback = question.querySelector(".quiz-feedback");
      var correctOption = question.getAttribute("data-correct");
      var goodText = question.querySelector("[data-good]");
      var badText = question.querySelector("[data-bad]");

      options.forEach(function (button) {
        button.addEventListener("click", function () {
          if (question.getAttribute("data-answered") === "1") return;
          question.setAttribute("data-answered", "1");

          var chosen = button.getAttribute("data-option");
          var isCorrect = chosen === correctOption;

          options.forEach(function (option) {
            option.disabled = true;
            if (option.getAttribute("data-option") === correctOption) {
              option.classList.add("correct");
            }
          });

          if (!isCorrect) button.classList.add("incorrect");

          if (feedback) {
            feedback.hidden = false;
            feedback.classList.toggle("good", isCorrect);
            feedback.classList.toggle("bad", !isCorrect);
            if (goodText) goodText.hidden = !isCorrect;
            if (badText) badText.hidden = isCorrect;
          }

          answered += 1;
          if (isCorrect) correct += 1;
          updateScore();
        });
      });
    });

    if (resetEl) {
      resetEl.addEventListener("click", function () {
        answered = 0;
        correct = 0;
        updateScore();

        questions.forEach(function (question) {
          question.removeAttribute("data-answered");
          var feedback = question.querySelector(".quiz-feedback");
          if (feedback) {
            feedback.hidden = true;
            feedback.classList.remove("good", "bad");
          }
          var goodText = question.querySelector("[data-good]");
          var badText = question.querySelector("[data-bad]");
          if (goodText) goodText.hidden = true;
          if (badText) badText.hidden = true;

          Array.prototype.slice.call(question.querySelectorAll(".quiz-option")).forEach(function (button) {
            button.disabled = false;
            button.classList.remove("correct", "incorrect");
          });
        });
      });
    }

    updateScore();
  }

  document.addEventListener("DOMContentLoaded", function () {
    Array.prototype.slice.call(document.querySelectorAll("[data-quiz]")).forEach(setupQuiz);
  });
})();
