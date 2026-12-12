import {
  Address,
  Customer,
  Environment,
  Node,
  Technician,
  ThirdParty,
  Equipment,
  ServiceOrder,
  ServiceOrderClass,
  ServiceOrderSector,
  ClosingReason,
  CustomerSegmentation,
  EquipmentType,
  Branch,
  StockPartition,
  ServiceOrderTag,
  ServiceOrderType,
} from './service-order.model';
import {
  OPERATION_STATUS_ORDER,
  SERVICE_RADIUS_ORDER,
  SERVICE_RADIUS_TAG,
  OPERATION_STATUS_TAG,
  SLA_ORDER,
  SLA_TAG,
  STATUS_ORDER,
  STATUS_TAG,
} from './service-order-status';
import {
  areas,
  clusters,
  environments,
  holdings,
  closingReasons,
  customerSegmentations,
  equipmentTypes,
  branches,
  stockPartitions,
  nodes,
  periods,
  regionals,
  serviceOrderClasses,
  serviceOrderSectors,
  serviceOrderTags,
  serviceOrderTypes,
  shifts,
  technicians,
  thirdParties,
} from './service-order.mock';

/** OS com os registros relacionados, como a lista exibe. */
export interface ServiceOrderRow {
  serviceOrder: ServiceOrder;
  customer: Customer;
  address: Address;
  equipment: Equipment | null;
  serviceOrderType: ServiceOrderType | null;
  serviceOrderClass: ServiceOrderClass | null;
  serviceOrderSector: ServiceOrderSector | null;
  branch: Branch | null;
  closingReason: ClosingReason | null;
  customerSegmentation: CustomerSegmentation | null;
  equipmentType: EquipmentType | null;
  stockPartition: StockPartition | null;
  technician: Technician | null;
  thirdParty: ThirdParty | null;
  node: Node | null;
  environment: Environment | null;
  serviceOrderTags: ServiceOrderTag[];
}

// ---------------------------------------------------------------------------
// Operadores dos filtros de texto (os dos prints + os do enum FilterOperator)
// ---------------------------------------------------------------------------

export type TextOperator =
  | 'equals'
  | 'not-equals'
  | 'contains'
  | 'starts-with'
  | 'ends-with'
  | 'between'
  | 'greater-than'
  | 'less-than'
  | 'greater-or-equal'
  | 'less-or-equal';

export interface OperatorOption {
  value: TextOperator;
  label: string;
  /** Símbolo exibido no chip do filtro. */
  symbol: string;
}

// Configurações como funções: o gerador do prototipador não as confunde com dados mockados.

export function textOperators(): OperatorOption[] {
  return [
  { value: 'equals', label: 'portal.generic.label.equal', symbol: '=' },
  { value: 'not-equals', label: 'iclass.generic.label.not-equal', symbol: '<>' },
  { value: 'contains', label: 'iclass.generic.label.contains', symbol: ':' },
  { value: 'starts-with', label: 'iclass.generic.label.starts-with', symbol: '^=' },
  { value: 'ends-with', label: 'iclass.generic.label.ends-with', symbol: '$=' },
  { value: 'between', label: 'iclass.generic.label.between', symbol: '[ ]' },
  { value: 'greater-than', label: 'portal.generic.label.greater-than', symbol: '>' },
  { value: 'less-than', label: 'portal.generic.label.less-than', symbol: '<' },
  { value: 'greater-or-equal', label: 'portal.generic.label.greater-equal', symbol: '>=' },
  { value: 'less-or-equal', label: 'portal.generic.label.less-equal', symbol: '<=' },
  ];
}

// ---------------------------------------------------------------------------
// Campos de filtro
// ---------------------------------------------------------------------------

/** select: escolha única; guarda o valor em options, como o multi. */
export type FilterKind = 'text' | 'multi' | 'select' | 'date';

export interface FilterOption {
  value: string;
  label: string;
}

export interface FilterField {
  key: string;
  label: string;
  kind: FilterKind;
  /** Operador inicial dos filtros de texto (padrão: Contém). */
  defaultOperator?: TextOperator;
  options?: FilterOption[];
  /** Valor do registro comparado pelo filtro. Nos filtros de múltipla escolha pode ser uma lista. */
  read: (row: ServiceOrderRow) => string | number | string[] | null;
}

export interface FilterGroup {
  key: string;
  label: string;
  fields: FilterField[];
}

function statusOptions(): FilterOption[] {
  return STATUS_ORDER.map((s) => ({ value: s, label: STATUS_TAG[s] }));
}

function slaOptions(): FilterOption[] {
  return SLA_ORDER.map((s) => ({ value: s, label: SLA_TAG[s] }));
}

function tagOptions(): FilterOption[] {
  return serviceOrderTags.map((t) => ({ value: t.id, label: t.name }));
}

/** Opções com o próprio valor como texto (valores cadastrados, sem tradução). */
function yesNoOptions(): FilterOption[] {
  return [
    { value: 'yes', label: 'portal.generic.button.yes' },
    { value: 'no', label: 'portal.generic.button.no' },
  ];
}

// Hierarquia geográfica: a OS guarda só a microárea; os níveis acima vêm dela
const areaOf = (nodeId: string) => areas.find((a) => a.id === nodes.find((n) => n.id === nodeId)?.areaId);
const clusterOf = (nodeId: string) => clusters.find((c) => c.id === areaOf(nodeId)?.clusterId);
const regionalOf = (nodeId: string) => regionals.find((g) => g.id === clusterOf(nodeId)?.regionalId);
const holdingOf = (nodeId: string) => holdings.find((h) => h.id === regionalOf(nodeId)?.holdingId);

/** Opções vindas de um cadastro: o valor é o id e o texto é o nome (sem tradução). */
function registryOptions(items: { id: string; name: string }[]): FilterOption[] {
  return items.map((i) => ({ value: i.id, label: i.name }));
}

function operationOptions(): FilterOption[] {
  return OPERATION_STATUS_ORDER.map((s) => ({ value: s, label: OPERATION_STATUS_TAG[s] }));
}

/** Filial só aparece (filtro, ordenação e card) quando há mais de uma filial cadastrada. */
export function showsBranch(): boolean {
  return branches.length > 1;
}

/** Almoxarifado só aparece (filtro, ordenação e card) quando há mais de um almoxarifado cadastrado. */
export function showsStockPartition(): boolean {
  return stockPartitions.length > 1;
}

/** Tira os campos de Filial e Almoxarifado quando o cadastro não tem mais de um item. */
function isVisible(field: { key: string }): boolean {
  if (field.key === 'branch') return showsBranch();
  if (field.key === 'stockPartition') return showsStockPartition();
  return true;
}

export function filterGroups(): FilterGroup[] {
  const groups: FilterGroup[] = [
  {
    key: 'service-order',
    label: 'iclass.generic.label.service-order',
    fields: [
      { key: 'code', label: 'portal.generic.label.code', kind: 'text', defaultOperator: 'equals', read: (r) => r.serviceOrder.code },
      { key: 'type', label: 'iclass.generic.label.so-type', kind: 'multi', options: registryOptions(serviceOrderTypes), read: (r) => r.serviceOrder.serviceOrderTypeId },
      { key: 'osClass', label: 'portal.generic.label.service-class', kind: 'multi', options: registryOptions(serviceOrderClasses), read: (r) => r.serviceOrder.serviceOrderClassId },
      { key: 'status', label: 'portal.generic.label.status', kind: 'multi', options: statusOptions(), read: (r) => r.serviceOrder.status },
      { key: 'sla', label: 'iclass.generic.label.sla', kind: 'multi', options: slaOptions(), read: (r) => r.serviceOrder.slaSituation },
      { key: 'tags', label: 'iclass.generic.label.so-tag', kind: 'multi', options: tagOptions(), read: (r) => r.serviceOrder.serviceOrderTagIds },
      { key: 'createdBy', label: 'iclass.generic.label.created-by-feminine', kind: 'text', read: (r) => r.serviceOrder.createdBy },
      { key: 'openedAt', label: 'iclass.generic.label.opening-date', kind: 'date', read: (r) => r.serviceOrder.openedAt },
      { key: 'scheduledAt', label: 'portal.generic.label.schedule-date', kind: 'date', read: (r) => r.serviceOrder.scheduledAt },
      { key: 'arrivalAt', label: 'portal.generic.label.arrival-time', kind: 'date', read: (r) => r.serviceOrder.arrivalAt },
      { key: 'departureAt', label: 'portal.generic.label.departure-time', kind: 'date', read: (r) => r.serviceOrder.departureAt },
      { key: 'lastStatusAt', label: 'portal.generic.label.last-status-update', kind: 'date', read: (r) => r.serviceOrder.lastStatusAt },
      { key: 'closingReason', label: 'portal.generic.label.conclusion-reason', kind: 'multi', options: registryOptions(closingReasons), read: (r) => r.serviceOrder.closingReasonId },
      { key: 'serviceRadius', label: 'iclass.generic.label.service-radius', kind: 'multi', options: SERVICE_RADIUS_ORDER.map((v) => ({ value: v, label: SERVICE_RADIUS_TAG[v] })), read: (r) => r.serviceOrder.serviceRadius },
      { key: 'projectNumber', label: 'iclass.generic.label.project-number', kind: 'text', read: (r) => r.serviceOrder.projectNumber },
      { key: 'sector', label: 'iclass.generic.label.sector', kind: 'multi', options: registryOptions(serviceOrderSectors), read: (r) => r.serviceOrder.sectorId },
      { key: 'branch', label: 'iclass.generic.label.branch', kind: 'multi', options: registryOptions(branches), read: (r) => r.serviceOrder.branchId },
      { key: 'stockPartition', label: 'iclass.generic.label.stock-partition', kind: 'multi', options: registryOptions(stockPartitions), read: (r) => r.serviceOrder.stockPartitionId },
      { key: 'revisits', label: 'iclass.generic.label.revisits', kind: 'select', options: yesNoOptions(), read: (r) => (r.serviceOrder.revisits > 0 ? 'yes' : 'no') },
      { key: 'prioritized', label: 'iclass.generic.label.prioritized', kind: 'select', options: yesNoOptions(), read: (r) => (r.serviceOrder.prioritized ? 'yes' : 'no') },
      { key: 'inArchiving', label: 'iclass.generic.label.show-in-archiving', kind: 'select', options: yesNoOptions(), read: (r) => (r.serviceOrder.inArchiving ? 'yes' : 'no') },
      { key: 'maxServiceDate', label: 'iclass.generic.label.max-service-time', kind: 'date', read: (r) => r.serviceOrder.maxServiceDate },
    ],
  },
  {
    key: 'team',
    label: 'iclass.generic.label.team-geographic-structure',
    fields: [
      { key: 'technician', label: 'iclass.generic.label.technician', kind: 'multi', options: registryOptions(technicians), read: (r) => r.serviceOrder.technicianId },
      { key: 'shift', label: 'iclass.generic.label.shift', kind: 'multi', options: registryOptions(shifts), read: (r) => r.serviceOrder.shiftId },
      { key: 'period', label: 'iclass.generic.label.period', kind: 'multi', options: registryOptions(periods), read: (r) => r.serviceOrder.periodId },
      { key: 'thirdParty', label: 'portal.equipmentmovements.placeholder.third.party', kind: 'multi', options: registryOptions(thirdParties), read: (r) => r.serviceOrder.thirdPartyId },
      { key: 'area', label: 'iclass.generic.label.area', kind: 'multi', options: registryOptions(areas), read: (r) => areaOf(r.serviceOrder.nodeId)?.id ?? null },
      { key: 'node', label: 'iclass.generic.label.node', kind: 'multi', options: registryOptions(nodes), read: (r) => r.serviceOrder.nodeId },
      { key: 'cluster', label: 'iclass.generic.label.cluster', kind: 'multi', options: registryOptions(clusters), read: (r) => clusterOf(r.serviceOrder.nodeId)?.id ?? null },
      { key: 'regional', label: 'iclass.generic.label.regional', kind: 'multi', options: registryOptions(regionals), read: (r) => regionalOf(r.serviceOrder.nodeId)?.id ?? null },
      { key: 'holding', label: 'iclass.generic.label.holding', kind: 'multi', options: registryOptions(holdings), read: (r) => holdingOf(r.serviceOrder.nodeId)?.id ?? null },
    ],
  },
  {
    key: 'customer',
    label: 'iclass.generic.label.customer-and-address',
    fields: [
      { key: 'customer', label: 'portal.generic.label.customer', kind: 'text', read: (r) => r.customer.name },
      { key: 'contractCode', label: 'portal.generic.label.contract-code', kind: 'text', read: (r) => r.customer.contractCode },
      { key: 'segmentation', label: 'portal.generic.label.segmentation', kind: 'select', options: registryOptions(customerSegmentations), read: (r) => r.customer.customerSegmentationId },
      { key: 'environment', label: 'portal.generic.label.location', kind: 'multi', options: registryOptions(environments), read: (r) => r.address.environmentId },
      { key: 'addressCode', label: 'iclass.generic.label.address-code', kind: 'text', read: (r) => r.address.code },
      { key: 'street', label: 'iclass.generic.label.address', kind: 'text', read: (r) => r.address.street },
      { key: 'neighborhood', label: 'iclass.generic.label.neighborhood', kind: 'text', read: (r) => r.address.neighborhood },
      { key: 'city', label: 'iclass.generic.label.city', kind: 'text', read: (r) => r.address.city },
      { key: 'state', label: 'iclass.generic.label.state', kind: 'text', read: (r) => r.address.state },
      { key: 'country', label: 'iclass.generic.label.country', kind: 'text', read: (r) => r.address.country },
    ],
  },
  {
    key: 'equipment',
    label: 'portal.generic.label.equipment',
    fields: [
      { key: 'operationStatus', label: 'portal.generic.label.equipment-operation-status', kind: 'multi', options: operationOptions(), read: (r) => r.equipment?.operationStatus ?? null },
      { key: 'serialNumber', label: 'portal.generic.label.serial-number', kind: 'text', read: (r) => r.equipment?.serialNumber ?? null },
      { key: 'heritageNumber', label: 'portal.generic.label.heritage-number', kind: 'text', read: (r) => r.equipment?.heritageNumber ?? null },
      { key: 'equipmentDescription', label: 'iclass.generic.label.description', kind: 'text', read: (r) => r.equipment?.description ?? null },
      { key: 'equipmentName', label: 'iclass.modelhome.label.equipment', kind: 'text', read: (r) => r.equipment?.name ?? null },
      { key: 'equipmentType', label: 'iclass.modelhome.label.equipment-type', kind: 'multi', options: registryOptions(equipmentTypes), read: (r) => r.equipment?.equipmentTypeId ?? null },
    ],
  },
  ];
  return groups.map((g) => ({ ...g, fields: g.fields.filter(isVisible) }));
}

export function filterFields(): FilterField[] {
  return filterGroups().flatMap((g) => g.fields);
}

// ---------------------------------------------------------------------------
// Valores em edição / aplicados
// ---------------------------------------------------------------------------

export interface FilterValue {
  operator: TextOperator;
  /** Texto (filtros de texto), lista de opções (multi) ou intervalo de datas (date). */
  text: string;
  /** Segundo valor do operador Entre. */
  textTo: string;
  options: string[];
  dates: Date[] | null;
}

export type FilterValues = Record<string, FilterValue>;

export function emptyFilterValues(): FilterValues {
  const values: FilterValues = {};
  for (const field of filterFields()) {
    values[field.key] = {
      operator: field.defaultOperator ?? 'contains',
      text: '',
      textTo: '',
      options: [],
      dates: null,
    };
  }
  return values;
}

export function cloneFilterValues(values: FilterValues): FilterValues {
  const copy: FilterValues = {};
  for (const [key, v] of Object.entries(values)) {
    copy[key] = { ...v, options: [...v.options], dates: v.dates ? [...v.dates] : null };
  }
  return copy;
}

export function isFilled(field: FilterField, value: FilterValue): boolean {
  if (field.kind === 'multi' || field.kind === 'select') return value.options.length > 0;
  if (field.kind === 'date') return !!value.dates?.[0];
  if (value.operator === 'between') return value.text.trim() !== '' || value.textTo.trim() !== '';
  return value.text.trim() !== '';
}

/** Busca sem diferenciar maiúsculas nem acentos, ignorando espaços nas pontas. */
export function normalize(value: unknown): string {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
}

function compare(a: string, b: string): number {
  const na = Number(a.replace(',', '.'));
  const nb = Number(b.replace(',', '.'));
  if (a !== '' && b !== '' && !isNaN(na) && !isNaN(nb)) return na - nb;
  return a.localeCompare(b);
}

function matchText(raw: string | number | null, value: FilterValue): boolean {
  const v = normalize(raw);
  const q = normalize(value.text);
  switch (value.operator) {
    case 'equals':
      return v === q;
    case 'not-equals':
      return v !== q;
    case 'contains':
      return v.includes(q);
    case 'starts-with':
      return v.startsWith(q);
    case 'ends-with':
      return v.endsWith(q);
    case 'between': {
      const to = normalize(value.textTo);
      return (q === '' || compare(v, q) >= 0) && (to === '' || compare(v, to) <= 0);
    }
    case 'greater-than':
      return v !== '' && compare(v, q) > 0;
    case 'less-than':
      return v !== '' && compare(v, q) < 0;
    case 'greater-or-equal':
      return v !== '' && compare(v, q) >= 0;
    case 'less-or-equal':
      return v !== '' && compare(v, q) <= 0;
  }
}

function matchDate(raw: string | number | null, dates: Date[]): boolean {
  if (raw === null || raw === '') return false;
  const time = new Date(raw).getTime();
  const start = new Date(dates[0]);
  start.setHours(0, 0, 0, 0);
  const end = new Date(dates[1] ?? dates[0]);
  end.setHours(23, 59, 59, 999);
  return time >= start.getTime() && time <= end.getTime();
}

/** Filtros preenchidos se combinam com E. */
export function applyFilters(rows: ServiceOrderRow[], values: FilterValues): ServiceOrderRow[] {
  const active = filterFields().filter((f) => isFilled(f, values[f.key]));
  return rows.filter((row) =>
    active.every((field) => {
      const value = values[field.key];
      const raw = field.read(row);
      if (field.kind === 'multi' || field.kind === 'select') {
        // Lista (ex.: tags): basta uma das opções escolhidas estar no registro
        const values = Array.isArray(raw) ? raw : raw === null ? [] : [String(raw)];
        return values.some((v) => value.options.includes(v));
      }
      if (Array.isArray(raw)) return false;
      if (field.kind === 'date') return matchDate(raw, value.dates!);
      return matchText(raw, value);
    }),
  );
}

// ---------------------------------------------------------------------------
// Ordenação
// ---------------------------------------------------------------------------

export type SortDirection = 'asc' | 'desc';

export interface SortField {
  key: string;
  label: string;
  read: (row: ServiceOrderRow) => string | number | null;
}

export interface Sorter {
  field: string;
  direction: SortDirection;
}

/** Posição de um valor numa lista de referência (ordem do ciclo de vida, do cadastro...). */
function position<T>(list: readonly T[], value: T | null): number | null {
  if (value === null) return null;
  const index = list.indexOf(value);
  return index < 0 ? null : index;
}

/**
 * Campos ordenáveis: os do grupo "Ordem de serviço" do filtro, exceto Tag OS (a OS pode ter
 * várias), na mesma ordem e com os mesmos rótulos, e o Cliente no fim. Textos ignoram maiúsculas e acentos.
 */
export function sortFields(): SortField[] {
  const text = (value: string | null | undefined) => (value ? normalize(value) : null);
  const yesNo = (value: boolean) => (value ? 1 : 0);
  const fields: SortField[] = [
  { key: 'code', label: 'portal.generic.label.code', read: (r) => text(r.serviceOrder.code) },
  { key: 'type', label: 'iclass.generic.label.so-type', read: (r) => text(r.serviceOrderType?.name) },
  { key: 'osClass', label: 'portal.generic.label.service-class', read: (r) => text(r.serviceOrderClass?.name) },
  { key: 'status', label: 'portal.generic.label.status', read: (r) => position(STATUS_ORDER, r.serviceOrder.status) },
  { key: 'sla', label: 'iclass.generic.label.sla', read: (r) => position(SLA_ORDER, r.serviceOrder.slaSituation) },
  { key: 'createdBy', label: 'iclass.generic.label.created-by-feminine', read: (r) => text(r.serviceOrder.createdBy) },
  { key: 'openedAt', label: 'iclass.generic.label.opening-date', read: (r) => r.serviceOrder.openedAt },
  { key: 'scheduledAt', label: 'portal.generic.label.schedule-date', read: (r) => r.serviceOrder.scheduledAt },
  { key: 'arrivalAt', label: 'portal.generic.label.arrival-time', read: (r) => r.serviceOrder.arrivalAt },
  { key: 'departureAt', label: 'portal.generic.label.departure-time', read: (r) => r.serviceOrder.departureAt },
  { key: 'lastStatusAt', label: 'portal.generic.label.last-status-update', read: (r) => r.serviceOrder.lastStatusAt },
  { key: 'closingReason', label: 'portal.generic.label.conclusion-reason', read: (r) => text(r.closingReason?.name) },
  { key: 'serviceRadius', label: 'iclass.generic.label.service-radius', read: (r) => position(SERVICE_RADIUS_ORDER, r.serviceOrder.serviceRadius) },
  { key: 'projectNumber', label: 'iclass.generic.label.project-number', read: (r) => text(r.serviceOrder.projectNumber) },
  { key: 'sector', label: 'iclass.generic.label.sector', read: (r) => text(r.serviceOrderSector?.name) },
  { key: 'branch', label: 'iclass.generic.label.branch', read: (r) => text(r.branch?.name) },
  { key: 'stockPartition', label: 'iclass.generic.label.stock-partition', read: (r) => text(r.stockPartition?.name) },
  { key: 'revisits', label: 'iclass.generic.label.revisits', read: (r) => r.serviceOrder.revisits },
  { key: 'prioritized', label: 'iclass.generic.label.prioritized', read: (r) => yesNo(r.serviceOrder.prioritized) },
  { key: 'inArchiving', label: 'iclass.generic.label.show-in-archiving', read: (r) => yesNo(r.serviceOrder.inArchiving) },
  { key: 'maxServiceDate', label: 'iclass.generic.label.max-service-time', read: (r) => r.serviceOrder.maxServiceDate },
  { key: 'customer', label: 'portal.generic.label.customer', read: (r) => normalize(r.customer.name) },
  ];
  return fields.filter(isVisible);
}

export const SORT_DIRECTION_LABEL: Record<SortDirection, string> = {
  asc: 'portal.generic.label.ascending',
  desc: 'portal.generic.label.descending',
};

/** Ordenação padrão: Data de abertura, decrescente. */
export function defaultSorters(): Sorter[] {
  return [{ field: 'openedAt', direction: 'desc' }];
}

/** Vazios ficam sempre no fim, qualquer que seja a direção. */
export function applySorters(rows: ServiceOrderRow[], sorters: Sorter[]): ServiceOrderRow[] {
  return [...rows].sort((a, b) => {
    for (const sorter of sorters) {
      const field = sortFields().find((f) => f.key === sorter.field);
      if (!field) continue;
      const va = field.read(a);
      const vb = field.read(b);
      if (va === vb) continue;
      if (va === null || va === '') return 1;
      if (vb === null || vb === '') return -1;
      const result = va < vb ? -1 : 1;
      return sorter.direction === 'asc' ? result : -result;
    }
    return 0;
  });
}
