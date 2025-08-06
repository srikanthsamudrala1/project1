import { Injectable, signal, PLATFORM_ID, inject } from '@angular/core'
import { isPlatformBrowser } from '@angular/common'

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private platformId = inject(PLATFORM_ID)
  private isAuthenticatedSignal = signal(true) // Set to true for demo purposes
  
  get isAuthenticated() {
    return this.isAuthenticatedSignal.asReadonly()
  }

  login(email: string, password: string): boolean {
    // Simple demo authentication - always returns true
    // In a real app, this would make an HTTP request to your auth API
    if (email && password) {
      this.isAuthenticatedSignal.set(true)
      if (isPlatformBrowser(this.platformId)) {
        localStorage.setItem('auth_token', 'demo_token')
      }
      return true
    }
    return false
  }

  logout() {
    this.isAuthenticatedSignal.set(false)
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('auth_token')
    }
  }

  checkAuthStatus() {
    if (isPlatformBrowser(this.platformId)) {
      const token = localStorage.getItem('auth_token')
      this.isAuthenticatedSignal.set(!!token)
    } else {
      // On server, assume authenticated for demo
      this.isAuthenticatedSignal.set(true)
    }
  }
}