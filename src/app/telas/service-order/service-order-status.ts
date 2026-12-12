import { OperationStatus, ServiceOrderStatus, ServiceRadius, SlaSituation } from './service-order.model';

/** Ordem do ciclo de vida: usada para saber se a OS já passou por "Agendada". */
export const STATUS_ORDER: ServiceOrderStatus[] = [
  'pre-open',
  'linked-third-party',
  'open',
  'scheduled',
  'dispatched',
  'technician-queue',
  'on-the-move',
  'in-service',
  'paralyzed',
  'support',
  'closed',
];

/** Tag de tradução de cada status. */
export const STATUS_TAG: Record<ServiceOrderStatus, string> = {
  'pre-open': 'iclass.generic.label.status-pre-open',
  'linked-third-party': 'iclass.generic.label.status-linked-third-party',
  open: 'portal.generic.service-order.status.open',
  scheduled: 'portal.generic.service-order.status.scheduled',
  dispatched: 'iclass.generic.label.status-dispatched',
  'technician-queue': 'iclass.generic.label.status-technician-queue',
  'on-the-move': 'portal.generic.service-order.status.on-the-move',
  'in-service': 'portal.generic.service-order.status.execution',
  paralyzed: 'iclass.generic.label.status-paralyzed',
  support: 'iclass.generic.label.status-support',
  closed: 'portal.generic.service-order.status.closed',
};

/** Cor da etiqueta de cada status (classe .service-order-status-<cor> da etiqueta). */
export type StatusColor = 'blue' | 'green' | 'yellow' | 'purple' | 'red' | 'gray';

export const STATUS_COLOR: Record<ServiceOrderStatus, StatusColor> = {
  'pre-open': 'blue',
  'linked-third-party': 'blue',
  open: 'blue',
  scheduled: 'green',
  dispatched: 'green',
  'technician-queue': 'green',
  'on-the-move': 'yellow',
  'in-service': 'purple',
  paralyzed: 'red',
  support: 'red',
  closed: 'gray',
};

/** "Agendado: <data>" só aparece a partir do status Agendada. */
export function showsScheduledDate(status: ServiceOrderStatus): boolean {
  return STATUS_ORDER.indexOf(status) >= STATUS_ORDER.indexOf('scheduled');
}

export const OPERATION_STATUS_ORDER: OperationStatus[] = [
  'in-operation',
  'in-operation-with-event',
  'unscheduled-downtime',
  'scheduled-downtime',
  'out-of-operation',
];

export const OPERATION_STATUS_TAG: Record<OperationStatus, string> = {
  'in-operation': 'portal.equipment.operation.status.in-operation',
  'in-operation-with-event': 'portal.equipment.operation.status.in-operation-with-event',
  'unscheduled-downtime': 'portal.equipment.operation.status.unscheduled-downtime',
  'scheduled-downtime': 'portal.equipment.operation.status.scheduled-downtime',
  'out-of-operation': 'portal.equipment.operation.status.out-of-operation',
};

/** Classe de cor (tag-operation-status.<classe>) do styles.css para cada status de operação. */
export const OPERATION_STATUS_CLASS: Record<OperationStatus, string> = {
  'in-operation': 'operation',
  'in-operation-with-event': 'operation-event',
  'unscheduled-downtime': 'unscheduled-stop',
  'scheduled-downtime': 'schedule-stop',
  'out-of-operation': 'out-of-operation',
};

export const SLA_ORDER: SlaSituation[] = ['green', 'yellow', 'red', 'purple'];

export const SLA_TAG: Record<SlaSituation, string> = {
  green: 'generic.statussla-green',
  yellow: 'generic.statussla-yellow',
  red: 'generic.statussla-red',
  purple: 'generic.statussla-purple',
};

export const SLA_CLASS: Record<SlaSituation, string> = {
  green: 'service-order-card-sla-green',
  yellow: 'service-order-card-sla-yellow',
  red: 'service-order-card-sla-red',
  purple: 'service-order-card-sla-purple',
};

export const SERVICE_RADIUS_ORDER: ServiceRadius[] = [
  'INICIO_DENTRO_RAIO',
  'INICIO_FORA_RAIO',
  'FECHOU_FORA_RAIO',
  'INICIO_FECHOU_FORA_RAIO',
];

/** Tag de tradução de cada raio de atendimento (vêm do enum RaioAtendimento da API). */
export const SERVICE_RADIUS_TAG: Record<ServiceRadius, string> = {
  INICIO_DENTRO_RAIO: 'generic.raioatendimento-start_inside_radius',
  INICIO_FORA_RAIO: 'generic.raioatendimento-start_outside_radius',
  FECHOU_FORA_RAIO: 'generic.raioatendimento-closed_outside_radius',
  INICIO_FECHOU_FORA_RAIO: 'generic.raioatendimento-start_and_closed_outside_radius',
};
