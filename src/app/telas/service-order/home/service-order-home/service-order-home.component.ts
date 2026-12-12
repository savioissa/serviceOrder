import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';

import { serviceOrders } from '../../service-order.mock';
import { ServiceOrder } from '../../service-order.model';
import { ServiceOrderStatusTagComponent } from '../../lista/service-order-status-tag/service-order-status-tag.component';

/**
 * Página da OS: ainda em construção. Lê o :id da rota; se a OS não existe mais,
 * avisa por toast e volta para a lista (padrão "registro removido ao abrir").
 */
@Component({
  selector: 'app-service-order-home',
  standalone: true,
  imports: [RouterLink, TranslateModule, ButtonModule, ServiceOrderStatusTagComponent],
  template: `
    <header class="page-header">
      <div class="flex align-items-center gap-3">
        <h1 class="page-header__title">{{ 'iclass.generic.label.service-order' | translate }} {{ serviceOrder?.code }}</h1>
        @if (serviceOrder) {
          <app-service-order-status-tag [status]="serviceOrder.status" />
        }
      </div>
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
export class ServiceOrderHomeComponent implements OnInit, OnDestroy {
  serviceOrder: ServiceOrder | undefined;
  private subscription?: Subscription;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private messages: MessageService,
    private translate: TranslateService,
  ) {}

  ngOnInit(): void {
    this.subscription = this.route.paramMap.subscribe((params) => {
      this.serviceOrder = serviceOrders.find((so) => so.id === params.get('id'));
      if (!this.serviceOrder) {
        this.messages.add({ severity: 'error', summary: this.translate.instant('portal.error.serviceorder.not.found') });
        this.router.navigate(['/service-order']);
      }
    });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }
}
