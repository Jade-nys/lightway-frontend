
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../services/auth';

@Component({
  imports: [FormsModule],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  email: string = '';
  password: string = '';
  
  constructor(private auth: Auth) {}

  
  onSubmit(): void {
    this.auth.login(this.email, this.password).subscribe({
      next: (response) => {
        console.log('Connexion réussie', response);
      },
      error: (error) => {
        console.error('Erreur de connexion', error);
      }
    });
  }

}
