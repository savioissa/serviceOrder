# Ordem de serviço

## Entidade principal e secundárias

| Entidade         | Papel      | Tag                                  | Tradução EN   | Na API |
| ---------------- | ---------- | ------------------------------------ | ------------- | ------ |
| Ordem de serviço | Principal  | `iclass.generic.label.service-order` | Service order | -- |
| Cliente          | Secundária | `portal.generic.label.customer`      | Customer      | -- |
| Endereço         | Secundária | `portal.generic.label.address`       | Address       | -- |
| Ativo            | Secundária | `portal.generic.label.equipment`     | Equipment     | -- |
| Tipo de OS       | Secundária | `iclass.generic.label.so-type`       | SO Type       | -- |
| Classe de OS     | Secundária | `portal.generic.label.service-class` | SO Class      | -- |
| Setor            | Secundária | `iclass.generic.label.sector` (nova) | Sector        | -- |
| Tag de OS        | Secundária | `iclass.generic.label.so-tag` (nova) | SO tag        | -- |
| Técnico | Secundária | `iclass.generic.label.technician` (nova) | Technician | -- |
| Turno | Secundária | `iclass.generic.label.shift` (nova) | Shift | -- |
| Período | Secundária | `iclass.generic.label.period` (nova) | Period | -- |
| Credenciada | Secundária | `portal.equipmentmovements.placeholder.third.party` | Third party | -- |
| Área | Secundária | `iclass.generic.label.area` | Area | -- |
| Microárea | Secundária | `iclass.generic.label.node` | Node | -- |
| Cluster | Secundária | `iclass.generic.label.cluster` | Cluster | -- |
| Regional | Secundária | `iclass.generic.label.regional` (nova) | Regional | -- |
| Holding | Secundária | `iclass.generic.label.holding` (nova) | Holding | -- |
| Filial | Secundária | `iclass.generic.label.branch` (nova) | Branch | -- |
| Almoxarifado | Secundária | `iclass.generic.label.stock-partition` (nova) | Warehouse | -- |
| Motivo de fechamento | Secundária | `portal.generic.label.conclusion-reason` | Closing reason | -- |
| Segmentação | Secundária | `portal.generic.label.segmentation` | Customer segmentation | -- |
| Tipo de equipamento | Secundária | `iclass.modelhome.label.equipment-type` | Equipment type | -- |
| Ambiente | Secundária | `portal.generic.label.location` | Location | -- |

## Glossário

| Termo | Significado |
| ----- | ----------- |
| Ordem de serviço (OS) | Atendimento a um cliente, num endereço, com ou sem um ativo. Tem código, status, situação de SLA, tags e datas do ciclo de vida. |
| Cliente | Quem recebe o atendimento. Tem nome, código do contrato e segmentação. |
| Endereço | Local do atendimento, de um cliente. Tem código, ambiente, rua, bairro, cidade, UF, país e CEP. |
| Ativo | Equipamento atendido, ligado a um endereço. A OS tem no máximo um ativo. Na tela, o rótulo do bloco é "Ativo" e o nome do ativo aparece como "Equipamento". |
| Tipo de OS | Cadastro de tipos de ordem de serviço (ex.: manutenção preventiva). |
| Classe de OS | Cadastro de classes de ordem de serviço (ex.: manutenção, instalação). |
| Setor | Cadastro de setores, configurável por cliente. A OS pode não ter setor. |
| Tag de OS | Marcação da OS vinda do cadastro de tags (ex.: "Criada via Portal"). Uma OS pode ter várias. Aparece como etiqueta no card. |
| Status | Etapa do ciclo de vida da OS, de Pré-aberta a Encerrada (11 valores; ver `list/app-service-order-status-tag.md`). |
| SLA | Situação do prazo da OS, por cor: verde (no prazo), amarelo, vermelho (próximo de vencer) e roxo (vencido). Aparece como a faixa à esquerda do card. |
| Credenciada | Empresa terceira responsável pela OS. |
| Equipe | Técnico responsável pela OS (cadastro de técnicos). No filtro, o campo se chama "Técnico". |
| Cadastros da OS | Listas de itens cadastrados (id e nome) que a OS referencia: Tipo de OS, Classe de OS, Setor, Tag de OS, Técnico, Turno, Período, Credenciada, Área, Microárea, Cluster, Regional, Holding, Filial, Almoxarifado e Motivo de fechamento; Segmentação, referenciada pelo cliente; Tipo de equipamento, referenciado pelo ativo; e Ambiente, referenciado pelo endereço. Os filtros desses campos são de escolha múltipla com os itens do cadastro. |
| Microárea | Nível mais baixo da estrutura geográfica da OS. A hierarquia é Holding → Regional → Cluster → Área → Microárea, e cada nível pertence a um único nível acima. A OS guarda só a microárea; os outros níveis vêm dela. |
| Raio de atendimento | Se o técnico iniciou e fechou o atendimento dentro ou fora do raio do endereço. |
| Revisita | Retorno do técnico à mesma OS. A OS guarda a quantidade. |
| Priorizada | OS marcada como priorizada. |
| Em arquivamento | O mesmo que OS arquivada: no card, rodapé cinza com o ícone `pi pi-folder` e "Arquivada em"; no filtro, "Exibir em arquivamento". |
| Cliente GST | A empresa que usa o sistema; dona das filiais e dos almoxarifados. |
| Valores em edição e valores aplicados | Os filtros e ordenadores que o usuário altera ficam em edição; só passam a valer (aplicados) no "Atualizar". |
| Lista | Página com as ordens de serviço, `/service-order`. |
| Criação | Página de cadastro de OS, `/service-order/register` (fora do escopo). |
| Home | Página de uma OS, `/service-order/:id/home` (fora do escopo). |

## Pastas
A raiz traz este README e o `traducoes.md`. A única pasta de página especificada é `list/`,
com os seis componentes da Lista. Criação e Home existem na casca apenas como "Página em
construção" e ficam pendentes. Não há pasta compartilhada.

| Pasta  | Componente                     | Papel      | Status   |
| ------ | ------------------------------ | ---------- | -------- |
| list   | `app-service-order-list`       | list       | definido |
| list   | `app-service-order-filter`     | filter     | definido |
| list   | `app-service-order-card`       | card       | definido |
| list   | `app-service-order-status-tag` | status-tag | definido |
| list   | `app-service-order-tag`        | tag        | definido |
| list   | `app-service-order-equipment`  | equipment  | definido |
| create | `app-service-order-create`     | create     | pendente |
| home   | `app-service-order-home`       | home       | pendente |

## Páginas

### Lista

#### Propósito
Encontrar ordens de serviço e abrir uma delas. O usuário vê as OS em cards com a situação
do SLA, o status e os dados principais; expande o card para ver os detalhes; filtra e ordena
o resultado; e abre a OS ou cria uma nova.

#### Componentização

| Componente | Tipo | Papel na página |
| ---------- | ---- | --------------- |
| `app-service-order-list` | Interno | Contêiner: cabeçalho, chips de ordenação, estados e paginador (`list/app-service-order-list.md`) |
| `app-service-order-filter` | Interno | Painel de filtro e chips de "Filtros selecionados" (`list/app-service-order-filter.md`) |
| `app-service-order-card` | Interno | Uma OS na lista (`list/app-service-order-card.md`) |
| `app-service-order-status-tag` | Interno | Status da OS no card (`list/app-service-order-status-tag.md`) |
| `app-service-order-tag` | Interno | Uma tag da OS no card (`list/app-service-order-tag.md`) |
| `app-service-order-equipment` | Interno | Bloco "Ativo" nos detalhes do card (`list/app-service-order-equipment.md`) |
| `app-icl-generic-ordering` | Externo | Painel de ordenação (a casca usa a réplica `app-service-order-ordering`; na implementação, use o `app-icl-generic-ordering`) |
| `p-button`, `p-chip`, `p-skeleton`, `p-paginator` | Externo | Ações, chips, carregamento e paginação |
| `p-accordion`, `p-dropdown`, `p-multiSelect`, `p-calendar`, `pInputText` | Externo | Grupos e campos do painel de filtro |
| `p-toast` | Externo | Erro ao carregar (fica na raiz da aplicação, no canto superior direito) |

#### Layout
1. **Cabeçalho fixo:** título e botões "Nova", "Filtros", "Ordenação" e "Atualizar"
   (`app-service-order-list`).
2. **Filtro:** painel, quando aberto, e linha "Filtros selecionados", quando há filtro
   preenchido (`app-service-order-filter`).
3. **Ordenação:** painel, quando aberto (`app-icl-generic-ordering`), e linha "Ordenadores
   aplicados" (`app-service-order-list`).
4. **Resultado:** cards (`app-service-order-card`, cada um com um
   `app-service-order-status-tag`, um `app-service-order-tag` por tag e, expandido, o
   `app-service-order-equipment`) ou o estado da vez, e o paginador à direita.

#### Fluxo entre os componentes
- **Repasse de dados.** `app-service-order-list` entrega os valores de filtro em edição a
  `app-service-order-filter`, os ordenadores em edição e os campos ordenáveis a
  `app-icl-generic-ordering`, e a cada `app-service-order-card` a OS com o cliente, o
  endereço, o ativo, o tipo, a classe, o setor, as tags e se o card está expandido. O card
  entrega o status a `app-service-order-status-tag`, cada tag da OS a um
  `app-service-order-tag` e, quando expandido e com ativo, o ativo a
  `app-service-order-equipment`.
- **Filtro editado.** Dado o painel de filtro aberto, quando o usuário altera um campo, então
  `app-service-order-filter` atualiza a linha "Filtros selecionados" e emite `valuesChange`
  com os valores inteiros, que a lista guarda. O resultado não muda.
- **Chip removido ou "Limpar Filtros".** Dado um chip de filtro, quando o usuário o remove
  (ou clica em "Limpar Filtros"), então `app-service-order-filter` devolve o campo (ou todos)
  ao valor inicial e emite `valuesChange`; o painel, se aberto, mostra o campo vazio. O
  resultado não muda.
- **Ordenação editada.** Dado o painel de ordenação aberto, quando o usuário acrescenta ou
  remove um ordenador, então a lista atualiza a linha "Ordenadores aplicados" e o painel
  deixa de oferecer os campos já usados. O resultado não muda.
- **Atualizar.** Dados filtros e ordenadores em edição, quando o usuário clica em
  "Atualizar", então a lista entra em Carregando, aplica os dois, volta à página 1 e mostra
  Com resultados, Sem resultado ou Vazio; se a busca falhar, mostra o toast de erro
  (`iclass.generic.label.service-orders-load-error`).
- **Expandir.** Dado um card, quando o usuário clica em "Expandir", então o card emite
  `expandedChange` e a lista guarda o estado daquele card.
- **Abrir.** Dado um card, quando o usuário clica em "Abrir", então o card emite `open` com o
  `id` da OS e a lista navega para `/service-order/:id/home` (página Home, pendente).
- **Nova.** Quando o usuário clica em "Nova", então a lista navega para
  `/service-order/register` (página Criação, pendente).

