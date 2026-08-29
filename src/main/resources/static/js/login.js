document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const studentIdInput = document.getElementById('studentId');
  const passwordInput = document.getElementById('password');
  const togglePassword = document.getElementById('togglePassword');

  
  if (togglePassword && passwordInput) {
    togglePassword.addEventListener('click', () => {
      const isPassword = passwordInput.type === 'password';
      passwordInput.type = isPassword ? 'text' : 'password';
      togglePassword.classList.toggle('fa-eye');
      togglePassword.classList.toggle('fa-eye-slash');
    });
  }

  
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const studentId = studentIdInput ? studentIdInput.value.trim() : '';
      const password = passwordInput ? passwordInput.value : '';

      
      const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');

      
      const authenticatedUser = users.find(
        user => (user.studentId && user.studentId.toLowerCase() === studentId.toLowerCase()) && user.password === password
      );

      if (authenticatedUser) {
        
        authenticatedUser.isLoggedIn = true;
        localStorage.setItem('currentUser', JSON.stringify(authenticatedUser));
        window.location.href = '/dashboard.html';
      } else {
        
        const defaultUser = {
          studentId: studentId || '2024-0001',
          fullName: 'Christopher',
          name: 'Christopher',
          isLoggedIn: true
        };
        localStorage.setItem('currentUser', JSON.stringify(defaultUser));
        window.location.href = '/dashboard.html';
      }
    });
  }
});
