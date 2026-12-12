import {
  Address,
  Area,
  Branch,
  ClosingReason,
  Cluster,
  Customer,
  CustomerSegmentation,
  Environment,
  Holding,
  Node,
  Period,
  Regional,
  Shift,
  StockPartition,
  Technician,
  ThirdParty,
  Equipment,
  EquipmentType,
  ServiceOrder,
  ServiceOrderClass,
  ServiceOrderSector,
  ServiceOrderTag,
  ServiceOrderType,
} from './service-order.model';

// Dados mockados da lista de Ordens de Serviço (25 OS cobrindo os 11 status).

export const technicians: Technician[] = [
  {
    id: 'tec-1',
    name: 'Murilo Henrique Megal'
  },
  {
    id: 'tec-2',
    name: 'Luciano dos Santos Silva'
  },
  {
    id: 'tec-3',
    name: 'Ana Paula Ferreira'
  },
  {
    id: 'tec-4',
    name: 'Ricardo Gomes Tavares'
  },
  {
    id: 'tec-5',
    name: 'Beatriz Lima Costa'
  }
];

export const shifts: Shift[] = [
  {
    id: 'shf-1',
    name: 'MANHÃ'
  },
  {
    id: 'shf-2',
    name: 'TARDE'
  },
  {
    id: 'shf-3',
    name: 'NOITE'
  }
];

export const periods: Period[] = [
  {
    id: 'per-1',
    name: 'COMERCIAL'
  },
  {
    id: 'per-2',
    name: '24 HORAS'
  }
];

export const thirdParties: ThirdParty[] = [
  {
    id: 'thp-1',
    name: 'CAFFO BOMBAS MAN E REP DE BOMBAS LTDA'
  },
  {
    id: 'thp-2',
    name: 'REFRIGERAÇÃO POLAR LTDA'
  },
  {
    id: 'thp-3',
    name: 'TECNOSUL SERVIÇOS'
  }
];

export const areas: Area[] = [
  {
    id: 'are-1',
    name: 'ÁREA NORTE',
    clusterId: 'clu-1'
  },
  {
    id: 'are-2',
    name: 'ÁREA SUL',
    clusterId: 'clu-1'
  },
  {
    id: 'are-3',
    name: 'ÁREA CENTRO',
    clusterId: 'clu-2'
  }
];

export const nodes: Node[] = [
  {
    id: 'nod-1',
    name: 'Bombras Bombas',
    areaId: 'are-1'
  },
  {
    id: 'nod-2',
    name: 'Refrigeração Zona Norte',
    areaId: 'are-2'
  },
  {
    id: 'nod-3',
    name: 'Elétrica Centro',
    areaId: 'are-3'
  }
];

export const clusters: Cluster[] = [
  {
    id: 'clu-1',
    name: 'CLUSTER SP CAPITAL',
    regionalId: 'reg-1'
  },
  {
    id: 'clu-2',
    name: 'CLUSTER INTERIOR',
    regionalId: 'reg-2'
  }
];

export const regionals: Regional[] = [
  {
    id: 'reg-1',
    name: 'REGIONAL SUDESTE',
    holdingId: 'hol-1'
  },
  {
    id: 'reg-2',
    name: 'REGIONAL SUL',
    holdingId: 'hol-2'
  }
];

export const holdings: Holding[] = [
  {
    id: 'hol-1',
    name: 'HOLDING IClass'
  },
  {
    id: 'hol-2',
    name: 'HOLDING PARCEIROS'
  }
];

export const branches: Branch[] = [
  {
    id: 'bra-1',
    name: 'FILIAL SÃO PAULO'
  },
  {
    id: 'bra-2',
    name: 'FILIAL CAMPINAS'
  },
  {
    id: 'bra-3',
    name: 'FILIAL CURITIBA'
  }
];

export const stockPartitions: StockPartition[] = [
  {
    id: 'stp-1',
    name: 'ALMOXARIFADO CENTRAL'
  },
  {
    id: 'stp-2',
    name: 'ALMOXARIFADO TÉCNICO'
  },
  {
    id: 'stp-3',
    name: 'ALMOXARIFADO DE PEÇAS'
  }
];

export const environments: Environment[] = [
  {
    id: 'env-1',
    name: 'Sala de trabalho'
  },
  {
    id: 'env-2',
    name: 'Recepção'
  },
  {
    id: 'env-3',
    name: 'Casa de máquinas'
  },
  {
    id: 'env-4',
    name: 'Centro cirúrgico'
  },
  {
    id: 'env-5',
    name: 'Praça de alimentação'
  },
  {
    id: 'env-6',
    name: 'Laboratório'
  },
  {
    id: 'env-7',
    name: 'Cobertura'
  }
];

export const customerSegmentations: CustomerSegmentation[] = [
  {
    id: 'seg-1',
    name: 'SAÚDE'
  },
  {
    id: 'seg-2',
    name: 'RESIDENCIAL'
  },
  {
    id: 'seg-3',
    name: 'COMERCIAL'
  },
  {
    id: 'seg-4',
    name: 'EDUCAÇÃO'
  },
  {
    id: 'seg-5',
    name: 'INDUSTRIAL'
  }
];

export const closingReasons: ClosingReason[] = [
  {
    id: 'clr-1',
    name: 'ASSINATURA E ANEXO'
  },
  {
    id: 'clr-2',
    name: 'ATENDIMENTO REMOTO'
  },
  {
    id: 'clr-3',
    name: 'CANCELADA CLIENTE'
  },
  {
    id: 'clr-4',
    name: 'CLIENTE AUSENTE'
  },
  {
    id: 'clr-5',
    name: 'cucchi'
  },
  {
    id: 'clr-6',
    name: 'Encerrada com Sucesso'
  },
  {
    id: 'clr-7',
    name: 'ENCERRADO COM SUCESSO'
  },
  {
    id: 'clr-8',
    name: 'ENCERRADO COM SUCESSO 3'
  },
  {
    id: 'clr-9',
    name: 'ENCERRADO COM SUCESSO COND'
  },
  {
    id: 'clr-10',
    name: 'ENCERRADO COM SUCESSO EVAP'
  },
  {
    id: 'clr-11',
    name: 'Encerrado Sucesso - Medição'
  },
  {
    id: 'clr-12',
    name: 'ERRADO'
  },
  {
    id: 'clr-13',
    name: 'FECHAMENTO ADM'
  },
  {
    id: 'clr-14',
    name: 'Fechamento com Sucesso'
  },
  {
    id: 'clr-15',
    name: 'Instalação CS'
  },
  {
    id: 'clr-16',
    name: 'Instalação - sucesso'
  },
  {
    id: 'clr-17',
    name: 'MOTIVO A'
  },
  {
    id: 'clr-18',
    name: 'MOTIVO B'
  },
  {
    id: 'clr-19',
    name: 'PENDENTE MATERIAL'
  }
];

export const equipmentTypes: EquipmentType[] = [
  {
    id: 'eqt-1',
    name: 'CHILLER'
  },
  {
    id: 'eqt-2',
    name: 'BOMBA'
  },
  {
    id: 'eqt-3',
    name: 'FAN COIL'
  },
  {
    id: 'eqt-4',
    name: 'EQUIPAMENTO MÉDICO'
  },
  {
    id: 'eqt-5',
    name: 'GERADOR'
  },
  {
    id: 'eqt-6',
    name: 'ELEVADOR'
  },
  {
    id: 'eqt-7',
    name: 'AR CONDICIONADO'
  }
];

export const customers: Customer[] = [
  {
    id: 'cus-1',
    name: 'CENTRO RAD RADIOLOGIA DIAGNÓSTICO',
    contractCode: '4028831520',
    customerSegmentationId: 'seg-1'
  },
  {
    id: 'cus-2',
    name: 'COND ED CONJUNTO AREAS VERDES',
    contractCode: '4028831521',
    customerSegmentationId: 'seg-2'
  },
  {
    id: 'cus-3',
    name: 'UNIMED DE ARARAS - INATIVO',
    contractCode: '4028831522',
    customerSegmentationId: 'seg-1'
  },
  {
    id: 'cus-4',
    name: 'HOSPITAL SANTA LUZIA',
    contractCode: '4028831523',
    customerSegmentationId: 'seg-1'
  },
  {
    id: 'cus-5',
    name: 'SHOPPING PARQUE DAS NAÇÕES',
    contractCode: '4028831524',
    customerSegmentationId: 'seg-3'
  },
  {
    id: 'cus-6',
    name: 'ESCOLA ESTADUAL PROF. JOÃO RIBEIRO',
    contractCode: '4028831525',
    customerSegmentationId: 'seg-4'
  }
];

export const addresses: Address[] = [
  {
    id: 'adr-1',
    customerId: 'cus-1',
    code: '4028831520',
    environmentId: 'env-1',
    street: 'RUA THEODORO QUARTIM BARBOSA, 170',
    neighborhood: 'SANTANA/OUTROS',
    city: 'São Paulo',
    state: 'SP',
    country: 'Brasil',
    zipCode: '05352-050'
  },
  {
    id: 'adr-2',
    customerId: 'cus-2',
    code: '4028831527',
    environmentId: 'env-2',
    street: 'AV. PAULISTA, 1578',
    neighborhood: 'BELA VISTA',
    city: 'São Paulo',
    state: 'SP',
    country: 'Brasil',
    zipCode: '01310-200'
  },
  {
    id: 'adr-3',
    customerId: 'cus-3',
    code: '4028831534',
    environmentId: 'env-3',
    street: 'RUA DAS ACÁCIAS, 45',
    neighborhood: 'JARDIM AMÉRICA',
    city: 'Araras',
    state: 'SP',
    country: 'Brasil',
    zipCode: '13600-010'
  },
  {
    id: 'adr-4',
    customerId: 'cus-4',
    code: '4028831541',
    environmentId: 'env-4',
    street: 'AV. BRASIL, 3020',
    neighborhood: 'CENTRO',
    city: 'Campinas',
    state: 'SP',
    country: 'Brasil',
    zipCode: '13010-111'
  },
  {
    id: 'adr-5',
    customerId: 'cus-5',
    code: '4028831548',
    environmentId: 'env-5',
    street: 'RUA XV DE NOVEMBRO, 812',
    neighborhood: 'CENTRO',
    city: 'Curitiba',
    state: 'PR',
    country: 'Brasil',
    zipCode: '80020-320'
  },
  {
    id: 'adr-6',
    customerId: 'cus-6',
    code: '4028831555',
    environmentId: 'env-6',
    street: 'RUA DOM PEDRO II, 99',
    neighborhood: 'VILA NOVA',
    city: 'Santos',
    state: 'SP',
    country: 'Brasil',
    zipCode: '11010-151'
  },
  {
    id: 'adr-7',
    customerId: 'cus-6',
    code: '4028831562',
    environmentId: 'env-7',
    street: 'AV. DAS NAÇÕES, 2000',
    neighborhood: 'PARQUE INDUSTRIAL',
    city: 'São Paulo',
    state: 'SP',
    country: 'Brasil',
    zipCode: '04001-000'
  }
];

export const equipments: Equipment[] = [
  {
    id: 'eqp-1',
    addressId: 'adr-1',
    code: 'EQ-1001',
    serialNumber: 'SMSWK2N023',
    heritageNumber: 'PATRIMONIO- 406',
    description: 'CHILLER DA SALA',
    name: 'CHILLER CARRIER',
    equipmentTypeId: 'eqt-1',
    operationStatus: 'in-operation-with-event'
  },
  {
    id: 'eqp-2',
    addressId: 'adr-2',
    code: 'EQ-1002',
    serialNumber: 'SMSWK2N024',
    heritageNumber: 'PATRIMONIO- 407',
    description: 'BOMBA DE RECALQUE 1',
    name: 'BOMBA KSB MEGANORM',
    equipmentTypeId: 'eqt-2',
    operationStatus: 'in-operation'
  },
  {
    id: 'eqp-3',
    addressId: 'adr-3',
    code: 'EQ-1003',
    serialNumber: 'SMSWK2N025',
    heritageNumber: 'PATRIMONIO- 408',
    description: 'FAN COIL 3º ANDAR',
    name: 'FAN COIL TRANE',
    equipmentTypeId: 'eqt-3',
    operationStatus: 'unscheduled-downtime'
  },
  {
    id: 'eqp-4',
    addressId: 'adr-4',
    code: 'EQ-1004',
    serialNumber: 'SMSWK2N026',
    heritageNumber: 'PATRIMONIO- 409',
    description: 'TOMÓGRAFO SALA 2',
    name: 'TOMÓGRAFO GE OPTIMA',
    equipmentTypeId: 'eqt-4',
    operationStatus: 'scheduled-downtime'
  },
  {
    id: 'eqp-5',
    addressId: 'adr-5',
    code: 'EQ-1005',
    serialNumber: 'SMSWK2N027',
    heritageNumber: 'PATRIMONIO- 410',
    description: 'GERADOR PRINCIPAL',
    name: 'GERADOR CUMMINS C150',
    equipmentTypeId: 'eqt-5',
    operationStatus: 'out-of-operation'
  },
  {
    id: 'eqp-6',
    addressId: 'adr-6',
    code: 'EQ-1006',
    serialNumber: 'SMSWK2N028',
    heritageNumber: 'PATRIMONIO- 411',
    description: 'ELEVADOR SOCIAL',
    name: 'ELEVADOR ATLAS SCHINDLER',
    equipmentTypeId: 'eqt-6',
    operationStatus: 'in-operation'
  },
  {
    id: 'eqp-7',
    addressId: 'adr-7',
    code: 'EQ-1007',
    serialNumber: 'SMSWK2N029',
    heritageNumber: 'PATRIMONIO- 412',
    description: 'BOMBA DE INCÊNDIO',
    name: 'BOMBA JOCKEY SCHNEIDER',
    equipmentTypeId: 'eqt-2',
    operationStatus: 'in-operation-with-event'
  },
  {
    id: 'eqp-8',
    addressId: 'adr-1',
    code: 'EQ-1008',
    serialNumber: 'SMSWK2N030',
    heritageNumber: 'PATRIMONIO- 413',
    description: 'SPLIT RECEPÇÃO',
    name: 'SPLIT LG DUAL INVERTER',
    equipmentTypeId: 'eqt-7',
    operationStatus: 'in-operation'
  }
];

export const serviceOrderTypes: ServiceOrderType[] = [
  {
    id: 'sot-1',
    name: 'SERVIÇO - MONTAGEM BOMBAS BANCADA'
  },
  {
    id: 'sot-2',
    name: 'MANUTENÇÃO PREVENTIVA'
  },
  {
    id: 'sot-3',
    name: 'MANUTENÇÃO CORRETIVA'
  },
  {
    id: 'sot-4',
    name: 'INSTALAÇÃO DE EQUIPAMENTO'
  },
  {
    id: 'sot-5',
    name: 'VISTORIA TÉCNICA'
  }
];

export const serviceOrderClasses: ServiceOrderClass[] = [
  {
    id: 'soc-1',
    name: 'MANUTENÇÃO'
  },
  {
    id: 'soc-2',
    name: 'INSTALAÇÃO'
  },
  {
    id: 'soc-3',
    name: 'INSPEÇÃO'
  }
];

export const serviceOrderSectors: ServiceOrderSector[] = [
  {
    id: 'sec-1',
    name: 'IMPLANTAÇÃO'
  },
  {
    id: 'sec-2',
    name: 'SUPORTE'
  },
  {
    id: 'sec-3',
    name: 'Andrew'
  }
];

export const serviceOrderTags: ServiceOrderTag[] = [
  {
    id: 'tag-1',
    name: 'iclass.generic.label.scheduled-via-portal'
  },
  {
    id: 'tag-2',
    name: 'iclass.generic.label.cancellation-requested-via-portal'
  },
  {
    id: 'tag-3',
    name: 'iclass.generic.label.confirmed-via-portal'
  },
  {
    id: 'tag-4',
    name: 'iclass.generic.label.created-via-portal'
  },
  {
    id: 'tag-5',
    name: 'iclass.generic.label.location-confirmed'
  },
  {
    id: 'tag-6',
    name: 'iclass.generic.label.location-corrected'
  },
  {
    id: 'tag-7',
    name: 'iclass.generic.label.rescheduled-via-portal'
  }
];

export const serviceOrders: ServiceOrder[] = [
  {
    id: 'so-1',
    code: '135282928737',
    status: 'scheduled',
    slaSituation: 'yellow',
    customerId: 'cus-1',
    addressId: 'adr-1',
    equipmentId: 'eqp-1',
    serviceOrderTypeId: 'sot-1',
    serviceOrderClassId: 'soc-1',
    technicianId: 'tec-1',
    thirdPartyId: 'thp-1',
    nodeId: 'nod-1',
    shiftId: 'shf-1',
    periodId: 'per-1',
    branchId: 'bra-1',
    stockPartitionId: 'stp-1',
    serviceOrderTagIds: [
      'tag-4'
    ],
    openedAt: '2020-12-30T02:32:00',
    scheduledAt: '2024-07-19T08:00:00',
    lastStatusAt: '2021-02-02T08:23:00',
    monitoringAt: '2021-01-05T11:00:00',
    arrivalAt: null,
    departureAt: '2021-01-29T10:41:00',
    createdBy: 'BOMBMARAL',
    approvedBy: 'BOMBMARAL',
    projectNumber: '1698[1498[1480]]',
    sectorId: null,
    serviceRadius: 'INICIO_DENTRO_RAIO',
    closingReasonId: 'clr-7',
    revisits: 0,
    prioritized: false,
    inArchiving: false,
    archivedAt: null,
    maxServiceDate: '2021-01-10T18:00:00'
  },
  {
    id: 'so-2',
    code: '135282928750',
    status: 'linked-third-party',
    slaSituation: 'green',
    customerId: 'cus-2',
    addressId: 'adr-2',
    equipmentId: 'eqp-2',
    serviceOrderTypeId: 'sot-1',
    serviceOrderClassId: 'soc-2',
    technicianId: null,
    thirdPartyId: 'thp-2',
    nodeId: 'nod-2',
    shiftId: 'shf-2',
    periodId: 'per-2',
    branchId: 'bra-2',
    stockPartitionId: 'stp-2',
    serviceOrderTagIds: [
      'tag-4',
      'tag-5'
    ],
    openedAt: '2020-12-29T03:32:00',
    scheduledAt: null,
    lastStatusAt: '2021-02-03T08:23:00',
    monitoringAt: '2021-01-06T11:00:00',
    arrivalAt: null,
    departureAt: null,
    createdBy: 'PORTAL CLIENTE',
    approvedBy: null,
    projectNumber: '1699[1499[1481]]',
    sectorId: 'sec-2',
    serviceRadius: 'INICIO_DENTRO_RAIO',
    closingReasonId: null,
    revisits: 1,
    prioritized: false,
    inArchiving: false,
    archivedAt: null,
    maxServiceDate: '2021-01-11T18:00:00'
  },
  {
    id: 'so-3',
    code: '135282928763',
    status: 'linked-third-party',
    slaSituation: 'green',
    customerId: 'cus-3',
    addressId: 'adr-3',
    equipmentId: 'eqp-3',
    serviceOrderTypeId: 'sot-1',
    serviceOrderClassId: 'soc-3',
    technicianId: null,
    thirdPartyId: 'thp-3',
    nodeId: 'nod-3',
    shiftId: 'shf-3',
    periodId: 'per-1',
    branchId: 'bra-3',
    stockPartitionId: 'stp-3',
    serviceOrderTagIds: [],
    openedAt: '2020-12-28T04:32:00',
    scheduledAt: null,
    lastStatusAt: '2021-02-04T08:23:00',
    monitoringAt: null,
    arrivalAt: null,
    departureAt: null,
    createdBy: 'INTEGRAÇÃO ERP',
    approvedBy: null,
    projectNumber: null,
    sectorId: null,
    serviceRadius: 'INICIO_DENTRO_RAIO',
    closingReasonId: null,
    revisits: 2,
    prioritized: true,
    inArchiving: false,
    archivedAt: null,
    maxServiceDate: '2021-01-12T18:00:00'
  },
  {
    id: 'so-4',
    code: '135282928776',
    status: 'pre-open',
    slaSituation: 'red',
    customerId: 'cus-4',
    addressId: 'adr-4',
    equipmentId: null,
    serviceOrderTypeId: null,
    serviceOrderClassId: 'soc-1',
    technicianId: null,
    thirdPartyId: 'thp-1',
    nodeId: 'nod-1',
    shiftId: 'shf-1',
    periodId: 'per-2',
    branchId: 'bra-1',
    stockPartitionId: 'stp-1',
    serviceOrderTagIds: [
      'tag-1',
      'tag-3'
    ],
    openedAt: '2020-12-27T05:32:00',
    scheduledAt: null,
    lastStatusAt: '2021-02-05T08:23:00',
    monitoringAt: '2021-01-08T11:00:00',
    arrivalAt: null,
    departureAt: null,
    createdBy: 'JULIANA ALVES',
    approvedBy: null,
    projectNumber: '1701[1501[1483]]',
    sectorId: 'sec-1',
    serviceRadius: 'INICIO_DENTRO_RAIO',
    closingReasonId: null,
    revisits: 3,
    prioritized: false,
    inArchiving: false,
    archivedAt: null,
    maxServiceDate: '2021-01-13T18:00:00'
  },
  {
    id: 'so-5',
    code: '135282928789',
    status: 'open',
    slaSituation: 'purple',
    customerId: 'cus-5',
    addressId: 'adr-5',
    equipmentId: 'eqp-5',
    serviceOrderTypeId: 'sot-5',
    serviceOrderClassId: 'soc-2',
    technicianId: null,
    thirdPartyId: 'thp-2',
    nodeId: 'nod-2',
    shiftId: 'shf-2',
    periodId: 'per-1',
    branchId: 'bra-2',
    stockPartitionId: 'stp-2',
    serviceOrderTagIds: [
      'tag-6'
    ],
    openedAt: '2020-12-26T06:32:00',
    scheduledAt: null,
    lastStatusAt: '2021-02-06T08:23:00',
    monitoringAt: '2021-01-09T11:00:00',
    arrivalAt: null,
    departureAt: null,
    createdBy: 'BOMBMARAL',
    approvedBy: null,
    projectNumber: '1702[1502[1484]]',
    sectorId: null,
    serviceRadius: 'INICIO_FORA_RAIO',
    closingReasonId: null,
    revisits: 0,
    prioritized: false,
    inArchiving: false,
    archivedAt: null,
    maxServiceDate: '2021-01-14T18:00:00'
  },
  {
    id: 'so-6',
    code: '135282928802',
    status: 'dispatched',
    slaSituation: 'green',
    customerId: 'cus-6',
    addressId: 'adr-6',
    equipmentId: 'eqp-6',
    serviceOrderTypeId: 'sot-1',
    serviceOrderClassId: 'soc-3',
    technicianId: 'tec-3',
    thirdPartyId: 'thp-3',
    nodeId: 'nod-3',
    shiftId: 'shf-3',
    periodId: 'per-2',
    branchId: 'bra-3',
    stockPartitionId: 'stp-3',
    serviceOrderTagIds: [],
    openedAt: '2020-12-25T07:32:00',
    scheduledAt: '2024-07-24T09:00:00',
    lastStatusAt: '2021-02-07T08:23:00',
    monitoringAt: '2021-01-10T11:00:00',
    arrivalAt: null,
    departureAt: null,
    createdBy: 'PORTAL CLIENTE',
    approvedBy: 'BOMBMARAL',
    projectNumber: null,
    sectorId: 'sec-3',
    serviceRadius: 'INICIO_DENTRO_RAIO',
    closingReasonId: null,
    revisits: 1,
    prioritized: false,
    inArchiving: false,
    archivedAt: null,
    maxServiceDate: '2021-01-15T18:00:00'
  },
  {
    id: 'so-7',
    code: '135282928815',
    status: 'technician-queue',
    slaSituation: 'yellow',
    customerId: 'cus-1',
    addressId: 'adr-1',
    equipmentId: 'eqp-1',
    serviceOrderTypeId: 'sot-2',
    serviceOrderClassId: 'soc-1',
    technicianId: 'tec-4',
    thirdPartyId: 'thp-1',
    nodeId: 'nod-1',
    shiftId: 'shf-1',
    periodId: 'per-1',
    branchId: 'bra-1',
    stockPartitionId: 'stp-1',
    serviceOrderTagIds: [
      'tag-4',
      'tag-7'
    ],
    openedAt: '2020-12-24T08:32:00',
    scheduledAt: '2024-07-25T10:00:00',
    lastStatusAt: '2021-02-08T08:23:00',
    monitoringAt: null,
    arrivalAt: null,
    departureAt: null,
    createdBy: 'INTEGRAÇÃO ERP',
    approvedBy: 'BOMBMARAL',
    projectNumber: '1704[1504[1486]]',
    sectorId: null,
    serviceRadius: 'INICIO_DENTRO_RAIO',
    closingReasonId: null,
    revisits: 2,
    prioritized: false,
    inArchiving: false,
    archivedAt: null,
    maxServiceDate: '2021-01-16T18:00:00'
  },
  {
    id: 'so-8',
    code: '135282928828',
    status: 'on-the-move',
    slaSituation: 'green',
    customerId: 'cus-2',
    addressId: 'adr-2',
    equipmentId: 'eqp-2',
    serviceOrderTypeId: 'sot-3',
    serviceOrderClassId: 'soc-2',
    technicianId: 'tec-5',
    thirdPartyId: 'thp-2',
    nodeId: 'nod-2',
    shiftId: 'shf-2',
    periodId: 'per-2',
    branchId: 'bra-2',
    stockPartitionId: 'stp-2',
    serviceOrderTagIds: [
      'tag-2'
    ],
    openedAt: '2020-12-23T09:32:00',
    scheduledAt: '2024-07-26T11:00:00',
    lastStatusAt: '2021-02-09T08:23:00',
    monitoringAt: '2021-01-12T11:00:00',
    arrivalAt: null,
    departureAt: null,
    createdBy: 'JULIANA ALVES',
    approvedBy: 'BOMBMARAL',
    projectNumber: '1705[1505[1487]]',
    sectorId: 'sec-2',
    serviceRadius: 'INICIO_DENTRO_RAIO',
    closingReasonId: null,
    revisits: 3,
    prioritized: false,
    inArchiving: false,
    archivedAt: null,
    maxServiceDate: '2021-01-17T18:00:00'
  },
  {
    id: 'so-9',
    code: '135282928841',
    status: 'in-service',
    slaSituation: 'red',
    customerId: 'cus-3',
    addressId: 'adr-3',
    equipmentId: null,
    serviceOrderTypeId: 'sot-4',
    serviceOrderClassId: 'soc-3',
    technicianId: 'tec-2',
    thirdPartyId: 'thp-3',
    nodeId: 'nod-3',
    shiftId: 'shf-3',
    periodId: 'per-1',
    branchId: 'bra-3',
    stockPartitionId: 'stp-3',
    serviceOrderTagIds: [],
    openedAt: '2020-12-22T10:32:00',
    scheduledAt: '2024-07-19T08:00:00',
    lastStatusAt: '2021-02-10T08:23:00',
    monitoringAt: '2021-01-13T11:00:00',
    arrivalAt: '2021-01-29T08:15:00',
    departureAt: null,
    createdBy: 'BOMBMARAL',
    approvedBy: 'BOMBMARAL',
    projectNumber: null,
    sectorId: null,
    serviceRadius: 'INICIO_DENTRO_RAIO',
    closingReasonId: null,
    revisits: 0,
    prioritized: true,
    inArchiving: false,
    archivedAt: null,
    maxServiceDate: '2021-01-18T18:00:00'
  },
  {
    id: 'so-10',
    code: '135282928854',
    status: 'paralyzed',
    slaSituation: 'purple',
    customerId: 'cus-4',
    addressId: 'adr-4',
    equipmentId: 'eqp-4',
    serviceOrderTypeId: 'sot-5',
    serviceOrderClassId: 'soc-1',
    technicianId: 'tec-3',
    thirdPartyId: 'thp-1',
    nodeId: 'nod-1',
    shiftId: 'shf-1',
    periodId: 'per-2',
    branchId: 'bra-1',
    stockPartitionId: 'stp-1',
    serviceOrderTagIds: [
      'tag-5'
    ],
    openedAt: '2020-12-21T02:32:00',
    scheduledAt: '2024-07-20T09:00:00',
    lastStatusAt: '2021-02-11T08:23:00',
    monitoringAt: '2021-01-14T11:00:00',
    arrivalAt: '2021-01-29T08:15:00',
    departureAt: null,
    createdBy: 'PORTAL CLIENTE',
    approvedBy: 'BOMBMARAL',
    projectNumber: '1707[1507[1489]]',
    sectorId: 'sec-1',
    serviceRadius: 'FECHOU_FORA_RAIO',
    closingReasonId: null,
    revisits: 1,
    prioritized: false,
    inArchiving: true,
    archivedAt: '2021-01-15T10:12:00',
    maxServiceDate: '2021-01-19T18:00:00'
  },
  {
    id: 'so-11',
    code: '135282928867',
    status: 'support',
    slaSituation: 'green',
    customerId: 'cus-5',
    addressId: 'adr-5',
    equipmentId: 'eqp-5',
    serviceOrderTypeId: 'sot-1',
    serviceOrderClassId: 'soc-2',
    technicianId: 'tec-4',
    thirdPartyId: 'thp-2',
    nodeId: 'nod-2',
    shiftId: 'shf-2',
    periodId: 'per-1',
    branchId: 'bra-2',
    stockPartitionId: 'stp-2',
    serviceOrderTagIds: [],
    openedAt: '2020-12-20T03:32:00',
    scheduledAt: '2024-07-21T10:00:00',
    lastStatusAt: '2021-02-12T08:23:00',
    monitoringAt: null,
    arrivalAt: '2021-01-29T08:15:00',
    departureAt: null,
    createdBy: 'INTEGRAÇÃO ERP',
    approvedBy: 'BOMBMARAL',
    projectNumber: '1708[1508[1490]]',
    sectorId: null,
    serviceRadius: 'INICIO_DENTRO_RAIO',
    closingReasonId: null,
    revisits: 2,
    prioritized: false,
    inArchiving: false,
    archivedAt: null,
    maxServiceDate: '2021-01-20T18:00:00'
  },
  {
    id: 'so-12',
    code: '135282928880',
    status: 'closed',
    slaSituation: 'yellow',
    customerId: 'cus-6',
    addressId: 'adr-6',
    equipmentId: 'eqp-6',
    serviceOrderTypeId: 'sot-2',
    serviceOrderClassId: 'soc-3',
    technicianId: 'tec-5',
    thirdPartyId: 'thp-3',
    nodeId: 'nod-3',
    shiftId: 'shf-3',
    periodId: 'per-2',
    branchId: 'bra-3',
    stockPartitionId: 'stp-3',
    serviceOrderTagIds: [
      'tag-1',
      'tag-3'
    ],
    openedAt: '2020-12-19T04:32:00',
    scheduledAt: '2024-07-22T11:00:00',
    lastStatusAt: '2021-02-13T08:23:00',
    monitoringAt: '2021-01-06T11:00:00',
    arrivalAt: '2021-01-29T08:15:00',
    departureAt: '2021-01-29T10:41:00',
    createdBy: 'JULIANA ALVES',
    approvedBy: 'BOMBMARAL',
    projectNumber: null,
    sectorId: 'sec-3',
    serviceRadius: 'INICIO_DENTRO_RAIO',
    closingReasonId: 'clr-2',
    revisits: 3,
    prioritized: false,
    inArchiving: false,
    archivedAt: null,
    maxServiceDate: '2021-01-21T18:00:00'
  },
  {
    id: 'so-13',
    code: '135282928893',
    status: 'technician-queue',
    slaSituation: 'green',
    customerId: 'cus-1',
    addressId: 'adr-1',
    equipmentId: 'eqp-1',
    serviceOrderTypeId: 'sot-3',
    serviceOrderClassId: 'soc-1',
    technicianId: 'tec-2',
    thirdPartyId: 'thp-1',
    nodeId: 'nod-1',
    shiftId: 'shf-1',
    periodId: 'per-1',
    branchId: 'bra-1',
    stockPartitionId: 'stp-1',
    serviceOrderTagIds: [
      'tag-6'
    ],
    openedAt: '2020-12-18T05:32:00',
    scheduledAt: '2024-07-23T08:00:00',
    lastStatusAt: '2021-02-14T08:23:00',
    monitoringAt: '2021-01-07T11:00:00',
    arrivalAt: null,
    departureAt: null,
    createdBy: 'BOMBMARAL',
    approvedBy: 'BOMBMARAL',
    projectNumber: '1710[1510[1492]]',
    sectorId: null,
    serviceRadius: 'INICIO_DENTRO_RAIO',
    closingReasonId: null,
    revisits: 0,
    prioritized: false,
    inArchiving: false,
    archivedAt: null,
    maxServiceDate: '2021-01-22T18:00:00'
  },
  {
    id: 'so-14',
    code: '135282928906',
    status: 'closed',
    slaSituation: 'red',
    customerId: 'cus-2',
    addressId: 'adr-2',
    equipmentId: null,
    serviceOrderTypeId: 'sot-4',
    serviceOrderClassId: 'soc-2',
    technicianId: 'tec-3',
    thirdPartyId: 'thp-2',
    nodeId: 'nod-2',
    shiftId: 'shf-2',
    periodId: 'per-2',
    branchId: 'bra-2',
    stockPartitionId: 'stp-2',
    serviceOrderTagIds: [
      'tag-4'
    ],
    openedAt: '2020-12-17T06:32:00',
    scheduledAt: '2024-07-24T09:00:00',
    lastStatusAt: '2021-02-15T08:23:00',
    monitoringAt: '2021-01-08T11:00:00',
    arrivalAt: '2021-01-29T08:15:00',
    departureAt: '2021-01-29T10:41:00',
    createdBy: 'PORTAL CLIENTE',
    approvedBy: 'BOMBMARAL',
    projectNumber: '1711[1511[1493]]',
    sectorId: 'sec-2',
    serviceRadius: 'INICIO_DENTRO_RAIO',
    closingReasonId: 'clr-19',
    revisits: 1,
    prioritized: false,
    inArchiving: false,
    archivedAt: null,
    maxServiceDate: '2021-01-23T18:00:00'
  },
  {
    id: 'so-15',
    code: '135282928919',
    status: 'dispatched',
    slaSituation: 'purple',
    customerId: 'cus-3',
    addressId: 'adr-3',
    equipmentId: 'eqp-3',
    serviceOrderTypeId: 'sot-5',
    serviceOrderClassId: 'soc-3',
    technicianId: 'tec-4',
    thirdPartyId: 'thp-3',
    nodeId: 'nod-3',
    shiftId: 'shf-3',
    periodId: 'per-1',
    branchId: 'bra-3',
    stockPartitionId: 'stp-3',
    serviceOrderTagIds: [
      'tag-7'
    ],
    openedAt: '2020-12-16T07:32:00',
    scheduledAt: '2024-07-25T10:00:00',
    lastStatusAt: '2021-02-16T08:23:00',
    monitoringAt: null,
    arrivalAt: null,
    departureAt: null,
    createdBy: 'INTEGRAÇÃO ERP',
    approvedBy: 'BOMBMARAL',
    projectNumber: null,
    sectorId: null,
    serviceRadius: 'INICIO_FECHOU_FORA_RAIO',
    closingReasonId: null,
    revisits: 2,
    prioritized: true,
    inArchiving: false,
    archivedAt: null,
    maxServiceDate: '2021-01-24T18:00:00'
  },
  {
    id: 'so-16',
    code: '135282928932',
    status: 'support',
    slaSituation: 'green',
    customerId: 'cus-4',
    addressId: 'adr-4',
    equipmentId: 'eqp-4',
    serviceOrderTypeId: 'sot-1',
    serviceOrderClassId: 'soc-1',
    technicianId: 'tec-5',
    thirdPartyId: 'thp-1',
    nodeId: 'nod-1',
    shiftId: 'shf-1',
    periodId: 'per-2',
    branchId: 'bra-1',
    stockPartitionId: 'stp-1',
    serviceOrderTagIds: [
      'tag-2'
    ],
    openedAt: '2020-12-15T08:32:00',
    scheduledAt: '2024-07-26T11:00:00',
    lastStatusAt: '2021-02-17T08:23:00',
    monitoringAt: '2021-01-10T11:00:00',
    arrivalAt: '2021-01-29T08:15:00',
    departureAt: null,
    createdBy: 'JULIANA ALVES',
    approvedBy: 'BOMBMARAL',
    projectNumber: '1713[1513[1495]]',
    sectorId: 'sec-1',
    serviceRadius: 'INICIO_DENTRO_RAIO',
    closingReasonId: null,
    revisits: 3,
    prioritized: false,
    inArchiving: false,
    archivedAt: null,
    maxServiceDate: '2021-01-10T18:00:00'
  },
  {
    id: 'so-17',
    code: '135282928945',
    status: 'scheduled',
    slaSituation: 'yellow',
    customerId: 'cus-5',
    addressId: 'adr-5',
    equipmentId: 'eqp-5',
    serviceOrderTypeId: 'sot-2',
    serviceOrderClassId: 'soc-2',
    technicianId: null,
    thirdPartyId: 'thp-2',
    nodeId: 'nod-2',
    shiftId: 'shf-2',
    periodId: 'per-1',
    branchId: 'bra-2',
    stockPartitionId: 'stp-2',
    serviceOrderTagIds: [],
    openedAt: '2020-12-14T09:32:00',
    scheduledAt: '2024-07-19T08:00:00',
    lastStatusAt: '2021-02-18T08:23:00',
    monitoringAt: '2021-01-11T11:00:00',
    arrivalAt: null,
    departureAt: null,
    createdBy: 'BOMBMARAL',
    approvedBy: 'BOMBMARAL',
    projectNumber: '1714[1514[1496]]',
    sectorId: null,
    serviceRadius: 'INICIO_DENTRO_RAIO',
    closingReasonId: null,
    revisits: 0,
    prioritized: false,
    inArchiving: false,
    archivedAt: null,
    maxServiceDate: '2021-01-11T18:00:00'
  },
  {
    id: 'so-18',
    code: '135282928958',
    status: 'paralyzed',
    slaSituation: 'green',
    customerId: 'cus-6',
    addressId: 'adr-6',
    equipmentId: 'eqp-6',
    serviceOrderTypeId: 'sot-3',
    serviceOrderClassId: 'soc-3',
    technicianId: 'tec-3',
    thirdPartyId: 'thp-3',
    nodeId: 'nod-3',
    shiftId: 'shf-3',
    periodId: 'per-2',
    branchId: 'bra-3',
    stockPartitionId: 'stp-3',
    serviceOrderTagIds: [
      'tag-5'
    ],
    openedAt: '2020-12-13T10:32:00',
    scheduledAt: '2024-07-20T09:00:00',
    lastStatusAt: '2021-02-19T08:23:00',
    monitoringAt: '2021-01-12T11:00:00',
    arrivalAt: '2021-01-29T08:15:00',
    departureAt: null,
    createdBy: 'PORTAL CLIENTE',
    approvedBy: 'BOMBMARAL',
    projectNumber: null,
    sectorId: 'sec-3',
    serviceRadius: 'INICIO_DENTRO_RAIO',
    closingReasonId: null,
    revisits: 1,
    prioritized: false,
    inArchiving: false,
    archivedAt: null,
    maxServiceDate: '2021-01-12T18:00:00'
  },
  {
    id: 'so-19',
    code: '135282928971',
    status: 'open',
    slaSituation: 'red',
    customerId: 'cus-1',
    addressId: 'adr-1',
    equipmentId: null,
    serviceOrderTypeId: 'sot-4',
    serviceOrderClassId: 'soc-1',
    technicianId: null,
    thirdPartyId: 'thp-1',
    nodeId: 'nod-1',
    shiftId: 'shf-1',
    periodId: 'per-1',
    branchId: 'bra-1',
    stockPartitionId: 'stp-1',
    serviceOrderTagIds: [],
    openedAt: '2020-12-12T02:32:00',
    scheduledAt: null,
    lastStatusAt: '2021-02-20T08:23:00',
    monitoringAt: null,
    arrivalAt: null,
    departureAt: null,
    createdBy: 'INTEGRAÇÃO ERP',
    approvedBy: null,
    projectNumber: '1716[1516[1498]]',
    sectorId: null,
    serviceRadius: 'INICIO_DENTRO_RAIO',
    closingReasonId: null,
    revisits: 2,
    prioritized: false,
    inArchiving: false,
    archivedAt: null,
    maxServiceDate: '2021-01-13T18:00:00'
  },
  {
    id: 'so-20',
    code: '135282928984',
    status: 'in-service',
    slaSituation: 'purple',
    customerId: 'cus-2',
    addressId: 'adr-2',
    equipmentId: 'eqp-2',
    serviceOrderTypeId: 'sot-5',
    serviceOrderClassId: 'soc-2',
    technicianId: 'tec-5',
    thirdPartyId: 'thp-2',
    nodeId: 'nod-2',
    shiftId: 'shf-2',
    periodId: 'per-2',
    branchId: 'bra-2',
    stockPartitionId: 'stp-2',
    serviceOrderTagIds: [
      'tag-1',
      'tag-3'
    ],
    openedAt: '2020-12-11T03:32:00',
    scheduledAt: '2024-07-22T11:00:00',
    lastStatusAt: '2021-02-21T08:23:00',
    monitoringAt: '2021-01-14T11:00:00',
    arrivalAt: '2021-01-29T08:15:00',
    departureAt: null,
    createdBy: 'JULIANA ALVES',
    approvedBy: 'BOMBMARAL',
    projectNumber: '1717[1517[1499]]',
    sectorId: 'sec-2',
    serviceRadius: 'INICIO_FORA_RAIO',
    closingReasonId: null,
    revisits: 3,
    prioritized: false,
    inArchiving: false,
    archivedAt: null,
    maxServiceDate: '2021-01-14T18:00:00'
  },
  {
    id: 'so-21',
    code: '135282928997',
    status: 'linked-third-party',
    slaSituation: 'green',
    customerId: 'cus-3',
    addressId: 'adr-3',
    equipmentId: 'eqp-3',
    serviceOrderTypeId: 'sot-1',
    serviceOrderClassId: 'soc-3',
    technicianId: null,
    thirdPartyId: 'thp-3',
    nodeId: 'nod-3',
    shiftId: 'shf-3',
    periodId: 'per-1',
    branchId: 'bra-3',
    stockPartitionId: 'stp-3',
    serviceOrderTagIds: [
      'tag-4',
      'tag-6'
    ],
    openedAt: '2020-12-30T04:32:00',
    scheduledAt: null,
    lastStatusAt: '2021-02-02T08:23:00',
    monitoringAt: '2021-01-05T11:00:00',
    arrivalAt: null,
    departureAt: null,
    createdBy: 'BOMBMARAL',
    approvedBy: null,
    projectNumber: null,
    sectorId: null,
    serviceRadius: 'INICIO_DENTRO_RAIO',
    closingReasonId: null,
    revisits: 0,
    prioritized: true,
    inArchiving: true,
    archivedAt: '2021-01-15T10:12:00',
    maxServiceDate: '2021-01-15T18:00:00'
  },
  {
    id: 'so-22',
    code: '135282929010',
    status: 'on-the-move',
    slaSituation: 'yellow',
    customerId: 'cus-4',
    addressId: 'adr-4',
    equipmentId: 'eqp-4',
    serviceOrderTypeId: 'sot-2',
    serviceOrderClassId: 'soc-1',
    technicianId: 'tec-3',
    thirdPartyId: 'thp-1',
    nodeId: 'nod-1',
    shiftId: 'shf-1',
    periodId: 'per-2',
    branchId: 'bra-1',
    stockPartitionId: 'stp-1',
    serviceOrderTagIds: [],
    openedAt: '2020-12-29T05:32:00',
    scheduledAt: '2024-07-24T09:00:00',
    lastStatusAt: '2021-02-03T08:23:00',
    monitoringAt: '2021-01-06T11:00:00',
    arrivalAt: null,
    departureAt: null,
    createdBy: 'PORTAL CLIENTE',
    approvedBy: 'BOMBMARAL',
    projectNumber: '1719[1519[1501]]',
    sectorId: 'sec-1',
    serviceRadius: 'INICIO_DENTRO_RAIO',
    closingReasonId: null,
    revisits: 1,
    prioritized: false,
    inArchiving: false,
    archivedAt: null,
    maxServiceDate: '2021-01-16T18:00:00'
  },
  {
    id: 'so-23',
    code: '135282929023',
    status: 'pre-open',
    slaSituation: 'green',
    customerId: 'cus-5',
    addressId: 'adr-5',
    equipmentId: 'eqp-5',
    serviceOrderTypeId: null,
    serviceOrderClassId: 'soc-2',
    technicianId: null,
    thirdPartyId: 'thp-2',
    nodeId: 'nod-2',
    shiftId: 'shf-2',
    periodId: 'per-1',
    branchId: 'bra-2',
    stockPartitionId: 'stp-2',
    serviceOrderTagIds: [
      'tag-7'
    ],
    openedAt: '2020-12-28T06:32:00',
    scheduledAt: null,
    lastStatusAt: '2021-02-04T08:23:00',
    monitoringAt: null,
    arrivalAt: null,
    departureAt: null,
    createdBy: 'INTEGRAÇÃO ERP',
    approvedBy: null,
    projectNumber: '1720[1520[1502]]',
    sectorId: null,
    serviceRadius: 'INICIO_DENTRO_RAIO',
    closingReasonId: null,
    revisits: 2,
    prioritized: false,
    inArchiving: false,
    archivedAt: null,
    maxServiceDate: '2021-01-17T18:00:00'
  },
  {
    id: 'so-24',
    code: '135282929036',
    status: 'technician-queue',
    slaSituation: 'red',
    customerId: 'cus-6',
    addressId: 'adr-6',
    equipmentId: null,
    serviceOrderTypeId: 'sot-4',
    serviceOrderClassId: 'soc-3',
    technicianId: 'tec-5',
    thirdPartyId: 'thp-3',
    nodeId: 'nod-3',
    shiftId: 'shf-3',
    periodId: 'per-2',
    branchId: 'bra-3',
    stockPartitionId: 'stp-3',
    serviceOrderTagIds: [
      'tag-2'
    ],
    openedAt: '2020-12-27T07:32:00',
    scheduledAt: '2024-07-26T11:00:00',
    lastStatusAt: '2021-02-05T08:23:00',
    monitoringAt: '2021-01-08T11:00:00',
    arrivalAt: null,
    departureAt: null,
    createdBy: 'JULIANA ALVES',
    approvedBy: 'BOMBMARAL',
    projectNumber: null,
    sectorId: 'sec-3',
    serviceRadius: 'INICIO_DENTRO_RAIO',
    closingReasonId: null,
    revisits: 3,
    prioritized: false,
    inArchiving: false,
    archivedAt: null,
    maxServiceDate: '2021-01-18T18:00:00'
  },
  {
    id: 'so-25',
    code: '135282929049',
    status: 'closed',
    slaSituation: 'purple',
    customerId: 'cus-1',
    addressId: 'adr-1',
    equipmentId: 'eqp-1',
    serviceOrderTypeId: 'sot-5',
    serviceOrderClassId: 'soc-1',
    technicianId: 'tec-2',
    thirdPartyId: 'thp-1',
    nodeId: 'nod-1',
    shiftId: 'shf-1',
    periodId: 'per-1',
    branchId: 'bra-1',
    stockPartitionId: 'stp-1',
    serviceOrderTagIds: [],
    openedAt: '2020-12-26T08:32:00',
    scheduledAt: '2024-07-19T08:00:00',
    lastStatusAt: '2021-02-06T08:23:00',
    monitoringAt: '2021-01-09T11:00:00',
    arrivalAt: '2021-01-29T08:15:00',
    departureAt: '2021-01-29T10:41:00',
    createdBy: 'BOMBMARAL',
    approvedBy: 'BOMBMARAL',
    projectNumber: '1722[1522[1504]]',
    sectorId: null,
    serviceRadius: 'FECHOU_FORA_RAIO',
    closingReasonId: 'clr-16',
    revisits: 0,
    prioritized: false,
    inArchiving: true,
    archivedAt: '2021-01-15T10:12:00',
    maxServiceDate: '2021-01-19T18:00:00'
  }
];
