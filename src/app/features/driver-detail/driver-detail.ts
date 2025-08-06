import { Component, OnInit, signal } from '@angular/core'
import { CommonModule } from '@angular/common'
import { ActivatedRoute, RouterModule } from '@angular/router'
import { MockDriverService, Driver } from '../../services/mock-driver.service'

@Component({
  selector: 'app-driver-detail',
  imports: [CommonModule, RouterModule],
  templateUrl: './driver-detail.html',
  styleUrl: './driver-detail.scss'
})
export class DriverDetail implements OnInit {
  driver = signal<Driver | null>(null)
  loading = signal(false)
  error = signal<string | null>(null)

  constructor(
    private route: ActivatedRoute,
    private driverService: MockDriverService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')
    if (id) {
      this.loadDriver(id)
    }
  }

  loadDriver(id: string) {
    this.loading.set(true)
    this.error.set(null)
    
    this.driverService.getDriverById(id).subscribe({
      next: (response) => {
        if (response.success) {
          this.driver.set(response.data)
        } else {
          this.error.set(response.message || 'Driver not found')
        }
        this.loading.set(false)
      },
      error: (err) => {
        this.error.set('Failed to load driver details')
        this.loading.set(false)
        console.error('Error loading driver:', err)
      }
    })
  }
}
