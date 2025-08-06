import { Component } from '@angular/core'
import { CommonModule } from '@angular/common'
import { ToastService } from '../../services/toast.service'

@Component({
  selector: 'app-toast',
  imports: [CommonModule],
  templateUrl: './toast.html',
  styleUrl: './toast.scss'
})
export class Toast {
  constructor(protected toastService: ToastService) {}

  removeToast(id: string) {
    this.toastService.remove(id)
  }
}
