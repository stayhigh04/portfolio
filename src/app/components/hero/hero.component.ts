import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="home" class="hero-section">
      <div class="hero-bg-elements">
        <div class="floating-shape shape-1"></div>
        <div class="floating-shape shape-2"></div>
        <div class="floating-shape shape-3"></div>
        <div class="particles">
          <span *ngFor="let particle of particles" class="particle"
            [style.left]="particle.left"
            [style.top]="particle.top"
            [style.animationDelay]="particle.delay"
            [style.animationDuration]="particle.duration">
          </span>
        </div>
      </div>

      <div class="container hero-container">
        <div class="hero-content">
          <div class="hero-greeting animate-slide-up">
            <span class="wave">&#128075;</span> Hello, I'm
          </div>
          <h1 class="hero-name animate-slide-up delay-1">
            C Bhavya <span class="highlight">Sree</span>
          </h1>
          <div class="hero-title animate-slide-up delay-2">
            <span class="title-prefix">I'm a</span>
            <span class="typed-text">{{ displayText }}<span class="cursor">|</span></span>
          </div>
          <p class="hero-description animate-slide-up delay-3">
            Software Engineer with 2+ years of experience building enterprise web applications
            and automation solutions. Passionate about clean code & scalable architecture.
          </p>
          <div class="hero-buttons animate-slide-up delay-4">
            <a href="#contact" class="btn btn-primary">
              <i class="fas fa-paper-plane"></i> Get In Touch
            </a>
            <a href="#projects" class="btn btn-outline">
              <i class="fas fa-code"></i> View Projects
            </a>
          </div>
          <div class="hero-social animate-slide-up delay-5">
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

        <div class="hero-visual animate-scale-in">
          <div class="code-window">
            <div class="code-header">
              <span class="dot red"></span>
              <span class="dot yellow"></span>
              <span class="dot green"></span>
              <span class="file-name">developer.ts</span>
            </div>
            <div class="code-body">
              <code>
                <span class="line"><span class="keyword">const</span> <span class="variable">developer</span> = &#123;</span>
                <span class="line">&nbsp;&nbsp;<span class="property">name</span>: <span class="string">"Bhavya Sree"</span>,</span>
                <span class="line">&nbsp;&nbsp;<span class="property">role</span>: <span class="string">"Software Engineer"</span>,</span>
                <span class="line">&nbsp;&nbsp;<span class="property">skills</span>: [<span class="string">"Angular"</span>, <span class="string">"Spring Boot"</span>],</span>
                <span class="line">&nbsp;&nbsp;<span class="property">passion</span>: <span class="string">"Building great UIs"</span>,</span>
                <span class="line">&nbsp;&nbsp;<span class="property">coffee</span>: <span class="boolean">true</span> <span class="comment">// always &#9749;</span></span>
                <span class="line">&#125;;</span>
              </code>
            </div>
          </div>
        </div>
      </div>

      <div class="scroll-indicator">
        <div class="mouse">
          <div class="wheel"></div>
        </div>
        <span>Scroll Down</span>
      </div>
    </section>
  `,
  styles: [`
    .hero-section {
      min-height: 100vh;
      display: flex;
      align-items: center;
      position: relative;
      overflow: hidden;
      padding-top: var(--nav-height);
    }

    .hero-bg-elements {
      position: absolute;
      inset: 0;
      pointer-events: none;
      overflow: hidden;
    }

    .floating-shape {
      position: absolute;
      border-radius: 50%;
      opacity: 0.1;
      animation: float 6s ease-in-out infinite;

      &.shape-1 {
        width: 300px;
        height: 300px;
        background: var(--primary);
        top: 10%;
        right: 10%;
        animation-delay: 0s;
      }

      &.shape-2 {
        width: 200px;
        height: 200px;
        background: var(--accent);
        bottom: 20%;
        left: 5%;
        animation-delay: 2s;
      }

      &.shape-3 {
        width: 150px;
        height: 150px;
        background: var(--primary-light);
        top: 60%;
        right: 30%;
        animation-delay: 4s;
      }
    }

    .particles {
      position: absolute;
      inset: 0;
    }

    .particle {
      position: absolute;
      width: 4px;
      height: 4px;
      background: var(--primary-light);
      border-radius: 50%;
      opacity: 0.4;
      animation: float 8s ease-in-out infinite;
    }

    .hero-container {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: center;
      position: relative;
      z-index: 1;
    }

    .hero-content {
      .hero-greeting {
        font-size: 18px;
        color: var(--text-secondary);
        margin-bottom: 12px;
        display: flex;
        align-items: center;
        gap: 10px;

        .wave {
          display: inline-block;
          animation: float 2s ease-in-out infinite;
          font-size: 24px;
        }
      }

      .hero-name {
        font-size: clamp(40px, 6vw, 64px);
        font-weight: 900;
        line-height: 1.1;
        margin-bottom: 16px;
        color: var(--text-primary);

        .highlight {
          background: var(--gradient-1);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      }

      .hero-title {
        font-size: 22px;
        margin-bottom: 24px;
        display: flex;
        align-items: center;
        gap: 10px;

        .title-prefix {
          color: var(--text-secondary);
        }

        .typed-text {
          color: var(--accent);
          font-weight: 600;
          font-family: 'Fira Code', monospace;

          .cursor {
            animation: blink 1s infinite;
            color: var(--accent);
          }
        }
      }

      .hero-description {
        font-size: 16px;
        color: var(--text-secondary);
        max-width: 500px;
        margin-bottom: 32px;
        line-height: 1.8;
      }

      .hero-buttons {
        display: flex;
        gap: 16px;
        margin-bottom: 40px;
        flex-wrap: wrap;
      }

      .hero-social {
        display: flex;
        gap: 16px;

        a {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          border: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-secondary);
          text-decoration: none;
          transition: var(--transition);
          font-size: 18px;

          &:hover {
            color: var(--primary-light);
            border-color: var(--primary);
            background: rgba(108, 99, 255, 0.1);
            transform: translateY(-3px);
          }
        }
      }
    }

    .hero-visual {
      display: flex;
      justify-content: center;
    }

    .code-window {
      background: var(--bg-secondary);
      border: 1px solid var(--border);
      border-radius: var(--border-radius);
      overflow: hidden;
      width: 100%;
      max-width: 450px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
      animation: float 6s ease-in-out infinite;

      .code-header {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 14px 18px;
        background: rgba(0, 0, 0, 0.3);
        border-bottom: 1px solid var(--border);

        .dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;

          &.red { background: #ff5f57; }
          &.yellow { background: #ffbd2e; }
          &.green { background: #28ca41; }
        }

        .file-name {
          margin-left: 12px;
          font-size: 13px;
          color: var(--text-muted);
          font-family: 'Fira Code', monospace;
        }
      }

      .code-body {
        padding: 24px;
        font-family: 'Fira Code', monospace;
        font-size: 14px;
        line-height: 2;

        .line {
          display: block;
        }

        .keyword { color: #c792ea; }
        .variable { color: #82aaff; }
        .property { color: #f78c6c; }
        .string { color: #c3e88d; }
        .boolean { color: #ff9cac; }
        .comment { color: #546e7a; }
      }
    }

    .scroll-indicator {
      position: absolute;
      bottom: 30px;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      animation: float 3s ease-in-out infinite;

      .mouse {
        width: 26px;
        height: 40px;
        border: 2px solid var(--text-muted);
        border-radius: 13px;
        display: flex;
        justify-content: center;
        padding-top: 8px;

        .wheel {
          width: 3px;
          height: 8px;
          background: var(--primary-light);
          border-radius: 2px;
          animation: pulse 2s infinite;
        }
      }

      span {
        font-size: 11px;
        color: var(--text-muted);
        text-transform: uppercase;
        letter-spacing: 2px;
      }
    }

    // Animations
    .animate-slide-up {
      animation: fadeInUp 0.8s ease forwards;
      opacity: 0;
    }

    .delay-1 { animation-delay: 0.2s; }
    .delay-2 { animation-delay: 0.4s; }
    .delay-3 { animation-delay: 0.6s; }
    .delay-4 { animation-delay: 0.8s; }
    .delay-5 { animation-delay: 1s; }

    .animate-scale-in {
      animation: scaleIn 1s ease forwards;
      animation-delay: 0.5s;
      opacity: 0;
    }

    @media (max-width: 968px) {
      .hero-container {
        grid-template-columns: 1fr;
        text-align: center;
        gap: 40px;
      }

      .hero-content {
        .hero-greeting {
          justify-content: center;
        }

        .hero-description {
          margin: 0 auto 32px;
        }

        .hero-buttons {
          justify-content: center;
        }

        .hero-social {
          justify-content: center;
        }

        .hero-title {
          justify-content: center;
        }
      }
    }

    @media (max-width: 768px) {
      .hero-visual {
        display: none;
      }

      .scroll-indicator {
        display: none;
      }
    }
  `]
})
export class HeroComponent implements OnInit, OnDestroy {
  displayText = '';
  particles: Array<{left: string; top: string; delay: string; duration: string}> = [];

  private roles = [
    'Software Engineer',
    'Angular Developer',
    'Full Stack Developer',
    'Automation Engineer'
  ];
  private currentRoleIndex = 0;
  private currentCharIndex = 0;
  private isDeleting = false;
  private typingInterval: ReturnType<typeof setTimeout> | null = null;

  ngOnInit(): void {
    this.generateParticles();
    this.typeText();
  }

  ngOnDestroy(): void {
    if (this.typingInterval) {
      clearTimeout(this.typingInterval);
    }
  }

  private generateParticles(): void {
    for (let i = 0; i < 20; i++) {
      this.particles.push({
        left: Math.random() * 100 + '%',
        top: Math.random() * 100 + '%',
        delay: Math.random() * 5 + 's',
        duration: (Math.random() * 5 + 5) + 's'
      });
    }
  }

  private typeText(): void {
    const currentRole = this.roles[this.currentRoleIndex];
    const speed = this.isDeleting ? 50 : 100;

    if (!this.isDeleting) {
      this.displayText = currentRole.substring(0, this.currentCharIndex + 1);
      this.currentCharIndex++;

      if (this.currentCharIndex === currentRole.length) {
        this.isDeleting = true;
        this.typingInterval = setTimeout(() => this.typeText(), 2000);
        return;
      }
    } else {
      this.displayText = currentRole.substring(0, this.currentCharIndex - 1);
      this.currentCharIndex--;

      if (this.currentCharIndex === 0) {
        this.isDeleting = false;
        this.currentRoleIndex = (this.currentRoleIndex + 1) % this.roles.length;
      }
    }

    this.typingInterval = setTimeout(() => this.typeText(), speed);
  }
}
