// js/main.js
async function renderPage() {
  try {
    const [headerRes, footerRes] = await Promise.all([
      fetch('templates/header.hbs'),
      fetch('templates/footer.hbs')
    ]);
    const partials = {
      header: await headerRes.text(),
      footer: await footerRes.text()
    };

    const source = document.getElementById('page-template').innerHTML;
    const template = Handlebars.compile(source);
    document.getElementById('app').innerHTML = template({}, { partials });

    // Инициализация UI (если нужно)
    initUI();
  } catch (err) {
    console.error('Ошибка рендеринга:', err);
  }
}

function initUI() {
  // Здесь можно добавить кастомный JS (например, для слайдера на главной)
  // На menu.html он не нужен — всё делает Bootstrap
}

document.addEventListener('DOMContentLoaded', renderPage);