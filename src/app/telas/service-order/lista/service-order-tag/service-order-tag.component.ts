import { Component, Input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

import { ServiceOrderTag } from '../../service-order.model';

/** Etiqueta de uma tag de OS (ex.: "Criada via Portal"), com o ícone de tag. */
@Component({
  selector: 'app-service-order-tag',
  standalone: true,
  imports: [TranslateModule],
  templateUrl: './service-order-tag.component.html',
})
export class ServiceOrderTagComponent {
  @Input({ required: true }) tag!: ServiceOrderTag;
}
