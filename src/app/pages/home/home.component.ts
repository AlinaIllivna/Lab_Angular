import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  quotes: string[] = [
    'Сьогодні — найкращий день для старту 💫',
    'Твої зусилля створюють твоє завтра 🌱',
    'Навіть один крок — це вже прогрес 🚶‍♂️',
    'Сильний не той, хто не падає, а той, хто піднімається 💪',
    'Маленькі дії щодня — великі зміни з часом 🧱'
  ];

  quoteOfTheDay = '';

  ngOnInit(): void {
    this.quoteOfTheDay = this.getRandomQuote();
  }

  getRandomQuote(): string {
    const index = Math.floor(Math.random() * this.quotes.length);
    return this.quotes[index];
  }
}
