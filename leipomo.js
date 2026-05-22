document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('image-container');

  // Haetaan kuvat JSON-rajapinnasta
  fetch('https://picsum.photos/v2/list?page=1&limit=6')
    .then(response => response.json())
    .then(data => {
      data.forEach(item => {
        const col = document.createElement('div');
        col.className = 'col-12 col-sm-6 col-md-4 mb-4';

        col.innerHTML = `
          <div class="card h-100 shadow-sm">
            <img src="${item.download_url}" class="card-img-top" alt="Kuva: ${item.author}">
            <div class="card-body">
              <h5 class="card-title">${item.author}</h5>
              <p class="card-text">Kuvan ID: ${item.id}</p>
            </div>
          </div>
        `;
        container.appendChild(col);
      });
    })
    .catch(err => {
      container.innerHTML = '<p>Virhe datan latauksessa.</p>';
      console.error('JSON-virhe:', err);
    });
});