
let currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
let newUploadedAvatar = '';


if (!currentUser || !currentUser.isLoggedIn) {
  window.location.href = '/login.html';
}


document.addEventListener('DOMContentLoaded', () => {
  renderProfileData();
  setupImageUploader();
  setupPasswordToggles();
});


function renderProfileData() {
  currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');

  const fullName = currentUser.fullName || currentUser.name || 'Student Name';
  const studentId = currentUser.studentId || '2026-00000';
  const email = currentUser.email || 'student@email.com';
  const program = currentUser.program || 'BS Information Technology';
  const yearLevel = currentUser.yearLevel || '1st Year';
  const avatar = currentUser.avatar || currentUser.profilePicture || '';

  
  const dHeroName = document.getElementById('displayHeroName');
  const dHeroProgram = document.getElementById('displayHeroProgram');
  const dHeroStudentId = document.getElementById('displayHeroStudentId');
  if (dHeroName) dHeroName.textContent = fullName;
  if (dHeroProgram) dHeroProgram.textContent = program;
  if (dHeroStudentId) dHeroStudentId.textContent = studentId;

  
  const dFullName = document.getElementById('displayFullName');
  const dEmail = document.getElementById('displayEmail');
  const dAcademicId = document.getElementById('displayAcademicId');
  const dAcademicProgram = document.getElementById('displayAcademicProgram');
  const dAcademicYear = document.getElementById('displayAcademicYear');
  if (dFullName) dFullName.textContent = fullName;
  if (dEmail) dEmail.textContent = email;
  if (dAcademicId) dAcademicId.textContent = studentId;
  if (dAcademicProgram) dAcademicProgram.textContent = program;
  if (dAcademicYear) dAcademicYear.textContent = yearLevel;

  
  const heroAvatarImg = document.getElementById('heroAvatarImg');
  const defaultAvatarIcon = document.getElementById('defaultAvatarIcon');
  if (avatar && heroAvatarImg && defaultAvatarIcon) {
    heroAvatarImg.src = avatar;
    heroAvatarImg.style.display = 'block';
    defaultAvatarIcon.style.display = 'none';
  }
}


function showViewSection(viewId) {
  const views = ['view-profile', 'view-change-password', 'view-edit-profile'];
  views.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.style.display = (id === viewId) ? 'block' : 'none';
      if (id === viewId) el.classList.add('active');
      else el.classList.remove('active');
    }
  });
}


const btnGoToEdit = document.getElementById('btnGoToEdit');
if (btnGoToEdit) {
  btnGoToEdit.addEventListener('click', () => {
    currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');

    document.getElementById('editFullName').value = currentUser.fullName || currentUser.name || '';
    document.getElementById('editEmail').value = currentUser.email || '';
    document.getElementById('editStudentId').value = currentUser.studentId || '';
    document.getElementById('editProgram').value = currentUser.program || '';
    document.getElementById('editYearLevel').value = currentUser.yearLevel || '';

    const avatar = currentUser.avatar || currentUser.profilePicture || '';
    newUploadedAvatar = avatar;

    const preview = document.getElementById('editAvatarPreview');
    const defaultIcon = document.getElementById('editDefaultAvatarIcon');
    if (avatar && preview && defaultIcon) {
      preview.src = avatar;
      preview.style.display = 'block';
      defaultIcon.style.display = 'none';
    }

    showViewSection('view-edit-profile');
  });
}

function cancelEditNow() {
  showViewSection('view-profile');
}

const btnBackToProfile = document.getElementById('btnBackToProfile');
if (btnBackToProfile) {
  btnBackToProfile.addEventListener('click', () => showViewSection('view-profile'));
}


function setupImageUploader() {
  const triggerBtn = document.getElementById('btnTriggerUpload');
  const fileInput = document.getElementById('fileUploadInput');
  const preview = document.getElementById('editAvatarPreview');
  const defaultIcon = document.getElementById('editDefaultAvatarIcon');

  if (triggerBtn && fileInput) {
    triggerBtn.addEventListener('click', () => fileInput.click());
  }

  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          const size = 150;
          canvas.width = size;
          canvas.height = size;

          let sX = 0, sY = 0, sW = img.width, sH = img.height;
          if (img.width > img.height) {
            sX = (img.width - img.height) / 2;
            sW = img.height;
          } else {
            sY = (img.height - img.width) / 2;
            sH = img.width;
          }

          ctx.drawImage(img, sX, sY, sW, sH, 0, 0, size, size);
          newUploadedAvatar = canvas.toDataURL('image/jpeg', 0.7);

          if (preview) {
            preview.src = newUploadedAvatar;
            preview.style.display = 'block';
          }
          if (defaultIcon) defaultIcon.style.display = 'none';
        };
        img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    });
  }
}


function saveProfileNow() {
  const oldStudentId = currentUser.studentId;
  const oldEmail = currentUser.email;

  const fullNameInput = document.getElementById('editFullName');
  const studentIdInput = document.getElementById('editStudentId');
  const emailInput = document.getElementById('editEmail');
  const programInput = document.getElementById('editProgram');
  const yearLevelInput = document.getElementById('editYearLevel');

  const newFullName = fullNameInput ? fullNameInput.value.trim() : '';
  const newStudentId = studentIdInput ? studentIdInput.value.trim() : '';
  const newEmail = emailInput ? emailInput.value.trim() : '';
  const newProgram = programInput ? programInput.value.trim() : '';
  const newYearLevel = yearLevelInput ? yearLevelInput.value.trim() : '';

  if (!newFullName || !newStudentId) {
    alert('Please enter your Full Name and Student ID.');
    return;
  }

  
  currentUser.fullName = newFullName;
  currentUser.name = newFullName;
  currentUser.studentId = newStudentId;
  currentUser.email = newEmail;
  currentUser.program = newProgram;
  currentUser.yearLevel = newYearLevel;
  if (newUploadedAvatar) {
    currentUser.avatar = newUploadedAvatar;
    currentUser.profilePicture = newUploadedAvatar;
  }
  currentUser.isLoggedIn = true;

  
  localStorage.setItem('currentUser', JSON.stringify(currentUser));

  
  let registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
  const userIdx = registeredUsers.findIndex(u => 
    (oldStudentId && u.studentId === oldStudentId) || (oldEmail && u.email === oldEmail)
  );

  if (userIdx !== -1) {
    registeredUsers[userIdx] = { ...registeredUsers[userIdx], ...currentUser };
  } else {
    registeredUsers.push(currentUser);
  }
  localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));

  
  if (oldStudentId && oldStudentId !== newStudentId) {
    const oldSched = localStorage.getItem(`user_schedules_${oldStudentId}`);
    if (oldSched) {
      localStorage.setItem(`user_schedules_${newStudentId}`, oldSched);
      localStorage.removeItem(`user_schedules_${oldStudentId}`);
    }
  }

  alert('Profile updated successfully!');
  renderProfileData();
  showViewSection('view-profile');
}


function setupPasswordToggles() {
  const rowChangePass = document.getElementById('rowGoToChangePassword');
  const btnCancelPass = document.getElementById('btnCancelPassword');
  const btnUpdatePass = document.getElementById('btnUpdatePassword');

  if (rowChangePass) rowChangePass.addEventListener('click', () => showViewSection('view-change-password'));
  if (btnCancelPass) btnCancelPass.addEventListener('click', () => showViewSection('view-profile'));

  if (btnUpdatePass) {
    btnUpdatePass.addEventListener('click', () => {
      const newPass = document.getElementById('inputNewPassword')?.value;
      const confPass = document.getElementById('inputConfirmPassword')?.value;

      if (!newPass || newPass.length < 8) {
        alert('Password must be at least 8 characters.');
        return;
      }
      if (newPass !== confPass) {
        alert('Passwords do not match.');
        return;
      }

      currentUser.password = newPass;
      localStorage.setItem('currentUser', JSON.stringify(currentUser));

      let users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const idx = users.findIndex(u => u.studentId === currentUser.studentId);
      if (idx !== -1) {
        users[idx].password = newPass;
        localStorage.setItem('registeredUsers', JSON.stringify(users));
      }

      alert('Password updated successfully!');
      document.getElementById('inputNewPassword').value = '';
      document.getElementById('inputConfirmPassword').value = '';
      showViewSection('view-profile');
    });
  }

  document.querySelectorAll('.toggle-eye').forEach(eye => {
    eye.addEventListener('click', function() {
      const target = document.getElementById(this.getAttribute('data-target'));
      if (target) {
        target.type = target.type === 'password' ? 'text' : 'password';
        this.classList.toggle('fa-eye');
        this.classList.toggle('fa-eye-slash');
      }
    });
  });
}
