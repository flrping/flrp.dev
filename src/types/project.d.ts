export interface Project {
    name: string;
    tags: string[];
    stack: string[];
    links: ProjectLink[];
    description: string;
    year?: number;
    month?: number;
    endYear?: number;
    endMonth?: number;
    state?: ProjectState;
}

export type ProjectState = 'maintained';

export interface ProjectLink {
    name: string;
    url: string;
}
