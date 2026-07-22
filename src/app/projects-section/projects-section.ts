import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ProjectsModel } from '../models/projects-model';

@Component({
  selector: 'app-projects-section',
  imports: [CommonModule],
  templateUrl: './projects-section.html',
  styleUrl: './projects-section.css',
})
export class ProjectsSection {
    projectsList: ProjectsModel[] = [
        {
          title: 'Book Champ API',
          description: 'A microservice API built with Kafka and Redis.',
          imageRef: 'devicon-github-original',
          githubLink: 'https://github.com/ScarZeus/BookStoreMicroservices',
          id: 0
        },
        {
          title: 'Cattlosis',
          description: 'A Cattle Breeed Detection Model developed by fine tuning MobilenetV2',
          imageRef: 'devicon-github-original',
          githubLink: 'https://github.com/ScarZeus/cattle-breed-detection-using-mobilenetV2',
          id: 1
        },
        {
          id:2,
          title:'DriveNShop API',
          description: 'A Ecommerce API that is secured by Google OAuth 2.0 and JWT',
          imageRef:'devicon-github-original',
          githubLink: 'https://github.com/ScarZeus/DriveNShop',
        },
        {
          id:3,
          title:'EmoEye',
          description: 'A CNN model that is fine tunned for Emotion Detection',
          imageRef:'devicon-github-original',
          githubLink: 'https://github.com/ScarZeus/EmotionDetection-with-CNN',
        },
        {
          id:4,
          title:'Phi-3 RAG Engine',
          description: 'A RAG Engine That Answers Question from Shared Documents',
          imageRef:'devicon-github-original',
          githubLink: 'https://github.com/ScarZeus/phi3-rag-engine',
        },
        {
          id:5,
          title:'Chat Application API',
          description: 'A Chat API that uses Websocket connection for a full duplex Communication',
          imageRef: 'devicon-github-original',
          githubLink: 'https://github.com/ScarZeus/ChatApplication'
        }
    ];
}
