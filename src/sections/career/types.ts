export type StarMagnitude = 1 | 2 | 3;

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectTask {
  text: string;
  details?: string[];
}

export interface Project {
  title: string;
  // 하늘의 별 아래에 표시할 짧은 이름
  short: string;
  // 작업량·중요도 등급: 1(가장 큼) ~ 3. 별의 크기와 밝기에 반영된다
  magnitude: StarMagnitude;
  icon: React.ReactNode;
  description: string;
  tasks: ProjectTask[];
  links?: ProjectLink[];
}

export interface Experience {
  id: string;
  company: string;
  companyDescription: string;
  period: string;
  role: string;
  roleDescription: string;
  icon: string;
  skills: string[];
  projects: Project[];
}
