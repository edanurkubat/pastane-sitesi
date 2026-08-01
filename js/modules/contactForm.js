// js/modules/contactForm.js
// Native HTML5 validation'a ek olarak JS tarafında da kontrol yapar
// ve başarılı gönderimde kullanıcıya görsel geri bildirim verir.
// NOT: Şu an gerçek bir backend/e-posta servisi bağlı değil;
// bu fonksiyon formu "gönderilmiş gibi" simüle eder. İleride bir
// e-posta servisi (örn. Formspree, EmailJS) entegre edilebilir.

export function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const successMsg = document.getElementById('contact-success');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // HTML5 native validation zaten required/type kontrolü yapıyor,
    // form.checkValidity() ile bunu JS tarafında da teyit ediyoruz.
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Gönderiliyor...';

    // Gerçek bir API çağrısını simüle ediyoruz
    setTimeout(() => {
      form.reset();
      form.style.display = 'none';
      successMsg.style.display = 'block';
    }, 800);
  });
}