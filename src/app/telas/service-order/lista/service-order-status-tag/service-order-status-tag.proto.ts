import { ajustar } from '../../../../prototipador/teste/ajustar';
import { ServiceOrderStatusTagComponent } from './service-order-status-tag.component';

export default ajustar(ServiceOrderStatusTagComponent, {
  variacoes: {
    'Pré-aberta': { status: 'pre-open' },
    'Vinculada a credenciada': { status: 'linked-third-party' },
    Aberta: { status: 'open' },
    Agendada: { status: 'scheduled' },
    Despachada: { status: 'dispatched' },
    'Fila do técnico': { status: 'technician-queue' },
    'Técnico em deslocamento': { status: 'on-the-move' },
    Atendimento: { status: 'in-service' },
    Paralisada: { status: 'paralyzed' },
    Suporte: { status: 'support' },
    Encerrada: { status: 'closed' },
  },
});
