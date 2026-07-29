import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="education" class="section education-section">
      <div class="container">
        <div class="section-header">
          <span class="section-subtitle">My Education</span>
          <h2 class="section-title">Education & Achievement</h2>
        </div>

        <div class="education-grid">
          <!-- Education Card -->
          <div class="edu-card">
            <div class="edu-icon">
              <i class="fas fa-graduation-cap"></i>
            </div>
            <div class="edu-content">
              <div class="edu-badge">2019 – 2024</div>
              <h3 class="edu-degree">Integrated M.Tech in Software Engineering</h3>
              <div class="edu-school">
                <i class="fas fa-university"></i>
                <span>Vellore Institute of Technology, Vellore</span>
              </div>
              <div class="edu-grade">
                <div class="grade-circle">
                  <svg viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="42" class="bg-circle"/>
                    <circle cx="50" cy="50" r="42" class="progress-circle" 
                            [style.stroke-dasharray]="'222 264'"
                            [style.stroke-dashoffset]="'0'"/>
                  </svg>
                  <div class="grade-text">
                    <span class="grade-value">8.5</span>
                    <span class="grade-label">CGPA</span>
                  </div>
                </div>
                <div class="grade-info">
                  <span class="grade-title">Academic Performance</span>
                  <span class="grade-desc">Consistent academic excellence throughout the program</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Achievement Card -->
          <div class="achievement-card">
            <div class="achievement-icon">
              <i class="fas fa-trophy"></i>
            </div>
            <div class="achievement-content">
              <div class="achievement-badge">Recognition</div>
              <h3 class="achievement-title">High Five Award for Best Performance</h3>
              <p class="achievement-desc">
                Recognized for consistently providing high-quality solutions and contributing
                to engineering excellence at Nissan Digital India LLP.
              </p>
              <div class="achievement-decoration">
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .education-section {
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

    .education-grid {
      display: grid;
      grid-template-columns: 1.2fr 1fr;
      gap: 30px;
      max-width: 1000px;
      margin: 0 auto;
    }

    .edu-card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--border-radius);
      padding: 36px;
      transition: var(--transition);
      animation: fadeInUp 0.6s ease forwards;

      &:hover {
        transform: translateY(-5px);
        border-color: var(--primary);
        box-shadow: 0 10px 40px rgba(108, 99, 255, 0.1);
      }
    }

    .edu-icon {
      width: 60px;
      height: 60px;
      background: var(--gradient-1);
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      color: white;
      margin-bottom: 24px;
    }

    .edu-badge {
      display: inline-block;
      padding: 4px 14px;
      background: rgba(0, 212, 170, 0.15);
      color: var(--accent);
      border-radius: 50px;
      font-size: 13px;
      font-weight: 600;
      margin-bottom: 12px;
    }

    .edu-degree {
      font-size: 22px;
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: 10px;
      line-height: 1.3;
    }

    .edu-school {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      color: var(--text-secondary);
      margin-bottom: 24px;

      i {
        color: var(--primary-light);
      }
    }

    .edu-grade {
      display: flex;
      align-items: center;
      gap: 20px;
      padding: 20px;
      background: var(--bg-primary);
      border-radius: 12px;
      border: 1px solid var(--border);
    }

    .grade-circle {
      position: relative;
      width: 80px;
      height: 80px;
      flex-shrink: 0;

      svg {
        width: 100%;
        height: 100%;
        transform: rotate(-90deg);
      }

      .bg-circle {
        fill: none;
        stroke: var(--border);
        stroke-width: 6;
      }

      .progress-circle {
        fill: none;
        stroke: url(#gradient);
        stroke-width: 6;
        stroke-linecap: round;
        stroke: var(--primary);
        transition: stroke-dashoffset 1.5s ease;
      }

      .grade-text {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        text-align: center;

        .grade-value {
          display: block;
          font-size: 20px;
          font-weight: 800;
          color: var(--primary-light);
          font-family: 'Fira Code', monospace;
        }

        .grade-label {
          font-size: 10px;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 1px;
        }
      }
    }

    .grade-info {
      .grade-title {
        display: block;
        font-size: 14px;
        font-weight: 600;
        color: var(--text-primary);
        margin-bottom: 4px;
      }

      .grade-desc {
        font-size: 12px;
        color: var(--text-muted);
      }
    }

    .achievement-card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--border-radius);
      padding: 36px;
      transition: var(--transition);
      animation: fadeInUp 0.6s ease forwards;
      animation-delay: 0.2s;
      opacity: 0;
      position: relative;
      overflow: hidden;

      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 3px;
        background: linear-gradient(90deg, #ffd700, #ffaa00, #ffd700);
      }

      &:hover {
        transform: translateY(-5px);
        border-color: #ffd700;
        box-shadow: 0 10px 40px rgba(255, 215, 0, 0.1);
      }
    }

    .achievement-icon {
      width: 60px;
      height: 60px;
      background: linear-gradient(135deg, #ffd700, #ffaa00);
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      color: white;
      margin-bottom: 24px;
    }

    .achievement-badge {
      display: inline-block;
      padding: 4px 14px;
      background: rgba(255, 215, 0, 0.15);
      color: #ffd700;
      border-radius: 50px;
      font-size: 13px;
      font-weight: 600;
      margin-bottom: 12px;
    }

    .achievement-title {
      font-size: 20px;
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: 12px;
    }

    .achievement-desc {
      font-size: 14px;
      color: var(--text-secondary);
      line-height: 1.7;
      margin-bottom: 20px;
    }

    .achievement-decoration {
      display: flex;
      gap: 8px;

      i {
        color: #ffd700;
        font-size: 18px;
        animation: pulse 2s ease-in-out infinite;

        &:nth-child(2) { animation-delay: 0.2s; }
        &:nth-child(3) { animation-delay: 0.4s; }
        &:nth-child(4) { animation-delay: 0.6s; }
        &:nth-child(5) { animation-delay: 0.8s; }
      }
    }

    @media (max-width: 768px) {
      .education-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class EducationComponent {}
