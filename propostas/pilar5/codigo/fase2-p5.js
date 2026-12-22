/* Pilar 5 · Fase 2: liga a classe 'fase2' no #screen enquanto a tela é 'dia21' (tema verde-escuro de fase2-p5.css). Copiado da prévia aprovada (versão 1797883855-867f).
   O build também precisa ter, no objeto de telas, a entrada da prévia:  dia21(){ D21.abre(); }  */
(function(){var g=window.go;if(typeof g!=="function")return;window.go=function(k){var r=g.apply(this,arguments);var e=document.getElementById("screen");if(e)e.classList.toggle("fase2",k==="dia21");return r};})();
