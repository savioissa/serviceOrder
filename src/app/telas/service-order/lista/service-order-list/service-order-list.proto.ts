import { ajustar } from '../../../../prototipador/teste/ajustar';
import { ServiceOrderListComponent } from './service-order-list.component';

export default ajustar(ServiceOrderListComponent, {
  estados: {
    'Com dados': {
      descricao: '25 OS mockadas, 5 por página, ordenadas por Data de abertura (decrescente).',
      inputs: { simulation: 'data' },
    },
    'Painéis abertos': {
      descricao: 'Filtro e ordenação abertos ao mesmo tempo. Cliente vira um chip; as duas opções de Status viram um chip cada.',
      inputs: { simulation: 'data' },
      acao: (lista) => {
        lista.filterOpen = true;
        lista.orderingOpen = true;
        lista.editFilters['customer'].text = 'cond';
        lista.editFilters['status'].options = ['open', 'scheduled'];
      },
    },
    'Filtro sem resultado': {
      descricao: 'Filtro aplicado no Atualizar sem nenhuma OS correspondente.',
      inputs: { simulation: 'data' },
      acao: (lista) => {
        lista.editFilters['code'].text = '000';
        lista.refresh();
      },
    },
    'Sem dados': {
      descricao: 'Nenhuma OS cadastrada.',
      inputs: { simulation: 'empty' },
    },
    'Erro ao carregar': {
      descricao: 'A lista fica vazia e aparece um toast de erro.',
      inputs: { simulation: 'error' },
    },
  },
});
