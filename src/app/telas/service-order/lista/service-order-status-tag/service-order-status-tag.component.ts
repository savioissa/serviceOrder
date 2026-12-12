import { Component, Input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

import { ServiceOrderStatus } from '../../service-order.model';
import { STATUS_COLOR, STATUS_TAG } from '../../service-order-status';

/** Etiqueta colorida do status da OS. */
@Component({
  selector: 'app-service-order-status-tag',
  standalone: true,
  imports: [TranslateModule],
  templateUrl: './service-order-status-tag.component.html',
  styleUrl: './service-order-status-tag.component.css',
})
export class ServiceOrderStatusTagComponent {
  @Input({ required: true }) status: ServiceOrderStatus = 'open';

  get tag(): string {
    return STATUS_TAG[this.status];
  }

  get colorClass(): string {
    return 'service-order-status-' + STATUS_COLOR[this.status];
  }
}
