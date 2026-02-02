import { Directive, ElementRef, HostListener, Renderer2, Input } from '@angular/core';

@Directive({
    selector: '[appSpotlight]',
    standalone: true
})
export class SpotlightDirective {
    @Input() spotlightColor = 'rgba(255, 255, 255, 0.15)';

    constructor(private el: ElementRef, private renderer: Renderer2) {
        this.renderer.setStyle(this.el.nativeElement, 'position', 'relative');
        this.renderer.setStyle(this.el.nativeElement, 'overflow', 'hidden');
    }

    @HostListener('mousemove', ['$event'])
    onMouseMove(event: MouseEvent) {
        const rect = this.el.nativeElement.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        this.el.nativeElement.style.setProperty('--mouse-x', `${x}px`);
        this.el.nativeElement.style.setProperty('--mouse-y', `${y}px`);
        this.el.nativeElement.style.setProperty('--spotlight-color', this.spotlightColor);
    }
}
