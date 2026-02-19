import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface WeatherResponse {
  latitude: number;
  longitude: number;
  elevation: number;
  timezone: string;
  timezone_abbreviation: string;
  hourly_units: {
    time: string;
    temperature_2m: string;
  };
  hourly: {
    time: string[];
    temperature_2m: number[];
  };
}

@Injectable({ providedIn: 'root' })
export class WeatherService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl =
    'https://api.open-meteo.com/v1/forecast?latitude=51.0&longitude=10.0&hourly=temperature_2m';

  getHourlyForecast(): Observable<WeatherResponse> {
    return this.http.get<WeatherResponse>(this.apiUrl);
  }
}
