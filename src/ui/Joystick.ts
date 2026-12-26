export class Joystick {
  readonly vector = { x: 0, y: 0 };
  private activeId: number | null = null;

  constructor(
    private base: HTMLElement,
    private knob: HTMLElement
  ) {
    base.addEventListener('pointerdown', this.onDown);
    base.addEventListener('pointermove', this.onMove);
    base.addEventListener('pointerup', this.onUp);
    base.addEventListener('pointercancel', this.onUp);
  }

  destroy(): void {
    this.base.removeEventListener('pointerdown', this.onDown);
    this.base.removeEventListener('pointermove', this.onMove);
    this.base.removeEventListener('pointerup', this.onUp);
    this.base.removeEventListener('pointercancel', this.onUp);
  }

  private onDown = (e: PointerEvent): void => {
    this.activeId = e.pointerId;
    this.base.setPointerCapture(e.pointerId);
    this.update(e);
  };

  private onMove = (e: PointerEvent): void => {
    if (e.pointerId !== this.activeId) return;
    this.update(e);
  };

  private onUp = (e: PointerEvent): void => {
    if (e.pointerId !== this.activeId) return;
    this.activeId = null;
    this.vector.x = 0;
    this.vector.y = 0;
    this.knob.style.transform = 'translate(0px, 0px)';
  };

  private update(e: PointerEvent): void {
    const rect = this.base.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    let dx = e.clientX - cx;
    let dy = e.clientY - cy;
    const max = rect.width / 2 - 12;
    const len = Math.hypot(dx, dy);
    if (len < 6) {
      this.vector.x = 0;
      this.vector.y = 0;
      this.knob.style.transform = 'translate(0px, 0px)';
      return;
    }
    if (len > max) {
      dx = (dx / len) * max;
      dy = (dy / len) * max;
    }
    this.vector.x = dx / max;
    this.vector.y = dy / max;
    this.knob.style.transform = `translate(${dx}px, ${dy}px)`;
  }
}
