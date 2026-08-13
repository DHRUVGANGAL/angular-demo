import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';

import { routes } from './app.routes';
import { API_BASE_URL } from './core/tokens/api-url.token';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { errorInterceptor } from './core/interceptors/error.interceptor';
import { statsReducer } from './core/store/stats/stats.reducer';
import { StatsEffects } from './core/store/stats/stats.effects';
import { customerReducer } from './core/store/customer/customer.reducer';
import { CustomerEffects } from './core/store/customer/customer.effects';
import { productReducer } from './core/store/product/product.reducer';
import { ProductEffects } from './core/store/product/product.effects';
import { orderReducer } from './core/store/order/order.reducer';
import { OrderEffects } from './core/store/order/order.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),

    provideHttpClient(
      withFetch(),
      withInterceptors([authInterceptor, errorInterceptor])
    ),

    provideStore({
      stats: statsReducer,
      customer: customerReducer,
      product: productReducer,
      order: orderReducer
    }),
    provideEffects([StatsEffects, CustomerEffects, ProductEffects, OrderEffects]),

    { provide: API_BASE_URL, useValue: 'http://localhost:8001/api/v1' }
  ]
};
