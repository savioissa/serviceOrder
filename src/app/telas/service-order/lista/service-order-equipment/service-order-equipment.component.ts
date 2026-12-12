import { NgClass } from '@angular/common';
import { Component, Input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

import { Equipment, EquipmentType } from '../../service-order.model';
import { OPERATION_STATUS_CLASS, OPERATION_STATUS_TAG } from '../../service-order-status';

/** Bloco "Ativo" dos detalhes do card: status de operação e dados do ativo da OS. */
@Component({
  selector: 'app-service-order-equipment',
  standalone: true,
  imports: [NgClass, TranslateModule],
  templateUrl: './service-order-equipment.component.html',
})
export class ServiceOrderEquipmentComponent {
  @Input({ required: true }) equipment!: Equipment;
  /** Tipo do ativo (cadastro). */
  @Input() equipmentType: EquipmentType | null = null;

  get operationStatusTag(): string {
    return OPERATION_STATUS_TAG[this.equipment.operationStatus];
  }

  get operationStatusClass(): string {
    return OPERATION_STATUS_CLASS[this.equipment.operationStatus];
  }
}
