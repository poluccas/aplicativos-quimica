/* Monta as páginas a partir da lista em apps.js. Não é preciso mexer aqui para incluir um app. */
(function () {
  var REPO = "https://github.com/poluccas/aplicativos-quimica";
  var ZIP = REPO + "/archive/refs/heads/main.zip";

  var EIXOS = '<path class="ax" d="M10 8 V70 H112"/>';
  var ICONES = {
    potenciometria: EIXOS +
      '<path class="ln" d="M14 64 C40 63 50 58 56 42 C62 24 72 18 108 15"/>' +
      '<path class="gd" d="M56 70 V42"/><circle class="pt" cx="56" cy="42" r="4"/>',
    condutometria: EIXOS +
      '<path class="ln" d="M16 18 L58 56 L108 24"/>' +
      '<path class="gd" d="M58 70 V56"/>' +
      '<circle class="dt" cx="24" cy="25" r="2.6"/><circle class="dt" cx="36" cy="36" r="2.6"/><circle class="dt" cx="47" cy="46" r="2.6"/>' +
      '<circle class="dt" cx="72" cy="47" r="2.6"/><circle class="dt" cx="86" cy="38" r="2.6"/><circle class="dt" cx="99" cy="30" r="2.6"/>' +
      '<circle class="pt" cx="58" cy="56" r="4"/>',
    curva: EIXOS +
      '<path class="ln" d="M14 66 L108 16"/>' +
      '<circle class="dt" cx="24" cy="60" r="3"/><circle class="dt" cx="42" cy="52" r="3"/><circle class="dt" cx="60" cy="41" r="3"/>' +
      '<circle class="dt" cx="78" cy="33" r="3"/><circle class="dt" cx="96" cy="22" r="3"/>' +
      '<path class="gd" d="M10 47 H50 V70"/><circle class="pt" cx="50" cy="47" r="4"/>',
    superficie:
      '<ellipse class="ln" cx="60" cy="40" rx="48" ry="30"/>' +
      '<ellipse class="ln o2" cx="64" cy="38" rx="32" ry="19"/>' +
      '<ellipse class="ln o3" cx="67" cy="37" rx="16" ry="9"/>' +
      '<circle class="pt" cx="69" cy="36" r="4"/>',
    generico:
      '<path class="ln" d="M48 10 H72 M52 10 V34 L30 66 Q27 72 34 72 H86 Q93 72 90 66 L68 34 V10"/>' +
      '<path class="gd" d="M38 56 H82"/>'
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function icone(nome) {
    return '<svg viewBox="0 0 120 80" aria-hidden="true">' + (ICONES[nome] || ICONES.generico) + "</svg>";
  }
  function data(iso) {
    var p = String(iso || "").split("-");
    return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : "";
  }
  function link(app) { return app.pasta + "/"; }

  var apps = (window.APPS || []).filter(function (a) { return a && a.pasta && a.nome; });

  // Vitrine (página inicial)
  var grade = document.getElementById("grade-apps");
  if (grade) {
    grade.innerHTML = apps.map(function (a) {
      var tags = (a.destaques || []).map(function (t) { return '<li>' + esc(t) + "</li>"; }).join("");
      return '<article class="card cor-' + esc(a.cor || "azul") + '">' +
        '<a class="card-arte" href="' + esc(link(a)) + '" tabindex="-1" aria-hidden="true">' + icone(a.icone) + "</a>" +
        '<div class="card-corpo">' +
          '<p class="card-area">' + esc(a.area || "") + "</p>" +
          '<h3><a href="' + esc(link(a)) + '">' + esc(a.nome) + "</a></h3>" +
          "<p>" + esc(a.resumo || "") + "</p>" +
          (tags ? '<ul class="tags">' + tags + "</ul>" : "") +
        "</div>" +
        '<div class="card-acoes">' +
          '<a class="btn btn-primario" href="' + esc(link(a)) + '">Abrir app</a>' +
          '<a class="btn btn-fantasma" href="' + esc(REPO + "/tree/main/" + a.pasta) + '">Código</a>' +
        "</div>" +
      "</article>";
    }).join("");
    var n = document.getElementById("total-apps");
    if (n) n.textContent = apps.length;
  }

  // Página do repositório
  var lista = document.getElementById("lista-repo");
  if (lista) {
    lista.innerHTML = apps.map(function (a) {
      return '<tr>' +
        '<td><span class="mini cor-' + esc(a.cor || "azul") + '">' + icone(a.icone) + "</span></td>" +
        '<td><strong>' + esc(a.nome) + '</strong><span class="sub">' + esc(a.area || "") + "</span></td>" +
        '<td class="col-pasta"><code>' + esc(a.pasta) + "/</code></td>" +
        '<td class="col-data">' + esc(data(a.atualizado)) + "</td>" +
        '<td class="col-acoes"><a href="' + esc(link(a)) + '">Abrir</a> · <a href="' + esc(REPO + "/tree/main/" + a.pasta) + '">Código</a></td>' +
      "</tr>";
    }).join("");
  }

  document.querySelectorAll("[data-zip]").forEach(function (el) { el.href = ZIP; });
  document.querySelectorAll("[data-repo]").forEach(function (el) { el.href = REPO; });
  var ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();
})();
