import { Component, Input, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav class="navbar" [class.scrolled]="isScrolled">
      <div class="container nav-container">
        <a class="nav-logo" href="#home">
        </a>

        <ul class="nav-links" [class.active]="mobileMenuOpen">
          <li *ngFor="let item of navItems">
            <a
              [href]="'#' + item.id"
              class="nav-link"
              [class.active]="activeSection === item.id"
              (click)="navigateTo(item.id)">
              {{ item.label }}
            </a>
          </li>
          <li>
            <a href="https://wa.me/918688414247?text=Hi%20Bhavya%2C%20I%20would%20like%20to%20hire%20you!" target="_blank" rel="noopener" class="nav-cta">Hire Me</a>
          </li>
        </ul>

        <button
          class="mobile-toggle"
          [class.active]="mobileMenuOpen"
          (click)="toggleMobileMenu()"
          aria-label="Toggle navigation menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: var(--nav-height);
      display: flex;
      align-items: center;
      z-index: 1000;
      transition: var(--transition);
      backdrop-filter: blur(10px);
      background: transparent;

      &.scrolled {
        background: rgba(10, 10, 26, 0.9);
        box-shadow: 0 2px 30px rgba(0, 0, 0, 0.3);
        border-bottom: 1px solid var(--border);
      }
    }

    .nav-container {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
    }

    .nav-logo {
      text-decoration: none;

      .logo-text {
        font-size: 24px;
        font-weight: 800;
        font-family: 'Fira Code', monospace;
        background: var(--gradient-1);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
    }

    .nav-links {
      display: flex;
      align-items: center;
      gap: 8px;
      list-style: none;
    }

    .nav-link {
      text-decoration: none;
      color: var(--text-secondary);
      font-size: 14px;
      font-weight: 500;
      padding: 8px 16px;
      border-radius: 8px;
      transition: var(--transition);
      position: relative;

      &:hover {
        color: var(--text-primary);
        background: rgba(108, 99, 255, 0.1);
      }

      &.active {
        color: var(--primary-light);
        background: rgba(108, 99, 255, 0.15);

        &::after {
          content: '';
          position: absolute;
          bottom: 2px;
          left: 50%;
          transform: translateX(-50%);
          width: 20px;
          height: 3px;
          background: var(--gradient-1);
          border-radius: 2px;
        }
      }
    }

    .nav-cta {
      display: inline-flex;
      align-items: center;
      padding: 10px 24px;
      background: var(--gradient-1);
      color: white;
      text-decoration: none;
      border-radius: 50px;
      font-size: 14px;
      font-weight: 600;
      transition: var(--transition);
      margin-left: 8px;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 20px var(--shadow);
      }
    }

    .mobile-toggle {
      display: none;
      flex-direction: column;
      gap: 5px;
      background: none;
      border: none;
      cursor: pointer;
      padding: 8px;
      z-index: 1001;

      span {
        display: block;
        width: 25px;
        height: 2px;
        background: var(--text-primary);
        border-radius: 2px;
        transition: var(--transition);
      }

      &.active {
        span:nth-child(1) {
          transform: rotate(45deg) translate(5px, 5px);
        }
        span:nth-child(2) {
          opacity: 0;
        }
        span:nth-child(3) {
          transform: rotate(-45deg) translate(5px, -5px);
        }
      }
    }

    @media (max-width: 768px) {
      .mobile-toggle {
        display: flex;
      }

      .nav-links {
        position: fixed;
        top: 0;
        right: -100%;
        width: 70%;
        height: 100vh;
        background: var(--bg-secondary);
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 20px;
        transition: right 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        border-left: 1px solid var(--border);
        box-shadow: -10px 0 30px rgba(0, 0, 0, 0.5);

        &.active {
          right: 0;
        }
      }

      .nav-link {
        font-size: 18px;
        padding: 12px 24px;
      }

      .nav-cta {
        margin-left: 0;
        margin-top: 10px;
      }
    }
  `]
})
export class NavbarComponent {
  @Input() activeSection = 'home';

  isScrolled = false;
  mobileMenuOpen = false;

  navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
  ];

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.isScrolled = window.scrollY > 50;
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  navigateTo(section: string): void {
    this.mobileMenuOpen = false;
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
