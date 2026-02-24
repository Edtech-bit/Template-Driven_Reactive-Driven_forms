import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-template-demo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './template-demo.html',
  styleUrls: ['./template-demo.css']
})
export class TemplateDemo {

  username = '';
  email = '';
  password = '';
  role = '';
  gender = '';
  status = '';
  comments = '';

  // Store submitted data
  submittedData: any = null;

  onSubmit(form: any) {
    if (form.valid) {
      this.submittedData = {
        username: this.username,
        email: this.email,
        password: this.password,
        role: this.role,
        gender: this.gender,
        status: this.status,
        comments: this.comments
      };

      // Reset form
      this.username = this.email = this.password = this.role = this.gender = this.status = this.comments = '';
      form.resetForm();
    }
  }
}
