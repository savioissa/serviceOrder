# app-service-order-card

### Aplicação
Representação de uma ordem de serviço na lista. Mostra a identificação da OS (código,
agendamento, status e tags), uma linha com os dados principais e, quando expandido, os
detalhes da OS, do ativo e do endereço. A faixa colorida à esquerda indica o SLA. É usado
por `app-service-order-list`, um por ordem de serviço da página atual.

Os dados vêm de `{object}`, item do serviço `list_serviceorder`. Os detalhes (Detalhes da OS,
bloco "Ativo" e Endereço) são carregados sob demanda, ao expandir o card.

O card não é clicável por inteiro: só o botão "Abrir" leva à OS, e só o botão de expandir
mostra os detalhes.

### Componentização

| Componente                     | Tipo    | Onde é usado |
| ------------------------------ | ------- | ------------ |
| `app-service-order-status-tag` | Interno | Status da OS, no cabeçalho (`app-service-order-status-tag.md`) |
| `app-service-order-tag`        | Interno | Uma por tag da OS, no cabeçalho (`app-service-order-tag.md`) |
| `app-service-order-equipment`  | Interno | Bloco "Ativo", com o card expandido e quando a OS tem ativo (`app-service-order-equipment.md`) |
| `p-button`                     | Externo | Botões "Abrir" e "Expandir" |

### Entradas e saídas

| Nome                 | Tipo    | Descrição |
| -------------------- | ------- | --------- |
| `serviceOrder`       | Entrada | A ordem de serviço exibida. Obrigatória. |
| `customer`           | Entrada | Cliente da OS. Obrigatória. |
| `address`            | Entrada | Endereço da OS. Obrigatória. |
| `equipment`          | Entrada | Ativo da OS. Sem ativo, o bloco "Ativo" não aparece. Padrão: nenhum. |
| `serviceOrderType`   | Entrada | Tipo de OS. Padrão: nenhum. |
| `serviceOrderClass`  | Entrada | Classe de OS. Padrão: nenhum. |
| `serviceOrderSector` | Entrada | Setor da OS. Padrão: nenhum. |
| `closingReason`      | Entrada | Motivo de fechamento da OS (cadastro). Padrão: nenhum. |
| `customerSegmentation` | Entrada | Segmentação do cliente (cadastro). Padrão: nenhuma. |
| `equipmentType`      | Entrada | Tipo do ativo (cadastro), repassado a `app-service-order-equipment`. Padrão: nenhum. |
| `branch`             | Entrada | Filial da OS. Padrão: nenhuma. |
| `stockPartition`     | Entrada | Almoxarifado da OS. Padrão: nenhum. |
| `showBranch`         | Entrada | Mostra o campo Filial nos detalhes (a lista passa "sim" quando há mais de uma filial cadastrada). Padrão: sim. |
| `showStockPartition` | Entrada | Mostra o campo Almoxarifado nos detalhes (a lista passa "sim" quando há mais de um almoxarifado cadastrado). Padrão: sim. |
| `serviceOrderTags`   | Entrada | Tags de OS, exibidas no cabeçalho. Padrão: nenhuma. |
| `expanded`           | Entrada | Detalhes abertos. Padrão: não (o card começa recolhido). |
| `expandedChange`     | Saída   | Emitida ao expandir ou recolher, com o novo valor. |
| `open`               | Saída   | Emitida ao clicar em "Abrir", com o `id` da OS. |

### Elementos

#### Faixa do SLA
- **CSS:** `.service-order-card` no contêiner do card, mais uma cor por situação do SLA
  (`.service-order-card-sla-<valor>`); faixa vertical de 6px na borda esquerda do card
- **Regras:** a cor segue a situação do SLA, conforme a tabela. A faixa não tem texto
  nem legenda, por decisão do time. Na OS arquivada, a faixa não mostra o SLA: fica cinza-escura
  (#9ca3af), com a classe global `move-left-border` (dela só vale a cor: a largura de 6px vem
  de `.service-order-card` e o espaçamento interno, de `px-4`).
- **Origem do dado:** --

| Enum | Valor  | Significado         | Cor (CSS) |
| ---- | ------ | ------------------- | --------- |
| 0 | green  | No prazo            | Verde (`.service-order-card-sla-green`) |
| 1 | yellow | Atenção        | Amarelo (`.service-order-card-sla-yellow`) |
| 3 | red    | Próximo de vencer   | Vermelho (`.service-order-card-sla-red`) |
| 2 | purple | Vencido             | Roxo (`.service-order-card-sla-purple`) |

#### Código
- **CSS:** `t-title-sm`
- **Origem do dado:** `{object}.code`

#### Agendado
- **Tag:** `iclass.generic.label.scheduled-at` ("Agendado: {0}", com a data de agendamento em `{0}`)
- **CSS:** `third-label`
- **Regras:** só aparece quando a OS tem data de agendamento **e** o status é Agendada ou
  posterior no ciclo de vida (Agendada, Despachada, Fila do técnico, Em
  Deslocamento, Em Execução, Paralisada, Suporte, Encerrada). Data no formato
  `dd/MM/aaaa HH:mm`.
- **Origem do dado:** `{object}.scheduledDate`

#### Status
- **Componente:** `app-service-order-status-tag`, com o status da OS
- **Origem do dado:** `{object}.status` (ver `app-service-order-status-tag.md`)

#### Tags da OS
- **Componente:** `app-service-order-tag`, uma por tag da OS
- **Regras:** na ordem do cadastro de tags, depois do status. Sem tags, nada aparece.
- **Origem do dado:** `{object}.soTags` (ver `app-service-order-tag.md`)

#### Botão "Abrir"
- **Tag:** — (só ícone, sem tooltip nem `aria-label`, por decisão do time)
- **Componente:** `p-button`, secundário, só texto, pequeno
- **Ícone:** `pi pi-window-maximize`
- **CSS:** `ml-auto` (PrimeFlex); encostado à direita do cabeçalho
- **Comportamento:** ao clicar, emite `open` com o `id` da OS (a navegação está no Fluxo,
  `../README.md` › Páginas › Lista).

#### Divisória
- **CSS:** `custom-divider` `.service-order-card-divider` `my-1` (PrimeFlex); linha cinza
  (#dfdfdf) entre o cabeçalho e a linha principal

#### Cliente
- **Tag:** `portal.generic.label.customer` (rótulo)
- **CSS:** rótulo `expandable-list-card-label m-0`; valor `expandable-list-card-value ellipsis`;
  truncado com reticências em uma linha
- **Origem do dado:** `{object}.ownerName`

#### Tipo OS
- **Tag:** `iclass.generic.label.so-type` (rótulo)
- **CSS:** os mesmos de Cliente
- **Regras:** sem tipo, exibe `--`.
- **Origem do dado:** `{object}.soType`

#### Equipe
- **Tag:** `portal.generic.label.team` (rótulo)
- **CSS:** os mesmos de Cliente
- **Regras:** mostra o nome do técnico. Sem técnico, exibe `--`.
- **Origem do dado:** `{object}.team`

#### Data de abertura
- **Tag:** `iclass.generic.label.opening-date` (rótulo)
- **CSS:** rótulo `expandable-list-card-label m-0`; valor `expandable-list-card-value`
- **Regras:** formato `dd/MM/aaaa HH:mm`.
- **Origem do dado:** `{object}.createdDate`

#### Botão "Expandir"
- **Tag:** — (só ícone, sem tooltip nem `aria-label`, por decisão do time)
- **Componente:** `p-button`, secundário, só texto, pequeno
- **Ícone:** `pi pi-chevron-right` recolhido; `pi pi-chevron-down` expandido
- **CSS:** coluna `col-fixed p-0` (PrimeFlex), na ponta direita da linha principal
- **Comportamento:** ao clicar, abre ou fecha os detalhes e emite `expandedChange`.

#### Detalhes da OS
- **Tag:** um rótulo por campo (tabela abaixo)
- **CSS:** contêiner `div-filter mt-2 mb-2` (PrimeFlex nas duas últimas); cada campo em
  `col-2 pr-3 pb-2` (PrimeFlex); rótulo `expandable-list-card-label m-0`; valor
  `t-label-field ellipsis`, truncado com reticências em uma linha
- **Regras:**
  - Só aparecem com o card expandido.
  - Seis campos por linha, na ordem da tabela.
  - Campo sem valor exibe `--`.
  - Filial só aparece quando o cliente GST tem mais de uma filial cadastrada; Almoxarifado,
    quando tem mais de um almoxarifado cadastrado. Nesses casos, o campo é obrigatório na OS. Sem o campo, os seguintes sobem uma posição.
  - Datas no formato `dd/MM/aaaa HH:mm`.
  - Raio de atendimento exibe o texto da tag do enum `RaioAtendimento` (ver
    `app-service-order-filter.md` › Grupo "Ordem de serviço").
- **Origem do dado:** coluna Origem da tabela; carregados ao expandir o card

| Campo                         | Tag do rótulo                                      | Origem |
| ----------------------------- | -------------------------------------------------- | ------ |
| Credenciada                   | `portal.equipmentmovements.placeholder.third.party` | `{object}.thirdParty` |
| Microárea                     | `iclass.generic.label.node`                        | `{object}.node` |
| Código do Contrato            | `portal.generic.label.contract-code`               | `{object}.contractCode` |
| Segmentação Cliente           | `portal.generic.label.segmentation`                | `{object}.customerSegmentation` |
| Data de abertura              | `iclass.generic.label.opening-date`                | -- |
| Última atualização de status  | `portal.generic.label.last-status-update`          | `{object}.lastStatusDate` |
| Criada por                    | `iclass.generic.label.created-by-feminine`         | `{object}.createdBy` |
| Número do projeto             | `iclass.generic.label.project-number`              | `{object}.ProjectNumber` |
| Setor                         | `iclass.generic.label.sector`                      | `{object}.sector` |
| Data de monitoramento         | `iclass.generic.label.monitoring-date`             | `{object}.dataMonitoramento` |
| Raio de atendimento           | `iclass.generic.label.service-radius`              | `{object}.radius` |
| Classe de OS                  | `portal.generic.label.service-class`               | `{object}.soClass` |
| Motivo de fechamento          | `portal.generic.label.conclusion-reason`           | `{object}.closingDetails` |
| Data de saída                 | `portal.generic.label.departure-time`              | `{object}.scheduledPeriodEndHour` |
| Aprovado por                  | `iclass.generic.label.approved-by`                 | `{object}.approvedBy` |
| Filial                        | `iclass.generic.label.branch`                      | -- |
| Almoxarifado                  | `iclass.generic.label.stock-partition`             | -- |

#### Bloco "Ativo"
- **Componente:** `app-service-order-equipment`, com o ativo da OS
- **Regras:** só aparece com o card expandido **e** quando a OS tem ativo. A OS tem no
  máximo um ativo.
- **Origem do dado:** campos do ativo em `{object}`, carregados ao expandir (ver `app-service-order-equipment.md`)

#### Endereço
- **Tag:** `iclass.generic.label.address-code`, `portal.generic.label.location` e
  `portal.generic.label.address` (rótulos, cada um seguido de ":")
- **Ícone:** `pi pi-map-marker`
- **CSS:** `expandable-list-card-address flex align-items-center gap-2 mt-2` (PrimeFlex nas
  quatro últimas); rótulos em negrito, valores em itálico
- **Regras:** só aparece com o card expandido. Uma linha: código do endereço • ambiente •
  endereço (rua • bairro • cidade • UF • país • CEP), separados por "•".
- **Origem do dado:** `{object}.addressCode` (código do endereço), `{object}.environment` (ambiente) e,
  no endereço, `{object}.streetAddress` + "," + `{object}.number`, `{object}.neighborhood`,
  `{object}.city`, `{object}.state`, `{object}.country`, `{object}.cep`; carregados ao expandir

#### Rodapé de arquivada
- **Tag:** `iclass.generic.label.archived-at` ("Arquivada em: {0}", com a data de arquivamento em `{0}`)
- **Ícone:** `pi pi-folder`, antes do texto
- **CSS:** `surface-100 -mx-4 -mb-2 mt-2 px-4 py-2 flex align-items-center gap-2` (PrimeFlex);
  texto `expandable-list-card-label m-0` (`m-0` PrimeFlex; cinza escuro, como os rótulos do card); faixa cinza de ponta a ponta no fim do card, sem divisória acima,
  conteúdo à esquerda (o card recebe `overflow-hidden`, PrimeFlex, para o cinza seguir os
  cantos arredondados)
- **Regras:** só aparece na OS arquivada, sempre (com o card recolhido ou expandido), abaixo
  de tudo. Data no formato `dd/MM/aaaa HH:mm`.
- **Origem do dado:** --

### Layout
O card é um bloco com borda (`expandable-list-card-border px-4 py-2`, PrimeFlex nas duas
últimas) e a faixa do SLA na borda esquerda, dividido em três partes:

1. **Cabeçalho (`flex align-items-center gap-2`, PrimeFlex):** código, "Agendado", status e
   tags da OS à esquerda; botão "Abrir" encostado à direita.
2. **Divisória** e **linha principal (`grid grid-nogutter align-items-center`, PrimeFlex):**
   Cliente, Tipo OS, Equipe e Data de abertura em quatro colunas iguais (`col pr-3 min-w-0`,
   PrimeFlex); botão "Expandir" numa coluna fixa à direita.
3. **Detalhes (só expandido):** grade de campos da OS (seis por linha), bloco "Ativo" (se
   houver) e a linha do endereço.
4. **Rodapé de arquivada (só na OS arquivada):** faixa cinza no fim do card.

### Estados

| Estado      | Quando | O que deve ser exibido |
| ----------- | ------ | ---------------------- |
| Padrão      | Card recolhido | Cabeçalho, divisória e linha principal; botão "Expandir" com `pi pi-chevron-right` |
| Hover/foco  | Mouse ou foco sobre os botões | Visual padrão do `p-button` (só os botões reagem; o card não muda) |
| Expandido   | Após clicar em "Expandir" | Detalhes da OS, bloco "Ativo" (se houver) e endereço; botão com `pi pi-chevron-down` |
| Sem ativo   | Expandido, OS sem ativo | Detalhes e endereço, sem o bloco "Ativo" |
| Agendada ou posterior | Status Agendada em diante, com data de agendamento | "Agendado: <data>" ao lado do código |
| Arquivada | OS arquivada | Rodapé cinza com `pi pi-folder` e "Arquivada em: <data>" à esquerda, recolhido ou expandido; faixa esquerda cinza-escura (`move-left-border`), sem a cor do SLA; cabeçalho e o resto do card sem mudança |
| Um por situação do SLA | Conforme o SLA, fora a arquivada | Faixa esquerda na cor da tabela de Elementos › Faixa do SLA |
| Um por status | Conforme o status | Etiqueta de `app-service-order-status-tag` |

### CSS

| Classe                        | Definição |
| ----------------------------- | --------- |
| .service-order-card           | border-left-width: 6px;<br>border-left-style: solid; |
| .service-order-card-sla-green | border-left-color: #22c55e; |
| .service-order-card-sla-yellow| border-left-color: #eab308; |
| .service-order-card-sla-red   | border-left-color: #ef4444; |
| .service-order-card-sla-purple| border-left-color: #a855f7; |
| .service-order-card-divider   | border-top-color: #dfdfdf; |
