import { Component } from '@angular/core';
import { LucideAngularModule, House, FolderOpenDot, Github, Linkedin, Mail, Sun, Moon, X } from 'lucide-angular';
import { NavList } from '../../interfaces/NavList';
import { RouterLink, RouterLinkActive } from "@angular/router";

@Component({
  selector: 'app-header',
  imports: [LucideAngularModule, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  readonly House = House;
  readonly FolderOpenDot = FolderOpenDot;
  readonly Github = Github;
  readonly Linkedin = Linkedin;
  readonly Mail = Mail;
  readonly Sun = Sun;
  readonly Moon = Moon;

  isDarkMode: boolean = false;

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
    },
    {
      name: "Github",
      url: "https://github.com/avesh",
      icon: Github
    },
    {
      name: "Linkedin",
      url: "https://linkedin.com/in/avesh",
      icon: Linkedin
    },
    {
      name: "x.com",
      url: "https://linkedin.com/in/avesh",
      icon: X
    },
    {
      name: "Mail",
      url: "mailto:avesh@avesh.com",
      icon: Mail
    }
  ]

  constructor() {
    this.isDarkMode = document.documentElement.classList.contains("dark");
  }

  toggleTheme() {
    console.log("dark mode", this.isDarkMode)
    document.documentElement.classList.toggle("dark");
    this.isDarkMode = !this.isDarkMode;
    localStorage.setItem("theme", this.isDarkMode ? "dark" : "light");
  }
}
