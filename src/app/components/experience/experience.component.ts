import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Experience {
  title: string;
  company: string;
  location: string;
  period: string;
  type: string;
  highlights: string[];
  technologies: string[];
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="experience" class="section experience-section">
      <div class="container">
        <div class="section-header">
          <span class="section-subtitle">Where I've Worked</span>
          <h2 class="section-title">Professional Experience</h2>
          <p class="section-description">My journey in software engineering</p>
        </div>

        <div class="timeline">
          <div class="timeline-line"></div>

          <div class="timeline-item" *ngFor="let exp of experiences; let i = index"
               [class.right]="i % 2 !== 0"
               [style.animation-delay]="i * 0.2 + 's'">
            <div class="timeline-dot">
              <i class="fas fa-briefcase"></i>
            </div>
            <div class="timeline-card">
              <div class="card-header">
                <div class="card-badge">{{ exp.type }}</div>
                <span class="card-period">
                  <i class="far fa-calendar-alt"></i> {{ exp.period }}
                </span>
              </div>
              <h3 class="card-title">{{ exp.title }}</h3>
              <div class="card-company">
                <i class="fas fa-building"></i>
                <span>{{ exp.company }}</span>
                <span class="divider">|</span>
                <i class="fas fa-map-marker-alt"></i>
                <span>{{ exp.location }}</span>
              </div>
              <ul class="card-highlights">
                <li *ngFor="let highlight of exp.highlights">
                  <i class="fas fa-chevron-right"></i>
                  <span>{{ highlight }}</span>
                </li>
              </ul>
              <div class="card-tech">
                <span class="tech-chip" *ngFor="let tech of exp.technologies">{{ tech }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .experience-section {
      background: var(--bg-secondary);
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

    .timeline {
      position: relative;
      max-width: 900px;
      margin: 0 auto;
    }

    .timeline-line {
      position: absolute;
      left: 50%;
      top: 0;
      bottom: 0;
      width: 2px;
      background: linear-gradient(to bottom, var(--primary), var(--accent));
      transform: translateX(-50%);
      opacity: 0.4;

      &::before, &::after {
        content: '';
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background: var(--primary);
      }

      &::before { top: 0; }
      &::after { bottom: 0; }
    }

    .timeline-item {
      display: flex;
      justify-content: flex-start;
      padding: 20px 0;
      position: relative;
      width: 50%;
      padding-right: 50px;
      animation: fadeInLeft 0.6s ease forwards;
      opacity: 0;

      &.right {
        margin-left: 50%;
        padding-right: 0;
        padding-left: 50px;
        animation-name: fadeInRight;

        .timeline-dot {
          left: -20px;
          right: auto;
        }
      }

      .timeline-dot {
        position: absolute;
        right: -20px;
        top: 30px;
        width: 40px;
        height: 40px;
        background: var(--gradient-1);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 14px;
        z-index: 2;
        box-shadow: 0 0 20px var(--shadow);
      }
    }

    .timeline-card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--border-radius);
      padding: 28px;
      transition: var(--transition);
      position: relative;

      &:hover {
        transform: translateY(-5px);
        border-color: var(--primary);
        box-shadow: 0 10px 40px rgba(108, 99, 255, 0.1);
      }

      .card-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 12px;
        flex-wrap: wrap;
        gap: 8px;
      }

      .card-badge {
        padding: 4px 14px;
        background: rgba(108, 99, 255, 0.15);
        color: var(--primary-light);
        border-radius: 50px;
        font-size: 12px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 1px;
      }

      .card-period {
        font-size: 13px;
        color: var(--text-muted);
        display: flex;
        align-items: center;
        gap: 6px;

        i {
          color: var(--accent);
        }
      }

      .card-title {
        font-size: 20px;
        font-weight: 700;
        color: var(--text-primary);
        margin-bottom: 8px;
      }

      .card-company {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 14px;
        color: var(--text-secondary);
        margin-bottom: 18px;
        flex-wrap: wrap;

        i {
          color: var(--primary-light);
          font-size: 13px;
        }

        .divider {
          color: var(--border);
        }
      }

      .card-highlights {
        list-style: none;
        margin-bottom: 18px;

        li {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          padding: 6px 0;
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.6;

          i {
            color: var(--accent);
            font-size: 10px;
            margin-top: 6px;
            flex-shrink: 0;
          }
        }
      }

      .card-tech {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;

        .tech-chip {
          padding: 4px 12px;
          background: var(--bg-primary);
          border: 1px solid var(--border);
          border-radius: 50px;
          font-size: 11px;
          font-weight: 500;
          color: var(--text-muted);
          transition: var(--transition);

          &:hover {
            border-color: var(--accent);
            color: var(--accent);
          }
        }
      }
    }

    @media (max-width: 768px) {
      .timeline-line {
        left: 20px;
      }

      .timeline-item {
        width: 100%;
        padding-left: 60px;
        padding-right: 0;

        &.right {
          margin-left: 0;
          padding-left: 60px;

          .timeline-dot {
            left: 0;
          }
        }

        .timeline-dot {
          left: 0;
          right: auto;
        }
      }
    }
  `]
})
export class ExperienceComponent {
  experiences: Experience[] = [
    {
      title: 'Software Engineer I',
      company: 'Nissan Digital India LLP',
      location: 'Trivandrum',
      period: 'June 2024 – Present',
      type: 'Full-Time',
      highlights: [
        'Developed enterprise web applications using Angular, TypeScript, Spring Boot, and REST APIs.',
        'Built reusable UI components and integrated secure REST APIs to improve maintainability and performance.',
        'Developed and maintained Playwright automation suites supporting critical regression testing.',
        'Utilized Playwright MCP to generate automation test cases aligned with existing project architecture.',
        'Performed API validation and end-to-end workflow verification as part of UI automation.',
        'Collaborated with cross-functional Agile teams on feature development, code reviews, and CI/CD deployments.'
      ],
      technologies: ['Angular', 'TypeScript', 'Spring Boot', 'Playwright', 'REST APIs', 'CI/CD']
    },
    {
      title: 'Full Stack Development Intern',
      company: 'Nissan Digital India LLP',
      location: 'Trivandrum',
      period: 'Aug 2023 – Mar 2024',
      type: 'Internship',
      highlights: [
        'Developed Angular modules and integrated Spring Boot REST APIs with MySQL.',
        'Built Proof of Concepts (POCs) demonstrating new technologies and approaches.',
        'Worked with Git, Jira, and Agile development methodologies.'
      ],
      technologies: ['Angular', 'Spring Boot', 'MySQL', 'Git', 'Jira', 'Agile']
    }
  ];
}
