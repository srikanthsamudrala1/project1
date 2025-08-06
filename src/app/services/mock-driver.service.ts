import { Injectable } from '@angular/core'
import { Observable, of, delay, throwError } from 'rxjs'

export interface Driver {
  id: string
  name: string
  email: string
  phone: string
  licenseNumber: string
  vehicleType: string
  status: string
  createdAt: string
  updatedAt: string
}

export interface DriverRegistration {
  name: string
  email: string
  phone: string
  licenseNumber: string
  vehicleType: string
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
}

@Injectable({
  providedIn: 'root'
})
export class MockDriverService {
  private drivers: Driver[] = [
    {
      id: '1',
      name: 'John Doe',
      email: 'john.doe@example.com',
      phone: '1234567890',
      licenseNumber: 'DL12345',
      vehicleType: 'Car',
      status: 'Active',
      createdAt: '2024-01-15T10:30:00Z',
      updatedAt: '2024-01-15T10:30:00Z'
    },
    {
      id: '2',
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
      phone: '0987654321',
      licenseNumber: 'DL67890',
      vehicleType: 'Truck',
      status: 'Active',
      createdAt: '2024-01-16T11:45:00Z',
      updatedAt: '2024-01-16T11:45:00Z'
    },
    {
      id: '3',
      name: 'Mike Johnson',
      email: 'mike.johnson@example.com',
      phone: '5555555555',
      licenseNumber: 'DL11111',
      vehicleType: 'Motorcycle',
      status: 'Inactive',
      createdAt: '2024-01-17T09:15:00Z',
      updatedAt: '2024-01-17T09:15:00Z'
    }
  ]

  getAllDrivers(): Observable<ApiResponse<Driver[]>> {
    console.log('Mock: Getting all drivers')
    return of({
      success: true,
      data: this.drivers,
      message: 'Drivers retrieved successfully'
    }).pipe(delay(500)) // Simulate network delay
  }

  getDriverById(id: string): Observable<ApiResponse<Driver>> {
    console.log('Mock: Getting driver by ID:', id)
    const driver = this.drivers.find(d => d.id === id)
    
    if (driver) {
      return of({
        success: true,
        data: driver,
        message: 'Driver found'
      }).pipe(delay(300))
    } else {
      return throwError(() => ({
        success: false,
        message: 'Driver not found'
      }))
    }
  }

  registerDriver(driver: DriverRegistration): Observable<ApiResponse<Driver>> {
    console.log('Mock: Registering driver:', driver)
    
    // Simulate validation
    if (!driver.name || !driver.email || !driver.phone || !driver.licenseNumber) {
      return throwError(() => ({
        success: false,
        message: 'All fields are required'
      }))
    }

    // Create new driver
    const newDriver: Driver = {
      id: (this.drivers.length + 1).toString(),
      ...driver,
      status: 'Active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    this.drivers.push(newDriver)

    return of({
      success: true,
      data: newDriver,
      message: 'Driver registered successfully'
    }).pipe(delay(800)) // Simulate network delay
  }
}
