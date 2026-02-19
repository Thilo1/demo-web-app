import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherService, WeatherResponse } from '../weather.service';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './weather.component.html',
  styleUrl: './weather.component.css',
})
export class WeatherComponent implements OnInit {
  private readonly weatherService = inject(WeatherService);

  forecast = signal<{ time: string; temperature: number }[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);
  unit = signal('°C');

  ngOnInit(): void {
    this.weatherService.getHourlyForecast().subscribe({
      next: (data: WeatherResponse) => {
        const entries = data.hourly.time.map((t, i) => ({
          time: t,
          temperature: data.hourly.temperature_2m[i],
        }));
        this.forecast.set(entries);
        this.unit.set(data.hourly_units.temperature_2m);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Wetterdaten konnten nicht geladen werden.');
        this.loading.set(false);
        console.error(err);
      },
    });
  }
}
