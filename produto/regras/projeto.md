# Regras e contexto do projeto

Última atualização: 2026-12-11 19:30

## Geral

— (nenhuma)

## Ordem de Serviço

Atributos, obrigatoriedade, limites e relacionamentos: ver `produto/entidades.md`.

### Glossário

- **cliente GST**: a empresa que usa o sistema GST, e não o cliente atendido na OS.
- **OS**: abreviação de Ordem de Serviço, o pedido de atendimento técnico a um cliente.
- **OS arquivada (em arquivamento)**: "arquivada" e "em arquivamento" são o mesmo estado da OS, e o filtro Exibir em arquivamento se refere a essas OS.
- **SLA**: prazo acordado para o atendimento da OS, usado para dizer se ela está no prazo, perto de vencer ou vencida.

### Regras gerais

— (nenhuma)

### Página: Lista

**Propósito:** Encontrar e acompanhar as Ordens de Serviço, filtrando e ordenando a lista, para abrir uma delas ou criar uma nova.
**Contexto:** É a página inicial do produto e a entrada da aba Ordens de Serviço. Daqui o usuário vai para a criação de uma nova OS ou para a home de uma OS existente.

**Regras**

- O cabeçalho da lista não tem breadcrumb.
- A lista mostra as OS em cards expansíveis, e os detalhes só aparecem quando o card é expandido.
- A faixa colorida à esquerda do card indica o SLA: verde no prazo, amarelo atenção, vermelho perto de vencer e roxo vencido.
- O SLA é mostrado só pela cor da faixa, sem texto nem legenda.
- Os valores truncados do card não mostram dica com o valor completo.
- O card mostra "Agendado: <data>" só quando a OS está no status Agendada ou em um status posterior do ciclo de vida.
- O card mostra as tags da OS como etiquetas no cabeçalho.
- O cabeçalho do card de uma OS arquivada é igual ao de uma OS comum, sem ícone nem data de arquivamento.
- O card de uma OS arquivada termina com um rodapé que mostra um ícone de pasta (pi pi-folder, do PrimeIcons) seguido de "Arquivada em: <data e hora>", alinhados à esquerda.
- O rodapé da OS arquivada aparece sempre, com o card recolhido ou expandido, abaixo de todo o conteúdo.
- O rodapé da OS arquivada fica cinza de ponta a ponta, e o resto do card continua branco.
- O rodapé da OS arquivada não tem divisória acima dele.
- A faixa à esquerda do card de uma OS arquivada fica cinza, sem a cor do SLA.
- O botão Nova leva para a página de criação de OS.
- O botão Abrir do card leva para a home da OS.
- Filtros e ordenação editados só passam a valer na lista quando o usuário clica em Atualizar.
- Ao atualizar, a lista volta para a primeira página.
- Os filtros preenchidos se combinam entre si: a OS precisa atender a todos.
- Os filtros de texto oferecem os operadores Igual, Diferente, Contém, Inicia com, Termina com, Entre, Maior que, Menor que, Maior ou igual e Menor ou igual.
- O filtro de código abre com o operador Igual, e os demais filtros de texto abrem com Contém.
- Os filtros de texto não diferenciam maiúsculas, minúsculas nem acentos.
- Os detalhes do card expandido mostram a Filial e o Almoxarifado da OS.
- A Filial aparece no filtro, na ordenação e nos detalhes do card só quando o cliente GST tem mais de uma filial cadastrada.
- O Almoxarifado aparece no filtro, na ordenação e nos detalhes do card só quando o cliente GST tem mais de um almoxarifado cadastrado.
- Os filtros de Status, SLA, Tag OS, Status de operação do equipamento, Setor, Filial, Almoxarifado, Raio de atendimento, Motivo de encerramento, Tipo OS, Classe de OS, Técnico, Turno, Período, Credenciada, Área, Microárea, Cluster, Regional, Holding, Ambiente e Tipo de equipamento permitem escolher vários valores.
- O filtro de Segmentação do cliente permite escolher um único valor.
- Os filtros de Filial, Almoxarifado, Tipo OS, Classe de OS, Setor, Motivo de encerramento, Segmentação do cliente, Técnico, Turno, Período, Credenciada, Área, Microárea, Cluster, Regional, Holding, Ambiente e Tipo de equipamento listam como opções os itens cadastrados de cada um, pelo nome.
- Nos filtros de vários valores, basta a OS atender a uma das opções escolhidas.
- Os filtros de Área, Cluster, Regional e Holding trazem as OS cuja microárea pertence, na hierarquia geográfica, a um dos itens escolhidos.
- Os filtros Revisitas, Priorizadas e Exibir em arquivamento ficam no grupo Ordem de Serviço do painel de filtro e permitem escolher um único valor entre Sim e Não.
- No filtro Revisitas, Sim traz as OS com ao menos uma revisita e Não traz as OS sem nenhuma revisita.
- No filtro Priorizadas, Sim traz só as OS priorizadas e Não traz só as OS não priorizadas.
- No filtro Exibir em arquivamento, Sim traz só as OS em arquivamento e Não traz só as OS que não estão em arquivamento.
- Os filtros Revisitas, Priorizadas e Exibir em arquivamento podem ser limpos direto no campo, e vazios não filtram a lista.
- O grupo Cliente e Endereço do painel de filtro tem filtros de texto para Logradouro e País.
- Os filtros de data, incluindo Prazo máximo de atendimento, selecionam um intervalo de datas.
- Os filtros preenchidos aparecem como chips removíveis em "Filtros selecionados", com a opção de limpar todos.
- A linha "Filtros selecionados" fica logo abaixo do painel de filtro e continua visível com o painel fechado.
- Nos filtros de vários valores, cada opção escolhida aparece como um chip próprio em "Filtros selecionados", na ordem das opções do campo.
- Remover o chip de uma opção de um filtro de vários valores desmarca só aquela opção e mantém as outras.
- Nos filtros de texto, de data e de valor único, cada campo preenchido aparece como um único chip em "Filtros selecionados".
- O botão Limpar filtros aparece em vermelho, alinhado à direita da linha "Filtros selecionados", com o mesmo estilo do botão Limpar ordenação.
- O painel de filtro não tem busca por atributo, Meus filtros nem botão de ordenação.
- A ordenação é aberta pelo botão de ordenação do cabeçalho da lista.
- A lista pode ser ordenada pelos campos do grupo Ordem de Serviço do painel de filtro, exceto Tag OS, e por Cliente, em ordem crescente ou decrescente.
- Tag OS não é um campo de ordenação, porque a OS pode ter várias tags.
- O painel de ordenação lista os campos na mesma ordem do grupo Ordem de Serviço do filtro, com Cliente por último.
- A lista abre ordenada por Data de abertura, da mais recente para a mais antiga.
- Os ordenadores em uso aparecem como chips removíveis em "Ordenadores aplicados".
- O botão Limpar ordenação aparece em vermelho, alinhado à direita da linha "Ordenadores aplicados".
- A ordenação por Status segue a ordem do ciclo de vida da OS.
- Campos numéricos e de data são ordenados pelo valor.
- Campos de texto e de itens cadastrados são ordenados em ordem alfabética, sem diferenciar maiúsculas, minúsculas nem acentos.
- A ordenação crescente por SLA segue a ordem Verde, Amarelo, Vermelho e Roxo.
- A ordenação por Raio de atendimento segue a ordem das opções do filtro de Raio de atendimento.
- Na ordenação crescente por Priorizadas, as OS com Não vêm antes das OS com Sim.
- Na ordenação crescente por Exibir em arquivamento, as OS com Não vêm antes das OS com Sim.
- Na ordenação, OS sem valor no campo ordenado ficam sempre no fim.
- A lista mostra 5 OS por página.
- A paginação só aparece quando há mais de 5 OS no resultado.
- Sem nenhuma OS cadastrada, a lista mostra um estado vazio diferente do estado de filtro sem resultados.
- Quando a lista não consegue ser carregada, aparece só o aviso "Não foi possível exibir as OSs. Por favor, tente novamente.", sem estado vazio.

## Pendências

— (nenhuma)
