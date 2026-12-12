# Entidades do projeto

Última atualização: 2026-12-11 08:51

## Relacionamentos

| Entidade | Relaciona com | Cardinalidade | Descrição |
|---|---|---|---|
| `Address` | `Customer` | N:1 | Cada `Address` pertence a um `Customer`; um `Customer` pode ter vários `Address`. |
| `Address` | `Environment` | N:1 | Cada `Address` tem um `Environment` do cadastro. |
| `Area` | `Cluster` | N:1 | Cada `Area` pertence a um único `Cluster`; um `Cluster` pode ter várias `Area`. |
| `Cluster` | `Regional` | N:1 | Cada `Cluster` pertence a uma única `Regional`; uma `Regional` pode ter vários `Cluster`. |
| `Customer` | `CustomerSegmentation` | N:1 | Cada `Customer` tem uma única `CustomerSegmentation` do cadastro. |
| `Equipment` | `Address` | N:1 | Cada `Equipment` fica em um `Address` do cliente; um `Address` pode ter vários `Equipment`. |
| `Equipment` | `EquipmentType` | N:1 | Cada `Equipment` tem um `EquipmentType` do cadastro. |
| `Node` | `Area` | N:1 | Cada `Node` (microárea) pertence a uma única `Area`; uma `Area` pode ter vários `Node`. |
| `Regional` | `Holding` | N:1 | Cada `Regional` pertence a uma única `Holding`; uma `Holding` pode ter várias `Regional`. |
| `ServiceOrder` | `Address` | N:1 | Cada `ServiceOrder` é atendida em um `Address`. |
| `ServiceOrder` | `Branch` | N:1 | Cada `ServiceOrder` tem uma `Branch` (filial) do cadastro. ⚠ |
| `ServiceOrder` | `ClosingReason` | N:1 | Cada `ServiceOrder` tem no máximo um `ClosingReason` do cadastro (pode não ter nenhum). |
| `ServiceOrder` | `Customer` | N:1 | Cada `ServiceOrder` pertence a um `Customer`. |
| `ServiceOrder` | `Equipment` | N:1 | Cada `ServiceOrder` tem no máximo um `Equipment` (pode não ter nenhum); um `Equipment` pode estar em várias `ServiceOrder`. |
| `ServiceOrder` | `Node` | N:1 | Cada `ServiceOrder` tem um `Node` (microárea) do cadastro; `Area`, `Cluster`, `Regional` e `Holding` vêm da hierarquia do `Node`. |
| `ServiceOrder` | `Period` | N:1 | Cada `ServiceOrder` tem um `Period` do cadastro. |
| `ServiceOrder` | `ServiceOrderClass` | N:1 | Cada `ServiceOrder` tem uma `ServiceOrderClass` do cadastro. |
| `ServiceOrder` | `ServiceOrderSector` | N:1 | Cada `ServiceOrder` tem no máximo um `ServiceOrderSector` do cadastro (pode não ter nenhum). |
| `ServiceOrder` | `ServiceOrderTag` | N:N | Uma `ServiceOrder` pode ter várias `ServiceOrderTag`, e cada `ServiceOrderTag` pode estar em várias `ServiceOrder`. |
| `ServiceOrder` | `ServiceOrderType` | N:1 | Cada `ServiceOrder` tem no máximo um `ServiceOrderType` do cadastro. |
| `ServiceOrder` | `Shift` | N:1 | Cada `ServiceOrder` tem um `Shift` do cadastro. |
| `ServiceOrder` | `StockPartition` | N:1 | Cada `ServiceOrder` tem um `StockPartition` (almoxarifado) do cadastro. ⚠ |
| `ServiceOrder` | `Technician` | N:1 | Cada `ServiceOrder` tem no máximo um `Technician` responsável (pode não ter nenhum); um `Technician` pode estar em várias `ServiceOrder`. |
| `ServiceOrder` | `ThirdParty` | N:1 | Cada `ServiceOrder` tem uma `ThirdParty` (credenciada) do cadastro. |

## `Address`

Aparece em: lista (detalhes do card, filtros).

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | texto | — | sim | — | — |
| `customerId` | referência → `Customer` | — | sim | — | — |
| `code` | texto | — | sim | — | — |
| `environmentId` | referência → `Environment` | — | sim | — | — |
| `street` | texto | — | sim | — | — |
| `neighborhood` | texto | — | sim | — | — |
| `city` | texto | — | sim | — | — |
| `state` | texto | — | sim | — | — |
| `country` | texto | — | sim | — | — |
| `zipCode` | texto | — | sim | — | — |

## `Area`

Aparece em: lista (filtros).

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | texto | — | sim | — | — |
| `name` | texto | — | sim | — | — |
| `clusterId` | referência → `Cluster` | — | sim | — | — |

## `Branch`

Aparece em: lista (filial nos detalhes do card, filtros).

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | texto | — | sim | — | — |
| `name` | texto | — | sim | — | — |

## `ClosingReason`

Aparece em: lista (motivo de fechamento nos detalhes do card, filtros).

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | texto | — | sim | — | — |
| `name` | texto | — | sim | — | — |

## `Cluster`

Aparece em: lista (filtros).

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | texto | — | sim | — | — |
| `name` | texto | — | sim | — | — |
| `regionalId` | referência → `Regional` | — | sim | — | — |

## `Customer`

Aparece em: lista (card, detalhes do card, filtros, ordenação).

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | texto | — | sim | — | — |
| `name` | texto | — | sim | — | — |
| `contractCode` | texto | — | sim | — | — |
| `customerSegmentationId` | referência → `CustomerSegmentation` | — | sim | — | — |

## `CustomerSegmentation`

Aparece em: lista (segmentação nos detalhes do card, filtros).

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | texto | — | sim | — | — |
| `name` | texto | — | sim | — | — |

## `Environment`

Aparece em: lista (local nos detalhes do card, filtros).

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | texto | — | sim | — | — |
| `name` | texto | — | sim | — | — |

## `Equipment`

Aparece em: lista (bloco Ativo nos detalhes do card, filtros).

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | texto | — | sim | — | — |
| `addressId` | referência → `Address` | — | sim | — | — |
| `code` | texto | — | sim | — | — |
| `serialNumber` | texto | — | sim | — | — |
| `heritageNumber` | texto | — | sim | — | — |
| `description` | texto | — | sim | — | — |
| `name` | texto | — | sim | — | — |
| `equipmentTypeId` | referência → `EquipmentType` | — | sim | — | — |
| `operationStatus` | enum | — | sim | — | `in-operation`, `in-operation-with-event`, `unscheduled-downtime`, `out-of-operation`, `scheduled-downtime` |

## `EquipmentType`

Aparece em: lista (tipo no bloco Ativo do card, filtros).

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | texto | — | sim | — | — |
| `name` | texto | — | sim | — | — |

## `Holding`

Aparece em: lista (filtros).

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | texto | — | sim | — | — |
| `name` | texto | — | sim | — | — |

## `Node`

Aparece em: lista (microárea nos detalhes do card, filtros).

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | texto | — | sim | — | — |
| `name` | texto | — | sim | — | — |
| `areaId` | referência → `Area` | — | sim | — | — |

## `Period`

Aparece em: lista (filtros).

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | texto | — | sim | — | — |
| `name` | texto | — | sim | — | — |

## `Regional`

Aparece em: lista (filtros).

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | texto | — | sim | — | — |
| `name` | texto | — | sim | — | — |
| `holdingId` | referência → `Holding` | — | sim | — | — |

## `ServiceOrder`

Aparece em: lista (card, detalhes, filtros, ordenação), home.

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | texto | — | sim | — | — |
| `code` | texto | alfanumérico | sim | — | — |
| `status` | enum | — | sim | — | `pre-open`, `linked-third-party`, `open`, `scheduled`, `dispatched`, `technician-queue`, `on-the-move`, `in-service`, `paralyzed`, `support`, `closed` |
| `slaSituation` | enum | — | sim | — | `green`, `yellow`, `red`, `purple` |
| `customerId` | referência → `Customer` | — | sim | — | — |
| `addressId` | referência → `Address` | — | sim | — | — |
| `equipmentId` | referência → `Equipment` | — | não | — | — |
| `serviceOrderTypeId` | referência → `ServiceOrderType` | — | não | — | — |
| `serviceOrderClassId` | referência → `ServiceOrderClass` | — | sim | — | — |
| `technicianId` | referência → `Technician` | — | não | — | — |
| `thirdPartyId` | referência → `ThirdParty` | — | sim | — | — |
| `nodeId` | referência → `Node` | — | sim | — | — |
| `shiftId` | referência → `Shift` | — | sim | — | — |
| `periodId` | referência → `Period` | — | sim | — | — |
| `branchId` | referência → `Branch` | — | não | obrigatório quando a empresa que usa o GST tem mais de uma filial cadastrada ⚠ | — |
| `stockPartitionId` | referência → `StockPartition` | — | não | obrigatório quando a empresa que usa o GST tem mais de um almoxarifado cadastrado ⚠ | — |
| `serviceOrderTagIds` | lista de `ServiceOrderTag` | — | não | — | — |
| `openedAt` | data e hora | `dd/mm/aaaa hh:mm` | sim | — | — |
| `scheduledAt` | data e hora | `dd/mm/aaaa hh:mm` | não | — | — |
| `lastStatusAt` | data e hora | `dd/mm/aaaa hh:mm` | sim | — | — |
| `monitoringAt` | data e hora | `dd/mm/aaaa hh:mm` | não | — | — |
| `arrivalAt` | data e hora | — | não | — | — |
| `departureAt` | data e hora | `dd/mm/aaaa hh:mm` | não | — | — |
| `createdBy` | texto | — | sim | — | — |
| `approvedBy` | texto | — | não | — | — |
| `projectNumber` | texto | — | não | — | — |
| `sectorId` | referência → `ServiceOrderSector` | — | não | — | — |
| `serviceRadius` | enum | — | sim | — | `INICIO_DENTRO_RAIO`, `INICIO_FORA_RAIO`, `FECHOU_FORA_RAIO`, `INICIO_FECHOU_FORA_RAIO` |
| `closingReasonId` | referência → `ClosingReason` | — | não | — | — |
| `revisits` | número inteiro | — | sim | — | — |
| `prioritized` | booleano | — | sim | — | — |
| `inArchiving` | booleano | — | sim | — | — |
| `archivedAt` | data e hora | `dd/mm/aaaa hh:mm` | não | só quando `inArchiving` é verdadeiro | — |
| `maxServiceDate` | data e hora | — | sim | — | — |

## `ServiceOrderClass`

Aparece em: lista (detalhes do card, filtros).

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | texto | — | sim | — | — |
| `name` | texto | — | sim | — | — |

## `ServiceOrderSector`

Aparece em: lista (detalhes do card, filtros).

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | texto | — | sim | — | — |
| `name` | texto | — | sim | — | — |

## `ServiceOrderTag`

Aparece em: lista (etiquetas do card, filtros).

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | texto | — | sim | — | — |
| `name` | texto | — | sim | — | — |

## `ServiceOrderType`

Aparece em: lista (card, filtros).

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | texto | — | sim | — | — |
| `name` | texto | — | sim | — | — |

## `Shift`

Aparece em: lista (filtros).

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | texto | — | sim | — | — |
| `name` | texto | — | sim | — | — |

## `StockPartition`

Aparece em: lista (almoxarifado nos detalhes do card, filtros).

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | texto | — | sim | — | — |
| `name` | texto | — | sim | — | — |

## `Technician`

Aparece em: lista (equipe no card, filtros).

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | texto | — | sim | — | — |
| `name` | texto | — | sim | — | — |

## `ThirdParty`

Aparece em: lista (credenciada nos detalhes do card, filtros).

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | texto | — | sim | — | — |
| `name` | texto | — | sim | — | — |

## Pendências

| Entidade | Item | Dúvida ou conflito | Opções ou versões | Desde |
|---|---|---|---|---|
| `ServiceOrder` | `branchId` | Quando a empresa que usa o GST tem uma filial só, a OS fica com essa filial ou sem filial? | preenchida com a única filial / fica vazia | 2026-12-11 |
| `ServiceOrder` | `stockPartitionId` | Quando a empresa que usa o GST tem um almoxarifado só, a OS fica com esse almoxarifado ou sem almoxarifado? | preenchido com o único almoxarifado / fica vazio | 2026-12-11 |
