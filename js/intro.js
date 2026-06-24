document.addEventListener("DOMContentLoaded", () => {
  const introduccion = [
    {
      etiqueta: "Álgebra lineal",
      texto:
        "El álgebra lineal estudia vectores, matrices y sistemas de ecuaciones lineales, conceptos fundamentales con aplicaciones en ingeniería, informática y ciencias.",
    },

    {
      etiqueta: "Método Gauss-Jordan",
      texto:
        "El método de Gauss-Jordan permite resolver sistemas de ecuaciones lineales mediante operaciones elementales aplicadas a una matriz aumentada.",
    },
  ];

  const contenedor = document.getElementById("intro-contenido");

  introduccion.forEach((item) => {
    const bloque = document.createElement("div");

bloque.className = `
bg-white
p-6
rounded-xl
shadow-lg
hover:shadow-2xl
transition
duration-300
hover:-translate-y-2
opacity-0
translate-y-6
intro-item
`;
bloque.innerHTML = `
    <span class="inline-block mb-3 text-xs font-semibold text-green-800 bg-green-100 px-3 py-1 rounded-full">
        ${item.etiqueta}
    </span>

    <p class="text-slate-700 leading-relaxed text-justify hyphens-auto float-text">
        ${item.texto}
    </p>
`;

    contenedor.appendChild(bloque);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("opacity-0", "translate-y-6");
            entry.target.classList.add("opacity-100", "translate-y-0");
          }
        });
      },
      { threshold: 0.2 },
    );

    document.querySelectorAll(".intro-item").forEach((el) => {
      observer.observe(el);
    });
  });

  const destacado = document.getElementById("intro-destacado");

  destacado.innerHTML = `
<div class="p-5 bg-green-50 border-l-4 border-green-500 rounded-r-lg">
<p class="text-green-800">
✨ <strong>En esta temática aprenderás a comprender y aplicar el método de Gauss-Jordan para resolver sistemas de ecuaciones lineales de forma clara y paso a paso.</strong>
</p>
</div>
`;
});

const video = document.getElementById("intro-video");

video.innerHTML = `
<div class="max-w-3xl mx-auto">
    <div class="relative w-full overflow-hidden rounded-lg shadow-lg" style="padding-top:56.25%">
        <iframe 
            class="absolute top-0 left-0 w-full h-full"
            src="https://www.youtube.com/embed/7zHCkt5ouCg"
            title="Video explicación método Gauss-Jordan"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
            loading="lazy">
        </iframe>
    </div>
</div>
`;
