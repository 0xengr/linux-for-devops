/* Linux for DevOps course interactions
   No dependencies. Works on GitHub Pages. */

(function () {
  "use strict";

  var root = document.documentElement;
  var themeButton = document.querySelector("[data-theme-toggle]");
  var media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function storedTheme() {
    try {
      var value = localStorage.getItem("theme");
      if (value === "light" || value === "dark") return value;
    } catch (error) {
      /* localStorage can be blocked. Fall back to the system theme. */
    }
    return null;
  }

  function systemTheme() {
    return media && media.matches ? "dark" : "light";
  }

  function activeTheme() {
    if (root.dataset.theme === "light" || root.dataset.theme === "dark") {
      return root.dataset.theme;
    }
    return systemTheme();
  }

  function updateThemeButton() {
    if (!themeButton) return;
    var theme = activeTheme();
    var icon = themeButton.querySelector(".theme-icon");
    var label = themeButton.querySelector("[data-theme-label]");
    if (icon) icon.textContent = theme === "dark" ? "☀" : "☾";
    if (label) label.textContent = theme === "dark" ? "Light" : "Dark";
    themeButton.setAttribute("aria-label", "Switch to " + (theme === "dark" ? "light" : "dark") + " theme");
  }

  function announceTheme() {
    document.dispatchEvent(new CustomEvent("course:themechange", {
      detail: { theme: activeTheme() }
    }));
  }

  if (themeButton) {
    updateThemeButton();

    themeButton.addEventListener("click", function () {
      var next = activeTheme() === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch (error) {
        /* The theme still changes for this page. */
      }
      updateThemeButton();
      announceTheme();
    });

    if (media && media.addEventListener) {
      media.addEventListener("change", function () {
        if (!storedTheme()) {
          updateThemeButton();
          announceTheme();
        }
      });
    }
  }

  /* Add a copy button to every code block. */
  document.querySelectorAll("pre").forEach(function (pre) {
    if (pre.closest(".no-copy")) return;
    var block = pre.parentElement;
    if (!block || !block.classList.contains("code-block")) {
      block = document.createElement("div");
      block.className = "code-block";
      pre.parentNode.insertBefore(block, pre);
      block.appendChild(pre);
    }

    var button = document.createElement("button");
    button.type = "button";
    button.className = "copy-btn";
    button.textContent = "Copy";
    button.setAttribute("aria-label", "Copy this code block");

    button.addEventListener("click", function () {
      var text = pre.innerText;
      function done() {
        button.textContent = "Copied";
        window.setTimeout(function () {
          button.textContent = "Copy";
        }, 1600);
      }
      function failed() {
        button.textContent = "Select text";
        window.setTimeout(function () {
          button.textContent = "Copy";
        }, 1600);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, failed);
      } else {
        var range = document.createRange();
        range.selectNodeContents(pre);
        var selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        failed();
      }
    });

    block.appendChild(button);
  });

  /* Quiz widget.
     Markup: <form data-quiz data-answer="b" data-explanation="..."> */
  document.querySelectorAll("[data-quiz]").forEach(function (form) {
    var answer = form.getAttribute("data-answer");
    var explanation = form.getAttribute("data-explanation") || "";
    var feedback = form.querySelector(".quiz-feedback");

    if (!feedback || !answer) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var selected = form.querySelector("input[type='radio']:checked");
      if (!selected) {
        feedback.textContent = "Choose one answer first.";
        feedback.className = "quiz-feedback is-warning";
        return;
      }

      form.querySelectorAll(".quiz-option").forEach(function (option) {
        option.classList.remove("is-correct", "is-wrong");
      });

      var chosenLabel = selected.closest(".quiz-option");
      var correctInput = form.querySelector("input[value='" + answer + "']");
      var correctLabel = correctInput ? correctInput.closest(".quiz-option") : null;
      var isCorrect = selected.value === answer;

      if (chosenLabel) chosenLabel.classList.add(isCorrect ? "is-correct" : "is-wrong");
      if (!isCorrect && correctLabel) correctLabel.classList.add("is-correct");

      feedback.textContent = (isCorrect ? "Correct. " : "Not yet. ") + explanation;
      feedback.className = "quiz-feedback " + (isCorrect ? "is-correct" : "is-wrong");
    });
  });

  /* Set the current year in the footer. */
  document.querySelectorAll("[data-year]").forEach(function (node) {
    node.textContent = String(new Date().getFullYear());
  });
})();
