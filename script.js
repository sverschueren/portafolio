// Anima los elementos con clase "reveal" cuando entran a la pantalla
const elementosReveal = document.querySelectorAll(".reveal");

const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visible");
        observador.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.15 }
);

elementosReveal.forEach((el) => observador.observe(el));

// Barra de progreso de lectura arriba de la página
const barraProgreso = document.getElementById("barraProgreso");

function actualizarBarra() {
  const alturaTotal = document.documentElement.scrollHeight - window.innerHeight;
  const progreso = (window.scrollY / alturaTotal) * 100;
  barraProgreso.style.width = progreso + "%";
}

// Botón para volver arriba
const botonArriba = document.getElementById("botonArriba");

function actualizarBotonArriba() {
  if (window.scrollY > window.innerHeight) {
    botonArriba.classList.add("mostrar");
  } else {
    botonArriba.classList.remove("mostrar");
  }
}

window.addEventListener("scroll", () => {
  actualizarBarra();
  actualizarBotonArriba();
});

botonArriba.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
