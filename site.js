// Idioma: cada um tem o seu endereço (PT na raiz, EN em /en/). A página abre no idioma
// escolhido nos botões PT/EN ou, sem escolha, no do navegador (português -> PT, resto -> EN).
// Roda no <head>, antes de pintar. Robôs de busca não são desviados: cada endereço é
// indexado no seu idioma.
(function () {
  var root = document.documentElement;
  var lang = root.dataset.lang, other = root.dataset.other;
  function read(store, key) { try { return window[store].getItem(key); } catch (e) { return null; } }
  function write(store, key, value) { try { window[store].setItem(key, value); } catch (e) {} }

  // Links antigos com ?lang=pt / ?lang=en continuam valendo.
  var asked = new URLSearchParams(location.search).get("lang");
  if (asked === "pt" || asked === "en") write("localStorage", "lang", asked); else asked = null;
  var chosen = asked || read("localStorage", "lang");
  if (chosen !== "pt" && chosen !== "en") {
    var robot = /(google|bing|duckduck|yandex|apple|gpt|search|claude|perplexity)bot|google-inspectiontool|crawler|spider/i.test(navigator.userAgent);
    chosen = robot ? lang : (navigator.language || "").toLowerCase().indexOf("pt") === 0 ? "pt" : "en";
  }
  if (chosen !== lang) { location.replace(other + location.hash); return; }

  // A logo só entra animada uma vez por visita.
  if (read("sessionStorage", "logo")) root.classList.add("seen");

  document.addEventListener("DOMContentLoaded", function () {
    if (document.querySelector(".logo")) write("sessionStorage", "logo", "1");
    document.querySelectorAll("[data-set]").forEach(function (a) {
      a.addEventListener("click", function () { write("localStorage", "lang", a.dataset.set); });
    });

    // Animação do jogo: parada = imagem fixa; quem reduz animações fica na imagem fixa.
    var clip = document.querySelector(".clip"), button = document.querySelector(".motion");
    if (!clip || !button || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var still = clip.getAttribute("src"), playing = false;
    function toggle() {
      playing = !playing;
      clip.src = playing ? clip.dataset.play : still;
      button.dataset.playing = String(playing);
    }
    button.hidden = false;
    button.addEventListener("click", toggle);
    toggle();
  });
})();
