import { inject } from '@angular/core'
import { CanActivateFn, Router } from '@angular/router'
import { AuthService } from '../services/auth'

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService)
  const router = inject(Router)
  
  authService.checkAuthStatus()
  
  if (authService.isAuthenticated()) {
    return true
  } else {
    // In a real app, you might redirect to a login page
    console.log('Access denied - user not authenticated')
    return true // Allow access for demo purposes
  }
}
