# Pilar 5 · Escolha e amor (Dias 21 a 25) · pacote para publicar

Situação em 20/12/2026: o Marco aprovou a prévia dos Dias 21 a 25 e pediu para ir ao ar. Este pacote adianta o que dá para adiantar fora do projeto. O `index.html` do site continua sendo gerado só pelo build do projeto (ver `../../CLAUDE.md`, item 10.4). Nada aqui está ligado ao site.

## Fonte da verdade
A prévia aprovada pelo Marco: artifact "Prévia · Dias 21 a 25 · Pilar 5", **versão 1797638746-9d42** (19/12). Textos, falas, ritmo, cores e navegação são os dessa versão. Todas as mudanças feitas nela estão listadas, dia a dia, no Doc "Ajustes do Dia 21 · Faça Valer a Pena". Os diálogos novos dos Dias 22, 24 e 25 estão no Doc "Roteiro novo · Dias 22, 24 e 25". Se algo aqui divergir da prévia, vale a prévia.

## O que tem nesta pasta
- `imagens/`: as 38 imagens novas das cenas (estilo claro, 1500x1000), nas duas versões (ele/ela). O nome do arquivo é o que a prévia carrega.
- `codigo/p5img.js`: mapa chave da cena → arquivo de imagem (igual ao `Object.assign(window.P5IMG, …)` da prévia).
- `codigo/cenas-p5.js`: motor das cenas como está na prévia (bloco `P5FC`/`P5FCC`/`p5fcMonta2`): imagem parada na largura, os dois sempre na tela, teto e piso da casa em cima e embaixo, balão pequeno com a ponta na boca de quem fala, conversa em turnos (a fala anterior sai quando entra a próxima), tempo por fala = maior entre 2,5 s e digitação + leitura, toque adianta, depois da última fala a cena passa sozinha em 1,5 s (cena sem fala: 3 s), a última cena de cada dinâmica espera o toque. Inclui os dados de cabeça/boca do Dia 22 cena 2, que na prévia entraram numa linha separada em 19/12.

## O que o projeto faz na segunda
1. Abrir a prévia na versão acima e levar para o build os Dias 21 a 25: `J` (as 5 linguagens), `D21`, `D(n)` dos Dias 22 a 25, o motor `P5X`/`DX`, `tela()` com `p5Verde`/`p5Pinta` (cards verdes, borda dourada, balão do Mentor sem quadro), `p5Toque` (navegação por toque nos Dias 21 a 25, setinha de voltar) e o bloco desta pasta (`p5img.js` + `cenas-p5.js`).
2. Copiar `imagens/` para onde o site serve os arquivos (a prévia usa o nome do arquivo direto, na raiz).
3. Conferir as decisões do Marco que já estão na prévia: Dias 21 a 24 sem a tela "Como Jesus fez" extra e sem o bloco explicativo da linguagem no "Passo de hoje" (os textos tirados ficaram guardados em comentário/`en`); o Dia 25 explica as 5 linguagens juntas. Dia 23 = roteiro do Marco, "O presente que não veio".
4. Testar nas duas versões (marido e esposa) e sem papel marcado: textos com Ela/Ele, Obrigada/Obrigado, nela/nele.
5. Publicar só depois de conferir que ficou igual à prévia.

## Pendências
- Faltam 2 imagens novas: Dia 24 cena 1 (versão dela) e Dia 25 cena 4 (versão dele). Na prévia elas usam a imagem antiga e o layout antigo; podem ir assim até o Marco mandar as novas.
- Dia 25 cena 1 (versão dele): o balão da 2ª fala encosta um pouco no rosto dele (casal muito junto na imagem).
- Ordem dos pilares: o site está até o Dia 15. O Pilar 4 (Dias 16 a 20) ainda está só em `previa-pilar4.html`. Combinar com o Marco se o Pilar 5 entra antes do 4 ou junto.
- Fechamento do Pilar 5 (chave Iniciativa, áudio do Mentor): conferir se a prévia ou o build já têm; este pacote não trata disso.
