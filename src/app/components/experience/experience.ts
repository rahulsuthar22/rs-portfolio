
import { Component } from '@angular/core';
import { LucideAngularModule, Briefcase, Calendar, MapPin, Building2, ExternalLink } from 'lucide-angular';

interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  location: string;
  description: string[];
  skills: string[];
  logo?: string; // Optional logo URL if available
  link?: string;
}

@Component({
  selector: 'app-experience',
  imports: [LucideAngularModule],
  templateUrl: './experience.html',
  styleUrl: './experience.css'
})
export class Experience {
  readonly Briefcase = Briefcase;
  readonly Calendar = Calendar;
  readonly MapPin = MapPin;
  readonly Building2 = Building2;
  readonly ExternalLink = ExternalLink;

  experiences: ExperienceItem[] = [
    {
      company: "Rightbrain Infotech.",
      role: "Software Engineer",
      duration: "July 2023 - Present",
      location: "Remote",
      description: [
        "Developing and maintaining a hybrid mobile application using Ionic and Capacitor.",
        "Optimized app performance, reducing load times by 40% through code splitting and lazy loading.",
        "Collaborated with cross-functional teams to deliver new features on time."
      ],
      skills: ["Angular JS", "Angular", "Ionic", "Capacitor", "RxJS", "Firebase", "TypeScript", "PostgreSQL", "Node.js", "Loopback"],
      link: "https://rightbraininfotech.in/"
    }
  ];
}
