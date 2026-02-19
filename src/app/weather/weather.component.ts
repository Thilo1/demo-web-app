import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WeatherService, WeatherResponse } from '../weather.service';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './weather.component.html',
  styleUrl: './weather.component.css',
})
export class WeatherComponent {
  private readonly weatherService = inject(WeatherService);

  latitude = signal(51.0);
  longitude = signal(10.0);
  forecast = signal<{ time: string; temperature: number }[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);
  unit = signal('°C');
  loaded = signal(false);

  fetchWeather(): void {
    this.loading.set(true);
    this.error.set(null);
    this.forecast.set([]);
    this.loaded.set(false);

    this.weatherService.getHourlyForecast(this.latitude(), this.longitude()).subscribe({
      next: (data: WeatherResponse) => {
        const entries = data.hourly.time.map((t, i) => ({
          time: t,
          temperature: data.hourly.temperature_2m[i],
        }));
        this.forecast.set(entries);
        this.unit.set(data.hourly_units.temperature_2m);
        this.loading.set(false);
        this.loaded.set(true);
      },
      error: (err) => {
        this.error.set('Wetterdaten konnten nicht geladen werden.');
        this.loading.set(false);
        console.error(err);
      },
    });
  }
}
