import { Component } from '@angular/core';
import { ArrowBigRightDash, LucideAngularModule, AppWindow, MoveRight } from 'lucide-angular';
import { SocialLinks } from '../../components/social-links/social-links';
import { Experience } from '../../components/experience/experience';
import { Education } from '../../components/education/education';
import { Skills } from '../../components/skills/skills';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.css',
  imports: [LucideAngularModule, SocialLinks, Experience, Education, Skills],
})
export class Home {
  readonly ArrowBigRightDash = ArrowBigRightDash;
  readonly AppWindow = AppWindow;
  readonly ChevronRight = MoveRight;
}
