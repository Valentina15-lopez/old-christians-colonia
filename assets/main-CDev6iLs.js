(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))i(e);new MutationObserver(e=>{for(const a of e)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function t(e){const a={};return e.integrity&&(a.integrity=e.integrity),e.referrerPolicy&&(a.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?a.credentials="include":e.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(e){if(e.ep)return;e.ep=!0;const a=t(e);fetch(e.href,a)}})();const r={logo:"/assets/image-349169dc-96ed-4921-9552-90a4ac6fb471.png"};function n(l=""){const t=[{href:"/",label:"Inicio",id:"inicio"},{href:"/noticias.html",label:"Noticias",id:"noticias"},{href:"/#futsal",label:"Futsal",id:"futsal"},{href:"/escuelita.html",label:"Escuelita",id:"escuelita"},{href:"/#institucional",label:"El Club",id:"institucional"}].map(i=>`<a href="${i.href}" class="nav__link${l===i.id?" active":""}">${i.label}</a>`).join("");return`
    <header class="header" id="header">
      <div class="container header__inner">
        <a href="/" class="header__logo">
          <img src="${r.logo}" alt="Old Christians Colonia" />
        </a>
        <nav class="nav" id="nav">
          ${t}
          <a href="/socios.html" class="nav__link nav__cta">¡Hacete Socio!</a>
        </nav>
        <button class="menu-toggle" id="menuToggle" aria-label="Menú">
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  `}function c(){return`
    <footer class="footer">
      <div class="container">
        <div class="footer__grid">
          <div class="footer__brand">
            <img src="${r.logo}" alt="Old Christians Colonia" />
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
  `}function d(){const l=document.getElementById("header"),o=document.getElementById("nav"),t=document.getElementById("menuToggle");t&&o&&t.addEventListener("click",()=>o.classList.toggle("open")),window.addEventListener("scroll",()=>{l&&l.classList.toggle("scrolled",window.scrollY>40)}),document.querySelectorAll("form[data-prototype]").forEach(i=>{i.addEventListener("submit",e=>{e.preventDefault(),alert("¡Gracias! Este es un prototipo de demostración. Tu solicitud fue registrada de forma simulada."),i.reset()})})}export{c as a,d as i,n as r};
