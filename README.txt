TRAVEL PLANNER — CORREÇÃO VISUAL 2.3

Este pacote corrige a folha de estilos incompleta que causou a página sem formatação.

Substitua no GitHub:
1. styles.css (substituir o arquivo existente)
2. sw.js (substituir o arquivo existente)
3. Adicione dashboard.js na raiz do repositório

Não substitua index.html nem app.js.
O dashboard.js é incluído automaticamente pelo service worker atualizado.
A chave localStorage travelPlanner.v1 é preservada.

Antes de atualizar, exporte um backup JSON no app.
Depois do commit, aguarde o GitHub Pages publicar e abra no Safari/atualize.
