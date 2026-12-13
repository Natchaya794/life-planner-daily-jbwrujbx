document.addEventListener('DOMContentLoaded', () => {
  const dateElement = document.getElementById('current-date');

  if (dateElement) {
    const today = new Date().toLocaleDateString('th-TH', {
      timeZone: 'Asia/Bangkok',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    dateElement.textContent = today;
  }
});
