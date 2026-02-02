import { Component, OnInit } from '@angular/core';
import { LucideAngularModule, ExternalLink, Github, Code, Layers, Zap, ArrowRight } from 'lucide-angular';
import { Project } from '../../interfaces/Project';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-projects',
  imports: [LucideAngularModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects implements OnInit {
  readonly ExternalLink = ExternalLink;
  readonly Github = Github;
  readonly Code = Code;
  readonly Layers = Layers;
  readonly Zap = Zap;
  readonly ArrowRight = ArrowRight;

  projects: Project[] = [];

  constructor(private portfolioService: PortfolioService) { }

  ngOnInit() {
    this.portfolioService.getPortfolioData().subscribe(data => {
      this.projects = data.projects;
    });
  }
}
