import { Component, OnInit } from '@angular/core';
import { LucideAngularModule, House, FolderOpenDot, Github, Linkedin, Mail, Sun, Moon, X, Layers } from 'lucide-angular';
import { NavList } from '../../interfaces/NavList';
import { RouterLink, RouterLinkActive } from "@angular/router";
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-header',
  imports: [LucideAngularModule, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header implements OnInit {
  readonly House = House;
  readonly FolderOpenDot = FolderOpenDot;
  readonly Github = Github;
  readonly Linkedin = Linkedin;
  readonly Mail = Mail;
  readonly Sun = Sun;
  readonly Moon = Moon;
  readonly X = X;

  isDarkMode: boolean = false;

  // Static navigation items (internal routes)
  navList: NavList[] = [
    {
      name: "Home",
      url: "/home",
      icon: House
    },
    {
      name: "Projects",
      url: "/projects",
      icon: FolderOpenDot
    }
  ];

  private iconMap: { [key: string]: any } = {
    'Github': Github,
    'Linkedin': Linkedin,
    'X': X,
    'Mail': Mail
  };

  constructor(private portfolioService: PortfolioService) {
    this.isDarkMode = document.documentElement.classList.contains("dark");
  }

  ngOnInit() {
    this.portfolioService.getPortfolioData().subscribe(data => {
      const socialLinks = data.socials.map((item: any) => ({
        name: item.name,
        url: item.url,
        icon: this.iconMap[item.icon] || Mail
      }));
      // Merge static nav with dynamic socials
      this.navList = [...this.navList, ...socialLinks];
    });
  }

  toggleTheme() {
    console.log("dark mode", this.isDarkMode)
    document.documentElement.classList.toggle("dark");
    this.isDarkMode = !this.isDarkMode;
    localStorage.setItem("theme", this.isDarkMode ? "dark" : "light");
  }
}
