# Travel Planner — versão 1.0

PWA para planejamento de viagens com armazenamento local no dispositivo.

## Como executar
- Publique os arquivos em qualquer hospedagem estática com HTTPS (por exemplo, GitHub Pages, Netlify ou Vercel).
- Abra o endereço no Safari do iPhone.
- Use Compartilhar → Adicionar à Tela de Início.
- Os dados ficam no armazenamento local do navegador/dispositivo.

## Funcionalidades
- Cadastro de viagens, datas, destinos e viajantes.
- Cadastro de lugares, categorias, endereços e links compartilhados do Google Maps.
- Cadastro de hospedagens e períodos.
- Roteiro por dia, atividades e horários.
- Sugestão de ordem cronológica das atividades; a aplicação só altera após confirmação.
- Abertura de endereços no Google Maps.
- Tema claro/escuro/automático.
- Backup JSON e restauração.
- Exportação de roteiro HTML somente para visualização.
- Cache básico para abertura offline após primeiro acesso.

## Limitações desta primeira versão
- Não possui busca de lugares dentro do app nem mapa interativo incorporado.
- Não calcula distância, tempo de deslocamento ou otimização geográfica.
- O armazenamento é local: não sincroniza automaticamente entre aparelhos.
- O compartilhamento gera um arquivo HTML estático; não é um link hospedado.
- Os dados podem ser apagados se os dados do navegador forem removidos. Faça backups.

## Próximas melhorias sugeridas
1. Google Maps Platform (Places e Routes) com configuração segura de chave.
2. Mapa interativo com marcadores.
3. Sugestão de ordem por proximidade e transporte público.
4. Exportação PDF e impressão.
5. Migração opcional para sincronização em nuvem, caso desejada no futuro.


## Correção 1.0.1 — ícones
Os caminhos dos ícones foram ajustados para corresponder aos arquivos `icon-192.png` e `icon-512.png` localizados na raiz do repositório. O cache do service worker foi atualizado para `travel-planner-v1.1`.
