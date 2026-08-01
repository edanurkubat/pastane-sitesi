// js/modules/accordion.js
// SSS verisini native <details>/<summary> elementleriyle render eder.
// <details> kullanmamızın sebebi: JS olmadan da çalışması (erişilebilirlik),
// ekran okuyucularla native uyumu ve klavye ile kullanılabilir olmasıdır.

import { faqCategories } from '../data/faq.js';

function createFaqItem(item) {
  const details = document.createElement('details');
  details.className = 'faq-item';

  details.innerHTML = `
    <summary class="faq-item__question">
      ${item.question}
      <span class="faq-item__icon">+</span>
    </summary>
    <div class="faq-item__answer">
      <p>${item.answer}</p>
    </div>
  `;

  return details;
}

function createCategoryBlock(categoryData) {
  const block = document.createElement('div');
  block.className = 'faq-category';

  const title = document.createElement('h3');
  title.className = 'faq-category__title';
  title.textContent = categoryData.category;
  block.appendChild(title);

  categoryData.items.forEach((item) => {
    block.appendChild(createFaqItem(item));
  });

  return block;
}

export function renderFaq() {
  const container = document.getElementById('faq-container');
  if (!container) return;

  faqCategories.forEach((categoryData) => {
    container.appendChild(createCategoryBlock(categoryData));
  });

  // Aynı anda yalnızca bir sorunun açık kalmasını istersen (opsiyonel davranış):
  container.addEventListener('toggle', (e) => {
    if (e.target.tagName !== 'DETAILS' || !e.target.open) return;

    const allDetails = container.querySelectorAll('details');
    allDetails.forEach((d) => {
      if (d !== e.target) d.open = false;
    });
  }, true);
}