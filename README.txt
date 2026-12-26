TRAVEL PLANNER — PACOTE DE ATUALIZAÇÃO DO DASHBOARD

Arquivos:
- styles.css: substitui o CSS atual (layout novo creme/terracota, responsivo e modo escuro).
- sw.js: substitui o service worker e atualiza o cache.
- dashboard.js: novo arquivo; adiciona o dashboard, indicadores e destaque da próxima viagem.

INSTALAÇÃO NO GITHUB:
1. No repositório travel-planner, substitua styles.css pelo arquivo deste pacote.
2. Substitua sw.js pelo arquivo deste pacote.
3. Use Add file > Upload files para adicionar dashboard.js na raiz do repositório.
4. Não substitua nem edite index.html ou app.js.
5. Faça commit na branch main.

IMPORTANTE:
- O dashboard.js é carregado pelo service worker ao abrir a página; por isso não é necessário editar index.html.
- Os dados continuam em localStorage com a chave travelPlanner.v1.
- Faça um backup JSON pelo app antes de atualizar.
- Depois do commit, abra o app no Safari e atualize. Se usar o ícone instalado, feche-o completamente e abra novamente.
