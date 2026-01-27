import { Component } from '@angular/core';
import { LucideAngularModule, ExternalLink, Github, Code, Layers, Zap } from 'lucide-angular';
import { Project } from '../../interfaces/Project';

@Component({
  selector: 'app-projects',
  imports: [LucideAngularModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  readonly ExternalLink = ExternalLink;
  readonly Github = Github;
  readonly Code = Code;
  readonly Layers = Layers;
  readonly Zap = Zap;

  projects: Project[] = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with real-time inventory management, secure payments, and an intuitive admin dashboard. Built for scalability and performance.',
      techStack: ['Angular', 'Node.js', 'Express', 'MongoDB', 'Stripe'],
      githubUrl: 'https://github.com/avesh/ecommerce',
      liveUrl: 'https://ecommerce-demo.com',
      featured: true,
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=2832&auto=format&fit=crop'
    },
    {
      title: 'Task Management App',
      description: 'A collaborative task management tool featuring drag-and-drop boards, real-time updates via WebSockets, and team analytics.',
      techStack: ['React', 'Firebase', 'Tailwind CSS', 'Redux'],
      githubUrl: 'https://github.com/avesh/task-manager',
      featured: true,
      image: 'https://images.unsplash.com/photo-1540350394557-8d14678e7f91?q=80&w=2832&auto=format&fit=crop'
    },
    {
      title: 'Weather Dashboard',
      description: 'A beautiful weather application providing detailed forecasts, interactive maps, and location-based alerts using multiple third-party APIs.',
      techStack: ['Vue.js', 'OpenWeatherMap API', 'Chart.js'],
      githubUrl: 'https://github.com/avesh/weather-app',
      liveUrl: 'https://weather-dashboard-demo.com',
      featured: false,
      image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?q=80&w=2940&auto=format&fit=crop'
    },
    {
      title: 'AI Content Generator',
      description: 'An AI-powered application that generates blog posts, social media captions, and marketing copy using OpenAI GPT models.',
      techStack: ['Next.js', 'OpenAI API', 'PostgreSQL', 'Prisma'],
      githubUrl: 'https://github.com/avesh/ai-writer',
      featured: false,
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2832&auto=format&fit=crop'
    }
  ];
}
