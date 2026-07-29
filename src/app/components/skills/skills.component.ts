import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface SkillCategory {
  title: string;
  icon: string;
  color: string;
  skills: Skill[];
}

interface Skill {
  name: string;
  level: number;
  icon?: string;
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="skills" class="section skills-section">
      <div class="container">
        <div class="section-header">
          <span class="section-subtitle">What I Work With</span>
          <h2 class="section-title">Technical Skills</h2>
          <p class="section-description">Technologies and tools I use to bring ideas to life</p>
        </div>

        <div class="skills-grid">
          <div class="skill-category" *ngFor="let category of skillCategories; let i = index"
               [style.animation-delay]="i * 0.1 + 's'">
            <div class="category-header">
              <div class="category-icon" [style.background]="category.color + '15'">
                <i [class]="category.icon" [style.color]="category.color"></i>
              </div>
              <h3 class="category-title">{{ category.title }}</h3>
            </div>
            <div class="skills-list">
              <div class="skill-item" *ngFor="let skill of category.skills">
                <div class="skill-info">
                  <span class="skill-name">{{ skill.name }}</span>
                  <span class="skill-percentage">{{ skill.level }}%</span>
                </div>
                <div class="skill-bar">
                  <div class="skill-progress"
                       [style.width]="skill.level + '%'"
                       [style.background]="category.color">
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="tech-tags">
          <h3 class="tags-title">All Technologies</h3>
          <div class="tags-container">
            <span class="tech-tag" *ngFor="let tech of allTechnologies; let i = index"
                  [style.animation-delay]="i * 0.05 + 's'">
              {{ tech }}
            </span>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .skills-section {
      position: relative;
    }

    .skills-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: 30px;
      margin-bottom: 60px;
    }

    .skill-category {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--border-radius);
      padding: 30px;
      transition: var(--transition);
      animation: fadeInUp 0.6s ease forwards;
      opacity: 0;

      &:hover {
        transform: translateY(-5px);
        border-color: var(--primary);
        box-shadow: 0 10px 40px rgba(108, 99, 255, 0.1);
      }
    }

    .category-header {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 24px;
    }

    .category-icon {
      width: 50px;
      height: 50px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 22px;
    }

    .category-title {
      font-size: 20px;
      font-weight: 700;
      color: var(--text-primary);
    }

    .skills-list {
      display: flex;
      flex-direction: column;
      gap: 18px;
    }

    .skill-item {
      .skill-info {
        display: flex;
        justify-content: space-between;
        margin-bottom: 8px;

        .skill-name {
          font-size: 14px;
          font-weight: 500;
          color: var(--text-primary);
        }

        .skill-percentage {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-muted);
          font-family: 'Fira Code', monospace;
        }
      }

      .skill-bar {
        width: 100%;
        height: 6px;
        background: var(--bg-primary);
        border-radius: 3px;
        overflow: hidden;

        .skill-progress {
          height: 100%;
          border-radius: 3px;
          transition: width 1.5s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;

          &::after {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
            animation: shimmer 2s infinite;
            background-size: 200% 100%;
          }
        }
      }
    }

    .tech-tags {
      text-align: center;

      .tags-title {
        font-size: 22px;
        font-weight: 700;
        color: var(--text-primary);
        margin-bottom: 24px;
      }
    }

    .tags-container {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 12px;
    }

    .tech-tag {
      padding: 10px 20px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 50px;
      font-size: 13px;
      font-weight: 500;
      color: var(--text-secondary);
      transition: var(--transition);
      animation: fadeInUp 0.4s ease forwards;
      opacity: 0;
      cursor: default;

      &:hover {
        color: var(--primary-light);
        border-color: var(--primary);
        background: rgba(108, 99, 255, 0.1);
        transform: translateY(-3px);
        box-shadow: 0 4px 15px var(--shadow);
      }
    }

    @media (max-width: 768px) {
      .skills-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class SkillsComponent {
  skillCategories: SkillCategory[] = [
    {
      title: 'Frontend',
      icon: 'fas fa-laptop-code',
      color: '#ff6b6b',
      skills: [
        { name: 'Angular', level: 90 },
        { name: 'TypeScript', level: 88 },
        { name: 'HTML5 & CSS3/SCSS', level: 92 },
        { name: 'Angular Material / PrimeNG', level: 85 },
        { name: 'JavaScript', level: 85 }
      ]
    },
    {
      title: 'Backend',
      icon: 'fas fa-server',
      color: '#ffd93d',
      skills: [
        { name: 'Java', level: 85 },
        { name: 'Spring Boot', level: 82 },
        { name: 'REST APIs', level: 88 },
        { name: 'Hibernate / JPA', level: 78 },
        { name: 'MySQL / PostgreSQL', level: 80 }
      ]
    },
    {
      title: 'Testing & Automation',
      icon: 'fas fa-vial',
      color: '#c471ed',
      skills: [
        { name: 'Playwright', level: 90 },
        { name: 'End-to-End Testing', level: 88 },
        { name: 'API Testing', level: 85 },
        { name: 'Page Object Model', level: 90 },
        { name: 'Jasmine / Karma / JUnit', level: 80 }
      ]
    },
    {
      title: 'Tools & DevOps',
      icon: 'fas fa-tools',
      color: '#48dbfb',
      skills: [
        { name: 'Git', level: 88 },
        { name: 'Jenkins / CI/CD', level: 78 },
        { name: 'Jira', level: 85 },
        { name: 'Postman', level: 85 },
        { name: 'Maven', level: 80 }
      ]
    }
  ];

  allTechnologies = [
    'Angular', 'TypeScript', 'JavaScript', 'Java', 'Spring Boot', 'REST APIs',
    'HTML5', 'CSS3', 'SCSS', 'Angular Material', 'PrimeNG', 'Bootstrap',
    'Playwright', 'Jasmine', 'Karma', 'JUnit', 'Hibernate', 'JPA',
    'MySQL', 'PostgreSQL', 'Git', 'Jenkins', 'Maven', 'Jira',
    'Postman', 'IntelliJ IDEA', 'VS Code', 'Agile', 'Scrum', 'CI/CD'
  ];
}
