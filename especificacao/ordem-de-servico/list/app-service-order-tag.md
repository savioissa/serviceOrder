# app-service-order-tag

### Aplicação
Etiqueta de uma tag de OS (ex.: "Criada via Portal"), com o ícone de tag. É usada no
cabeçalho de cada `app-service-order-card`, uma vez por tag da OS, depois do status.

### Entradas e saídas

| Nome  | Tipo    | Descrição |
| ----- | ------- | --------- |
| `tag` | Entrada | A tag de OS exibida (vinda do cadastro de tags de OS). Obrigatória. |

### Elementos

#### Ícone
- **Ícone:** `pi pi-tag`
- **CSS:** `caption`; ícone pequeno, antes do texto

#### Texto da tag
- **Tag:** a tag de tradução da tag de OS (tabela abaixo)
- **Origem do dado:** cada item de `{object}.soTags`, do serviço `list_serviceorder`

| Enum | Valor                             | Tag exibida |
| ---- | --------------------------------- | ----------- |
| -- | scheduled-via-portal              | `iclass.generic.label.scheduled-via-portal` |
| -- | cancellation-requested-via-portal | `iclass.generic.label.cancellation-requested-via-portal` |
| -- | confirmed-via-portal              | `iclass.generic.label.confirmed-via-portal` |
| -- | created-via-portal                | `iclass.generic.label.created-via-portal` |
| -- | location-confirmed                | `iclass.generic.label.location-confirmed` |
| -- | location-corrected                | `iclass.generic.label.location-corrected` |
| -- | rescheduled-via-portal            | `iclass.generic.label.rescheduled-via-portal` |

A ordem da tabela é a do cadastro de tags de OS. O filtro Tag OS usa as mesmas opções, nesta
ordem (ver `app-service-order-filter.md` › Grupo "Ordem de serviço").

### Layout
Uma etiqueta em linha (`expandable-list-card-address flex align-items-center gap-1 px-2`,
PrimeFlex nas quatro últimas): ícone à esquerda e texto à direita, com a largura do texto.

### Estados

| Estado         | Quando                     | O que deve ser exibido |
| -------------- | -------------------------- | ---------------------- |
| Uma por tag (7)| Conforme a tag recebida    | Ícone `pi pi-tag` e o texto da linha correspondente na tabela de Elementos › Texto da tag |
