import { Component } from '@angular/core'
import { RouterOutlet } from '@angular/router'
import { Navigation } from './shared/navigation/navigation'
import { LoadingSpinner } from './shared/loading-spinner/loading-spinner'
import { Toast } from './shared/toast/toast'

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navigation, LoadingSpinner, Toast],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  title = 'Driver Management App'
}
