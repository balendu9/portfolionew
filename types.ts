
export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface NavItem {
  label: string;
  href: string;
}
