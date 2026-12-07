# Como atualizar o site

Site: https://poluccas.github.io/aplicativos-quimica/
Pasta no computador: `C:\Users\poluc\GitHub\aplicativos-quimica`

## Estrutura

```
index.html          página inicial (vitrine)
repositorio.html    página do repositório (lista, download, instalação, citação)
assets/apps.js      LISTA DOS APPS — é o único arquivo a editar para incluir ou mudar um app
assets/site.css     cores e visual
<pasta-do-app>/     cada app na sua pasta, com o próprio index.html
```

## Trocar a versão de um app

1. Substitua o `index.html` dentro da pasta do app pela versão nova.
2. Em `assets/apps.js`, troque a data em `atualizado`.
3. Publique (veja abaixo).

## Incluir um app novo

1. Crie uma pasta com nome sem acentos e sem espaços (ex.: `espectrofotometria`) e coloque o `index.html` do app dentro.
2. Em `assets/apps.js`, copie um bloco `{ ... }`, cole no fim da lista e troque nome, resumo, pasta, ícone e cor.
3. Publique.

## Publicar

- **Pedindo ao Claude:** "publique as mudanças do site".
- **Pelo GitHub Desktop:** escreva um resumo da mudança, clique em **Commit to main** e depois em **Push origin**.

O site atualiza sozinho em cerca de 1 minuto.

## Download de cada app

Cada app tem um botão de download (ícone ⤓ no cartão e **Baixar** na página do repositório).
O site monta na hora um arquivo único (`<pasta>.html`) com o estilo, o logo e as bibliotecas dos gráficos já dentro, para abrir com dois cliques e sem internet.
Não há nada para gerar: ao trocar o `index.html` de um app, o download já sai com a versão nova.

## Identidade visual

Todas as páginas e todos os apps carregam `assets/identidade.css`. Para trocar uma cor em tudo, mude o valor lá (ex.: `--idv-azul`).
Um app novo deve seguir o mesmo padrão: copie de um app existente a barra `uq-barra`, o cabeçalho (logo UNIFAL, título, autor e botões) e a linha `<link rel="stylesheet" href="../assets/identidade.css">`.
