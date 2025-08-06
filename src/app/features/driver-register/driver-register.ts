import { Component, signal } from '@angular/core'
import { CommonModule } from '@angular/common'
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms'
import { Router, RouterModule } from '@angular/router'
import { MockDriverService, DriverRegistration } from '../../services/mock-driver.service'
import { ToastService } from '../../services/toast.service'

@Component({
  selector: 'app-driver-register',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './driver-register.html',
  styleUrl: './driver-register.scss'
})
export class DriverRegister {
  registrationForm: FormGroup
  loading = signal(false)
  error = signal<string | null>(null)
  success = signal(false)

  vehicleTypes = [
    'Car',
    'Motorcycle',
    'Truck',
    'Van',
    'Bus',
    'Bicycle'
  ]

  constructor(
    private fb: FormBuilder,
    private driverService: MockDriverService,
    private router: Router,
    private toastService: ToastService
  ) {
    this.registrationForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^\+?[\d\s\-\(\)]+$/)]],
      licenseNumber: ['', [Validators.required, Validators.minLength(5)]],
      vehicleType: ['', [Validators.required]]
    })
  }

  get formControls() {
    return this.registrationForm.controls
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.registrationForm.get(fieldName)
    return !!(field && field.invalid && (field.dirty || field.touched))
  }

  getFieldError(fieldName: string): string {
    const field = this.registrationForm.get(fieldName)
    if (!field || !field.errors) return ''

    if (field.errors['required']) return `${fieldName} is required`
    if (field.errors['email']) return 'Please enter a valid email address'
    if (field.errors['minlength']) return `${fieldName} must be at least ${field.errors['minlength'].requiredLength} characters`
    if (field.errors['pattern']) return 'Please enter a valid phone number'

    return 'Invalid input'
  }

  onSubmit() {
    console.log('Form submitted!')
    console.log('Form valid:', this.registrationForm.valid)
    console.log('Form value:', this.registrationForm.value)
    
    if (this.registrationForm.invalid) {
      this.registrationForm.markAllAsTouched()
      this.toastService.warning('Please fill in all required fields correctly')
      return
    }

    this.loading.set(true)
    this.error.set(null)

    const driverData: DriverRegistration = this.registrationForm.value
    console.log('Calling driver service with:', driverData)

    this.driverService.registerDriver(driverData).subscribe({
      next: (response) => {
        if (response.success) {
          this.success.set(true)
          this.toastService.success('Driver registered successfully!')
          setTimeout(() => {
            this.router.navigate(['/drivers'])
          }, 2000)
        } else {
          this.error.set(response.message || 'Registration failed')
          this.toastService.error(response.message || 'Registration failed')
        }
        this.loading.set(false)
      },
      error: (err) => {
        const errorMessage = 'Registration failed. Please try again.'
        this.error.set(errorMessage)
        this.toastService.error(errorMessage)
        this.loading.set(false)
        console.error('Registration error:', err)
      }
    })
  }

  resetForm() {
    this.registrationForm.reset()
    this.error.set(null)
    this.success.set(false)
    this.toastService.info('Form has been reset')
  }
}
