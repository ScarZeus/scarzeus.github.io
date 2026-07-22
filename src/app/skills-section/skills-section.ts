import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Skills } from '../models/skills';

@Component({
  selector: 'app-skills-section',
  imports: [CommonModule],
  templateUrl: './skills-section.html',
  styleUrl: './skills-section.css',
})
export class SkillsSection {
  SkillsList: Skills[] =[
  { id: 1, imageRef: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg', title: 'Spring',
    funnyQuote: "Spring Boot: My go-to engine for scalable, production-ready backends." },

  { id: 2, imageRef: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg', title: 'Docker',
    funnyQuote: "Docker: Packaging my apps so they behave the same everywhere." },

  { id: 3, imageRef: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg', title: 'Git',
    funnyQuote: "Git: Saving me from my own mistakes since day one." },

  { id: 4, imageRef: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg', title: 'GitHub',
    funnyQuote: "GitHub: Where my code lives… and occasionally cries." },

  { id: 5, imageRef: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg', title: 'Java',
    funnyQuote: "Java: Powering robust backends with the energy of a thousand JVMs." },

  { id: 6, imageRef: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/angular/angular-original.svg', title: 'Angular',
    funnyQuote: "Angular: I respect it… from the server-side." },


  { id: 7, imageRef: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg', title: 'TypeScript',
    funnyQuote: "TypeScript: Turning my backend Node code into disciplined citizens." },

  { id: 8, imageRef: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg', title: 'Redis',
    funnyQuote: "Redis: Because milliseconds matter and RAM is faster than feelings." },

  { id: 9, imageRef: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg', title: 'PostgreSQL',
    funnyQuote: "PostgreSQL: The reliable database that never ghosts me." },

  { id: 10, imageRef: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apachekafka/apachekafka-original.svg', title: 'Kafka',
    funnyQuote: "Kafka: Turning event streams into pure backend magic." }
]
}
