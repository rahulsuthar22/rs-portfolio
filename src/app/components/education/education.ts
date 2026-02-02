import { Component, OnInit } from '@angular/core';
import { LucideAngularModule, GraduationCap, Calendar, MapPin, Award, BookOpen, Sparkles, Check } from 'lucide-angular';
import { EducationItem } from '../../interfaces/EducationItem';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-education',
  imports: [LucideAngularModule],
  templateUrl: './education.html',
  styleUrl: './education.css',
})
export class Education implements OnInit {
  readonly GraduationCap = GraduationCap;
  readonly Calendar = Calendar;
  readonly MapPin = MapPin;
  readonly Award = Award;
  readonly BookOpen = BookOpen;
  readonly Sparkles = Sparkles;
  readonly Check = Check;

  educationList: EducationItem[] = [];

  constructor(private portfolioService: PortfolioService) { }

  ngOnInit() {
    this.portfolioService.getPortfolioData().subscribe(data => {
      this.educationList = data.education;
    });
  }
}
