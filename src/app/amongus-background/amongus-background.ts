import { AfterViewInit, Component } from '@angular/core';

@Component({
  selector: 'app-amongus-background',
  imports: [],
  templateUrl: './amongus-background.html',
  styleUrl: './amongus-background.css',
})
export class AmongusBackground implements AfterViewInit {

  ngAfterViewInit(): void {

    const canvas = document.getElementById('star-canvas') as HTMLCanvasElement;
    const ctx = canvas.getContext('2d')!;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();

    const stars: {
      x: number;
      y: number;
      r: number;
      dx: number;
      dy: number;
    }[] = [];

    const starCount = 200;

    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.8,
        dx: (Math.random() - 0.5) * 0.2,
        dy: (Math.random() - 0.5) * 0.2
      });
    }

    const animate = () => {

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "white";

      stars.forEach(star => {

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();

        star.x += star.dx;
        star.y += star.dy;

        if (star.x <= 0 || star.x >= canvas.width) {
          star.dx *= -1;
        }

        if (star.y <= 0 || star.y >= canvas.height) {
          star.dy *= -1;
        }

      });

      requestAnimationFrame(animate);

    };

    animate();

    // Floating icons

    const icons = document.querySelectorAll('.float-item') as NodeListOf<HTMLElement>;

    icons.forEach(icon => {

      icon.style.left = `${Math.random() * 100}%`;
      icon.style.top = `${Math.random() * 100}%`;

      icon.style.animationDelay = `${Math.random() * 10}s`;

      icon.style.animationDuration = `${18 + Math.random() * 12}s`;

      icon.style.transform = `scale(${0.6 + Math.random() * 0.8})`;

    });

    window.addEventListener('resize', resizeCanvas);

  }

}