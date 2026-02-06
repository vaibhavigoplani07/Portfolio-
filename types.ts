
export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
}

export interface Skill {
  title: string;
  items: string[];
  icon: string;
}

export enum Theme {
  LIGHT = 'light',
  DARK = 'dark'
}
