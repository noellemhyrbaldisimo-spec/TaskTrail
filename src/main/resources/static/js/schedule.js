document.addEventListener('DOMContentLoaded', () => {
  
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
  if (!currentUser || !currentUser.isLoggedIn) {
    window.location.href = '/login.html';
    return;
  }

  
  const userKey = currentUser.studentId || currentUser.email || currentUser.name || 'default_user';
  const SCHEDULE_STORAGE_KEY = `user_schedules_${userKey}`;

  
  let displayName = 'Student';
  if (currentUser.fullName) {
    displayName = currentUser.fullName.trim().split(' ')[0];
  } else if (currentUser.name) {
    displayName = currentUser.name.trim().split(' ')[0];
  }

  const userAvatarImg = document.getElementById('userAvatarImg');
  const defaultAvatarIcon = document.getElementById('defaultAvatarIcon');
  const profileImgSrc = currentUser.avatar || currentUser.profilePicture || currentUser.imageUrl;

  if (profileImgSrc && userAvatarImg && defaultAvatarIcon) {
    userAvatarImg.src = profileImgSrc;
    userAvatarImg.style.display = 'block';
    defaultAvatarIcon.style.display = 'none';
  }

  const userPillName = document.getElementById('userPillName');
  if (userPillName) userPillName.textContent = displayName;

  
  const userMenuBtn = document.getElementById('userMenuBtn');
  const profileDropdown = document.getElementById('profileDropdown');
  const userPillWrapper = document.querySelector('.user-pill-wrapper');
  const notificationBtn = document.getElementById('notificationBtn');
  const notifDropdown = document.getElementById('notifDropdown');

  if (userMenuBtn && profileDropdown) {
    userMenuBtn.addEventListener('click', (e) => {
      if (e.target.closest('.dropdown-item')) return;
      e.stopPropagation();
      const isOpen = profileDropdown.classList.toggle('show');
      if (userPillWrapper) userPillWrapper.classList.toggle('active', isOpen);
      if (notifDropdown) notifDropdown.classList.remove('show');
    });
  }

  if (notificationBtn && notifDropdown) {
    notificationBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      notifDropdown.classList.toggle('show');
      if (profileDropdown) profileDropdown.classList.remove('show');
      if (userPillWrapper) userPillWrapper.classList.remove('active');
    });
  }

  
  const createSchedModalOverlay = document.getElementById('createSchedModalOverlay');
  const scheduleEmptyState = document.getElementById('scheduleEmptyState');
  const scheduleSummaryWrapper = document.getElementById('scheduleSummaryWrapper');
  const summaryItemsList = document.getElementById('summaryItemsList');
  const welcomeToast = document.getElementById('welcomeToast');

  const btnOpenAddModal = document.getElementById('btnOpenAddModal');
  const btnCloseModal = document.getElementById('btnCloseModal');
  const btnCancelModal = document.getElementById('btnCancelModal');
  const btnSaveSchedule = document.getElementById('btnSaveSchedule');
  const scheduleForm = document.getElementById('scheduleForm');

  
  let savedSchedules = JSON.parse(localStorage.getItem(SCHEDULE_STORAGE_KEY) || '[]');

  function renderScheduleUI() {
    if (savedSchedules.length === 0) {
      scheduleSummaryWrapper.style.display = 'none';
      scheduleEmptyState.style.display = 'flex';
      if (welcomeToast) welcomeToast.style.display = 'flex';
    } else {
      scheduleEmptyState.style.display = 'none';
      scheduleSummaryWrapper.style.display = 'block';
      if (welcomeToast) welcomeToast.style.display = 'none';

      summaryItemsList.innerHTML = savedSchedules.map((item, index) => `
        <div class="summary-item-row">
          <div class="summary-item-left">
            <span class="summary-color-dot dot-${(index % 4) + 1}"></span>
            <span class="summary-subject-name">${item.subject}</span>
          </div>
          <div class="summary-room-text">${item.room}</div>
          <div class="summary-day-text">${item.day || 'Mon-Fri'}</div>
          <div class="summary-time-pill pill-${(index % 4) + 1}">${item.startTime || item.time}</div>
        </div>
      `).join('');
    }
  }

  
  if (savedSchedules.length === 0 && createSchedModalOverlay) {
    createSchedModalOverlay.style.display = 'flex';
  }
  renderScheduleUI();

  
  function hideModal() {
    createSchedModalOverlay.style.display = 'none';
    renderScheduleUI();
  }

  if (btnCloseModal) btnCloseModal.addEventListener('click', hideModal);
  if (btnCancelModal) btnCancelModal.addEventListener('click', hideModal);

  if (btnOpenAddModal) {
    btnOpenAddModal.addEventListener('click', () => {
      createSchedModalOverlay.style.display = 'flex';
    });
  }

  
  if (btnSaveSchedule) {
    btnSaveSchedule.addEventListener('click', () => {
      const subject = document.getElementById('schedSubject').value.trim();
      const room = document.getElementById('schedRoom').value.trim();
      const day = document.getElementById('schedDay').value.trim();
      const startTime = document.getElementById('schedStartTime').value.trim();
      const endTime = document.getElementById('schedEndTime').value.trim();
      const notes = document.getElementById('schedNotes').value.trim();

      if (!subject || !room || !startTime) {
        alert('Please fill in Subject, Room, and Start Time.');
        return;
      }

      const newSchedule = {
        subject,
        room,
        day: day || 'Everyday',
        startTime,
        time: startTime,
        endTime,
        notes
      };

      savedSchedules.push(newSchedule);
      localStorage.setItem(SCHEDULE_STORAGE_KEY, JSON.stringify(savedSchedules));

      if (scheduleForm) scheduleForm.reset();
      createSchedModalOverlay.style.display = 'none';
      renderScheduleUI();
    });
  }

  
  const btnViewAllClasses = document.getElementById('btnViewAllClasses');
  const allClassesModalOverlay = document.getElementById('allClassesModalOverlay');
  const btnCloseAllModal = document.getElementById('btnCloseAllModal');
  const allClassesListFull = document.getElementById('allClassesListFull');

  function renderAllClassesFull() {
    if (!allClassesListFull) return;
    const current = JSON.parse(localStorage.getItem(SCHEDULE_STORAGE_KEY) || '[]');

    if (current.length === 0) {
      allClassesListFull.innerHTML = `<p style="text-align:center; color:#94a3b8; padding:24px;">No enrolled classes found.</p>`;
      return;
    }

    allClassesListFull.innerHTML = current.map((item, index) => `
      <div class="all-class-item-row">
        <div class="all-class-left">
          <span class="summary-color-dot dot-${(index % 4) + 1}"></span>
          <div>
            <h4 class="summary-subject-name">${item.subject}</h4>
            <span class="summary-room-text">${item.room} • ${item.day || 'Mon-Fri'}</span>
          </div>
        </div>
        <div style="display:flex; align-items:center; gap:14px;">
          <span class="summary-time-pill pill-${(index % 4) + 1}">${item.startTime || item.time}</span>
          <button type="button" class="btn-delete-class" data-index="${index}" title="Remove Class">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </div>
    `).join('');

    allClassesListFull.querySelectorAll('.btn-delete-class').forEach(btn => {
      btn.addEventListener('click', function() {
        const idx = parseInt(this.getAttribute('data-index'), 10);
        savedSchedules.splice(idx, 1);
        localStorage.setItem(SCHEDULE_STORAGE_KEY, JSON.stringify(savedSchedules));
        renderScheduleUI();
        renderAllClassesFull();
      });
    });
  }

  if (btnViewAllClasses && allClassesModalOverlay) {
    btnViewAllClasses.addEventListener('click', () => {
      renderAllClassesFull();
      allClassesModalOverlay.style.display = 'flex';
    });
  }

  if (btnCloseAllModal && allClassesModalOverlay) {
    btnCloseAllModal.addEventListener('click', () => {
      allClassesModalOverlay.style.display = 'none';
    });
  }

  
  const btnCloseToast = document.getElementById('btnCloseToast');
  if (btnCloseToast && welcomeToast) {
    btnCloseToast.addEventListener('click', () => {
      welcomeToast.style.display = 'none';
    });
  }

  
  document.addEventListener('click', (e) => {
    if (userMenuBtn && profileDropdown) {
      if (!userMenuBtn.contains(e.target) && !profileDropdown.contains(e.target)) {
        profileDropdown.classList.remove('show');
        if (userPillWrapper) userPillWrapper.classList.remove('active');
      }
    }
    if (notificationBtn && notifDropdown) {
      if (!notificationBtn.contains(e.target) && !notifDropdown.contains(e.target)) {
        notifDropdown.classList.remove('show');
      }
    }
  });

  const dropdownLogoutBtn = document.getElementById('dropdownLogoutBtn');
  if (dropdownLogoutBtn) {
    dropdownLogoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (confirm('Are you sure you want to log out?')) {
        localStorage.removeItem('currentUser');
        window.location.href = '/login.html';
      }
    });
  }
});
