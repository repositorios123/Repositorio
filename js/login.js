document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');

  // Función para limpiar mensajes
  function clearMessages() {
    document.getElementById('errorMsg').textContent = '';
    document.getElementById('registerErrorMsg').textContent = '';
  }

  // Validar que la contraseña tenga al menos 6 caracteres
  function validarPassword(password) {
    return password.length >= 6;
  }

  // Manejo del registro
  registerForm.addEventListener('submit', e => {
    e.preventDefault();

    const username = document.getElementById('regUsername').value.trim().toLowerCase();
    const password = document.getElementById('regPassword').value;
    const msg = document.getElementById('registerErrorMsg');

    clearMessages();

    if (!username || !password) {
      msg.textContent = 'Por favor completa ambos campos.';
      msg.classList.add('error-msg');
      return;
    }

    if (!validarPassword(password)) {
      msg.textContent = 'La contraseña debe tener al menos 6 caracteres.';
      msg.classList.add('error-msg');
      return;
    }

    let users = JSON.parse(localStorage.getItem('users') || '{}');

    if (users[username]) {
      msg.textContent = 'El usuario ya existe.';
      msg.classList.add('error-msg');
      return;
    }

    users[username] = { password };
    localStorage.setItem('users', JSON.stringify(users));

    msg.textContent = 'Registro exitoso. Ahora inicia sesión.';
    msg.classList.remove('error-msg');
    msg.classList.add('success-msg');

    registerForm.reset();

    // Cambiar al login automáticamente
    document.getElementById('chk').checked = true;
  });

  // Manejo del login
  loginForm.addEventListener('submit', e => {
    e.preventDefault();

    const username = document.getElementById('username').value.trim().toLowerCase();
    const password = document.getElementById('password').value;
    const msg = document.getElementById('errorMsg');

    clearMessages();

    let users = JSON.parse(localStorage.getItem('users') || '{}');

    if (!users[username]) {
      msg.textContent = 'Usuario no encontrado.';
      msg.classList.add('error-msg');
      return;
    }

    if (users[username].password !== password) {
      msg.textContent = 'Contraseña incorrecta.';
      msg.classList.add('error-msg');
      return;
    }

    // Guardar sesión
    localStorage.setItem('currentUser', username);
    // Redirigir a la página principal
    window.location.href = 'app.html';
  });
});
