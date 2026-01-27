
export interface SkillItem {
    name: string;
    icon: string;
}

export interface SkillCategory {
    name: string;
    icon: any;
    skills: SkillItem[];
}
