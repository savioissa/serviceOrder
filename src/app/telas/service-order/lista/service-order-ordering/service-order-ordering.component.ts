import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { PrimeTemplate } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { DropdownModule } from 'primeng/dropdown';

import { SORT_DIRECTION_LABEL, SortDirection, SortField, Sorter, sortFields } from '../../service-order-query';

/**
 * Réplica simples do app-icl-generic-ordering para a OS: escolhe campo e direção e
 * acrescenta um ordenador. Só edita: a lista aplica no "Atualizar".
 */
@Component({
  selector: 'app-service-order-ordering',
  standalone: true,
  imports: [FormsModule, TranslateModule, PrimeTemplate, ButtonModule, DropdownModule],
  templateUrl: './service-order-ordering.component.html',
})
export class ServiceOrderOrderingComponent implements OnChanges {
  /** Ordenadores em edição, na ordem de prioridade. */
  @Input() sorters: Sorter[] = [];
  @Output() sortersChange = new EventEmitter<Sorter[]>();

  readonly directions: { value: SortDirection; label: string }[] = [
    { value: 'asc', label: SORT_DIRECTION_LABEL.asc },
    { value: 'desc', label: SORT_DIRECTION_LABEL.desc },
  ];

  field: string | null = null;
  direction: SortDirection = 'asc';

  /**
   * Campos que ainda não têm ordenador. Calculado só quando os ordenadores mudam: o p-dropdown
   * reprocessa a lista a cada array novo, e um getter criaria um array por ciclo.
   */
  availableFields: SortField[] = sortFields();

  ngOnChanges(): void {
    this.availableFields = sortFields().filter((f) => !this.sorters.some((s) => s.field === f.key));
  }

  add(): void {
    if (!this.field) return;
    this.sortersChange.emit([...this.sorters, { field: this.field, direction: this.direction }]);
    this.field = null;
    this.direction = 'asc';
  }
}
