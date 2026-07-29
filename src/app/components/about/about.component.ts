import { Component, OnInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="about" class="section about-section">
      <div class="container">
        <div class="section-header">
          <span class="section-subtitle">Get To Know Me</span>
          <h2 class="section-title">About Me</h2>
        </div>

        <div class="about-grid">
          <div class="about-image-wrapper">
            <div class="about-image">
              <div class="image-placeholder">
                <i class="fas fa-user-circle"></i>
              </div>
              <div class="image-border"></div>
              <div class="image-dots"></div>
            </div>
            <div class="about-experience-badge">
              <span class="badge-number">2+</span>
              <span class="badge-text">Years<br>Experience</span>
            </div>
          </div>

          <div class="about-content">
            <h3 class="about-heading">
              A passionate <span class="highlight">Software Engineer</span> building modern web applications
            </h3>
            <p class="about-text">
              I'm a Software Engineer with 2+ years of experience developing enterprise web applications
              and automation solutions. I specialize in Angular, TypeScript, Java, and Spring Boot,
              with a strong focus on building reusable UI components and scalable architectures.
            </p>
            <p class="about-text">
              Currently working at Nissan Digital India LLP, where I develop enterprise web applications
              and maintain Playwright automation suites for critical regression testing. I'm passionate
              about writing clean, maintainable code and collaborating with cross-functional Agile teams.
            </p>

            <div class="about-info-grid">
              <div class="info-item">
                <i class="fas fa-user"></i>
                <div>
                  <span class="info-label">Name</span>
                  <span class="info-value">C Bhavya Sree</span>
                </div>
              </div>
              <div class="info-item">
                <i class="fas fa-envelope"></i>
                <div>
                  <span class="info-label">Email</span>
                  <span class="info-value">bhavyasree3487&#64;gmail.com</span>
                </div>
              </div>
              <div class="info-item">
                <i class="fas fa-phone"></i>
                <div>
                  <span class="info-label">Phone</span>
                  <span class="info-value">+91 8688414247</span>
                </div>
              </div>
              <div class="info-item">
                <i class="fas fa-map-marker-alt"></i>
                <div>
                  <span class="info-label">Location</span>
                  <span class="info-value">Bangalore, India</span>
                </div>
              </div>
            </div>

            <div class="about-stats">
              <div class="stat-item">
                <span class="stat-number">2+</span>
                <span class="stat-label">Years Experience</span>
              </div>
              <div class="stat-item">
                <span class="stat-number">20+</span>
                <span class="stat-label">Components Built</span>
              </div>
              <div class="stat-item">
                <span class="stat-number">120+</span>
                <span class="stat-label">Test Cases Automated</span>
              </div>
              <div class="stat-item">
                <span class="stat-number">30+</span>
                <span class="stat-label">APIs Integrated</span>
              </div>
            </div>

            <a href="assets/Bhavya_sree_resume.pdf" download class="btn btn-primary">
              <i class="fas fa-download"></i> Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .about-section {
      background: var(--bg-secondary);
      position: relative;

      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 1px;
        background: linear-gradient(90deg, transparent, var(--primary), transparent);
      }
    }

    .about-grid {
      display: grid;
      grid-template-columns: 1fr 1.5fr;
      gap: 60px;
      align-items: center;
    }

    .about-image-wrapper {
      position: relative;
      display: flex;
      justify-content: center;
    }

    .about-image {
      position: relative;
      width: 300px;
      height: 350px;

      .image-placeholder {
        width: 100%;
        height: 100%;
        background: var(--bg-card);
        border-radius: var(--border-radius);
        display: flex;
        align-items: center;
        justify-content: center;
        border: 1px solid var(--border);
        position: relative;
        z-index: 2;
        overflow: hidden;

        i {
          font-size: 120px;
          background: var(--gradient-1);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          opacity: 0.8;
        }

        &::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(108, 99, 255, 0.05), rgba(0, 212, 170, 0.05));
        }
      }

      .image-border {
        position: absolute;
        top: 15px;
        left: 15px;
        width: 100%;
        height: 100%;
        border: 2px solid var(--primary);
        border-radius: var(--border-radius);
        z-index: 1;
        opacity: 0.5;
      }

      .image-dots {
        position: absolute;
        bottom: -20px;
        right: -20px;
        width: 80px;
        height: 80px;
        background-image: radial-gradient(var(--primary) 2px, transparent 2px);
        background-size: 12px 12px;
        opacity: 0.4;
        z-index: 0;
      }
    }

    .about-experience-badge {
      position: absolute;
      bottom: -10px;
      right: -10px;
      background: var(--gradient-1);
      padding: 20px;
      border-radius: 16px;
      display: flex;
      align-items: center;
      gap: 10px;
      box-shadow: 0 10px 30px var(--shadow);
      z-index: 3;

      .badge-number {
        font-size: 36px;
        font-weight: 900;
        color: white;
      }

      .badge-text {
        font-size: 12px;
        font-weight: 600;
        color: rgba(255, 255, 255, 0.9);
        line-height: 1.3;
        text-transform: uppercase;
        letter-spacing: 1px;
      }
    }

    .about-content {
      .about-heading {
        font-size: 28px;
        font-weight: 700;
        margin-bottom: 20px;
        line-height: 1.4;
        color: var(--text-primary);

        .highlight {
          background: var(--gradient-1);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      }

      .about-text {
        font-size: 15px;
        color: var(--text-secondary);
        margin-bottom: 16px;
        line-height: 1.8;
      }
    }

    .about-info-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin: 30px 0;

      .info-item {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px 16px;
        background: var(--bg-card);
        border-radius: 12px;
        border: 1px solid var(--border);
        transition: var(--transition);

        &:hover {
          border-color: var(--primary);
          transform: translateX(5px);
        }

        i {
          font-size: 18px;
          color: var(--primary-light);
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(108, 99, 255, 0.1);
          border-radius: 8px;
        }

        .info-label {
          display: block;
          font-size: 12px;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .info-value {
          display: block;
          font-size: 14px;
          color: var(--text-primary);
          font-weight: 500;
        }
      }
    }

    .about-stats {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
      margin: 30px 0;

      .stat-item {
        text-align: center;
        padding: 20px 12px;
        background: var(--bg-card);
        border-radius: 12px;
        border: 1px solid var(--border);
        transition: var(--transition);

        &:hover {
          border-color: var(--accent);
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0, 212, 170, 0.1);
        }

        .stat-number {
          display: block;
          font-size: 28px;
          font-weight: 800;
          background: var(--gradient-1);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 4px;
        }

        .stat-label {
          font-size: 11px;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 1px;
        }
      }
    }

    @media (max-width: 968px) {
      .about-grid {
        grid-template-columns: 1fr;
        gap: 40px;
      }

      .about-image-wrapper {
        justify-content: center;
      }

      .about-stats {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 576px) {
      .about-info-grid {
        grid-template-columns: 1fr;
      }

      .about-stats {
        grid-template-columns: repeat(2, 1fr);
      }
    }
  `]
})
export class AboutComponent {}
