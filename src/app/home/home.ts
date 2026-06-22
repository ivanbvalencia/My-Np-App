import { Component, signal } from '@angular/core';
import { Greeting } from '../components/greeting/greeting';
import { Counter } from '../components/counter/counter';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Greeting, Counter],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  homeMessage = signal('Welcome to the Home Component!');

  keyUpHandler(tae: KeyboardEvent) {
    console.log('Key up event detected! Key: ', tae.key);
  }

}
