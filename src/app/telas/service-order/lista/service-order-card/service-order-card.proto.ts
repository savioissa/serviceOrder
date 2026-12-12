import { ajustar } from '../../../../prototipador/teste/ajustar';
import { ServiceOrder, ServiceOrderStatus } from '../../service-order.model';
import {
  addresses,
  branches,
  closingReasons,
  customerSegmentations,
  equipmentTypes,
  customers,
  environments,
  equipments,
  nodes,
  serviceOrderClasses,
  serviceOrderSectors,
  serviceOrderTags,
  serviceOrderTypes,
  serviceOrders,
  stockPartitions,
  technicians,
  thirdParties,
} from '../../service-order.mock';
import { ServiceOrderCardComponent } from './service-order-card.component';

/** Monta os inputs do card a partir da primeira OS mockada com o status pedido. */
function card(status: ServiceOrderStatus) {
  return cardOf(serviceOrders.find((so) => so.status === status && !so.inArchiving)!);
}

/** Inputs do card para uma OS mockada, com os registros relacionados. */
function cardOf(serviceOrder: ServiceOrder) {
  return {
    serviceOrder,
    customer: customers.find((c) => c.id === serviceOrder.customerId),
    address: addresses.find((a) => a.id === serviceOrder.addressId),
    equipment: equipments.find((e) => e.id === serviceOrder.equipmentId) ?? null,
    serviceOrderType: serviceOrderTypes.find((t) => t.id === serviceOrder.serviceOrderTypeId) ?? null,
    serviceOrderClass: serviceOrderClasses.find((c) => c.id === serviceOrder.serviceOrderClassId) ?? null,
    serviceOrderSector: serviceOrderSectors.find((s) => s.id === serviceOrder.sectorId) ?? null,
    closingReason: closingReasons.find((c) => c.id === serviceOrder.closingReasonId) ?? null,
    customerSegmentation: customerSegmentations.find((s) => s.id === customers.find((c) => c.id === serviceOrder.customerId)!.customerSegmentationId) ?? null,
    equipmentType: equipmentTypes.find((t) => t.id === equipments.find((e) => e.id === serviceOrder.equipmentId)?.equipmentTypeId) ?? null,
    branch: branches.find((b) => b.id === serviceOrder.branchId) ?? null,
    stockPartition: stockPartitions.find((p) => p.id === serviceOrder.stockPartitionId) ?? null,
    serviceOrderTags: serviceOrderTags.filter((t) => serviceOrder.serviceOrderTagIds.includes(t.id)),
    technician: technicians.find((t) => t.id === serviceOrder.technicianId) ?? null,
    thirdParty: thirdParties.find((t) => t.id === serviceOrder.thirdPartyId) ?? null,
    node: nodes.find((n) => n.id === serviceOrder.nodeId) ?? null,
    environment: environments.find((e) => e.id === addresses.find((a) => a.id === serviceOrder.addressId)!.environmentId) ?? null,
  };
}

/** Um estado por status da OS, na ordem do ciclo de vida. */
export default ajustar(ServiceOrderCardComponent, {
  estados: {
    'Pré-aberta': {
      descricao: 'Ainda sem Tipo OS, sem agendamento e sem equipe.',
      inputs: card('pre-open'),
    },
    'Vinculada a credenciada': {
      descricao: 'Sem agendamento nem equipe.',
      inputs: card('linked-third-party'),
    },
    Aberta: {
      descricao: 'Sem agendamento.',
      inputs: card('open'),
    },
    Agendada: {
      descricao: 'A partir deste status aparece "Agendado: <data>".',
      inputs: card('scheduled'),
    },
    Despachada: { inputs: card('dispatched') },
    'Fila do técnico': { inputs: card('technician-queue') },
    'Técnico em deslocamento': { inputs: card('on-the-move') },
    Atendimento: { inputs: card('in-service') },
    Paralisada: { inputs: card('paralyzed') },
    Suporte: { inputs: card('support') },
    Encerrada: {
      descricao: 'Expanda para ver Motivo de fechamento e Hora de saída.',
      inputs: card('closed'),
    },
    Arquivada: {
      descricao: 'OS arquivada: rodapé cinza com pasta e "Arquivada em"; faixa cinza-escura, sem a cor do SLA.',
      inputs: cardOf(serviceOrders.find((so) => so.inArchiving && so.status === 'linked-third-party')!),
    },
    'Uma filial e um almoxarifado': {
      descricao: 'Cliente com só uma filial e só um almoxarifado cadastrados: os dois campos somem dos detalhes.',
      inputs: { ...card('in-service'), expanded: true, showBranch: false, showStockPartition: false },
    },
  },
  limites: {
    'customer.name': { max: 60 },
    'serviceOrderType.name': { max: 60 },
    'technician.name': { max: 60 },
  },
});
