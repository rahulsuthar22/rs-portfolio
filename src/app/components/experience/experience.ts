import { Component, OnInit } from '@angular/core';
import { LucideAngularModule, MapPin, Building2, ExternalLink } from 'lucide-angular';
import { PortfolioService } from '../../services/portfolio.service';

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
export class Experience implements OnInit {
  readonly MapPin = MapPin;
  readonly Building2 = Building2;
  readonly ExternalLink = ExternalLink;

  experiences: ExperienceItem[] = [];

  constructor(private portfolioService: PortfolioService) { }

  ngOnInit() {
    this.portfolioService.getPortfolioData().subscribe(data => {
      this.experiences = data.experience;
    });
  }
}

