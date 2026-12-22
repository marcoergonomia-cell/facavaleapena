# Pilar 5 · Escolha e amor (Dias 21 a 25) · pacote para publicar

Situação em 21/12/2026: o Marco aprovou a prévia dos Dias 21 a 25, com o fechamento do Pilar 5, e pediu para ir ao ar. Este pacote adianta o que dá para adiantar fora do projeto. O `index.html` do site continua sendo gerado só pelo build do projeto (ver `../../CLAUDE.md`, item 10.4). Nada aqui está ligado ao site.

## Fonte da verdade
A prévia aprovada pelo Marco: artifact "Prévia · Dias 21 a 25 · Pilar 5", **versão 1797883855-867f** (21/12, 17h11). Textos, falas, ritmo, cores e navegação são os dessa versão. Todas as mudanças feitas nela estão listadas, dia a dia, no Doc "Ajustes do Dia 21 · Faça Valer a Pena". O fechamento do pilar está no Doc "Fechamento do Pilar 5 · Dias 21 a 25". Os diálogos novos dos Dias 22, 24 e 25 estão no Doc "Roteiro novo · Dias 22, 24 e 25". Desde 22/12 os textos e o código dos cinco dias estão nesta pasta, em `codigo/dias-p5.js`, copiados sem mudança da prévia nessa versão. Se algo aqui divergir da prévia, vale a prévia.

## O que tem nesta pasta
- `imagens/`: as imagens novas das cenas (40 arquivos; o Dia 22 cena 2 usa `cena-p5-d22-c2b-ele-clara.jpg` na versão dele e `cena-p5-d22-c2c-ela-clara.jpg` na versão dela; os antigos `cena-p5-d22-c2-*-clara.jpg` ficaram sem uso) (estilo claro, 1500x1000), nas duas versões (ele/ela). O nome do arquivo é o que a prévia carrega.
- `codigo/dias-p5.js`: o trecho inteiro da prévia de `var D21=` até antes de `function curioMsg` (768 linhas, sem imagem embutida): as 5 linguagens (`J`), o teste do Dia 21 (`D21`), os Dias 22 a 25 (`D(n)`), aberturas, cenas e falas, perguntas, Mentor, passos, telas verdes, tela da frase, fechamento do pilar, o motor `P5X`/`DX`, `tela()`, `p5Verde`/`p5Pinta`, a navegação por toque e o motor das cenas. É o arquivo principal.
- `codigo/fase2-p5.css`: estilos da Fase 2 tirados do `<style>` da prévia: fundo verde-escuro da tela a partir do Dia 21, casa da abertura (`.f2casa`), selo e barra da fase e cartas das 5 linguagens (`.p5c`).
- `codigo/fase2-p5.js`: liga a classe `fase2` no `#screen` na tela `dia21`. O objeto de telas do build também precisa da entrada da prévia `dia21(){ D21.abre(); }`.
- `codigo/barra-topo.css`: barra de cima mais compacta no celular (até 440 px), para a marca não encostar no PT e o Ajuda não ficar cortado. Vale para o app inteiro, não só para o Pilar 5.
- `codigo/p5img.js`: mapa chave da cena → arquivo de imagem (igual ao `Object.assign(window.P5IMG, …)` da prévia).
- `codigo/navegacao-p5.js` (só para consulta, já está dentro de `dias-p5.js`): navegação por toque dos Dias 21 a 25 (`p5Toque`, `p5Vai`, `p5Cheio`), copiada da prévia. Desde 20/12 o toque só leva para a frente (adianta a fala e depois passa de tela), deslizar para a direita não faz nada e voltar é só pela setinha pequena no alto à esquerda. A abertura de cada dia tem o botão dourado "Começar"; a pergunta, o Mentor e o passo de hoje têm "Continuar" (em "O que aconteceu aqui?", ele aparece depois do último parágrafo); as cenas não têm botão. A pílula "Prévia" e o botão "Ir para o Dia … (prévia)" são só da prévia e não vão para o app.
- `codigo/cenas-p5.js` (só para consulta, já está dentro de `dias-p5.js`): motor das cenas como está na prévia (bloco `P5FC`/`P5FCC`/`p5fcMonta2`): imagem parada na largura, os dois sempre na tela, teto e piso da casa em cima e embaixo, balão pequeno acima da cabeça de quem fala, com a ponta descendo até a boca (ao lado do rosto só quando não cabe em cima), conversa em turnos (a fala anterior sai quando entra a próxima), tempo por fala = maior entre 2,5 s e digitação + leitura, toque em qualquer lugar só adianta (nunca volta), depois da última fala a cena passa sozinha em 1,5 s (cena sem fala: 3 s), a última cena de cada dinâmica espera o toque. Passagem entre cenas com esmaecimento de 0,6 s (vindo de tela de texto, só a imagem aparece aos poucos), a primeira fala só depois do esmaecimento, e a imagem da próxima cena já carregada. Correções de 20/12 à noite e 21/12: a cena nova já se posiciona e pinta o fundo da casa antes do esmaecimento (antes aparecia uma faixa preta), a imagem que sai não conta como título (antes empurrava cena e balão para baixo) e o balão entra já com a fala inteira (sem balão vazio). Inclui os dados de cabeça/boca do Dia 22 cena 2, que na prévia entraram numa linha separada em 19/12.

## O que mudou desde o commit 69cc4c3 (tudo na prévia de 21/12)
- **Fechamento do Pilar 5:** versículo curto no card do Mentor dos Dias 22 a 24 (no Dia 24 saiu a tela de Jo 21.9, que repetia o Dia 9); citações com autoria conferida nos Dias 22 a 25; tela com as 5 linguagens juntas no Dia 25, antes do teste; repetições cortadas (frase da abertura só no Dia 21, card "o outro não se sente amado" e tese do Mentor sem repetir); passo de hoje novo no Dia 22; fim do Dia 25 com espaço para o áudio do Mentor, chave Iniciativa, "Como usar a chave" e "Amanhã: Pilar 6 · Intimidade".
- **Dia 21:** falas novas na cena 1 ("Eita, amor… que aconteceu?") e na cena 3 (subtítulo "Um pouco depois, [nome] bate de leve no lugar vazio do sofá." e fala "Você é incrível, viu?"); tela do Mentor sem a citação de Nouwen e sem Marcos 1.41, por decisão do Marco (o Dia 21 fica sem versículo e sem citação).
- **Tela da frase (depois das cenas), nos 5 dias:** sem caixa, no estilo da Fase 2: "Dia N · título" em cima, a imagem da última cena com brilho dourado, frase à esquerda (creme e dourado) e Continuar.
- **Dia 22 cena 2:** imagens novas com a TV no centro mostrando "FIM" (`codigo/p5img.js` e os dados no fim de `codigo/cenas-p5.js` já estão atualizados; a TV entra como área que o balão não cobre).
- O motor das cenas e a navegação não mudaram desde 69cc4c3.

## O que o projeto faz para publicar
1. No build, carregar nesta ordem: `codigo/p5img.js`, `codigo/dias-p5.js`, `codigo/fase2-p5.js`, e juntar ao CSS `codigo/fase2-p5.css` e `codigo/barra-topo.css`. Não carregar `navegacao-p5.js` nem `cenas-p5.js` junto com `dias-p5.js` (o P5X seria embrulhado duas vezes).
2. Pôr no objeto de telas a entrada `dia21(){ D21.abre(); }`.
3. Manter as imagens embutidas que `dias-p5.js` usa e que não estão nesta pasta: `F2A` e `F2C` (casa à noite, apagada e acesa, na abertura do Dia 21) e o objeto `F2P` (cenas antigas: as 2 cenas sem imagem nova e `cena-sent-ele/ela`). Estão na prévia, antes de `var D21=`.
4. Copiar `imagens/` para onde o site serve os arquivos (a prévia usa o nome do arquivo direto, na raiz).
5. Tirar o que é só da prévia: a pílula "Prévia · Dia" e o botão "Ir para o Dia … (prévia)" do fim de cada dia.
6. Testar nas duas versões (marido e esposa) e sem papel marcado: textos com Ela/Ele, Obrigada/Obrigado, nela/nele. Conferir que nenhum toque volta de tela, que a setinha volta, que Começar/Continuar aparecem nas telas de texto e não nas cenas, e que a barra de cima cabe no celular nas outras telas do app também.
7. Publicar só depois de conferir que ficou igual à prévia.

## Pendências
- Faltam 2 imagens novas: Dia 24 cena 1 (versão dela) e Dia 25 cena 4 (versão dele). Na prévia elas usam a imagem antiga e o layout antigo; podem ir assim até o Marco mandar as novas.
- Dia 25 cena 1 (versão dele): o balão da 2ª fala encosta um pouco no rosto dele (casal muito junto na imagem).
- Áudio "Uma palavra do Mentor" do fechamento do Pilar 5: a prévia tem o espaço, a gravação é do Marco.
