const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
const formStatus = document.querySelector<HTMLElement>('[data-form-status]');

form?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const submitButton = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  if (!submitButton) return;

  submitButton.disabled = true;
  submitButton.textContent = 'Sending...';
  if (formStatus) formStatus.textContent = '';

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) throw new Error('Form submission failed');
    form.reset();
    if (formStatus) {
      formStatus.textContent = 'Thanks! Your message has been sent.';
      formStatus.className = 'mt-4 text-sm font-medium text-emerald-500';
    }
  } catch {
    if (formStatus) {
      formStatus.textContent = 'Sorry, the message could not be sent. Please email me directly.';
      formStatus.className = 'mt-4 text-sm font-medium text-red-500';
    }
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = 'Send Message';
  }
});
