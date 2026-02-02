import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Project } from '../interfaces/Project';
import { SkillCategory } from '../interfaces/SkillCategory';
import { EducationItem } from '../interfaces/EducationItem';

export interface PortfolioData {
    projects: Project[];
    experience: any[]; // Define interface if strictly needed, or use any/interface in component
    education: EducationItem[];
    skills: any[];
    socials: any[];
}

@Injectable({
    providedIn: 'root'
})
export class PortfolioService {

    private dataUrl = 'data.json'; // URL to JSON file

    constructor(private http: HttpClient) { }

    getPortfolioData(): Observable<PortfolioData> {
        return this.http.get<PortfolioData>(this.dataUrl);
    }
}
