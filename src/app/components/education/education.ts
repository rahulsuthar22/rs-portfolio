import { Component } from '@angular/core';
import { LucideAngularModule, GraduationCap, Calendar, MapPin, Award, BookOpen, Sparkles, Check } from 'lucide-angular';
import { EducationItem } from '../../interfaces/EducationItem';

@Component({
  selector: 'app-education',
  imports: [LucideAngularModule],
  templateUrl: './education.html',
  styleUrl: './education.css',
})
export class Education {
  readonly GraduationCap = GraduationCap;
  readonly Calendar = Calendar;
  readonly MapPin = MapPin;
  readonly Award = Award;
  readonly BookOpen = BookOpen;
  readonly Sparkles = Sparkles;
  readonly Check = Check;

  educationList: EducationItem[] = [
    {
      institution: 'University of Mumbai',
      degree: 'Bachelor of Science in Information Technology',
      startYear: '2020',
      endYear: '2024',
      location: 'Mumbai, Maharashtra',
      description: 'Completed my Bachelor of Science in Information Technology from University of Mumbai.',
      achievements: [
        'GPA: 8/10',
      ]
    },
    {
      institution: 'Modern Defence Snr. Secondary School',
      degree: 'Higher Secondary',
      startYear: '2019',
      endYear: '2020',
      location: 'Sheoganj, Rajasthan',
      description: 'Completed my Higher Secondary from Modern Defence Snr. Secondary School.',
      achievements: [
        'Percentage: 73%',
      ]
    }
  ];
}
