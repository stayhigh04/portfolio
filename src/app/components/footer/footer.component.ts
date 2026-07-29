import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-brand">
            <a class="footer-logo" href="#home">
            </a>
            <p class="footer-tagline">Building the future, one line of code at a time.</p>
          </div>

          <div class="footer-links">
            <h4>Quick Links</h4>
            <nav>
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#skills">Skills</a>
              <a href="#experience">Experience</a>
              <a href="#projects">Projects</a>
              <a href="#contact">Contact</a>
            </nav>
          </div>

          <div class="footer-social">
            <h4>Connect</h4>
            <div class="social-links">
              <a href="https://linkedin.com/in/bhavyasreec" target="_blank" rel="noopener" aria-label="LinkedIn">
                <i class="fab fa-linkedin-in"></i>
              </a>
              <a href="mailto:bhavyasree3487@gmail.com" aria-label="Email">
                <i class="fas fa-envelope"></i>
              </a>
              <a href="tel:+918688414247" aria-label="Phone">
                <i class="fas fa-phone"></i>
              </a>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <p>&copy; {{ currentYear }} C Bhavya Sree. All rights reserved.</p>
          <p class="made-with">Made with <i class="fas fa-heart"></i> using Angular</p>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: var(--bg-secondary);
      border-top: 1px solid var(--border);
      padding: 60px 0 30px;
    }

    .footer-content {
      display: grid;
      grid-template-columns: 1.5fr 1fr 1fr;
      gap: 40px;
      margin-bottom: 40px;
      padding-bottom: 40px;
      border-bottom: 1px solid var(--border);
    }

    .footer-brand {
      .footer-logo {
        text-decoration: none;

        span {
          font-size: 28px;
          font-weight: 800;
          font-family: 'Fira Code', monospace;
          background: var(--gradient-1);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      }

      .footer-tagline {
        font-size: 14px;
        color: var(--text-secondary);
        margin-top: 12px;
        max-width: 300px;
      }
    }

    .footer-links {
      h4 {
        font-size: 16px;
        font-weight: 600;
        color: var(--text-primary);
        margin-bottom: 16px;
      }

      nav {
        display: flex;
        flex-direction: column;
        gap: 10px;

        a {
          text-decoration: none;
          color: var(--text-secondary);
          font-size: 14px;
          transition: var(--transition);

          &:hover {
            color: var(--primary-light);
            transform: translateX(5px);
          }
        }
      }
    }

    .footer-social {
      h4 {
        font-size: 16px;
        font-weight: 600;
        color: var(--text-primary);
        margin-bottom: 16px;
      }

      .social-links {
        display: flex;
        gap: 12px;

        a {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          border: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-secondary);
          text-decoration: none;
          transition: var(--transition);
          font-size: 16px;

          &:hover {
            color: var(--primary-light);
            border-color: var(--primary);
            background: rgba(108, 99, 255, 0.1);
            transform: translateY(-3px);
          }
        }
      }
    }

    .footer-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;

      p {
        font-size: 13px;
        color: var(--text-muted);
      }

      .made-with {
        i {
          color: #e91e63;
          margin: 0 4px;
          animation: pulse 2s infinite;
        }
      }
    }

    @media (max-width: 768px) {
      .footer-content {
        grid-template-columns: 1fr;
        gap: 30px;
      }

      .footer-bottom {
        flex-direction: column;
        gap: 8px;
        text-align: center;
      }
    }
  `]
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}
