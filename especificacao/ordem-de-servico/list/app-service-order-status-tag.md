# app-service-order-status-tag

### Aplicação
Etiqueta colorida com o status da ordem de serviço. É usada no cabeçalho de cada
`app-service-order-card`, ao lado do código e da data de agendamento.

### Entradas e saídas

| Nome     | Tipo    | Descrição |
| -------- | ------- | --------- |
| `status` | Entrada | Status da ordem de serviço a exibir. Obrigatória. |

### Elementos

#### Etiqueta do status
- **Tag:** uma por status (tabela abaixo)
- **CSS:** `status-so-tag` `white-space-nowrap` (PrimeFlex) e a classe da cor do status
  (`.service-order-status-<cor>`, uma classe por cor; vários status dividem a mesma cor); forma, altura e fonte vêm de `status-so-tag`, e a cor
  vem da classe própria; o texto não quebra linha
- **Regras:** a cor e o texto seguem o status recebido, conforme a tabela.
- **Origem do dado:** `{object}.status`, do serviço `list_serviceorder`

| Enum   | Valor              | Significado              | Tag exibida                                      | Cor (CSS) |
| ------ | ------------------ | ------------------------ | ------------------------------------------------ | --------- |
| -- | pre-open           | Pré-aberta               | `iclass.generic.label.status-pre-open`           | Azul (`.service-order-status-blue`) |
| -- | linked-third-party | Vinculada a credenciada  | `iclass.generic.label.status-linked-third-party` | Azul (`.service-order-status-blue`) |
| -- | open               | Aberta                   | `portal.generic.service-order.status.open`       | Azul (`.service-order-status-blue`) |
| -- | scheduled          | Agendada                 | `portal.generic.service-order.status.scheduled`  | Verde (`.service-order-status-green`) |
| -- | dispatched         | Despachada               | `iclass.generic.label.status-dispatched`         | Verde (`.service-order-status-green`) |
| -- | technician-queue   | Fila do técnico          | `iclass.generic.label.status-technician-queue`   | Verde (`.service-order-status-green`) |
| -- | on-the-move        | Em Deslocamento          | `portal.generic.service-order.status.on-the-move` | Amarelo (`.service-order-status-yellow`) |
| -- | in-service         | Em Execução              | `portal.generic.service-order.status.execution` | Roxo (`.service-order-status-purple`) |
| -- | paralyzed          | Paralisada               | `iclass.generic.label.status-paralyzed`          | Vermelho (`.service-order-status-red`) |
| -- | support            | Suporte                  | `iclass.generic.label.status-support`            | Vermelho (`.service-order-status-red`) |
| -- | closed             | Encerrada                | `portal.generic.service-order.status.closed`     | Cinza (`.service-order-status-gray`) |

A ordem da tabela é a do ciclo de vida da ordem de serviço. Ela também é usada pela regra
"Agendado" do card e pela ordenação por Status (ver `app-service-order-list.md` › Painel de
ordenação).

### Layout
Um único elemento em linha, com a largura do texto.

### Estados

| Estado              | Quando                       | O que deve ser exibido |
| ------------------- | ---------------------------- | ---------------------- |
| Um por status (11)  | Conforme o status recebido   | Texto e cor da linha correspondente na tabela de Elementos › Etiqueta do status |

### CSS

| Classe | Definição |
| ------ | --------- |
| .service-order-status-blue | background: #dbeafe;<br>color: #1e40af; |
| .service-order-status-green | background: #dcfce7;<br>color: #166534; |
| .service-order-status-yellow | background: #fef3c7;<br>color: #92400e; |
| .service-order-status-purple | background: #ede9fe;<br>color: #6d28d9; |
| .service-order-status-red | background: #fee2e2;<br>color: #b91c1c; |
| .service-order-status-gray | background: #e2e8f0;<br>color: #475569; |
