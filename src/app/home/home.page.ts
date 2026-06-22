import { Component, AfterViewInit, HostListener } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IonContent } from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonContent, RouterLink]
})
export class HomePage implements AfterViewInit {
  private ppanim: NodeListOf<Element> | null = null;
  private winHeight = 0;

  constructor(private route: ActivatedRoute) {}

  ngAfterViewInit(): void {
    this.init();
    this.chkpos();

    // Escucha cambios en el fragment (#inicio, #helptin, #us)
    this.route.fragment.subscribe(fragment => {
      if (fragment) {
        // pequeño delay para asegurar que el DOM ya está pintado
        setTimeout(() => {
          const el = document.getElementById(fragment);
          el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    });
  }

  private init(): void {
    this.ppanim = document.querySelectorAll('.animstate');
    this.winHeight = window.innerHeight;
  }

  private chkpos(): void {
    if (!this.ppanim) return;
    for (let i = 0; i < this.ppanim.length; i++) {
      const elnh = this.ppanim[i];
      const posfromtop = elnh.getBoundingClientRect().top;
      if (posfromtop - this.winHeight <= 0) {
        elnh.classList.add('pulse-circle');
      }
    }
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.chkpos();
  }

  @HostListener('window:resize')
  onResize(): void {
    this.init();
  }
}