// --- Evaluación Quiz ---
const quizData = [
  {
    question:
      "Las operaciones elementales por filas pueden cambiar la solución del sistema.",
    options: ["a) Verdadero", "b) Falso"],
    answer: "b) Falso",
  },

  {
    question:
      "El método Gauss-Jordan transforma la matriz hasta obtener una matriz identidad.",
    options: ["a) Verdadero", "b) Falso"],
    answer: "a) Verdadero",
  },

  {
    question:
      "El método Gauss-Jordan solo se puede aplicar a sistemas con dos variables.",
    options: ["a) Verdadero", "b) Falso"],
    answer: "b) Falso",
  },

  {
    question:
      "Las matrices permiten representar sistemas de ecuaciones lineales.",
    options: ["a) Verdadero", "b) Falso"],
    answer: "a) Verdadero",
  },

  {
    question: "Una matriz identidad es aquella que:",
    options: [
      "a) Tiene todos los elementos iguales a cero",
      "b) Tiene unos en la diagonal principal y ceros en los demás lugares",
      "c) Tiene todos los elementos iguales a uno",
      "d) No tiene diagonal principal",
    ],
    answer:
      "b) Tiene unos en la diagonal principal y ceros en los demás lugares",
  },

  {
    question:
      "El método de Gauss-Jordan utiliza ________ elementales por filas para simplificar matrices.",
    options: [
      "a) Operaciones",
      "b) Multiplicaciones",
      "c) Divisiones",
      "d) Sustituciones",
    ],
    answer: "a) Operaciones",
  },

  {
    question: "Una matriz aumentada tiene la forma:",
    options: ["a) [A]", "b) [A | B]", "c) [I]", "d) [0]"],
    answer: "b) [A | B]",
  },

  {
    question: "Cuando el método termina correctamente se obtiene la matriz:",
    options: ["a) Nula", "b) Identidad", "c) Diagonal", "d) Escalonada"],
    answer: "b) Identidad",
  },

  {
    question: "¿Qué es una matriz identidad?",
    options: [
      "a) Matriz que representa el sistema de ecuaciones",
      "b) Matriz con 1 en la diagonal principal",
      "c) Transformaciones que simplifican la matriz",
      "d) Conjunto vertical de elementos en una matriz",
    ],
    answer: "b) Matriz con 1 en la diagonal principal",
  },

  {
    question: "¿Qué es una matriz aumentada?",
    options: [
      "a) Representación de un sistema mediante una matriz con los términos independientes",
      "b) Matriz con 1 en la diagonal principal",
      "c) Conjunto horizontal de elementos",
      "d) Sistema sin solución",
    ],
    answer:
      "a) Representación de un sistema mediante una matriz con los términos independientes",
  },
];

const quizContainer = document.getElementById("quiz-container");

if (quizContainer) {
  quizData.forEach((q, index) => {
    const questionEl = document.createElement("div");
    questionEl.className = "mb-6";
    questionEl.innerHTML = `<p class="font-semibold mb-2">${index + 1}. ${q.question}</p>`;

    const optionsContainer = document.createElement("div");
    optionsContainer.className = "space-y-2";

    q.options.forEach((option) => {
      const optionEl = document.createElement("div");

      optionEl.className =
        "quiz-option p-3 border-2 border-slate-200 rounded-lg cursor-pointer";

      optionEl.textContent = option;

      optionEl.addEventListener("click", () => {
        questionEl
          .querySelectorAll(".quiz-option")
          .forEach((el) => el.classList.remove("selected"));
        optionEl.classList.add("selected");
      });

      optionsContainer.appendChild(optionEl);
    });

    questionEl.appendChild(optionsContainer);
    quizContainer.appendChild(questionEl);
  });
}

const submitQuizBtn = document.getElementById("submit-quiz-btn");

if (submitQuizBtn) {
  submitQuizBtn.addEventListener("click", () => {
    let score = 0;

    const questions = quizContainer.querySelectorAll(".mb-6");

    const feedbacks = [
      "Correcto: las operaciones elementales no cambian la solución del sistema.",
      "Correcto: el objetivo del método es obtener la matriz identidad.",
      "Correcto: el método funciona con cualquier número de variables.",
      "Correcto: las matrices permiten representar sistemas de ecuaciones.",
      "Correcto: la matriz identidad tiene 1 en la diagonal principal y 0 en los demás lugares.",
      "Correcto: el método usa operaciones elementales por filas.",
      "Correcto: la matriz aumentada se representa como [A | B].",
      "Correcto: el resultado final correcto es la matriz identidad.",
      "Correcto: una matriz identidad tiene 1 en la diagonal principal.",
      "Correcto: la matriz aumentada incluye los términos independientes.",
    ];

    const wrongFeedbacks = [
      "Incorrecto. Las operaciones elementales mantienen la misma solución.",
      "Incorrecto. El método busca obtener la matriz identidad.",
      "Incorrecto. Puede aplicarse a sistemas con más de dos variables.",
      "Incorrecto. Las matrices sí permiten representar sistemas lineales.",
      "Incorrecto. La matriz identidad tiene 1 en la diagonal y 0 en el resto.",
      "Incorrecto. El método usa operaciones elementales por filas.",
      "Incorrecto. La forma correcta es [A | B].",
      "Incorrecto. El resultado final debe ser la matriz identidad.",
      "Incorrecto. La matriz identidad tiene 1 en la diagonal principal.",
      "Incorrecto. La matriz aumentada representa el sistema con términos independientes.",
    ];

    questions.forEach((q, index) => {
      const selectedOption = q.querySelector(".quiz-option.selected");

      let feedbackDiv = q.querySelector(".quiz-feedback");

      if (!feedbackDiv) {
        feedbackDiv = document.createElement("div");
        feedbackDiv.className = "quiz-feedback mt-2 text-sm";
        q.appendChild(feedbackDiv);
      }

      if (
        selectedOption &&
        selectedOption.textContent === quizData[index].answer
      ) {
        score++;

        feedbackDiv.innerHTML = `<span class='text-green-700 font-semibold'>✔️ ${feedbacks[index]}</span>`;
      } else {
        feedbackDiv.innerHTML = `<span class='text-red-700 font-semibold'>❌ ${wrongFeedbacks[index]}</span>`;
      }
    });

    const resultEl = document.getElementById("quiz-result");

    resultEl.textContent = `Tu puntuación es: ${score} de ${quizData.length}.`;

    if (score / quizData.length >= 0.7) {
      resultEl.className = "mt-4 text-lg font-bold text-green-700";
    } else {
      resultEl.className = "mt-4 text-lg font-bold text-red-700";
    }
  });
}
