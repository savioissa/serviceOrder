import { ajustar, simularRota } from '../../../../prototipador/teste/ajustar';
import { ServiceOrderHomeComponent } from './service-order-home.component';

export default ajustar(ServiceOrderHomeComponent, {
  estados: {
    'OS existente': {
      descricao: 'Página da OS ainda em construção.',
      provedores: [simularRota({ id: 'so-1' })],
    },
  },
});
