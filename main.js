let sec = 0;
let qnumber = 1;
let dataArray = [];
let interval = undefined;
let submitDataArray = [];

// Reset text fields
$("#txt-time").val("00:00");
$("#txt-q-number").val("1/10");

class Answer {
  constructor(id, answer, correctState) {
    this.id = id;
    this.answer = answer;
    this.correctState = correctState;
  }
}

class Question {
  constructor(id, question, answers) {
    this.id = id;
    this.question = question;
    this.answers = answers;
  }
}

// 📘 IT Questions
let allQuestions = [
  new Question(1, "What does HTML stand for?", [
    new Answer(1, "Hyper Text Markup Language", true),
    new Answer(2, "High Tech Modern Language", false),
    new Answer(3, "Home Tool Markup Language", false),
  ]),
  new Question(2, "Which company developed Java?", [
    new Answer(1, "Sun Microsystems", true),
    new Answer(2, "Microsoft", false),
    new Answer(3, "Oracle", false),
  ]),
  new Question(3, "What does CSS stand for?", [
    new Answer(1, "Computer Style Sheet", false),
    new Answer(2, "Cascading Style Sheets", true),
    new Answer(3, "Creative Style Syntax", false),
  ]),
  new Question(4, "What is the main language used for Android development?", [
    new Answer(1, "Kotlin/Java", true),
    new Answer(2, "Swift", false),
    new Answer(3, "C#", false),
  ]),
  new Question(5, "Which protocol is used to transfer web pages?", [
    new Answer(1, "HTTP/HTTPS", true),
    new Answer(2, "FTP", false),
    new Answer(3, "SMTP", false),
  ]),
  new Question(6, "What does SQL stand for?", [
    new Answer(1, "Structured Query Language", true),
    new Answer(2, "Simple Query Logic", false),
    new Answer(3, "Sequential Question Language", false),
  ]),
  new Question(7, "Which of these is a NoSQL database?", [
    new Answer(1, "MySQL", false),
    new Answer(2, "MongoDB", true),
    new Answer(3, "PostgreSQL", false),
  ]),
  new Question(8, "Which company created the Windows operating system?", [
    new Answer(1, "Apple", false),
    new Answer(2, "Microsoft", true),
    new Answer(3, "IBM", false),
  ]),
  new Question(9, "What does API stand for?", [
    new Answer(1, "Application Programming Interface", true),
    new Answer(2, "Advanced Program Instruction", false),
    new Answer(3, "Automated Process Integration", false),
  ]),
  new Question(10, "Which programming language is known as the backbone of the web?", [
    new Answer(1, "JavaScript", true),
    new Answer(2, "Python", false),
    new Answer(3, "C++", false),
  ]),
];

// ✅ Shuffle function
const shuffle = (arr) => arr.sort(() => Math.random() - 0.5);

// ✅ Show final results with review
const showAnswers = () => {
  let marks = 0;
  let reviewHtml = "<h4 class='mb-3'>Quiz Results</h4><ul class='list-group'>";

  for (let x = 0; x < submitDataArray.length; x++) {
    let selectedQuestion = dataArray[x];
    let selectedAnswer = submitDataArray[x];

    let userAnswerText = "Skipped";
    let correctAnswerText = selectedQuestion.answers.find(a => a.correctState).answer;
    let statusClass = "list-group-item-warning";

    if (selectedAnswer) {
      let chosen = selectedQuestion.answers.find(d => d.id == selectedAnswer.answer);
      if (chosen) {
        userAnswerText = chosen.answer;
        if (chosen.correctState) {
          marks++;
          statusClass = "list-group-item-success";
        } else {
          statusClass = "list-group-item-danger";
        }
      }
    }

    reviewHtml += `
      <li class="list-group-item ${statusClass}">
        <strong>Q${x + 1}: ${selectedQuestion.question}</strong><br>
        Your Answer: ${userAnswerText}<br>
        Correct Answer: ${correctAnswerText}
      </li>
    `;
  }

  reviewHtml += "</ul>";
  reviewHtml += `<p class="mt-3"><strong>Final Score: ${marks}/10</strong></p>`;

  $("#question").val("Quiz Over! Check results below.");
  $("#answer-list").html(reviewHtml);
  $("#txt-answer").val("Result: " + marks + "/10");

  // 🔄 Show restart button
  $("#restart-button").removeClass("d-none");
};

// ✅ Handle answer verification
const verifyAnswer = (state) => {
  clearInterval(interval);

  if (state === "skipped") {
    submitDataArray.push(null);
  } else {
    let answer = $("input[name=answer]:checked").val();
    submitDataArray.push({
      qnumber: qnumber,
      answer: answer,
      time: $("#txt-time").val(),
    });
  }

  if (qnumber == 10) {
    qnumber = 1;
    $("#txt-q-number").val("1/10");
    $("#txt-time").val("00:00");
    $("#start-button").prop("disabled", false);
    $("#answer-list").empty();
    $("#question").val("");

    showAnswers();
    return;
  }

  qnumber++;
  $("#txt-q-number").val(qnumber + "/10");
  displayQuiz();
};

// ✅ Display question
const displayQuiz = () => {
  sec = 0;

  let selectedQuestion = dataArray[qnumber - 1];
  $("#question").val(selectedQuestion.question);
  $("#answer-list").empty();

  $.each(selectedQuestion.answers, function (index, record) {
    let li = $(`
      <li class="list-group-item bg-light text-dark">
        <input class="form-check-input me-2" 
               type="radio" 
               name="answer" 
               value="${record.id}" 
               id="ans-${qnumber}-${record.id}">
        <label class="form-check-label" for="ans-${qnumber}-${record.id}">
          ${record.answer}
        </label>
      </li>
    `);

    $("#answer-list").append(li);
  });

  interval = setInterval(() => {
    sec++;
    let mm = String(Math.floor(sec / 60)).padStart(2, "0");
    let ss = String(sec % 60).padStart(2, "0");
    $("#txt-time").val(mm + ":" + ss);

    if (sec === 30) {
      verifyAnswer("skipped");
    }
  }, 1000);
};

// ✅ Start quiz
const start = () => {
  $("#start-button").prop("disabled", true);
  $("#restart-button").addClass("d-none");
  submitDataArray = [];
  qnumber = 1;
  dataArray = shuffle([...allQuestions]); // fresh shuffle
  $("#txt-q-number").val("1/10");
  displayQuiz();
};

// ✅ Restart quiz
const restartQuiz = () => {
  $("#txt-answer").val("");
  start();
};
