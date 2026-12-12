/** Status da ordem de serviço, na ordem do ciclo de vida. */
export type ServiceOrderStatus =
  | 'pre-open'
  | 'linked-third-party'
  | 'open'
  | 'scheduled'
  | 'dispatched'
  | 'technician-queue'
  | 'on-the-move'
  | 'in-service'
  | 'paralyzed'
  | 'support'
  | 'closed';

/**
 * SLA da OS, pela cor (define a faixa à esquerda do card):
 * verde = no prazo · amarelo = atenção · vermelho = próximo de vencer · roxo = vencido.
 */
export type SlaSituation = 'green' | 'yellow' | 'red' | 'purple';

/** Raio de atendimento. */
export type ServiceRadius = 'INICIO_DENTRO_RAIO' | 'INICIO_FORA_RAIO' | 'FECHOU_FORA_RAIO' | 'INICIO_FECHOU_FORA_RAIO';

/** Status de operação do ativo. */
export type OperationStatus =
  | 'in-operation'
  | 'in-operation-with-event'
  | 'unscheduled-downtime'
  | 'out-of-operation'
  | 'scheduled-downtime';

/** Cadastro de técnicos. A "Equipe" do card é o técnico da OS. */
export interface Technician {
  id: string;
  name: string;
}

/** Cadastro de turnos. */
export interface Shift {
  id: string;
  name: string;
}

/** Cadastro de períodos de atendimento. */
export interface Period {
  id: string;
  name: string;
}

/** Cadastro de credenciadas. */
export interface ThirdParty {
  id: string;
  name: string;
}

/** Cadastro de áreas. */
export interface Area {
  id: string;
  name: string;
  /** Cluster ao qual a área pertence. */
  clusterId: string;
}

/** Cadastro de microáreas. */
export interface Node {
  id: string;
  name: string;
  /** Área à qual a microárea pertence. */
  areaId: string;
}

/** Cadastro de clusters. */
export interface Cluster {
  id: string;
  name: string;
  /** Regional à qual o cluster pertence. */
  regionalId: string;
}

/** Cadastro de regionais. */
export interface Regional {
  id: string;
  name: string;
  /** Holding à qual a regional pertence. */
  holdingId: string;
}

/** Cadastro de holdings. */
export interface Holding {
  id: string;
  name: string;
}

/** Cadastro de ambientes (local do endereço onde o atendimento acontece). */
export interface Environment {
  id: string;
  name: string;
}

/** Cadastro de segmentações de cliente. */
export interface CustomerSegmentation {
  id: string;
  name: string;
}

/** Cadastro de motivos de fechamento da OS. */
export interface ClosingReason {
  id: string;
  name: string;
}

/** Cadastro de tipos de equipamento. */
export interface EquipmentType {
  id: string;
  name: string;
}

export interface Customer {
  id: string;
  name: string;
  contractCode: string;
  /** Segmentação (cadastro). */
  customerSegmentationId: string;
}

export interface Address {
  id: string;
  customerId: string;
  code: string;
  /** Ambiente (cadastro). */
  environmentId: string;
  street: string;
  neighborhood: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
}

/** Cada ativo fica em um endereço do cliente. */
export interface Equipment {
  id: string;
  addressId: string;
  code: string;
  serialNumber: string;
  heritageNumber: string;
  description: string;
  name: string;
  /** Tipo de equipamento (cadastro). */
  equipmentTypeId: string;
  operationStatus: OperationStatus;
}

/** Cadastro de filiais. */
export interface Branch {
  id: string;
  name: string;
}

/** Cadastro de almoxarifados. */
export interface StockPartition {
  id: string;
  name: string;
}

/** Cadastro de tipos de OS. */
export interface ServiceOrderType {
  id: string;
  name: string;
}

/** Cadastro de classes de OS. */
export interface ServiceOrderClass {
  id: string;
  name: string;
}

/** Cadastro de setores, configurável por cliente. */
export interface ServiceOrderSector {
  id: string;
  name: string;
}

/** Cadastro de tags de OS (N:N com a OS). Aparecem como etiquetas no card. */
export interface ServiceOrderTag {
  id: string;
  /** Tag de tradução do texto da etiqueta (ex.: "Criada via Portal"). */
  name: string;
}

export interface ServiceOrder {
  id: string;
  /** Código alfanumérico da OS. */
  code: string;
  status: ServiceOrderStatus;
  slaSituation: SlaSituation;
  customerId: string;
  addressId: string;
  /** Uma OS tem no máximo um ativo. */
  equipmentId: string | null;
  /** Tipo de OS (cadastro). Vazio enquanto a OS está Pré-aberta. */
  serviceOrderTypeId: string | null;
  /** Classe de OS (cadastro). */
  serviceOrderClassId: string;
  /** Técnico responsável (cadastro); a "Equipe" do card. Vazio antes de Despachada. */
  technicianId: string | null;
  /** Credenciada (cadastro): obrigatória em toda OS. */
  thirdPartyId: string;
  /** Microárea (cadastro). Área, Cluster, Regional e Holding vêm da hierarquia da microárea. */
  nodeId: string;
  shiftId: string;
  periodId: string;
  /** Filial (cadastro). Obrigatória quando o cliente GST tem mais de uma filial cadastrada. */
  branchId: string | null;
  /** Almoxarifado (cadastro). Obrigatório quando o cliente GST tem mais de um almoxarifado cadastrado. */
  stockPartitionId: string | null;
  serviceOrderTagIds: string[];
  openedAt: string;
  scheduledAt: string | null;
  lastStatusAt: string;
  monitoringAt: string | null;
  arrivalAt: string | null;
  departureAt: string | null;
  createdBy: string;
  approvedBy: string | null;
  projectNumber: string | null;
  /** Setor (cadastro configurável); opcional. */
  sectorId: string | null;
  serviceRadius: ServiceRadius;
  /** Motivo de fechamento (cadastro); só nas encerradas. */
  closingReasonId: string | null;
  revisits: number;
  /** OS priorizada. */
  prioritized: boolean;
  /** OS arquivada (em arquivamento). */
  inArchiving: boolean;
  /** Quando a OS foi arquivada; só nas arquivadas. */
  archivedAt: string | null;
  /** Prazo máximo de atendimento (data e hora). */
  maxServiceDate: string;
}
