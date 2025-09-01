import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  standalone: true,
  selector: 'app-default-login-layout',
  imports: [CommonModule, MatCardModule, MatButtonModule],
  templateUrl: './default-login-layout.component.html',
  styleUrls: ['./default-login-layout.component.scss']
})
export class DefaultLoginLayoutComponent {
  @Input() title = 'Login into your account';
  @Input() primaryBtnText = 'Login Now';
  @Input() secondaryBtnText = 'Signup Now';
  @Input() disablePrimaryBtn = false;

  @Output() submit = new EventEmitter<void>();
  @Output() navigate = new EventEmitter<void>();
}
