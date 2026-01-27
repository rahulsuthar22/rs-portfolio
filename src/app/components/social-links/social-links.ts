
import { Component } from '@angular/core';
import { LucideAngularModule, Github, Linkedin, Mail, X } from 'lucide-angular';
import { NavList } from '../../interfaces/NavList';

@Component({
    selector: 'app-social-links',
    imports: [LucideAngularModule],
    templateUrl: './social-links.html',
    styleUrl: './social-links.css'
})
export class SocialLinks {
    readonly Github = Github;
    readonly Linkedin = Linkedin;
    readonly X = X;
    readonly Mail = Mail;

    socialList: NavList[] = [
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
            url: "https://twitter.com/avesh", // Adjusted URL for twitter/x
            icon: X
        },
        {
            name: "Mail",
            url: "mailto:avesh@avesh.com",
            icon: Mail
        }
    ];
}
