/*
  LISTA DE APLICATIVOS DO SITE
  ----------------------------
  Para incluir um app novo:
    1. Crie uma pasta na raiz do repositório (ex.: "meu-app") com o arquivo index.html dentro.
    2. Copie um dos blocos abaixo, cole no fim da lista e troque os textos.
  Campos:
    pasta      nome da pasta do app (sem acentos nem espaços)
    nome       nome que aparece no site
    resumo     uma ou duas frases sobre o que o app faz
    area       categoria curta (ex.: "Eletroanalítica", "Quimiometria")
    destaques  etiquetas curtas (opcional)
    icone      potenciometria | condutometria | curva | superficie | generico
    cor        azul | verde | roxo | laranja | vermelho
    atualizado data da última versão (AAAA-MM-DD)
*/
window.APPS = [
  {
    pasta: "titulacao-potenciometrica",
    nome: "Titulação Potenciométrica",
    resumo: "Curva de titulação, 1ª e 2ª derivadas, ponto de equivalência e concentração do ácido.",
    area: "Eletroanalítica",
    destaques: ["Funciona sem internet", "Instalável"],
    icone: "potenciometria",
    cor: "azul",
    atualizado: "2026-12-04"
  },
  {
    pasta: "titulacao-condutometrica",
    nome: "Titulação Condutométrica",
    resumo: "Regressão linear por segmentos, ponto(s) de equivalência e concentração de um ácido ou de uma mistura de ácidos.",
    area: "Eletroanalítica",
    destaques: ["1 ou 2 pontos de equivalência", "Exporta CSV"],
    icone: "condutometria",
    cor: "verde",
    atualizado: "2026-12-04"
  },
  {
    pasta: "curva-analitica",
    nome: "Curva Analítica",
    resumo: "Regressão linear da curva de calibração, coeficientes r e R² e cálculo da concentração de amostras.",
    area: "Calibração",
    destaques: ["Regressão linear"],
    icone: "curva",
    cor: "laranja",
    atualizado: "2026-12-04"
  },
  {
    pasta: "planejamentos-anova-doehlert",
    nome: "Planejamentos, ANOVA e Doehlert",
    resumo: "Fatoriais completos e fracionários, CCD e Doehlert, com ANOVA, efeitos, Pareto, gráfico normal e superfícies de resposta.",
    area: "Quimiometria",
    destaques: ["Superfícies 3D", "Relatório"],
    icone: "superficie",
    cor: "roxo",
    atualizado: "2026-12-04"
  }
];
