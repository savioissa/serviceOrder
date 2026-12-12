import { DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { PrimeTemplate } from 'primeng/api';
import { AccordionModule } from 'primeng/accordion';
import { ButtonModule } from 'primeng/button';
import { CalendarModule } from 'primeng/calendar';
import { ChipModule } from 'primeng/chip';
import { DropdownModule } from 'primeng/dropdown';
import { InputTextModule } from 'primeng/inputtext';
import { MultiSelectModule } from 'primeng/multiselect';

import {
  FilterGroup,
  FilterOption,
  FilterValues,
  emptyFilterValues,
  filterFields,
  filterGroups,
  isFilled,
  textOperators,
} from '../../service-order-query';

interface FilterChip {
  /** Identifica o chip na lista (campo, ou campo + opção nos de escolha múltipla). */
  key: string;
  field: string;
  /** Só nos de escolha múltipla: a opção que o chip representa. */
  option?: string;
  label: string;
  symbol: string;
  /** Valores exibidos; quando translateValues, são tags de tradução. */
  values: string[];
  translateValues: boolean;
}

/**
 * Painel de filtro da lista de OS e os chips de "Filtros selecionados". Só edita os valores: a lista aplica no "Atualizar".
 */
@Component({
  selector: 'app-service-order-filter',
  standalone: true,
  imports: [
    FormsModule,
    TranslateModule,
    PrimeTemplate,
    AccordionModule,
    ButtonModule,
    ChipModule,
    CalendarModule,
    DropdownModule,
    InputTextModule,
    MultiSelectModule,
  ],
  templateUrl: './service-order-filter.component.html',
  styleUrl: './service-order-filter.component.css',
})
export class ServiceOrderFilterComponent {
  /** Valores em edição. O componente altera o objeto recebido e avisa por valuesChange. */
  @Input() values: FilterValues = emptyFilterValues();
  /** Painel aberto. Fechado, o componente mostra só os chips. */
  @Input() open = true;

  @Output() valuesChange = new EventEmitter<FilterValues>();

  readonly groups: FilterGroup[] = filterGroups();
  readonly operators = textOperators();
  /** Grupos abertos no acordeão: o primeiro começa aberto. */
  activeGroups: number[] = [0];

  private readonly datePipe = new DatePipe('en-US');

  get filterChips(): FilterChip[] {
    const chips: FilterChip[] = [];
    for (const field of filterFields()) {
      const value = this.values[field.key];
      if (!isFilled(field, value)) continue;
      if (field.kind === 'multi') {
        // Um chip por opção escolhida, na ordem das opções do campo
        for (const option of (field.options ?? []).filter((o) => value.options.includes(o.value))) {
          chips.push({
            key: `${field.key}:${option.value}`,
            field: field.key,
            option: option.value,
            label: field.label,
            symbol: ':',
            values: [option.label],
            translateValues: true,
          });
        }
      } else if (field.kind === 'select') {
        const labels = (field.options ?? []).filter((o) => value.options.includes(o.value)).map((o) => o.label);
        chips.push({ key: field.key, field: field.key, label: field.label, symbol: ':', values: labels, translateValues: true });
      } else if (field.kind === 'date') {
        const dates = (value.dates ?? []).filter(Boolean).map((d) => this.datePipe.transform(d, 'dd/MM/yyyy') ?? '');
        chips.push({ key: field.key, field: field.key, label: field.label, symbol: ':', values: [dates.join(' – ')], translateValues: false });
      } else {
        const operator = textOperators().find((o) => o.value === value.operator)!;
        const text =
          value.operator === 'between' ? `${value.text.trim()} – ${value.textTo.trim()}` : value.text.trim();
        chips.push({ key: field.key, field: field.key, label: field.label, symbol: operator.symbol, values: [text], translateValues: false });
      }
    }
    return chips;
  }

  /** Remove o filtro do chip; nos de escolha múltipla, só a opção daquele chip. */
  removeFilter(chip: FilterChip): void {
    if (chip.option !== undefined) {
      const value = this.values[chip.field];
      const options = value.options.filter((o) => o !== chip.option);
      this.update({ ...this.values, [chip.field]: { ...value, options } });
      return;
    }
    const defaults = emptyFilterValues();
    this.update({ ...this.values, [chip.field]: defaults[chip.field] });
  }

  /** "Limpar Filtros": todos os campos voltam ao valor inicial. */
  clearFilters(): void {
    this.update(emptyFilterValues());
  }

  /** Troca os valores (objeto novo) e avisa a lista. */
  private update(values: FilterValues): void {
    this.values = values;
    this.valuesChange.emit(values);
  }

  changed(): void {
    this.valuesChange.emit(this.values);
  }

  selectedLabels(options: FilterOption[] | undefined, selected: string[]): string[] {
    return (options ?? []).filter((o) => selected.includes(o.value)).map((o) => o.label);
  }
}
