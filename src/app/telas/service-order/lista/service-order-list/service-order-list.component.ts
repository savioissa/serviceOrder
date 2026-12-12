import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { ChipModule } from 'primeng/chip';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { SkeletonModule } from 'primeng/skeleton';

import {
  addresses,
  customers,
  environments,
  equipments,
  nodes,
  serviceOrderClasses,
  serviceOrderSectors,
  branches,
  closingReasons,
  customerSegmentations,
  equipmentTypes,
  stockPartitions,
  serviceOrderTags,
  serviceOrderTypes,
  serviceOrders,
  technicians,
  thirdParties,
} from '../../service-order.mock';
import {
  FilterValues,
  SORT_DIRECTION_LABEL,
  ServiceOrderRow,
  Sorter,
  applyFilters,
  applySorters,
  cloneFilterValues,
  defaultSorters,
  emptyFilterValues,
  filterFields,
  showsBranch,
  showsStockPartition,
  isFilled,
  sortFields,
} from '../../service-order-query';
import { ServiceOrderCardComponent } from '../service-order-card/service-order-card.component';
import { ServiceOrderFilterComponent } from '../service-order-filter/service-order-filter.component';
import { ServiceOrderOrderingComponent } from '../service-order-ordering/service-order-ordering.component';

/** Situação simulada do carregamento, para ver os estados da página na Área de teste. */
export type ListSimulation = 'data' | 'empty' | 'error';

const PAGE_SIZE = 5;
const LOADING_MS = 700;

@Component({
  selector: 'app-service-order-list',
  standalone: true,
  imports: [
    TranslateModule,
    ButtonModule,
    ChipModule,
    PaginatorModule,
    SkeletonModule,
    ServiceOrderCardComponent,
    ServiceOrderFilterComponent,
    ServiceOrderOrderingComponent,
  ],
  templateUrl: './service-order-list.component.html',
})
export class ServiceOrderListComponent implements OnInit, OnDestroy {
  @Input() simulation: ListSimulation = 'data';

  readonly pageSize = PAGE_SIZE;
  readonly skeletons = [1, 2, 3, 4];

  filterOpen = false;
  orderingOpen = false;
  loading = false;
  /** Filial e Almoxarifado só aparecem com mais de um item cadastrado. */
  readonly showBranch = showsBranch();
  readonly showStockPartition = showsStockPartition();
  /** A última carga falhou: a lista mostra só o toast, sem estado vazio. */
  loadError = false;

  /** Valores em edição (painel) e aplicados (lista). Só o "Atualizar" passa de um para o outro. */
  editFilters: FilterValues = emptyFilterValues();
  private appliedFilters: FilterValues = emptyFilterValues();
  editSorters: Sorter[] = defaultSorters();
  private appliedSorters: Sorter[] = defaultSorters();

  private allRows: ServiceOrderRow[] = [];
  visibleRows: ServiceOrderRow[] = [];
  first = 0;
  expanded: Record<string, boolean> = {};

  private timer?: ReturnType<typeof setTimeout>;

  constructor(
    private router: Router,
    private messages: MessageService,
    private translate: TranslateService,
  ) {}

  ngOnInit(): void {
    this.refresh();
  }

  ngOnDestroy(): void {
    clearTimeout(this.timer);
  }

  get pageRows(): ServiceOrderRow[] {
    return this.visibleRows.slice(this.first, this.first + PAGE_SIZE);
  }

  /** Nenhuma OS cadastrada (diferente de filtro sem resultado). */
  get hasNoData(): boolean {
    return this.allRows.length === 0;
  }

  /** Algum campo de filtro preenchido: o componente de filtro mostra os chips. */
  get hasFilters(): boolean {
    return filterFields().some((field) => isFilled(field, this.editFilters[field.key]));
  }

  sortLabel(sorter: Sorter): string {
    return sortFields().find((f) => f.key === sorter.field)?.label ?? sorter.field;
  }

  directionLabel(sorter: Sorter): string {
    return SORT_DIRECTION_LABEL[sorter.direction];
  }

  // --- Cabeçalho ---------------------------------------------------------------

  newServiceOrder(): void {
    this.router.navigate(['/service-order/register']);
  }

  /** Aplica o filtro e a ordenação em edição, recarrega e volta para a página 1. */
  refresh(): void {
    this.loading = true;
    clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      this.appliedFilters = cloneFilterValues(this.editFilters);
      this.appliedSorters = [...this.editSorters];
      this.allRows = this.simulation === 'data' ? this.buildRows() : [];
      this.visibleRows = applySorters(applyFilters(this.allRows, this.appliedFilters), this.appliedSorters);
      this.first = 0;
      this.loading = false;
      this.loadError = this.simulation === 'error';
      if (this.loadError) {
        this.messages.add({
          severity: 'error',
          summary: this.translate.instant('iclass.generic.label.service-orders-load-error'),
        });
      }
    }, LOADING_MS);
  }

  // --- Ordenadores ------------------------------------------------------------

  /** Remove todos os ordenadores em edição. Como o resto, só vale no "Atualizar". */
  clearSorters(): void {
    this.editSorters = [];
  }

  removeSorter(sorter: Sorter): void {
    this.editSorters = this.editSorters.filter((s) => s !== sorter);
  }

  // --- Lista -------------------------------------------------------------------

  pageChange(event: PaginatorState): void {
    this.first = event.first ?? 0;
  }

  open(id: string): void {
    this.router.navigate(['/service-order', id, 'home']);
  }

  private buildRows(): ServiceOrderRow[] {
    return serviceOrders.map((serviceOrder) => {
      const address = addresses.find((a) => a.id === serviceOrder.addressId)!;
      const customer = customers.find((c) => c.id === serviceOrder.customerId)!;
      const equipment = equipments.find((e) => e.id === serviceOrder.equipmentId) ?? null;
      return {
        serviceOrder,
        customer,
        address,
        equipment,
        serviceOrderType: serviceOrderTypes.find((t) => t.id === serviceOrder.serviceOrderTypeId) ?? null,
        serviceOrderClass: serviceOrderClasses.find((c) => c.id === serviceOrder.serviceOrderClassId) ?? null,
        serviceOrderSector: serviceOrderSectors.find((s) => s.id === serviceOrder.sectorId) ?? null,
        closingReason: closingReasons.find((c) => c.id === serviceOrder.closingReasonId) ?? null,
        customerSegmentation: customerSegmentations.find((s) => s.id === customer.customerSegmentationId) ?? null,
        equipmentType: equipmentTypes.find((t) => t.id === equipment?.equipmentTypeId) ?? null,
        branch: branches.find((b) => b.id === serviceOrder.branchId) ?? null,
        stockPartition: stockPartitions.find((p) => p.id === serviceOrder.stockPartitionId) ?? null,
        serviceOrderTags: serviceOrderTags.filter((t) => serviceOrder.serviceOrderTagIds.includes(t.id)),
        technician: technicians.find((t) => t.id === serviceOrder.technicianId) ?? null,
        thirdParty: thirdParties.find((t) => t.id === serviceOrder.thirdPartyId) ?? null,
        node: nodes.find((n) => n.id === serviceOrder.nodeId) ?? null,
        environment: environments.find((e) => e.id === address.environmentId) ?? null,
      };
    });
  }
}
