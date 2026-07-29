import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section id="contact" class="section contact-section">
      <div class="container">
        <div class="section-header">
          <span class="section-subtitle">Get In Touch</span>
          <h2 class="section-title">Contact Me</h2>
          <p class="section-description">Feel free to reach out for collaborations or just a friendly hello</p>
        </div>

        <div class="contact-grid">
          <div class="contact-info">
            <h3 class="info-title">Let's talk about everything!</h3>
            <p class="info-text">
              I'm always open to discussing new projects, creative ideas, or opportunities
              to be part of your vision. Don't hesitate to reach out!
            </p>

            <div class="contact-cards">
              <a href="https://mail.google.com/mail/?view=cm&to=bhavyasree3487@gmail.com" target="_blank" rel="noopener" class="contact-card">
                <div class="card-icon email-icon">
                  <i class="fas fa-envelope"></i>
                </div>
                <div class="card-details">
                  <span class="card-label">Email</span>
                  <span class="card-value">bhavyasree3487&#64;gmail.com</span>
                </div>
                <i class="fas fa-arrow-right card-arrow"></i>
              </a>

              <a href="tel:+918688414247" class="contact-card">
                <div class="card-icon phone-icon">
                  <i class="fas fa-phone"></i>
                </div>
                <div class="card-details">
                  <span class="card-label">Phone</span>
                  <span class="card-value">+91 8688414247</span>
                </div>
                <i class="fas fa-arrow-right card-arrow"></i>
              </a>

              <a href="https://linkedin.com/in/bhavyasreec" target="_blank" rel="noopener" class="contact-card">
                <div class="card-icon linkedin-icon">
                  <i class="fab fa-linkedin-in"></i>
                </div>
                <div class="card-details">
                  <span class="card-label">LinkedIn</span>
                  <span class="card-value">linkedin.com/in/bhavyasreec</span>
                </div>
                <i class="fas fa-arrow-right card-arrow"></i>
              </a>

              <div class="contact-card">
                <div class="card-icon location-icon">
                  <i class="fas fa-map-marker-alt"></i>
                </div>
                <div class="card-details">
                  <span class="card-label">Location</span>
                  <span class="card-value">Bangalore, India</span>
                </div>
              </div>
            </div>
          </div>

          <div class="contact-form-wrapper">
            <form class="contact-form" (ngSubmit)="onSubmit()">
              <div class="form-group">
                <label for="name">Your Name</label>
                <div class="input-wrapper">
                  <i class="fas fa-user"></i>
                  <input type="text" id="name" name="name" placeholder="John Doe"
                         [(ngModel)]="formData.name" required>
                </div>
              </div>
              <div class="form-group">
                <label for="email">Your Email</label>
                <div class="input-wrapper">
                  <i class="fas fa-envelope"></i>
                  <input type="email" id="email" name="email" placeholder="john@example.com"
                         [(ngModel)]="formData.email" required>
                </div>
              </div>
              <div class="form-group">
                <label for="subject">Subject</label>
                <div class="input-wrapper">
                  <i class="fas fa-tag"></i>
                  <input type="text" id="subject" name="subject" placeholder="Project Discussion"
                         [(ngModel)]="formData.subject" required>
                </div>
              </div>
              <div class="form-group">
                <label for="message">Message</label>
                <div class="input-wrapper textarea-wrapper">
                  <i class="fas fa-comment-dots"></i>
                  <textarea id="message" name="message" rows="5"
                            placeholder="Tell me about your project..."
                            [(ngModel)]="formData.message" required></textarea>
                </div>
              </div>
              <div class="form-buttons">
                <button type="submit" class="btn btn-primary submit-btn">
                  <i class="fas fa-paper-plane"></i> Send via Email
                </button>
                <button type="button" class="btn btn-whatsapp submit-btn" (click)="sendWhatsApp()">
                  <i class="fab fa-whatsapp"></i> Send via WhatsApp
                </button>
              </div>
              <div class="form-status" *ngIf="statusMessage" [class.success]="isSuccess" [class.error]="!isSuccess">
                <i [class]="isSuccess ? 'fas fa-check-circle' : 'fas fa-exclamation-circle'"></i>
                {{ statusMessage }}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .contact-section {
      position: relative;

      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 1px;
        background: linear-gradient(90deg, transparent, var(--accent), transparent);
      }
    }

    .contact-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 50px;
      align-items: start;
    }

    .contact-info {
      .info-title {
        font-size: 26px;
        font-weight: 700;
        color: var(--text-primary);
        margin-bottom: 16px;
      }

      .info-text {
        font-size: 15px;
        color: var(--text-secondary);
        line-height: 1.8;
        margin-bottom: 30px;
      }
    }

    .contact-cards {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .contact-card {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 18px 20px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 12px;
      text-decoration: none;
      transition: var(--transition);
      cursor: pointer;

      &:hover {
        border-color: var(--primary);
        transform: translateX(8px);
        box-shadow: 0 5px 20px rgba(108, 99, 255, 0.1);

        .card-arrow {
          opacity: 1;
          transform: translateX(0);
          color: var(--primary-light);
        }
      }

      .card-icon {
        width: 44px;
        height: 44px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 18px;
        flex-shrink: 0;

        &.email-icon {
          background: rgba(108, 99, 255, 0.15);
          color: var(--primary-light);
        }

        &.phone-icon {
          background: rgba(0, 212, 170, 0.15);
          color: var(--accent);
        }

        &.linkedin-icon {
          background: rgba(0, 119, 181, 0.15);
          color: #0077b5;
        }

        &.location-icon {
          background: rgba(233, 30, 99, 0.15);
          color: #e91e63;
        }
      }

      .card-details {
        flex: 1;

        .card-label {
          display: block;
          font-size: 12px;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 2px;
        }

        .card-value {
          display: block;
          font-size: 14px;
          color: var(--text-primary);
          font-weight: 500;
        }
      }

      .card-arrow {
        opacity: 0;
        transform: translateX(-10px);
        transition: var(--transition);
        color: var(--text-muted);
      }
    }

    .contact-form-wrapper {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--border-radius);
      padding: 36px;
    }

    .contact-form {
      .form-group {
        margin-bottom: 20px;

        label {
          display: block;
          font-size: 13px;
          font-weight: 600;
          color: var(--text-secondary);
          margin-bottom: 8px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
      }

      .input-wrapper {
        position: relative;
        display: flex;
        align-items: center;

        i {
          position: absolute;
          left: 16px;
          color: var(--text-muted);
          font-size: 14px;
          z-index: 1;
        }

        input, textarea {
          width: 100%;
          padding: 14px 14px 14px 44px;
          background: var(--bg-primary);
          border: 1px solid var(--border);
          border-radius: 10px;
          color: var(--text-primary);
          font-size: 14px;
          font-family: 'Inter', sans-serif;
          transition: var(--transition);
          outline: none;

          &::placeholder {
            color: var(--text-muted);
          }

          &:focus {
            border-color: var(--primary);
            box-shadow: 0 0 0 3px rgba(108, 99, 255, 0.1);
          }
        }

        &.textarea-wrapper {
          align-items: flex-start;

          i {
            top: 16px;
          }
        }

        textarea {
          resize: vertical;
          min-height: 120px;
        }
      }

      .submit-btn {
        width: 100%;
        justify-content: center;
        padding: 16px;
        font-size: 16px;
      }

      .form-buttons {
        display: flex;
        gap: 12px;

        .submit-btn {
          flex: 1;
        }
      }

      .btn-whatsapp {
        background: linear-gradient(135deg, #25d366, #128c7e);
        color: white;
        border: none;
        box-shadow: 0 4px 20px rgba(37, 211, 102, 0.2);

        &:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 30px rgba(37, 211, 102, 0.3);
        }
      }

      .form-status {
        margin-top: 16px;
        padding: 12px 16px;
        border-radius: 10px;
        font-size: 14px;
        display: flex;
        align-items: center;
        gap: 8px;

        &.success {
          background: rgba(37, 211, 102, 0.1);
          color: #25d366;
          border: 1px solid rgba(37, 211, 102, 0.3);
        }

        &.error {
          background: rgba(255, 107, 107, 0.1);
          color: #ff6b6b;
          border: 1px solid rgba(255, 107, 107, 0.3);
        }
      }
    }

    @media (max-width: 768px) {
      .contact-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ContactComponent {
  formData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  statusMessage = '';
  isSuccess = false;
  isSending = false;

  onSubmit(): void {
    if (!this.formData.name || !this.formData.email || !this.formData.message) {
      this.statusMessage = 'Please fill in all required fields.';
      this.isSuccess = false;
      return;
    }

    this.isSending = true;
    this.statusMessage = '';

    // EmailJS integration
    const serviceId = 'service_bhavya';    // Replace with your EmailJS Service ID
    const templateId = 'template_contact'; // Replace with your EmailJS Template ID
    const publicKey = 'YOUR_PUBLIC_KEY';   // Replace with your EmailJS Public Key

    const templateParams = {
      from_name: this.formData.name,
      from_email: this.formData.email,
      subject: this.formData.subject,
      message: this.formData.message
    };

    // Using EmailJS REST API directly (no SDK needed)
    fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: serviceId,
        template_id: templateId,
        user_id: publicKey,
        template_params: templateParams
      })
    })
    .then((response) => {
      if (response.ok) {
        this.statusMessage = 'Message sent successfully! I\'ll get back to you soon.';
        this.isSuccess = true;
        this.formData = { name: '', email: '', subject: '', message: '' };
      } else {
        this.statusMessage = 'Failed to send. Try WhatsApp or email me directly.';
        this.isSuccess = false;
      }
      this.isSending = false;
    })
    .catch(() => {
      this.statusMessage = 'Failed to send. Try WhatsApp or email me directly.';
      this.isSuccess = false;
      this.isSending = false;
    });
  }

  sendWhatsApp(): void {
    const message = `Hi Bhavya! I'm ${this.formData.name || 'someone interested'}.\n\n` +
      (this.formData.subject ? `Subject: ${this.formData.subject}\n\n` : '') +
      (this.formData.message || 'I would like to connect with you!');

    const whatsappUrl = `https://wa.me/918688414247?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  }
}
