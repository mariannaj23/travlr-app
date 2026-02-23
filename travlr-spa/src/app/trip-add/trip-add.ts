import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClientModule, HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-trip-add',
  standalone: true,
  imports: [FormsModule, HttpClientModule],
  templateUrl: './trip-add.html'
})
export class TripAdd {

  trip = {
    code: '',
    name: '',
    length: '',
    start: '',
    resort: '',
    perPerson: '',
    image: '',
    description: ''
  };

  constructor(private http: HttpClient) {}

  submitTrip() {
    console.log('Trip submitted');
  }
}