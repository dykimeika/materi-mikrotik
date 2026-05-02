(function () {
  // Shared auto-quiz grader for pages using [data-correct] questions
  function gradeQuiz(containerId) {
    var c = document.getElementById(containerId);
    if (!c) return;
    var questions = c.querySelectorAll("[data-correct]");
    var total = questions.length,
      score = 0;
    questions.forEach(function (q) {
      var correct = q.getAttribute("data-correct");
      var input = q.querySelector("input[type=radio]");
      var name = input && input.name;
      var sel = name ? c.querySelector('input[name="' + name + '"]:checked') : null;
      var fb = q.querySelector(".mq-feedback");
      q.classList.remove("mq-correct", "mq-wrong");
      if (sel && sel.value === correct) {
        score++;
        q.classList.add("mq-correct");
        if (fb) fb.textContent = "Benar.";
      } else {
        q.classList.add("mq-wrong");
        if (fb) fb.textContent = "Salah.";
      }
    });

    var existing = document.getElementById(containerId + "Result");
    if (existing) existing.remove();
    var resEl = document.createElement("div");
    resEl.id = containerId + "Result";
    resEl.className = "text-sm font-semibold ml-3";
    resEl.setAttribute("role", "status");
    resEl.setAttribute("aria-live", "polite");
    resEl.textContent = "Score: " + score + "/" + total + " (" + Math.round((score / total) * 100) + "%)";
    c.appendChild(resEl);

    return { score: score, total: total };
  }

  function resetQuiz(containerId) {
    var c = document.getElementById(containerId);
    if (!c) return;
    c.querySelectorAll("input[type=radio]").forEach(function (r) {
      r.checked = false;
    });
    c.querySelectorAll(".mq-feedback").forEach(function (f) {
      f.textContent = "";
    });
    c.querySelectorAll("[data-correct]").forEach(function (q) {
      q.classList.remove("mq-correct", "mq-wrong");
    });
    var res = document.getElementById(containerId + "Result");
    if (res) res.remove();
  }

  // Expose globally for backward-compatible inline onclick handlers
  window.gradeQuiz = gradeQuiz;
  window.resetQuiz = resetQuiz;

  // Auto-scan: add keyboard support to any .quiz-btn inside a quiz-card that uses grade/reset
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".quiz-card").forEach(function (card) {
      // ensure existing inline handlers still work; nothing to change here
    });
  });
})();
