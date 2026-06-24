const recursos = [
  {
    titulo: "curso sobre algebra lineal",
    link: "https://sites.google.com/unal.edu.co/cursoalgebralineal/videos",
    qr: "img/My_QR_Code_2-1024.jpeg",
  },
  {
    titulo: "Calculadora online de matrices",
    link: "https://www.dcode.fr/gaussian-elimination",
    qr: "img/My_QR_Code_1-1024.jpeg",
  },
];

const lista = document.getElementById("lista-recursos");

recursos.forEach((recurso) => {
  const li = document.createElement("li");

  li.className =
    "bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow border-l-4 border-green-500 flex flex-col sm:flex-row sm:items-center justify-between";

  li.innerHTML = `
        <div>
            <h3 class="font-bold text-green-700">${recurso.titulo}</h3>
            <a href="${recurso.link}" target="_blank"
               class="underline text-slate-700 hover:text-green-700">
               Ir al recurso
            </a>
        </div>

        <div class="mt-4 sm:mt-0 sm:ml-6 flex-shrink-0">
            <div class="bg-green-50 border border-green-300 rounded flex items-center justify-center"
                 style="width:2cm;height:2cm;">
                <img src="${recurso.qr}"
                     class="max-w-full max-h-full object-contain"
                     loading="lazy">
            </div>
        </div>
    `;

  lista.appendChild(li);
});
