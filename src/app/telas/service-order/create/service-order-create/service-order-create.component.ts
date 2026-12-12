import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';

/** Cadastro de OS: ainda em construção. */
@Component({
  selector: 'app-service-order-create',
  standalone: true,
  imports: [RouterLink, TranslateModule, ButtonModule],
  template: `
    <header class="page-header">
      <h1 class="page-header__title">{{ 'portal.generic.label.create-serviceorder' | translate }}</h1>
      <div class="page-header__actions">
        <p-button
          icon="pi pi-arrow-left"
          severity="secondary"
          [outlined]="true"
          [label]="'portal.generic.label.service-orders' | translate"
          routerLink="/service-order"
        />
      </div>
    </header>
    <div class="px-4 py-3">
      <div class="empty-state-div flex flex-column align-items-center gap-2">
        <i class="pi pi-wrench text-4xl text-400"></i>
        <span class="empty-state-title">{{ 'iclass.generic.label.under-construction' | translate }}</span>
      </div>
    </div>
  `,
})
export class ServiceOrderCreateComponent {}
