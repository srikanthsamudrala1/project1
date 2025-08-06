import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core'
import { provideRouter } from '@angular/router'
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http'

import { routes } from './app.routes'
import { errorInterceptor } from './interceptors/error-interceptor'
import { loadingInterceptor } from './interceptors/loading-interceptor'
import { DriverService } from './services/driver'
import { MockDriverService } from './services/mock-driver.service'
import { environment } from '../environments/environment'

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideHttpClient(
      withFetch(),
      withInterceptors([errorInterceptor, loadingInterceptor])
    ),
    environment.useMockApi ? MockDriverService : DriverService
  ]
}
