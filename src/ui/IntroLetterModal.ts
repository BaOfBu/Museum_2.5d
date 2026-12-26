export const IntroLetterModal = {
  open: false,
  onClose: null as null | (() => void),

  show(onClose: () => void): void {
    const el = document.getElementById('intro-letter-modal');
    if (!el) return;
    this.open = true;
    this.onClose = onClose;
    el.classList.remove('hidden');
  },

  close(): void {
    const el = document.getElementById('intro-letter-modal');
    if (!el || !this.open) return;
    this.open = false;
    el.classList.add('hidden');
    const cb = this.onClose;
    this.onClose = null;
    cb?.();
  },
};

document.getElementById('intro-letter-btn')?.addEventListener('click', () => IntroLetterModal.close());
