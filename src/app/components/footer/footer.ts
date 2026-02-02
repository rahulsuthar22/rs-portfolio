import { Component } from '@angular/core';
import { LucideAngularModule, Github, Linkedin, Mail, Twitter, Heart, Code, ArrowUp } from 'lucide-angular';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [LucideAngularModule, RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  readonly Github = Github;
  readonly Linkedin = Linkedin;
  readonly Mail = Mail;
  readonly Twitter = Twitter;
  readonly Heart = Heart;
  readonly Code = Code;
  readonly ArrowUp = ArrowUp;

  currentYear = new Date().getFullYear();

  navLinks = [
    { name: 'Home', url: '/home' },
    { name: 'Projects', url: '/projects' },
    // Add other routes if available, or anchor inputs for same-page scrolling
  ];

  socialLinks = [
    { name: 'GitHub', url: 'https://github.com/rahulsuthar22', icon: Github },
    { name: 'LinkedIn', url: 'https://linkedin.com/in/rahul-suthar-a03a17239', icon: Linkedin },
    { name: 'Twitter', url: 'https://x.com/rkcsuthar2', icon: Twitter }, // Assuming twitter/X handle
    { name: 'Email', url: 'mailto:rkcsuthar2@gmail.com', icon: Mail }
  ];

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
