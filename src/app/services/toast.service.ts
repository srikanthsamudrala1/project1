import { Injectable, signal } from '@angular/core'

export interface Toast {
  id: string
  message: string
  type: 'success' | 'error' | 'info' | 'warning'
  duration?: number
}

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  private toasts = signal<Toast[]>([])

  get toastList() {
    return this.toasts.asReadonly()
  }

  show(message: string, type: Toast['type'] = 'info', duration = 3000) {
    const id = this.generateId()
    const toast: Toast = { id, message, type, duration }
    
    this.toasts.update(toasts => [...toasts, toast])
    
    if (duration > 0) {
      setTimeout(() => {
        this.remove(id)
      }, duration)
    }
  }

  success(message: string, duration = 3000) {
    this.show(message, 'success', duration)
  }

  error(message: string, duration = 5000) {
    this.show(message, 'error', duration)
  }

  warning(message: string, duration = 4000) {
    this.show(message, 'warning', duration)
  }

  info(message: string, duration = 3000) {
    this.show(message, 'info', duration)
  }

  remove(id: string) {
    this.toasts.update(toasts => toasts.filter(toast => toast.id !== id))
  }

  clear() {
    this.toasts.set([])
  }

  private generateId(): string {
    return Math.random().toString(36).substr(2, 9)
  }
}
