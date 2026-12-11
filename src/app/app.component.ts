import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavigatorComponent } from '../components/navigator/navigator.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavigatorComponent],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'BeautyCV';
}
