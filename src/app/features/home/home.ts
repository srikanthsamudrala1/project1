import { Component } from '@angular/core'
import { CommonModule } from '@angular/common'
import { RouterModule } from '@angular/router'

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  stats = {
    totalDrivers: 150,
    activeDrivers: 120,
    pendingDrivers: 15,
    inactiveDrivers: 15
  }

  refreshStats() {
    // In a real application, this would call the driver service to refresh stats
    console.log('Refreshing stats...')
    // Simulate data refresh
    this.stats = {
      totalDrivers: Math.floor(Math.random() * 200) + 100,
      activeDrivers: Math.floor(Math.random() * 150) + 80,
      pendingDrivers: Math.floor(Math.random() * 30) + 5,
      inactiveDrivers: Math.floor(Math.random() * 25) + 10
    }
  }
}
