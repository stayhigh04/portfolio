import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { SkillsComponent } from './components/skills/skills.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { EducationComponent } from './components/education/education.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    ExperienceComponent,
    ProjectsComponent,
    EducationComponent,
    ContactComponent,
    FooterComponent
  ],
  template: `
    <app-navbar [activeSection]="activeSection"></app-navbar>
    <main>
      <app-hero></app-hero>
      <app-about></app-about>
      <app-skills></app-skills>
      <app-experience></app-experience>
      <app-projects></app-projects>
      <app-education></app-education>
      <app-contact></app-contact>
    </main>
    <app-footer></app-footer>

    <!-- Scroll to top button -->
    <button
      class="scroll-top-btn"
      [class.visible]="showScrollTop"
      (click)="scrollToTop()"
      aria-label="Scroll to top">
      <i class="fas fa-arrow-up"></i>
    </button>

    <!-- Background decoration -->
    <div class="bg-decoration">
      <div class="glow glow-1"></div>
      <div class="glow glow-2"></div>
      <div class="glow glow-3"></div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      position: relative;
    }

    .scroll-top-btn {
      position: fixed;
      bottom: 30px;
      right: 30px;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: var(--gradient-1);
      color: white;
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
      box-shadow: 0 4px 20px var(--shadow);
      opacity: 0;
      visibility: hidden;
      transform: translateY(20px);
      transition: var(--transition);
      z-index: 999;

      &.visible {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
      }

      &:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 30px rgba(108, 99, 255, 0.4);
      }
    }

    .bg-decoration {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: -1;
      overflow: hidden;

      .glow-1 {
        width: 400px;
        height: 400px;
        background: var(--primary);
        top: -100px;
        right: -100px;
        opacity: 0.08;
      }

      .glow-2 {
        width: 300px;
        height: 300px;
        background: var(--accent);
        bottom: 20%;
        left: -80px;
        opacity: 0.06;
      }

      .glow-3 {
        width: 350px;
        height: 350px;
        background: var(--primary-dark);
        top: 50%;
        right: 10%;
        opacity: 0.05;
      }
    }
  `]
})
export class AppComponent {
  activeSection = 'home';
  showScrollTop = false;

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.showScrollTop = window.scrollY > 500;
    this.updateActiveSection();
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  private updateActiveSection(): void {
    const sections = ['home', 'about', 'skills', 'experience', 'projects', 'education', 'contact'];
    const scrollPosition = window.scrollY + 150;

    for (const section of sections) {
      const element = document.getElementById(section);
      if (element) {
        const offsetTop = element.offsetTop;
        const offsetHeight = element.offsetHeight;
        if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
          this.activeSection = section;
          break;
        }
      }
    }
  }
}
