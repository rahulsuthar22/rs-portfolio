import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { ArrowBigRightDash, LucideAngularModule, AppWindow, MoveRight } from 'lucide-angular';
import { SocialLinks } from '../../components/social-links/social-links';
import { Experience } from '../../components/experience/experience';
import { Education } from '../../components/education/education';
import { Skills } from '../../components/skills/skills';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.css',
  imports: [LucideAngularModule, SocialLinks, Experience, Education, Skills],
})
export class Home implements OnInit, OnDestroy {
  readonly ArrowBigRightDash = ArrowBigRightDash;
  readonly AppWindow = AppWindow;
  readonly ChevronRight = MoveRight;

  // Typing Effect
  roles: string[] = [
    'Software Engineer',
    'Full Stack Developer',
    'Tech Enthusiast',
    'Problem Solver',
  ];
  currentRole: string = '';
  private roleIndex = 0;
  private charIndex = 0;
  private isDeleting = false;
  private typingSpeed = 100;
  private deleteSpeed = 50;
  private pauseBetween = 2000;
  private typingTimeout: any;

  // 3D Tilt Effect
  imageTransform: string = '';

  ngOnInit() {
    this.startTyping();
  }

  ngOnDestroy() {
    if (this.typingTimeout) clearTimeout(this.typingTimeout);
  }

  constructor(private cdr: ChangeDetectorRef) { }

  startTyping() {
    const currentFullText = this.roles[this.roleIndex];

    if (this.isDeleting) {
      if (this.charIndex > 0) {
        this.currentRole = currentFullText.substring(0, this.charIndex - 1);
        this.charIndex--;
      }
    } else {
      if (this.charIndex < currentFullText.length) {
        this.currentRole = currentFullText.substring(0, this.charIndex + 1);
        this.charIndex++;
      }
    }

    let speed = this.isDeleting ? this.deleteSpeed : this.typingSpeed;

    if (!this.isDeleting && this.charIndex === currentFullText.length) {
      speed = this.pauseBetween;
      this.isDeleting = true;
    } else if (this.isDeleting && this.charIndex === 0) {
      this.isDeleting = false;
      this.roleIndex = (this.roleIndex + 1) % this.roles.length;
      speed = 200; // Small pause before new word
    }

    this.cdr.markForCheck(); // Ensure UI updates

    this.typingTimeout = setTimeout(() => this.startTyping(), speed);
  }

  onImageMouseMove(event: MouseEvent) {
    const container = event.currentTarget as HTMLElement;
    const rect = container.getBoundingClientRect();
    const x = event.clientX - rect.left; // x position within the element.
    const y = event.clientY - rect.top; // y position within the element.

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -10; // Max rotation 10deg
    const rotateY = ((x - centerX) / centerX) * 10;

    this.imageTransform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
  }

  onImageMouseLeave() {
    this.imageTransform =
      'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  }
}
