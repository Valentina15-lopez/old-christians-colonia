const ASSETS = {
  logo: '/assets/image-349169dc-96ed-4921-9552-90a4ac6fb471.png',
  banner: '/assets/481265617_1245739500885242_1128601832762369952_n-6f953258-ee4f-4a8f-80b6-1620a4796dca.png',
  jerseys: '/assets/687211475_18177209002402584_4276196280769898798_n-3ffcb746-b4a0-49e3-a5b7-af08eca091cb.png',
  escuelita: '/assets/705692911_18178997074402584_61018034074716198_n-c91ed921-33c0-4c09-8a40-a24ffa0dba83.png',
  players: '/assets/705790406_18179007892402584_6931219739365031237_n-0df626dc-2391-4427-93a8-ffe347fc1f08.png',
  team: '/assets/705423938_18179007901402584_7202650365968283028_n-81659e9b-3410-4031-8414-f4d1a6c50460.png',
  celebration: '/assets/706690851_18179007883402584_797645448219234757_n-84c7633f-d0ef-455f-bcdd-ea464cf9080d.png',
};

function renderHeader(activePage = '') {
  const pages = [
    { href: '/', label: 'Inicio', id: 'inicio' },
    { href: '/noticias.html', label: 'Noticias', id: 'noticias' },
    { href: '/#futsal', label: 'Futsal', id: 'futsal' },
    { href: '/escuelita.html', label: 'Escuelita', id: 'escuelita' },
    { href: '/#institucional', label: 'El Club', id: 'institucional' },
  ];

  const navLinks = pages
    .map(
      (p) =>
        `<a href="${p.href}" class="nav__link${activePage === p.id ? ' active' : ''}">${p.label}</a>`
    )
    .join('');

  return `
    <header class="header" id="header">
      <div class="container header__inner">
        <a href="/" class="header__logo">
          <img src="${ASSETS.logo}" alt="Old Christians Colonia" />
        </a>
        <nav class="nav" id="nav">
          ${navLinks}
          <a href="/socios.html" class="nav__link nav__cta">¡Hacete Socio!</a>
        </nav>
        <button class="menu-toggle" id="menuToggle" aria-label="Menú">
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  `;
}

function renderFooter() {
  return `
    <footer class="footer">
      <div class="container">
        <div class="footer__grid">
          <div class="footer__brand">
            <img src="${ASSETS.logo}" alt="Old Christians Colonia" />
            <p>Club deportivo de Colonia del Sacramento. Con un trébol negro en el corazón.</p>
            <div class="footer__social">
              <a href="#" aria-label="Instagram">📷</a>
              <a href="#" aria-label="Facebook">📘</a>
              <a href="#" aria-label="YouTube">▶</a>
            </div>
          </div>
          <div>
            <h4 class="footer__heading">El Club</h4>
            <ul class="footer__links">
              <li><a href="/#institucional">Historia</a></li>
              <li><a href="/#institucional">Comisión Directiva</a></li>
              <li><a href="/noticias.html">Noticias</a></li>
              <li><a href="/#galeria">Galería</a></li>
            </ul>
          </div>
          <div>
            <h4 class="footer__heading">Deportes</h4>
            <ul class="footer__links">
              <li><a href="/#futsal">Futsal</a></li>
              <li><a href="/escuelita.html">Escuelita</a></li>
              <li><a href="/#partidos">Fixture</a></li>
              <li><a href="#">Plantel</a></li>
            </ul>
          </div>
          <div>
            <h4 class="footer__heading">Contacto</h4>
            <ul class="footer__links">
              <li><a href="mailto:info@oldchristianscolonia.com.uy">info@oldchristianscolonia.com.uy</a></li>
              <li><a href="#">Colonia del Sacramento, Uruguay</a></li>
              <li><a href="/socios.html">Asociate al club</a></li>
            </ul>
          </div>
        </div>
        <div class="footer__bottom">
          <span>© 2026 Old Christians Colonia. Todos los derechos reservados.</span>
          <span>Prototipo de demostración</span>
        </div>
      </div>
    </footer>
    <div class="prototype-badge">Prototipo v0.1</div>
  `;
}

function initApp() {
  const header = document.getElementById('header');
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('menuToggle');

  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
  }

  window.addEventListener('scroll', () => {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 40);
    }
  });

  document.querySelectorAll('form[data-prototype]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('¡Gracias! Este es un prototipo de demostración. Tu solicitud fue registrada de forma simulada.');
      form.reset();
    });
  });
}

export { ASSETS, renderHeader, renderFooter, initApp };
