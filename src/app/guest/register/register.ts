import { Component } from "@angular/core";
import { User } from '../../models/user';
import { FormsModule } from "@angular/forms";
import { UserService } from '../../services/user.service';
import { HttpClientModule } from "@angular/common/http";

@Component({
  selector: 'app-register',
  imports: [FormsModule, HttpClientModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterComponent {
  user: User = new User()
  constructor(private us: UserService) {

  }
  submitdata() {
    this.user.role = "user"
    this.us.register(this.user).subscribe((data: any) => {
      alert(data.message)
    })
  }
  onRegister() {
    this.submitdata();
  }
}