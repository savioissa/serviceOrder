# app-service-order-filter

### Aplicação
Painel onde o usuário restringe as ordens de serviço da lista. Organiza até 44 campos em quatro
grupos recolhíveis (Ordem de serviço; Equipe e Estrutura Geográfica; Cliente e Endereço;
Ativo). É usado por `app-service-order-list`, uma vez, quando o painel de filtro está
aberto ou quando há algum campo preenchido. Abaixo do painel, mostra a linha "Filtros
selecionados", com um chip por filtro e o botão "Limpar Filtros"; com o painel fechado,
mostra só essa linha.

O componente só **edita** os valores: quem aplica é o botão "Atualizar" da lista.

Na API, os valores vão em `ServiceOrderFilterDTO` (com os objetos `contract`, `address` e
`model`), e a resposta é uma lista paginada de `ServiceOrderDTO`. Permissão
`service-order_view`; nível de segmentação `iclass` e `gst`. Datas e horas em ISO-8601, com
fuso horário. Nas tabelas dos grupos, a coluna Origem é o campo de `ServiceOrderDTO` e a
coluna Filtro, o parâmetro de `ServiceOrderFilterDTO`.

### Componentização

| Componente       | Tipo    | Onde é usado |
| ---------------- | ------- | ------------ |
| `p-accordion`    | Externo | Os quatro grupos, com várias abas abertas ao mesmo tempo |
| `p-accordionTab` | Externo | Um por grupo |
| `p-dropdown`     | Externo | Operador dos campos de texto; campos de escolha única (Sim/Não) |
| `pInputText`     | Externo | Valor dos campos de texto |
| `p-multiSelect`  | Externo | Campos de escolha múltipla |
| `p-calendar`     | Externo | Campos de data |
| `p-chip`         | Externo | Chips de "Filtros selecionados" |
| `p-button`       | Externo | Botão "Limpar Filtros" |

### Entradas e saídas

| Nome          | Tipo    | Descrição |
| ------------- | ------- | --------- |
| `values`      | Entrada | Valores em edição de todos os campos (operador, texto, segundo texto do "Entre", opções escolhidas e intervalo de datas). Padrão: todos vazios, com o operador inicial de cada campo. |
| `open`        | Entrada | Painel aberto. Fechado, o componente mostra só a linha "Filtros selecionados". Padrão: aberto. |
| `valuesChange`| Saída   | Emitida a cada alteração de qualquer campo, ao remover um chip e no "Limpar Filtros", com os valores inteiros. |

### Elementos

#### Grupos
- **Tag:** título de cada grupo: `iclass.generic.label.service-order`,
  `iclass.generic.label.team-geographic-structure`, `iclass.generic.label.customer-and-address`,
  `portal.generic.label.equipment`
- **Componente:** `p-accordion` com várias abas abertas ao mesmo tempo; um `p-accordionTab` por grupo
- **CSS:** `.service-order-filter-accordion` (no `p-accordion`); cabeçalhos cinza e compactos,
  com a seta à direita do título
- **Comportamento:** ao clicar no cabeçalho de um grupo, abre ou fecha só esse grupo.
- **Regras:** ao abrir o painel, só o primeiro grupo (Ordem de serviço) está aberto.

#### Rótulo do campo
- **Tag:** a tag do campo (tabelas dos grupos abaixo)
- **CSS:** `expandable-list-filters-field-label`

#### Campo de texto
- **Tag:** operadores (tabela abaixo)
- **Componente:** `p-dropdown` do operador + `pInputText` do valor (dois `pInputText` com o
  operador "Entre")
- **CSS:** operador em `filter-panel__operator w-8rem flex-none` (PrimeFlex nas duas últimas),
  lista de opções com `filter-panel__operator-panel`; valor em `filter-panel__input flex-1 min-w-0`
  (PrimeFlex nas duas últimas); operador à esquerda, valor ocupando o resto
- **Comportamento:** ao escolher "Entre", aparece um segundo campo de valor (até); ao trocar
  para outro operador, ele some.
- **Regras:**
  - Operador inicial: "Contém", exceto em Código, que começa em "Igual a".
  - A comparação ignora maiúsculas, acentos e espaços nas pontas.
  - Quando os dois valores são números, maior/menor/entre comparam como número; senão, em
    ordem alfabética.
  - Os operadores Maior, Menor e suas variações não trazem registros com o campo vazio.
  - "Entre" com só um dos dois valores preenchido funciona como "a partir de" ou "até".
  - O campo conta como preenchido quando tem valor (no "Entre", quando ao menos um dos dois tem).
  - Na API, o operador vai no parâmetro `<campo>_operator` (ver coluna Filtro); o código de cada
    operador: --.

| Operador          | Tag                                     | Símbolo no chip |
| ----------------- | --------------------------------------- | --------------- |
| Igual a           | `portal.generic.label.equal`            | `=` |
| Diferente         | `iclass.generic.label.not-equal`        | `<>` |
| Contém            | `iclass.generic.label.contains`         | `:` |
| Inicia com        | `iclass.generic.label.starts-with`      | `^=` |
| Termina com       | `iclass.generic.label.ends-with`        | `$=` |
| Entre             | `iclass.generic.label.between`          | `[ ]` |
| Maior que         | `portal.generic.label.greater-than`     | `>` |
| Menor que         | `portal.generic.label.less-than`        | `<` |
| Maior ou igual a  | `portal.generic.label.greater-equal`    | `>=` |
| Menor ou igual a  | `portal.generic.label.less-equal`       | `<=` |

#### Campo de escolha múltipla
- **Componente:** `p-multiSelect`, sem cabeçalho (sem busca nem "selecionar todos")
- **CSS:** `w-full` (PrimeFlex) `filter-panel__input` `.service-order-filter-multi`; texto
  compacto, na altura dos outros campos
- **Regras:**
  - O campo mostra as opções escolhidas separadas por vírgula.
  - A OS entra no resultado quando tem **uma** das opções escolhidas (nas Tags da OS, basta
    uma das tags da OS estar entre as escolhidas).

#### Campo de escolha única
- **Tag:** `portal.generic.button.yes` (Sim) e `portal.generic.button.no` (Não) em Revisitas,
  Priorizadas e Exibir em arquivamento; em Segmentação Cliente, os itens do cadastro, pelo
  nome e sem tag
- **Componente:** `p-dropdown` com o botão de limpar
- **CSS:** `w-full` (PrimeFlex) `filter-panel__input` `.service-order-filter-select`
- **Comportamento:** ao clicar no botão de limpar, o campo volta a vazio.
- **Regras:** vazio não filtra. A regra de Sim e Não de cada campo está na tabela do grupo
  Ordem de serviço.

#### Campo de data
- **Componente:** `p-calendar` em intervalo, com o ícone dentro do campo e a barra de botões
  (Hoje e Limpar)
- **CSS:** campo `filter-panel__input w-full` (PrimeFlex na última); calendário `w-full`
  (PrimeFlex) ocupando a coluna (a casca também aplica `service-order-filter-calendar`, que
  não tem definição e não muda nada)
- **Regras:**
  - Formato `dd/mm/aaaa`.
  - O intervalo vai nos parâmetros `<campo>_start` e `<campo>_end` (ver coluna Filtro).
  - Com só a data inicial, vale só aquele dia. O intervalo inclui o dia inteiro das duas pontas.
  - OS sem a data não entra no resultado quando o campo está preenchido.

#### Grupo "Ordem de serviço"
- **Regras:** campos na ordem da tabela, quatro por linha (`col-3`, PrimeFlex).
- **Origem do dado:** coluna Origem
- **Filtro:** coluna Filtro

| Campo | Tag | Tipo | Opções e regra | Origem | Filtro |
| ----- | --- | ---- | -------------- | ------ | ------ |
| Código | `portal.generic.label.code` | Texto (inicia em "Igual a") | — | `code` | `code` + `code_operator` |
| Tipo OS | `iclass.generic.label.so-type` | Escolha múltipla | Itens do cadastro de tipos de OS, pelo nome, sem tag | `soType` (nome) | `soTypeId` |
| Classe de OS | `portal.generic.label.service-class` | Escolha múltipla | Itens do cadastro de classes de OS, pelo nome, sem tag | `soClass` (nome) | `soClassId` |
| Status | `portal.generic.label.status` | Escolha múltipla | Os 11 status, na ordem e com as tags de `app-service-order-status-tag.md` › Etiqueta do status | `status` | `status` |
| SLA | `iclass.generic.label.sla` | Escolha múltipla | Verde `generic.statussla-green` (0), Amarelo `generic.statussla-yellow` (1), Vermelho `generic.statussla-red` (3), Roxo `generic.statussla-purple` (2), nessa ordem; entre parênteses, o valor do enum `StatusSLA` | `sla` | `statusSLA` |
| Tag OS | `iclass.generic.label.so-tag` | Escolha múltipla | As 7 tags de OS, na ordem e com as tags de `app-service-order-tag.md` › Texto da tag | `soTags` | `soTags` |
| Criada por | `iclass.generic.label.created-by-feminine` | Texto | — | `createdBy` | `createdBy` + `createdBy_operator` |
| Data de abertura | `iclass.generic.label.opening-date` | Data | — | `createdDate` | `createdDate_start` e `createdDate_end` (intervalo), `createdDate_operator` |
| Data de agendamento | `portal.generic.label.schedule-date` | Data | — | `scheduledDate` | `scheduledDate_start` e `scheduledDate_end` (intervalo), `scheduledDate_operator` |
| Data de entrada | `portal.generic.label.arrival-time` | Data | — | `scheduledPeriodStartHour` (início do período agendado) | `scheduledPeriodStartHour_start` e `scheduledPeriodStartHour_end` (intervalo), `scheduledPeriodStartHour_operator` |
| Data de saída | `portal.generic.label.departure-time` | Data | — | `scheduledPeriodEndHour` (fim do período agendado) | `scheduledPeriodEndHour_start` e `scheduledPeriodEndHour_end` (intervalo), `scheduledPeriodEndHour_operator` |
| Última atualização de status | `portal.generic.label.last-status-update` | Data | — | `lastStatusDate` | `lastStatusDate_start` e `lastStatusDate_end` (intervalo), `lastStatusDate_operator` |
| Motivo de fechamento | `portal.generic.label.conclusion-reason` | Escolha múltipla | Itens do cadastro de motivos de fechamento, pelo nome, sem tag | `closingDetails` (nome) | `closingDetailsId` |
| Raio de atendimento | `iclass.generic.label.service-radius` | Escolha múltipla | Início dentro do raio `generic.raioatendimento-start_inside_radius` (0), Início fora do raio `generic.raioatendimento-start_outside_radius` (1), Fechou fora do raio `generic.raioatendimento-closed_outside_radius` (2), Início e fechamento fora do raio `generic.raioatendimento-start_and_closed_outside_radius` (3); entre parênteses, o valor do enum `RaioAtendimento` | `radius` | `radius` |
| Número do projeto | `iclass.generic.label.project-number` | Texto | — | `projectNumber` | `projectNumber` + `projectNumber_operator` |
| Setor | `iclass.generic.label.sector` | Escolha múltipla | Setores do cadastro de setores (configurável por cliente), pelo nome, sem tag | `sector` (nome) | `sectorId` |
| Filial | `iclass.generic.label.branch` | Escolha múltipla | Itens do cadastro de filiais, pelo nome, sem tag. Só aparece quando o cliente GST tem mais de uma filial cadastrada | -- | -- |
| Almoxarifado | `iclass.generic.label.stock-partition` | Escolha múltipla | Itens do cadastro de almoxarifados, pelo nome, sem tag. Só aparece quando o cliente GST tem mais de um almoxarifado cadastrado | -- | -- |
| Revisitas | `iclass.generic.label.revisits` | Escolha única | Sim: OS com ao menos uma revisita. Não: OS sem revisita | `revisits` | `revisits` |
| Priorizadas | `iclass.generic.label.prioritized` | Escolha única | Sim: só as OS priorizadas. Não: só as não priorizadas | `prioritized` | `prioritized` |
| Exibir em arquivamento | `iclass.generic.label.show-in-archiving` | Escolha única | Sim: só as OS em arquivamento. Não: só as que não estão em arquivamento | `archived` | `archived` |
| Prazo máximo de atendimento | `iclass.generic.label.max-service-time` | Data | — | `maxServiceDate` | `maxServiceDate_start` e `maxServiceDate_end` (intervalo), `maxServiceDate_operator` |

#### Grupo "Equipe e Estrutura Geográfica"
- **Regras:** todos os campos são de escolha múltipla, com os itens do cadastro de cada um, pelo nome e sem tag; quatro por linha, na ordem da tabela. A OS guarda só a Microárea: Área, Cluster, Regional e Holding filtram pela hierarquia dela (Holding → Regional → Cluster → Área → Microárea).
- **Origem do dado:** coluna Origem
- **Filtro:** coluna Filtro

| Campo | Tag | Origem das opções | Origem | Filtro |
| ----- | --- | ----------------- | ------ | ------ |
| Técnico | `iclass.generic.label.technician` | -- | `team` (nome) | `teamId` |
| Turno | `iclass.generic.label.shift` | -- | -- | `shiftId` |
| Período | `iclass.generic.label.period` | -- | -- | `periodId` |
| Credenciada | `portal.equipmentmovements.placeholder.third.party` | -- | `thirdParty` (nome) | `thirdPartyId` |
| Área | `iclass.generic.label.area` | -- | -- | `areaId` |
| Microárea | `iclass.generic.label.node` | -- | `node` (nome) | `nodeId` |
| Cluster | `iclass.generic.label.cluster` | -- | -- | `clusterId` |
| Regional | `iclass.generic.label.regional` | -- | -- | `regionalId` |
| Holding | `iclass.generic.label.holding` | -- | -- | `holdingId` |

#### Grupo "Cliente e Endereço"
- **Regras:** campos na ordem da tabela, quatro por linha.
- **Origem do dado:** coluna Origem
- **Filtro:** coluna Filtro

| Campo | Tag | Tipo | Opções | Origem | Filtro |
| ----- | --- | ---- | ------ | ------ | ------ |
| Cliente | `portal.generic.label.customer` | Texto | — | `contract.ownerName` | `contract.ownerName` + `contract.ownerName_operator` |
| Código do Contrato | `portal.generic.label.contract-code` | Texto | — | `contract.contractCode` | `contract.contractCode` + `contract.contractCode_operator` |
| Segmentação Cliente | `portal.generic.label.segmentation` | Escolha única | Itens do cadastro de segmentações, pelo nome, sem tag | `contract.customerSegmentation` (nome) | `contract.customerSegmentationId` + `contract.customerSegmentationId_operator` |
| Ambiente | `portal.generic.label.location` | Escolha múltipla | Itens do cadastro de ambientes, pelo nome, sem tag | `address.environment` (nome) | `environmentId` |
| Cod endereço | `iclass.generic.label.address-code` | Texto | — | `address.addressCode` | `address.addressCode` + `address.addressCode_operator` |
| Logradouro | `iclass.generic.label.address` | Texto | — | `address.streetAddress` | `address.streetAddress` + `address.streetAdress_operator` (grafia da API) |
| Bairro | `iclass.generic.label.neighborhood` | Texto | — | `address.neighborhood` | `address.neighborhood` + `address.neighborhood_operator` |
| Cidade | `iclass.generic.label.city` | Texto | — | `address.city` | `address.city` + `address.city_operator` |
| UF | `iclass.generic.label.state` | Texto | — | `address.state` | `address.state` + `address.state_operator` |
| País | `iclass.generic.label.country` | Texto | — | `address.country` | `address.country` + `address.country_operator` |

#### Grupo "Ativo"
- **Regras:** campos na ordem da tabela, quatro por linha. OS sem ativo não entra no
  resultado quando algum campo deste grupo está preenchido.
- **Origem do dado:** coluna Origem
- **Filtro:** coluna Filtro

| Campo | Tag | Tipo | Opções | Origem | Filtro |
| ----- | --- | ---- | ------ | ------ | ------ |
| Status de operação | `portal.generic.label.equipment-operation-status` | Escolha múltipla | Os 5 status de operação, na ordem e com as tags de `app-service-order-equipment.md` › Status de operação | `model.operationStatus` | `model.operationStatus` |
| Número de série | `portal.generic.label.serial-number` | Texto | — | `model.serialnumber` | `model.serialnumber` + `model.equipmentSerialnumber_operator` |
| Número de Patrimônio | `portal.generic.label.heritage-number` | Texto | — | `model.assetnumber` | `model.assetnumber` + `model.equipmentAssetnumber_operator` |
| Descrição | `iclass.generic.label.description` | Texto | — | `model.description` | -- |
| Equipamento | `iclass.modelhome.label.equipment` | Texto | — | `model.equipment.equipmentDescription` | -- |
| Tipo de Equipamento | `iclass.modelhome.label.equipment-type` | Escolha múltipla | Itens do cadastro de tipos de equipamento, pelo nome, sem tag | `model.equipment.equipmentType.equipmentTypeDescription` (nome) | `equipmentTypeId` |

#### Filtros selecionados
- **Tag:** `portal.generic.label.selected-filters` (rótulo da linha)
- **Componente:** `p-chip` com o botão de remover: um por campo preenchido; nos campos de
  escolha múltipla, um por opção escolhida
- **CSS:** linha `flex align-items-center flex-wrap gap-2` (PrimeFlex) `chips-container`;
  rótulo `expandable-list-card-label m-0`
- **Comportamento:** ao remover um chip, o campo volta ao valor inicial no painel; no chip de
  uma opção de escolha múltipla, só aquela opção é desmarcada e as outras continuam (só vale
  depois do "Atualizar").
- **Regras:**
  - A linha aparece abaixo do painel quando há ao menos um campo preenchido, mesmo com o
    painel fechado. Os chips seguem a ordem dos campos do painel.
  - Texto do chip: o rótulo do campo, o símbolo e o valor.
    - Texto: o símbolo do operador (ver Campo de texto) e o valor; com "Entre", os dois
      valores separados por "–".
    - Escolha múltipla: ":" e a opção do chip (um chip por opção, na ordem das opções do
      campo).
    - Escolha única: ":" e a opção escolhida.
    - Data: ":" e o intervalo `dd/MM/aaaa – dd/MM/aaaa`.
  - Os chips mostram os valores do painel, aplicados ou não.

#### Botão "Limpar Filtros"
- **Tag:** `portal.generic.label.clean-filters`
- **Componente:** `p-button` só texto, perigo (vermelho), pequeno (mesmo estilo do "Limpar
  Ordenação" da lista)
- **CSS:** `ml-auto` (PrimeFlex); encostado à direita da linha "Filtros selecionados"
- **Comportamento:** ao clicar, todos os campos do painel voltam ao valor inicial e a linha
  "Filtros selecionados" some (só vale depois do "Atualizar").

### Layout
O painel é um bloco (`div-filter`) com o acordeão ocupando a largura toda. Dentro de cada
grupo, os campos ficam numa grade de quatro colunas (`grid` e `col-3`, PrimeFlex), com o
rótulo acima do controle. Nos campos de texto, o operador (largura fixa) fica à esquerda e o
valor ocupa o resto; com "Entre", os dois valores dividem esse espaço. Abaixo do painel fica
a linha "Filtros selecionados" (os dois numa coluna, `flex flex-column gap-3`, PrimeFlex).

### Estados

| Estado | Quando | O que deve ser exibido |
| ------ | ------ | ---------------------- |
| Fechado | Painel fechado na lista, sem campo preenchido | Nada (a lista não exibe o componente) |
| Aberto | Painel aberto | Acordeão com o grupo Ordem de serviço aberto e os demais fechados |
| Com filtros selecionados | Algum campo preenchido | Campos com os valores; a linha "Filtros selecionados" abaixo do painel |
| Fechado com filtros | Painel fechado com campos preenchidos | Só a linha "Filtros selecionados"; ao reabrir, os campos voltam preenchidos |
| Preenchido não aplicado | Campo alterado sem clicar em "Atualizar" | Campos e chips com os valores novos; a lista ainda mostra o resultado do último "Atualizar" |

### Comportamentos
**Aplicação só no Atualizar.** Dado um campo alterado, quando o usuário não clica em
"Atualizar", então a lista não muda (ver `../README.md` › Páginas › Lista › Fluxo).

**Campos combinados.** Dados dois ou mais campos preenchidos, quando a lista é atualizada,
então só entram as OS que atendem a todos eles ao mesmo tempo.

### CSS

| Classe | Definição |
| ------ | --------- |
| :host ::ng-deep .service-order-filter-accordion .p-accordion-header .p-accordion-header-link | background: #e5e7eb;<br>border-color: #e5e7eb;<br>padding: 0.5rem 1rem;<br>font-size: 13px;<br>font-weight: 400;<br>color: #1f2937;<br>flex-direction: row-reverse;<br>justify-content: space-between; |
| :host ::ng-deep .service-order-filter-accordion .p-accordion-tab | margin-bottom: 0.25rem; |
| :host ::ng-deep .filter-panel__operator .p-dropdown-label,<br>:host ::ng-deep .service-order-filter-select .p-dropdown-label,<br>:host ::ng-deep .service-order-filter-multi .p-multiselect-label | font-size: 13px; |
| :host ::ng-deep .service-order-filter-select .p-dropdown-label,<br>:host ::ng-deep .service-order-filter-multi .p-multiselect-label | padding: 0 8px;<br>line-height: 30px; |
