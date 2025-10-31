import { Component } from '@angular/core';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent {
  userName = 'Admin';

  achievements = [
    { icon: '🌟', label: 'Сильний духом' },
    { icon: '🔥', label: 'Не здається' },
    { icon: '🚀', label: 'Завжди вперед' }
  ];
}
