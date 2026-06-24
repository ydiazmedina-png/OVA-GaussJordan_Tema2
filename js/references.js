const bibliografia = [
  {
    texto:
      "Anton, H., Rorres, C., & Kaul, A. (2014). Elementary linear algebra (11th ed.). Wiley.",
    link: "https://doi.org/10.3390/su122410296",
  },
  {
    texto:
      "Grossman, S., & Flores, J. (2012). Álgebra lineal (7.ª ed.). McGraw-Hill.",
  },
  {
    texto:
      "Lay, D., Lay, S., & McDonald, J. (2016). Linear algebra and its applications (5th ed.). Pearson.",
  },
  {
    texto:
      "Strang, G. (2016). Introduction to linear algebra (5th ed.). Wellesley-Cambridge Press.",
  },
  {
    texto:
      "Poole, D. (2015). Linear algebra: A modern introduction (4th ed.). Cengage Learning.",
  },
  {
    texto:
      "Vasquez, P. (2020). Gauss-Jordan elimination method. University of South Carolina.",
  },
];

const contenedor = document.getElementById("lista-bibliografia");

bibliografia.forEach((ref) => {
  const div = document.createElement("div");

  div.className =
    "bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border-l-4 border-green-500";

  let html = `<span class="block text-slate-700">${ref.texto}`;

  if (ref.link) {
    html += `<br><a href="${ref.link}" class="text-green-700 underline break-all" target="_blank">${ref.link}</a>`;
  }

  html += `</span>`;

  div.innerHTML = html;
  contenedor.appendChild(div);
});
