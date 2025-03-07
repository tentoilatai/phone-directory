import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

interface Contact {
  name: string;
  phone: string;
}

interface CityContacts {
  name: string;
  contacts: Contact[];
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <header class="header">
        <img src="https://cdn-icons-png.flaticon.com/512/3059/3059590.png" alt="Phone Directory Logo" class="logo">
        <h1 class="title">Danh Bạ Điện Thoại Cố Vấn Kỹ Thuật</h1>
      </header>

      <div class="cities-container">
        <div class="city-section" *ngFor="let city of cities">
          <h2 class="city-title">{{ city.name }}</h2>
          <div class="contact-grid">
            <a [href]="'tel:' + contact.phone" 
               class="contact-card"
               *ngFor="let contact of city.contacts">
              <div class="phone-icon">📞</div>
              <div class="contact-info">
                <div class="contact-name">{{ contact.name }}</div>
                <div class="contact-number">{{ contact.phone }}</div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class App {
  cities: CityContacts[] = [
    {
      name: 'Hà Nội',
      contacts: [
        { name: 'Nguyễn Văn A', phone: '0123456789' },
        { name: 'Trần Thị B', phone: '0987654321' },
        { name: 'Lê Văn C', phone: '0369852147' },
      ]
    },
    {
      name: 'Hồ Chí Minh',
      contacts: [
        { name: 'Phạm Thị D', phone: '0741852963' },
        { name: 'Hoàng Văn E', phone: '0951753684' },
        { name: 'Đỗ Thị F', phone: '0357159486' },
      ]
    }
  ];
}

bootstrapApplication(App);