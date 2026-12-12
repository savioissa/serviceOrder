import { DatePipe, NgClass } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';

import {
  Address,
  Customer,
  Environment,
  Equipment,
  Node,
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
  Technician,
  ThirdParty,
} from '../../service-order.model';
import { SERVICE_RADIUS_TAG, SLA_CLASS, showsScheduledDate } from '../../service-order-status';
import { ServiceOrderEquipmentComponent } from '../service-order-equipment/service-order-equipment.component';
import { ServiceOrderStatusTagComponent } from '../service-order-status-tag/service-order-status-tag.component';
import { ServiceOrderTagComponent } from '../service-order-tag/service-order-tag.component';

/** Campo exibido nos detalhes expandidos do card. */
interface DetailField {
  label: string;
  value: string | null;
  /** O valor é uma tag de tradução. */
  translate?: boolean;
}

@Component({
  selector: 'app-service-order-card',
  standalone: true,
  imports: [
    NgClass,
    DatePipe,
    TranslateModule,
    ButtonModule,
    ServiceOrderStatusTagComponent,
    ServiceOrderTagComponent,
    ServiceOrderEquipmentComponent,
  ],
  templateUrl: './service-order-card.component.html',
  styleUrl: './service-order-card.component.css',
})
export class ServiceOrderCardComponent {
  @Input({ required: true }) serviceOrder!: ServiceOrder;
  @Input({ required: true }) customer!: Customer;
  @Input({ required: true }) address!: Address;
  @Input() equipment: Equipment | null = null;
  @Input() serviceOrderType: ServiceOrderType | null = null;
  @Input() serviceOrderClass: ServiceOrderClass | null = null;
  @Input() serviceOrderSector: ServiceOrderSector | null = null;
  /** Motivo de fechamento da OS. */
  @Input() closingReason: ClosingReason | null = null;
  /** Segmentação do cliente. */
  @Input() customerSegmentation: CustomerSegmentation | null = null;
  /** Tipo do ativo da OS. */
  @Input() equipmentType: EquipmentType | null = null;
  /** Filial da OS. */
  @Input() branch: Branch | null = null;
  /** Almoxarifado da OS. */
  @Input() stockPartition: StockPartition | null = null;
  /** Mostra o campo Filial: só quando há mais de uma filial cadastrada. */
  @Input() showBranch = true;
  /** Mostra o campo Almoxarifado: só quando há mais de um almoxarifado cadastrado. */
  @Input() showStockPartition = true;
  /** Tags da OS, exibidas como etiquetas no cabeçalho. */
  @Input() serviceOrderTags: ServiceOrderTag[] = [];
  /** Técnico da OS (coluna Equipe). */
  @Input() technician: Technician | null = null;
  @Input() thirdParty: ThirdParty | null = null;
  /** Microárea da OS. */
  @Input() node: Node | null = null;
  /** Ambiente do endereço. */
  @Input() environment: Environment | null = null;
  @Input() expanded = false;

  /** Clique no botão Abrir: emite o id da OS. */
  @Output() open = new EventEmitter<string>();
  @Output() expandedChange = new EventEmitter<boolean>();

  // O formato é explícito (dd/MM/yyyy HH:mm), então o locale padrão basta
  private readonly datePipe = new DatePipe('en-US');

  /** Arquivada não mostra o SLA: a faixa fica na cor da borda do card. */
  get slaClass(): string {
    return this.serviceOrder.inArchiving ? '' : SLA_CLASS[this.serviceOrder.slaSituation];
  }

  get showScheduled(): boolean {
    return !!this.serviceOrder.scheduledAt && showsScheduledDate(this.serviceOrder.status);
  }

  /** Campos dos detalhes, na ordem do print (6 por linha). */
  get details(): DetailField[] {
    const so = this.serviceOrder;
    return [
      { label: 'portal.equipmentmovements.placeholder.third.party', value: this.thirdParty?.name ?? null },
      { label: 'iclass.generic.label.node', value: this.node?.name ?? null },
      { label: 'portal.generic.label.contract-code', value: this.customer?.contractCode },
      { label: 'portal.generic.label.segmentation', value: this.customerSegmentation?.name ?? null },
      { label: 'iclass.generic.label.opening-date', value: this.formatDate(so.openedAt) },
      { label: 'portal.generic.label.last-status-update', value: this.formatDate(so.lastStatusAt) },
      { label: 'iclass.generic.label.created-by-feminine', value: so.createdBy },
      { label: 'iclass.generic.label.project-number', value: so.projectNumber },
      { label: 'iclass.generic.label.sector', value: this.serviceOrderSector?.name ?? null },
      { label: 'iclass.generic.label.monitoring-date', value: this.formatDate(so.monitoringAt) },
      { label: 'iclass.generic.label.service-radius', value: SERVICE_RADIUS_TAG[so.serviceRadius], translate: true },
      { label: 'portal.generic.label.service-class', value: this.serviceOrderClass?.name ?? null },
      { label: 'portal.generic.label.conclusion-reason', value: this.closingReason?.name ?? null },
      { label: 'portal.generic.label.departure-time', value: this.formatDate(so.departureAt) },
      { label: 'iclass.generic.label.approved-by', value: so.approvedBy },
      ...(this.showBranch ? [{ label: 'iclass.generic.label.branch', value: this.branch?.name ?? null }] : []),
      ...(this.showStockPartition ? [{ label: 'iclass.generic.label.stock-partition', value: this.stockPartition?.name ?? null }] : []),
    ];
  }

  toggle(): void {
    this.expanded = !this.expanded;
    this.expandedChange.emit(this.expanded);
  }

  formatDate(value: string | null | undefined): string | null {
    return value ? this.datePipe.transform(value, 'dd/MM/yyyy HH:mm') : null;
  }
}
