# app-service-order-list

### Aplicação
Contêiner da página de lista de ordens de serviço (rota `/service-order`). Organiza o
cabeçalho com as ações, os painéis de filtro e de ordenação, a linha de "Ordenadores aplicados", os cards e o paginador; e controla qual resultado é
exibido. É dono dos valores em edição e dos valores aplicados do filtro e da ordenação.

### Componentização

| Componente                  | Tipo    | Onde é usado |
| --------------------------- | ------- | ------------ |
| `app-service-order-filter`  | Interno | Painel de filtro, quando aberto, e linha "Filtros selecionados" (`app-service-order-filter.md`) |
| `app-service-order-card`    | Interno | Um por ordem de serviço da página atual (`app-service-order-card.md`) |
| `app-icl-generic-ordering`  | Externo | Painel de ordenação, quando aberto |
| `p-button`                  | Externo | Botões "Nova", "Filtros", "Ordenação", "Atualizar" e "Limpar Ordenação" |
| `p-chip`                    | Externo | Chips de "Ordenadores aplicados" |
| `p-skeleton`                | Externo | Estado Carregando |
| `p-paginator`               | Externo | Paginação do resultado |
| `p-toast`                   | Externo | Mensagem de erro ao carregar (fica na raiz da aplicação, no canto superior direito; pode cobrir os botões do cabeçalho enquanto estiver visível) |

### Elementos

#### Título
- **Tag:** `portal.generic.label.service-orders`
- **CSS:** `page-header__title`; h1

#### Botão "Nova"
- **Tag:** `iclass.generic.label.new-feminine`
- **Componente:** `p-button`, primário (azul)
- **Ícone:** `pi pi-plus`
- **CSS:** `header-btn`
- **Comportamento:** ao clicar, vai para `/service-order/register` (página Criação, pendente;
  ver `../README.md` › Pastas).

#### Botão "Filtros"
- **Tag:** — (só ícone, sem tooltip nem `aria-label`, por decisão do time)
- **Componente:** `p-button`, secundário, contornado
- **Ícone:** `pi pi-filter`
- **CSS:** `header-btn`; com o painel aberto, `filter-toggle-active`
- **Comportamento:** ao clicar, abre ou fecha o painel de filtro.
- **Regras:** começa fechado.

#### Botão "Ordenação"
- **Tag:** — (só ícone, sem tooltip nem `aria-label`, por decisão do time)
- **Componente:** `p-button`, secundário, contornado
- **Ícone:** `pi pi-sort-amount-down`
- **CSS:** `header-btn`; com o painel aberto, `filter-toggle-active`
- **Comportamento:** ao clicar, abre ou fecha o painel de ordenação. É o único acesso à
  ordenação (o painel de filtro não tem botão de ordenação).
- **Regras:** começa fechado.

#### Botão "Atualizar"
- **Tag:** `portal.generic.button.refresh`
- **Componente:** `p-button`, primário (azul)
- **Ícone:** `pi pi-refresh`
- **CSS:** `header-btn`
- **Comportamento:** ao clicar, aplica os filtros e os ordenadores em edição, recarrega a
  lista e volta à página 1. Os painéis continuam como estavam (abertos ou fechados).
- **Regras:** desabilitado enquanto a lista carrega. A página também carrega uma vez ao
  abrir, com os filtros vazios e a ordenação padrão.

#### Painel de filtro
- **Componente:** `app-service-order-filter`, com os valores em edição e se o painel está
  aberto; ele mostra o painel e, abaixo, a linha "Filtros selecionados" (ver
  `app-service-order-filter.md`)
- **Regras:** aparece com o painel aberto ou com algum campo preenchido (fechado, mostra só
  os chips). Fica acima do painel de ordenação.

#### Painel de ordenação
- **Componente:** `app-icl-generic-ordering` (aparência e comportamento interno são os dele).
  A casca usa uma réplica própria (`app-service-order-ordering`) só para simular o painel; na
  implementação, o componente usado deve ser o `app-icl-generic-ordering`
- **Regras:**
  - Recebe como campos ordenáveis os campos do grupo "Ordem de serviço" do filtro, exceto
    Tag OS (a OS pode ter várias tags), na mesma ordem e com as mesmas tags (ver `app-service-order-filter.md` › Grupo "Ordem de
    serviço"), e por último Cliente (`portal.generic.label.customer`).
  - Direções: Crescente (`portal.generic.label.ascending`) e Decrescente
    (`portal.generic.label.descending`).
  - Ordenação padrão: Data de abertura, decrescente.
  - Como cada campo ordena:
    - Revisitas: como número.
    - Datas (inclusive Prazo máximo de atendimento): cronológica.
    - Textos e nomes de cadastro (Código, que é alfanumérico, Tipo OS, Classe de OS, Criada por, Motivo de fechamento,
      Número do projeto, Setor, Filial, Almoxarifado, Cliente): ordem alfabética, ignorando maiúsculas e acentos.
    - Status: ordem do ciclo de vida (ver `app-service-order-status-tag.md` › Etiqueta do
      status). SLA: Verde, Amarelo, Vermelho, Roxo. Raio de atendimento: na ordem das opções
      do filtro.
    - Priorizadas e Exibir em arquivamento: crescente põe primeiro as que não são (Não) e
      depois as que são (Sim).
  - Com mais de um ordenador, o primeiro manda e os seguintes desempatam.
  - OS sem o valor do campo ficam sempre no fim, em qualquer direção.
  - Um campo já usado não pode ser escolhido de novo.
  - Filial e Almoxarifado só são oferecidos quando aparecem no filtro (ver
    `app-service-order-filter.md` › Grupo "Ordem de serviço").
  - Só aparece com o painel aberto. Os ordenadores só valem depois do "Atualizar".

#### Ordenadores aplicados
- **Tag:** `iclass.generic.label.applied-sorters` (rótulo da linha); cada chip mostra o
  campo e a direção ("<campo>: <direção>"), com as tags do Painel de ordenação
- **Componente:** `p-chip` com o botão de remover, um por ordenador, na ordem de prioridade
- **Ícone:** `pi pi-sort-amount-up-alt` (crescente) ou `pi pi-sort-amount-down` (decrescente),
  antes do texto
- **CSS:** linha `flex align-items-center flex-wrap gap-2` (PrimeFlex) `chips-container`;
  rótulo `expandable-list-card-label m-0`
- **Comportamento:** ao remover um chip, o ordenador sai (só vale depois do "Atualizar").
- **Regras:** a linha aparece quando há ao menos um ordenador, mesmo com o painel de
  ordenação fechado. Na abertura da página, mostra a ordenação padrão.

#### Botão "Limpar Ordenação"
- **Tag:** `portal.generic.label.clear-sorting`
- **Componente:** `p-button` só texto, perigo (vermelho), pequeno
- **CSS:** `ml-auto` (PrimeFlex); encostado à direita da linha "Ordenadores aplicados"
- **Comportamento:** ao clicar, remove todos os ordenadores e a linha some (só vale depois
  do "Atualizar"; sem ordenadores, a lista fica na ordem em que a API devolve).

#### Lista de cards
- **Componente:** `app-service-order-card`, um por ordem de serviço da página atual
- **CSS:** `flex flex-column gap-2` (PrimeFlex)
- **Regras:** todos os cards começam recolhidos. Um card expandido continua expandido ao
  trocar de página e voltar.
- **Origem do dado:** --

#### Paginador
- **Componente:** `p-paginator`, 5 links de página
- **CSS:** contêiner `flex justify-content-end` (PrimeFlex); paginador
  `reduce-paginator-size bg-transparent` (PrimeFlex na última); alinhado à direita
- **Comportamento:** ao trocar de página, mostra as OS daquela página.
- **Regras:** 5 ordens de serviço por página. Só aparece com mais de 5 resultados. Volta à
  página 1 a cada "Atualizar".

#### Mensagem de lista vazia
- **Tag:** `iclass.generic.label.no-service-order-registered`
- **Ícone:** `pi pi-folder-open` (`text-4xl text-400`, PrimeFlex)
- **CSS:** `empty-state-div flex flex-column align-items-center gap-2` (PrimeFlex nas quatro
  últimas); texto `empty-state-title`

#### Mensagem de sem resultado
- **Tag:** `portal.generic.results-not-found`
- **Ícone:** `pi pi-search` (`text-3xl text-400`, PrimeFlex)
- **CSS:** `no-results-state flex flex-column align-items-center gap-2` (PrimeFlex nas quatro
  últimas); texto `empty-state-title`

#### Toast de erro
- **Tag:** `iclass.generic.label.service-orders-load-error` (título)
- **Componente:** `p-toast` da raiz da aplicação, severidade erro

### Layout
A página é uma coluna com altura mínima do espaço disponível (`flex flex-column min-h-full`,
PrimeFlex), dividida em duas seções:

1. **Cabeçalho (`page-header`; fixo no topo ao rolar):** título à esquerda; botões "Nova",
   "Filtros", "Ordenação" e "Atualizar" à direita (`page-header__actions`).
2. **Conteúdo (`flex flex-column gap-3 px-4 py-3`, PrimeFlex), de cima para baixo:** painel
   de filtro com a linha "Filtros selecionados" logo abaixo (`app-service-order-filter`),
   painel de ordenação, linha "Ordenadores aplicados", lista de cards (ou o estado da vez) e paginador.

### Estados

| Estado | Quando | O que deve ser exibido |
| ------ | ------ | ---------------------- |
| Carregando | Ao abrir a página e a cada "Atualizar" | Quatro `p-skeleton` de 5.5rem de altura e cantos de 11px no lugar dos cards, e um de 16rem × 2rem no lugar do paginador, alinhado à direita; botão "Atualizar" desabilitado |
| Com resultados | A busca trouxe OS que atendem aos filtros | Cards da página atual; paginador se houver mais de 5 |
| Vazio (sem cadastro) | Nenhuma OS cadastrada | Mensagem de lista vazia, sem paginador |
| Sem resultado (com filtro) | Há OS, mas nenhuma atende aos filtros aplicados | Mensagem de sem resultado, sem paginador |
| Erro | A busca da lista falhou | Toast de erro com o título `iclass.generic.label.service-orders-load-error`; a área dos cards fica vazia, sem mensagem de lista vazia nem paginador |

### Comportamentos
**Edição e aplicação separadas.** Dado que o usuário alterou filtros ou ordenadores (no
painel ou nos chips), quando ele não clica em "Atualizar", então a lista continua com o
resultado anterior; quando clica, então o filtro e a ordenação passam a valer e a lista
volta à página 1.
