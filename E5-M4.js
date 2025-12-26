const btnXHR = document.getElementById('cargar-xhr');
const btnFetch = document.getElementById('cargar-fetch');
const resultado = document.getElementById('resultado');


function renderizarUsuarios(usuarios) {
  resultado.innerHTML = ''; // limpiar contenido previo

  const ul = document.createElement('ul');

  usuarios.forEach(usuario => {
    const li = document.createElement('li');

    li.innerHTML = `
      <h4>${usuario.name}</h4>
      <p>${usuario.email}</p>
    `;

    ul.appendChild(li);
  });

  resultado.appendChild(ul);
}

btnXHR.addEventListener('click', () => {
  const xhr = new XMLHttpRequest();

  xhr.open('GET', 'https://jsonplaceholder.typicode.com/users', true);

  xhr.onload = function () {
    if (this.status === 200) {
      const usuarios = JSON.parse(this.responseText);
      renderizarUsuarios(usuarios);
    } else {
      console.error('Error XHR:', this.status);
    }
  };

  xhr.onerror = function () {
    console.error('Error de red en XHR');
  };

  xhr.send();
});


btnFetch.addEventListener('click', () => {
  fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => {
      if (!response.ok) {
        throw new Error('Error en la respuesta');
      }
      return response.json();
    })
    .then(usuarios => {
      renderizarUsuarios(usuarios);
    })
    .catch(error => {
      console.error('Error Fetch:', error);
    });
});
