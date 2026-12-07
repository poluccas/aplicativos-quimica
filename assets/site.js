/* Monta as páginas a partir da lista em apps.js. Não é preciso mexer aqui para incluir um app. */
(function () {
  var REPO = "https://github.com/poluccas/aplicativos-quimica";
  var ZIP = REPO + "/archive/refs/heads/main.zip";
  var SITE = "https://poluccas.github.io/aplicativos-quimica/";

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

  /* Ícones pequenos dos botões */
  var SIMB = {
    baixar: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0-5-5m5 5 5-5M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>',
    codigo: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="m8 7-5 5 5 5m8-10 5 5-5 5"/></svg>',
    abrir: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6m0-6-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/></svg>',
    ok: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>'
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
  function arquivo(app) { return app.pasta + ".html"; }
  function semAcento(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }
  function botaoBaixar(a, classe, texto) {
    return '<a class="' + classe + '" href="' + esc(link(a) + "index.html") + '" download="' + esc(arquivo(a)) + '"' +
      ' data-baixar="' + esc(a.pasta) + '" title="Baixar ' + esc(a.nome) + ' em um único arquivo (abre sem internet)"' +
      ' aria-label="Baixar ' + esc(a.nome) + '">' + SIMB.baixar + (texto ? "<span>" + texto + "</span>" : "") + "</a>";
  }

  var apps = (window.APPS || []).filter(function (a) { return a && a.pasta && a.nome; });

  // ---------- Vitrine (página inicial) ----------
  var grade = document.getElementById("grade-apps");
  if (grade) {
    grade.innerHTML = apps.map(function (a) {
      var tags = (a.destaques || []).map(function (t) { return '<li>' + esc(t) + "</li>"; }).join("");
      var busca = semAcento([a.nome, a.resumo, a.area].concat(a.destaques || []).join(" "));
      return '<article class="card cor-' + esc(a.cor || "azul") + '" data-area="' + esc(a.area || "") + '" data-busca="' + esc(busca) + '">' +
        '<a class="card-arte" href="' + esc(link(a)) + '" tabindex="-1" aria-hidden="true">' + icone(a.icone) +
          (a.atualizado ? '<span class="card-data">Atualizado em ' + esc(data(a.atualizado)) + "</span>" : "") + "</a>" +
        '<div class="card-corpo">' +
          '<p class="card-area">' + esc(a.area || "") + "</p>" +
          '<h3><a href="' + esc(link(a)) + '">' + esc(a.nome) + "</a></h3>" +
          "<p>" + esc(a.resumo || "") + "</p>" +
          (tags ? '<ul class="tags">' + tags + "</ul>" : "") +
        "</div>" +
        '<div class="card-acoes">' +
          '<a class="btn btn-primario" href="' + esc(link(a)) + '">' + SIMB.abrir + "Abrir app</a>" +
          botaoBaixar(a, "btn btn-icone btn-baixar", "") +
          '<a class="btn btn-icone" href="' + esc(REPO + "/tree/main/" + a.pasta) + '" title="Ver o código-fonte no GitHub" aria-label="Código-fonte de ' + esc(a.nome) + '">' + SIMB.codigo + "</a>" +
        "</div>" +
      "</article>";
    }).join("") + '<p class="vazio" id="sem-resultado" hidden>Nenhum aplicativo encontrado.</p>';

    var n = document.getElementById("total-apps");
    if (n) n.textContent = apps.length;

    // Filtros por área e busca
    var filtros = document.getElementById("filtros");
    var campo = document.getElementById("busca");
    var areaAtual = "";
    var areas = [];
    apps.forEach(function (a) { if (a.area && areas.indexOf(a.area) < 0) areas.push(a.area); });
    if (filtros && areas.length > 1) {
      filtros.innerHTML = ['<button type="button" class="chip" aria-pressed="true" data-area="">Todos</button>']
        .concat(areas.map(function (ar) {
          return '<button type="button" class="chip" aria-pressed="false" data-area="' + esc(ar) + '">' + esc(ar) + "</button>";
        })).join("");
      filtros.addEventListener("click", function (ev) {
        var b = ev.target.closest(".chip");
        if (!b) return;
        areaAtual = b.getAttribute("data-area");
        filtros.querySelectorAll(".chip").forEach(function (c) { c.setAttribute("aria-pressed", c === b ? "true" : "false"); });
        filtrar();
      });
    }
    if (campo) campo.addEventListener("input", filtrar);
    function filtrar() {
      var q = semAcento(campo ? campo.value.trim() : "");
      var vistos = 0;
      grade.querySelectorAll(".card").forEach(function (c) {
        var ok = (!areaAtual || c.getAttribute("data-area") === areaAtual) &&
                 (!q || c.getAttribute("data-busca").indexOf(q) >= 0);
        c.hidden = !ok;
        if (ok) vistos++;
      });
      var v = document.getElementById("sem-resultado");
      if (v) v.hidden = vistos > 0;
    }
  }

  // ---------- Página do repositório ----------
  var lista = document.getElementById("lista-repo");
  if (lista) {
    lista.innerHTML = apps.map(function (a) {
      return '<tr>' +
        '<td><span class="mini cor-' + esc(a.cor || "azul") + '">' + icone(a.icone) + "</span></td>" +
        '<td><strong>' + esc(a.nome) + '</strong><span class="sub">' + esc(a.area || "") + "</span></td>" +
        '<td class="col-pasta"><code>' + esc(a.pasta) + "/</code></td>" +
        '<td class="col-data">' + esc(data(a.atualizado)) + "</td>" +
        '<td class="col-acoes">' +
          '<a class="lnk" href="' + esc(link(a)) + '">' + SIMB.abrir + "<span>Abrir</span></a>" +
          botaoBaixar(a, "lnk lnk-baixar", "Baixar") +
          '<a class="lnk" href="' + esc(REPO + "/tree/main/" + a.pasta) + '" title="Código-fonte">' + SIMB.codigo + '<span class="so-largo">Código</span></a>' +
        "</td>" +
      "</tr>";
    }).join("");
  }

  // ---------- Download de um app em arquivo único ----------
  // Junta no próprio HTML a folha de estilo, o logo, as bibliotecas (Chart.js, Plotly...)
  // e as imagens, para que o arquivo baixado abra com dois cliques, mesmo sem internet.
  var aviso = null;
  function avisar(txt, tipo) {
    if (!aviso) {
      aviso = document.createElement("div");
      aviso.className = "aviso";
      aviso.setAttribute("role", "status");
      document.body.appendChild(aviso);
    }
    aviso.className = "aviso mostra" + (tipo ? " " + tipo : "");
    aviso.textContent = txt;
    clearTimeout(avisar.t);
    if (tipo) avisar.t = setTimeout(function () { aviso.className = "aviso"; }, 4000);
  }
  function buscarTexto(url) {
    return fetch(url, { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error(r.status + " " + url);
      return r.text();
    });
  }
  function buscarDataURL(url) {
    return fetch(url, { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error(r.status + " " + url);
      return r.blob();
    }).then(function (b) {
      return new Promise(function (ok, erro) {
        var fr = new FileReader();
        fr.onload = function () { ok(fr.result); };
        fr.onerror = erro;
        fr.readAsDataURL(b);
      });
    });
  }
  function absoluto(ref, base) {
    try { return new URL(ref, base).href; } catch (e) { return ref; }
  }
  function semMapa(txt) { return txt.replace(/\/[\/*]# sourceMappingURL=[^\n]*/g, ""); }

  function empacotar(app) {
    var base = new URL(link(app), location.href).href;
    return buscarTexto(base + "index.html").then(function (html) {
      var tarefas = [];
      // Só olha atributos fixos (não mexe em ${...} de modelos dentro do JavaScript)
      var re = /<(link|script|img)\b[^>]*?\b(href|src)="([^"$`{}]+)"[^>]*>(\s*<\/script>)?/gi;
      html.replace(re, function (tag, nome, attr, ref, fecha) {
        if (/^(data:|#|mailto:|javascript:)/i.test(ref)) return tag;
        var url = absoluto(ref, base);
        var n = nome.toLowerCase();
        var rel = (/\brel="([^"]+)"/i.exec(tag) || [])[1] || "";
        var p;
        if (n === "link" && /stylesheet/i.test(rel)) {
          p = buscarTexto(url).then(function (css) {
            return "<style>/* " + url + " */\n" + semMapa(css).replace(/<\/style/gi, "<\\/style") + "\n</style>";
          });
        } else if (n === "link" && /manifest/i.test(rel)) {
          p = Promise.resolve("");
        } else if (n === "link" && /icon/i.test(rel)) {
          p = buscarDataURL(url).then(function (d) { return tag.replace(ref, d); });
        } else if (n === "script" && fecha) {
          p = buscarTexto(url).then(function (js) {
            return tag.replace(/\s*\bsrc="[^"]*"/i, "").replace(/<\/script>$/i, "") +
              "/* " + url + " */\n" + semMapa(js).replace(/<\/script/gi, "<\\/script") + "\n</script>";
          });
        } else if (n === "img") {
          p = buscarDataURL(url).then(function (d) { return tag.replace(ref, d); });
        } else {
          p = Promise.resolve(tag.replace(ref, url)); // links comuns: endereço completo do site
        }
        tarefas.push(p.catch(function () { return tag.replace(ref, url); }));
        return tag;
      });
      return Promise.all(tarefas).then(function (novos) {
        var i = 0;
        var saida = html.replace(re, function (tag, nome, attr, ref) {
          if (/^(data:|#|mailto:|javascript:)/i.test(ref)) return tag;
          return novos[i++];
        });
        // "Voltar ao site" passa a apontar para o endereço completo
        saida = saida.replace(/(<a\b[^>]*\bhref=")\.\.\/(")/gi, "$1" + SITE + "$2");
        var hoje = new Date().toLocaleDateString("pt-BR");
        var cab = "<!--\n  " + app.nome + " · Prof. Dr. Pedro O. Luccas · UNIFAL-MG\n" +
          "  Baixado de " + SITE + app.pasta + "/ em " + hoje +
          (app.atualizado ? " (versão de " + data(app.atualizado) + ")" : "") + ".\n" +
          "  Uso livre citando o autor (CC BY 4.0). Arquivo único: abre com dois cliques, sem internet.\n-->\n";
        return saida.replace(/^\s*(<!DOCTYPE[^>]*>)?/i, function (m, dt) { return (dt || "<!DOCTYPE html>") + "\n" + cab; });
      });
    });
  }

  document.addEventListener("click", function (ev) {
    var el = ev.target.closest("[data-baixar]");
    if (!el || !window.fetch || !window.Promise || location.protocol === "file:") return; // sem suporte: baixa o index.html simples
    var app = apps.filter(function (a) { return a.pasta === el.getAttribute("data-baixar"); })[0];
    if (!app) return;
    ev.preventDefault();
    if (el.getAttribute("aria-busy") === "true") return;
    el.setAttribute("aria-busy", "true");
    avisar("Preparando " + app.nome + "…");
    empacotar(app).then(function (html) {
      var url = URL.createObjectURL(new Blob([html], { type: "text/html;charset=utf-8" }));
      var a = document.createElement("a");
      a.href = url;
      a.download = arquivo(app);
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 30000);
      avisar("Pronto: " + arquivo(app) + " foi para a pasta de downloads.", "ok");
    }).catch(function () {
      avisar("Não foi possível montar o arquivo. Tente de novo com internet.", "erro");
    }).then(function () {
      el.removeAttribute("aria-busy");
    });
  });

  document.querySelectorAll("[data-zip]").forEach(function (el) { el.href = ZIP; });
  document.querySelectorAll("[data-repo]").forEach(function (el) { el.href = REPO; });
  var ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();
})();
