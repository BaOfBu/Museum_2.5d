export const LetterModal = {
  open: false,
  onClose: null as null | (() => void),

  show(onClose: () => void): void {
    const el = document.getElementById('letter-modal');
    if (!el) return;
    this.open = true;
    this.onClose = onClose;
    el.classList.remove('hidden');
  },

  close(): void {
    const el = document.getElementById('letter-modal');
    if (!el || !this.open) return;
    this.open = false;
    el.classList.add('hidden');
    const cb = this.onClose;
    this.onClose = null;
    cb?.();
  },
};

document.getElementById('letter-btn')?.addEventListener('click', () => LetterModal.close());
document.getElementById('letter-close')?.addEventListener('click', () => LetterModal.close());
