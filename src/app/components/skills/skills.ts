import { Component, OnInit } from '@angular/core';
import { LucideAngularModule, Code, Layers, Server, Database, Wrench, AppWindow } from 'lucide-angular';
import { SkillCategory } from '../../interfaces/SkillCategory';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-skills',
  imports: [LucideAngularModule],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills implements OnInit {
  readonly Code = Code;
  readonly Layers = Layers;
  readonly Server = Server;
  readonly Database = Database;
  readonly Wrench = Wrench;
  readonly AppWindow = AppWindow;

  skillCategories: SkillCategory[] = [];
  activeCategory: string = 'All';

  private iconMap: { [key: string]: any } = {
    'Languages': Code,
    'Frontend': AppWindow,
    'Backend': Server,
    'Database': Database,
    'DevOps & Tools': Wrench
  };

  constructor(private portfolioService: PortfolioService) { }

  ngOnInit() {
    this.portfolioService.getPortfolioData().subscribe(data => {
      this.skillCategories = data.skills.map((cat: any) => ({
        ...cat,
        icon: this.iconMap[cat.name] || Layers
      }));
    });
  }

  get categories(): string[] {
    return ['All', ...this.skillCategories.map((c: SkillCategory) => c.name)];
  }

  get filteredSkills() {
    if (this.activeCategory === 'All') {
      // Return all skills flat
      return this.skillCategories.flatMap((c: SkillCategory) => c.skills);
    }
    // Return skills for active category
    const category = this.skillCategories.find((c: SkillCategory) => c.name === this.activeCategory);
    return category ? category.skills : [];
  }

  setActiveCategory(category: string) {
    this.activeCategory = category;
  }
}
