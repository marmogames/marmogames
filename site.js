// Idioma: escolha salva > idioma do navegador. Roda no <head>, antes de pintar.
(function () {
  var root = document.documentElement;
  function read(store, key) { try { return window[store].getItem(key); } catch (e) { return null; } }
  function write(store, key, value) { try { window[store].setItem(key, value); } catch (e) {} }
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var playing = !still;

  // Animação do jogo: só a do idioma na tela é baixada; parada = imagem fixa.
  function clips() {
    document.querySelectorAll(".clip").forEach(function (img) {
      if (!img.dataset.still) img.dataset.still = img.getAttribute("src");
      var want = playing && img.classList.contains(root.dataset.lang) ? img.dataset.play : img.dataset.still;
      if (img.getAttribute("src") !== want) img.src = want;
    });
    var button = document.querySelector(".motion");
    if (button) button.dataset.playing = String(playing);
  }

  function apply(lang) {
    root.dataset.lang = lang;
    root.lang = lang === "pt" ? "pt-BR" : "en";
    document.title = lang === "pt" ? root.dataset.titlePt : root.dataset.titleEn;
    document.querySelectorAll("[data-set]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.set === lang));
    });
    clips();
  }

  var asked = new URLSearchParams(location.search).get("lang");
  if (asked === "pt" || asked === "en") write("localStorage", "lang", asked); else asked = null;
  var browser = (navigator.language || "").toLowerCase().indexOf("pt") === 0 ? "pt" : "en";
  apply(asked || read("localStorage", "lang") || browser);
  // A logo só entra animada uma vez por visita.
  if (read("sessionStorage", "logo")) root.classList.add("seen");

  document.addEventListener("DOMContentLoaded", function () {
    apply(root.dataset.lang);
    if (document.querySelector(".logo")) write("sessionStorage", "logo", "1");
    document.querySelectorAll("[data-set]").forEach(function (b) {
      b.addEventListener("click", function () {
        write("localStorage", "lang", b.dataset.set);
        if (asked) history.replaceState(null, "", location.pathname + "?lang=" + b.dataset.set + location.hash);
        apply(b.dataset.set);
      });
    });
    var button = document.querySelector(".motion");
    if (button && !still) {
      button.hidden = false;
      button.addEventListener("click", function () { playing = !playing; clips(); });
    }
  });
})();
