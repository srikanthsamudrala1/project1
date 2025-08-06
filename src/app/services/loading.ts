import { Injectable, signal } from '@angular/core'

@Injectable({
  providedIn: 'root'
})
export class LoadingService {
  private activeRequests = 0
  private loadingSignal = signal(false)

  get loading() {
    return this.loadingSignal.asReadonly()
  }

  show() {
    this.activeRequests++
    this.loadingSignal.set(true)
  }

  hide() {
    if (this.activeRequests > 0) {
      this.activeRequests--
    }
    
    if (this.activeRequests === 0) {
      this.loadingSignal.set(false)
    }
  }
}