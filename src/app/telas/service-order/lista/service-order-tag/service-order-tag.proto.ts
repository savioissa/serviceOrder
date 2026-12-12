import { ajustar } from '../../../../prototipador/teste/ajustar';
import { serviceOrderTags } from '../../service-order.mock';
import { ServiceOrderTagComponent } from './service-order-tag.component';

const tag = (id: string) => ({ tag: serviceOrderTags.find((t) => t.id === id)! });

/** Uma variação por tag do cadastro. */
export default ajustar(ServiceOrderTagComponent, {
  variacoes: {
    'Agendada via Portal': tag('tag-1'),
    'Cancelamento solicitado via Portal': tag('tag-2'),
    'Confirmada via Portal': tag('tag-3'),
    'Criada via Portal': tag('tag-4'),
    'Localização confirmada': tag('tag-5'),
    'Localização corrigida': tag('tag-6'),
    'Reagendada via Portal': tag('tag-7'),
  },
});
