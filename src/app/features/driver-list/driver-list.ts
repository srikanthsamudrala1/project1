import { Component, OnInit, signal } from '@angular/core'
import { CommonModule } from '@angular/common'
import { RouterModule } from '@angular/router'
import { MockDriverService, Driver } from '../../services/mock-driver.service'
import { FormsModule } from '@angular/forms'

@Component({
  selector: 'app-driver-list',
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './driver-list.html',
  styleUrl: './driver-list.scss'
})
export class DriverList implements OnInit {
  drivers = signal<Driver[]>([])
  filteredDrivers = signal<Driver[]>([])
  loading = signal(false)
  error = signal<string | null>(null)
  searchTerm = signal('')
  currentPage = signal(1)
  itemsPerPage = 10

  constructor(private driverService: MockDriverService) {}

  ngOnInit() {
    this.loadDrivers()
  }

  loadDrivers() {
    this.loading.set(true)
    this.error.set(null)
    
    this.driverService.getAllDrivers().subscribe({
      next: (response) => {
        if (response.success) {
          this.drivers.set(response.data)
          this.filteredDrivers.set(response.data)
        } else {
          this.error.set(response.message || 'Failed to load drivers')
        }
        this.loading.set(false)
      },
      error: (err) => {
        this.error.set('Failed to load drivers')
        this.loading.set(false)
        console.error('Error loading drivers:', err)
      }
    })
  }

  searchDrivers() {
    const term = this.searchTerm().toLowerCase()
    if (!term) {
      this.filteredDrivers.set(this.drivers())
      return
    }

    const filtered = this.drivers().filter(driver =>
      driver.name.toLowerCase().includes(term) ||
      driver.id.toLowerCase().includes(term) ||
      driver.email.toLowerCase().includes(term)
    )
    this.filteredDrivers.set(filtered)
    this.currentPage.set(1)
  }

  get paginatedDrivers() {
    const start = (this.currentPage() - 1) * this.itemsPerPage
    const end = start + this.itemsPerPage
    return this.filteredDrivers().slice(start, end)
  }

  get totalPages() {
    return Math.ceil(this.filteredDrivers().length / this.itemsPerPage)
  }

  nextPage() {
    if (this.currentPage() < this.totalPages) {
      this.currentPage.set(this.currentPage() + 1)
    }
  }

  previousPage() {
    if (this.currentPage() > 1) {
      this.currentPage.set(this.currentPage() - 1)
    }
  }

  goToPage(page: number) {
    this.currentPage.set(page)
  }
}
