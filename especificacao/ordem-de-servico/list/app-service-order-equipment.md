# app-service-order-equipment

### Aplicação
Bloco "Ativo" dos detalhes da OS: o status de operação e os dados do ativo atendido. É usado
por `app-service-order-card`, uma vez, quando o card está expandido **e** a OS tem ativo (a
OS tem no máximo um ativo). Fica entre os detalhes da OS e a linha do endereço.

### Entradas e saídas

| Nome        | Tipo    | Descrição |
| ----------- | ------- | --------- |
| `equipment` | Entrada | O ativo da OS. Obrigatória. |
| `equipmentType` | Entrada | Tipo do ativo (cadastro), exibido em Tipo de Equipamento. Sem tipo, exibe `--`. Padrão: nenhum. |

### Elementos

#### Legenda "Ativo"
- **Tag:** `portal.generic.label.equipment`
- **CSS:** `move-object-legend`; legenda na borda superior do bloco

#### Status de operação
- **Tag:** uma por status de operação (tabela abaixo)
- **CSS:** `tag-operation-status white-space-nowrap px-2` (PrimeFlex nas duas últimas) e a
  classe de cor da tabela; etiqueta colorida, sem rótulo, sem quebra de linha
- **Regras:** a cor e o texto seguem o status de operação do ativo.
- **Origem do dado:** `{object}.operationStatus`, do serviço `list_serviceorder` (carregado ao expandir o card)

| Enum | Valor                   | Tag exibida                                                | Cor (CSS global) |
| ---- | ----------------------- | ---------------------------------------------------------- | ---------------- |
| -- | in-operation            | `portal.equipment.operation.status.in-operation`           | `operation` |
| -- | in-operation-with-event | `portal.equipment.operation.status.in-operation-with-event`| `operation-event` |
| -- | unscheduled-downtime    | `portal.equipment.operation.status.unscheduled-downtime`   | `unscheduled-stop` |
| -- | scheduled-downtime      | `portal.equipment.operation.status.scheduled-downtime`     | `schedule-stop` |
| -- | out-of-operation        | `portal.equipment.operation.status.out-of-operation`       | `out-of-operation` |

A ordem da tabela é a usada pelo filtro Status de operação (ver
`app-service-order-filter.md` › Grupo "Ativo").

#### Campos do ativo
- **Tag:** um rótulo por campo (tabela abaixo)
- **CSS:** rótulo `expandable-list-card-label m-0`; valor `t-label-field ellipsis`, truncado
  com reticências em uma linha
- **Regras:**
  - Na ordem da tabela, depois do status de operação.
- **Origem do dado:** coluna Origem

| Campo                | Tag do rótulo                           | Origem |
| -------------------- | --------------------------------------- | ------ |
| Número de série      | `portal.generic.label.serial-number`    | `{object}.serialNumber` |
| Número de Patrimônio | `portal.generic.label.heritage-number`  | `{object}.assetNumber` |
| Descrição            | `iclass.generic.label.description`      | `{object}.description` |
| Equipamento          | `iclass.modelhome.label.equipment`      | `{object}.equipmentDescription` |
| Tipo de Equipamento  | `iclass.modelhome.label.equipment-type` | `{object}.equipamentTypeDescription` |

### Layout
Um bloco com borda e legenda (`move-object-border mt-2`, PrimeFlex na última), com uma linha
de seis colunas iguais (`grid grid-nogutter align-items-center` e `col-2 pr-3`, PrimeFlex):
status de operação na primeira coluna e os cinco campos nas seguintes, na ordem da tabela.

### Estados

| Estado | Quando | O que deve ser exibido |
| ------ | ------ | ---------------------- |
| Um por status de operação (5) | Conforme o status de operação do ativo | Etiqueta com o texto e a cor da linha correspondente na tabela de Elementos › Status de operação |
| Valor longo | Descrição ou Equipamento maior que a coluna | Valor truncado com reticências |
