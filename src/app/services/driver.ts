import { Injectable } from '@angular/core'
import { HttpClient, HttpHeaders } from '@angular/common/http'
import { Observable } from 'rxjs'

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
export class DriverService {
  private readonly baseUrl = '/api/v1'
  private readonly httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    })
  }

  constructor(private http: HttpClient) {}

  getAllDrivers(): Observable<ApiResponse<Driver[]>> {
    const url = `${this.baseUrl}/driver/all`
    console.log('Making API call to:', url)
    return this.http.get<ApiResponse<Driver[]>>(url, this.httpOptions)
  }

  getDriverById(id: string): Observable<ApiResponse<Driver>> {
    const url = `${this.baseUrl}/driver/${id}`
    console.log('Making API call to:', url)
    return this.http.get<ApiResponse<Driver>>(url, this.httpOptions)
  }

  registerDriver(driver: DriverRegistration): Observable<ApiResponse<Driver>> {
    const url = `${this.baseUrl}/driver/register`
    console.log('Making API call to:', url)
    console.log('Driver data:', driver)
    return this.http.post<ApiResponse<Driver>>(url, driver, this.httpOptions)
  }
}
