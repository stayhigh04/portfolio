import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  title: string;
  description: string;
  highlights: string[];
  technologies: string[];
  icon: string;
  gradient: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="projects" class="section projects-section">
      <div class="container">
        <div class="section-header">
          <span class="section-subtitle">What I've Built</span>
          <h2 class="section-title">Featured Projects</h2>
          <p class="section-description">A selection of projects that showcase my skills and experience</p>
        </div>

        <div class="projects-grid">
          <div class="project-card" *ngFor="let project of projects; let i = index"
               [style.animation-delay]="i * 0.15 + 's'">
            <div class="project-icon" [style.background]="project.gradient">
              <i [class]="project.icon"></i>
            </div>
            <div class="project-content">
              <h3 class="project-title">{{ project.title }}</h3>
              <p class="project-description">{{ project.description }}</p>
              <ul class="project-highlights">
                <li *ngFor="let highlight of project.highlights">
                  <i class="fas fa-check-circle"></i>
                  <span>{{ highlight }}</span>
                </li>
              </ul>
              <div class="project-tech">
                <span class="tech-tag" *ngFor="let tech of project.technologies">{{ tech }}</span>
              </div>
            </div>
            <div class="project-glow"></div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .projects-section {
      position: relative;
    }

    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(450px, 1fr));
      gap: 30px;
    }

    .project-card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--border-radius);
      padding: 36px;
      position: relative;
      overflow: hidden;
      transition: var(--transition);
      animation: fadeInUp 0.6s ease forwards;
      opacity: 0;

      &:hover {
        transform: translateY(-8px);
        border-color: var(--primary);
        box-shadow: 0 20px 60px rgba(108, 99, 255, 0.15);

        .project-glow {
          opacity: 1;
        }

        .project-icon {
          transform: scale(1.1) rotate(5deg);
        }
      }

      .project-glow {
        position: absolute;
        top: -50%;
        right: -50%;
        width: 200%;
        height: 200%;
        background: radial-gradient(circle, rgba(108, 99, 255, 0.03) 0%, transparent 70%);
        opacity: 0;
        transition: opacity 0.5s ease;
        pointer-events: none;
      }
    }

    .project-icon {
      width: 60px;
      height: 60px;
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      color: white;
      margin-bottom: 24px;
      transition: var(--transition);
    }

    .project-content {
      position: relative;
      z-index: 1;
    }

    .project-title {
      font-size: 22px;
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: 12px;
    }

    .project-description {
      font-size: 14px;
      color: var(--text-secondary);
      line-height: 1.7;
      margin-bottom: 20px;
    }

    .project-highlights {
      list-style: none;
      margin-bottom: 20px;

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
          font-size: 14px;
          margin-top: 3px;
          flex-shrink: 0;
        }
      }
    }

    .project-tech {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;

      .tech-tag {
        padding: 6px 14px;
        background: var(--bg-primary);
        border: 1px solid var(--border);
        border-radius: 50px;
        font-size: 12px;
        font-weight: 500;
        color: var(--primary-light);
        transition: var(--transition);

        &:hover {
          border-color: var(--primary);
          background: rgba(108, 99, 255, 0.1);
        }
      }
    }

    @media (max-width: 768px) {
      .projects-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ProjectsComponent {
  projects: Project[] = [
    {
      title: 'Master Management System',
      description: 'A centralized business master data platform for automotive domains with robust architecture and role-based access.',
      highlights: [
        'Built 20+ reusable Angular components and reactive forms',
        'Integrated 30+ REST API endpoints with authentication and validation',
        'Implemented centralized error handling and role-based access control',
        'Improved scalability using modular architecture and shared services'
      ],
      technologies: ['Angular', 'TypeScript', 'Spring Boot', 'REST APIs', 'MySQL', 'RBAC'],
      icon: 'fas fa-database',
      gradient: 'linear-gradient(135deg, #6c63ff, #4a42d4)'
    },
    {
      title: 'Playwright Automation Framework',
      description: 'A scalable end-to-end automation framework using Playwright with Page Object Model for critical business workflows.',
      highlights: [
        'Designed scalable framework using Page Object Model pattern',
        'Automated 120+ end-to-end test cases covering critical workflows',
        'Implemented reusable page objects, fixtures, and data-driven execution',
        'Using Playwright MCP to generate context-aware automation scripts'
      ],
      technologies: ['Playwright', 'TypeScript', 'POM', 'E2E Testing', 'API Testing', 'CI/CD'],
      icon: 'fas fa-robot',
      gradient: 'linear-gradient(135deg, #00d4aa, #00a080)'
    }
  ];
}
