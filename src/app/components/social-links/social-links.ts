import { Component, OnInit } from '@angular/core';
import { LucideAngularModule, Github, Linkedin, Mail, X } from 'lucide-angular';
import { NavList } from '../../interfaces/NavList';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
    selector: 'app-social-links',
    imports: [LucideAngularModule],
    templateUrl: './social-links.html',
    styleUrl: './social-links.css'
})
export class SocialLinks implements OnInit {
    readonly Github = Github;
    readonly Linkedin = Linkedin;
    readonly X = X;
    readonly Mail = Mail;

    socialList: NavList[] = [];

    private iconMap: { [key: string]: any } = {
        'Github': Github,
        'Linkedin': Linkedin,
        'X': X,
        'Mail': Mail
    };

    constructor(private portfolioService: PortfolioService) { }

    ngOnInit() {
        this.portfolioService.getPortfolioData().subscribe(data => {
            this.socialList = data.socials.map((item: any) => ({
                ...item,
                icon: this.iconMap[item.icon] || Mail // Fallback icon
            }));
        });
    }
}
