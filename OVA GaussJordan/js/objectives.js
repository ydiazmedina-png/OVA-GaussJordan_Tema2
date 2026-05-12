document.addEventListener("DOMContentLoaded", () => {
  const objetivos = [
    {
      icono: "🧠",
      texto:
        "Comprender el método de Gauss-Jordan como herramienta del álgebra lineal para resolver sistemas de ecuaciones lineales mediante operaciones elementales con matrices.",
    },
    {
      icono: "🔍",
      texto:
        "Identificar qué es un sistema de ecuaciones lineales y su representación matricial.",
    },
    {
      icono: "📝",
      texto:
        "Comprender las operaciones elementales por filas utilizadas en el método de Gauss-Jordan y aplicar el método para resolver sistemas de ecuaciones lineales paso a paso.",
    },
  ];

  const lista = document.getElementById("lista-objetivos");

  objetivos.forEach((obj) => {
    const li = document.createElement("li");
    li.className = "flex items-start p-4 bg-white rounded-lg shadow-sm";

    li.innerHTML = `
            <span class="text-green-700 mr-3 text-2xl">${obj.icono}</span>
            <span>${obj.texto}</span>
        `;

    lista.appendChild(li);
  });
});
