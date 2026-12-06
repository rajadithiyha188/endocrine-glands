// Script for Endocrine Glands website

// ---------- menu button for small screens ----------
var menuBtn = document.getElementById("menu-btn");
var menuList = document.getElementById("menu-list");

if (menuBtn) {
  menuBtn.addEventListener("click", function () {
    menuList.classList.toggle("open");
  });
}

// ---------- quiz ----------
// each test page defines a "questions" array before loading this file
var quizBox = document.getElementById("quiz");

if (quizBox && typeof questions !== "undefined") {
  // show the questions
  for (var i = 0; i < questions.length; i++) {
    var q = questions[i];
    var html = '<div class="question" id="q' + i + '">';
    html += "<p>" + (i + 1) + ". " + q.text + "</p>";

    for (var j = 0; j < q.options.length; j++) {
      html += '<label><input type="radio" name="q' + i + '" value="' + j + '"> ' + q.options[j] + "</label>";
    }

    html += '<div class="feedback"></div></div>';
    quizBox.innerHTML += html;
  }
}

function submitQuiz() {
  var score = 0;

  for (var i = 0; i < questions.length; i++) {
    var box = document.getElementById("q" + i);
    var chosen = document.querySelector('input[name="q' + i + '"]:checked');
    var feedback = box.querySelector(".feedback");

    box.className = "question";

    if (chosen === null) {
      box.classList.add("wrong");
      feedback.innerHTML = "Not answered. Correct answer: <b>" + questions[i].options[questions[i].answer] + "</b>";
    } else if (Number(chosen.value) === questions[i].answer) {
      score++;
      box.classList.add("correct");
      feedback.innerHTML = "Correct!";
    } else {
      box.classList.add("wrong");
      feedback.innerHTML = "Wrong. Correct answer: <b>" + questions[i].options[questions[i].answer] + "</b>";
    }
  }

  var percent = (score / questions.length) * 100;
  var comment = quizComment(percent);

  var result = document.getElementById("result");
  result.style.display = "block";
  result.innerHTML = "Your score: <b>" + score + " / " + questions.length + "</b> (" + percent + "%)<br>" + comment;
  result.scrollIntoView({ behavior: "smooth" });
}

function resetQuiz() {
  var radios = document.querySelectorAll("#quiz input");
  for (var i = 0; i < radios.length; i++) {
    radios[i].checked = false;
  }
  var boxes = document.querySelectorAll(".question");
  for (var j = 0; j < boxes.length; j++) {
    boxes[j].className = "question";
    boxes[j].querySelector(".feedback").innerHTML = "";
  }
  document.getElementById("result").style.display = "none";
  window.scrollTo(0, 0);
}

// comment depends on the page (pre test / post test)
function quizComment(percent) {
  if (percent < 50) {
    return "You should study this module carefully.";
  } else if (percent < 80) {
    return "Good. You can skim through the pages and revise.";
  } else {
    return "Excellent! You have mastered this topic.";
  }
}
