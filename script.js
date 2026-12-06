document.documentElement.classList.add('js');


const numeros = document.querySelectorAll('.numero');
const seccionContadores = document.querySelector('.insignia');

function contar(elemento) {
  const meta = Number(elemento.dataset.meta);
  const pasos = 100;
  const incremento = meta / pasos;
  let actual = 0;

  const temporizador = setInterval(() => {
    actual += incremento;
    if (actual >= meta) {
      actual = meta;
      clearInterval(temporizador);
    }
    elemento.textContent = Math.round(actual);
  }, 2000 / pasos);
}

if (seccionContadores) {
  const observadorContadores = new IntersectionObserver((entradas) => {
    if (entradas[0].isIntersecting) {
      numeros.forEach(contar);
      observadorContadores.disconnect();
    }
  }, { threshold: 0.5 });

  observadorContadores.observe(seccionContadores);
}


const elementos = document.querySelectorAll('.reveal');

const observadorScroll = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      const el = entrada.target;
      el.classList.add('visible');
      observadorScroll.unobserve(el);

      setTimeout(() => {
        el.style.transitionDelay = '0s';
      }, 1500);
    }
  });
}, { threshold: 0.2 });

elementos.forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 0.15 + 's';
  observadorScroll.observe(el);
});

const tarjetasServicios = document.querySelectorAll('.tarjeta');

tarjetasServicios.forEach((tarjeta) => {
  tarjeta.addEventListener('click', (e) => {
  
    if (e.target.closest('.ver')) return;
    if (window.matchMedia('(hover: hover)').matches) return;



    tarjetasServicios.forEach((otra) => {
      if (otra !== tarjeta) otra.classList.remove('abierta');
    });
    tarjeta.classList.toggle('abierta');
  });
});

const botonNoticias = document.getElementById('ver-mas-noticias');
const gridNoticias = document.querySelector('.noticias-grid');

if (botonNoticias && gridNoticias) {
  botonNoticias.addEventListener('click', () => {
    const abierto = gridNoticias.classList.toggle('expandido');
    botonNoticias.textContent = abierto ? 'Ver menos noticias' : 'Ver todas las noticias';
  });
}

const formulario = document.getElementById('formulario');
const mensajeOk = document.getElementById('mensaje-ok');

if (formulario && mensajeOk) {
  formulario.addEventListener('submit', (e) => {
    e.preventDefault();
    mensajeOk.style.display = 'block';
    formulario.reset();
  });
}



