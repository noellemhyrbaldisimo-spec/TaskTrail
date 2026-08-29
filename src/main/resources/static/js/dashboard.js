document.addEventListener('DOMContentLoaded', () => {
  
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
  if (!currentUser || !currentUser.isLoggedIn) {
    window.location.href = '/login.html';
    return;
  }

  
  const userKey = currentUser.studentId || currentUser.email || currentUser.name || 'default_user';
  const SCHEDULE_STORAGE_KEY = `user_schedules_${userKey}`;
  const TASK_STORAGE_KEY = `user_tasks_${userKey}`;

  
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

  const currentHour = new Date().getHours();
  let timeGreeting = 'Good Morning';
  if (currentHour >= 12 && currentHour < 18) timeGreeting = 'Good Afternoon';
  else if (currentHour >= 18 || currentHour < 5) timeGreeting = 'Good Evening';

  const greetingHeading = document.getElementById('greetingHeading');
  const userPillName = document.getElementById('userPillName');
  if (greetingHeading) greetingHeading.textContent = `${timeGreeting}, ${displayName}!`;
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

  
  const scheduleListContainer = document.getElementById('dashboardScheduleList');
  const userSchedules = JSON.parse(localStorage.getItem(SCHEDULE_STORAGE_KEY) || '[]');
  const todayClassesCount = document.getElementById('todayClassesCount');

  if (todayClassesCount) {
    todayClassesCount.textContent = userSchedules.length;
  }

  if (scheduleListContainer) {
    if (userSchedules.length === 0) {
      scheduleListContainer.innerHTML = `
        <div style="text-align: center; color: #94a3b8; padding: 32px 0; font-size: 13px;">
          <i class="fa-regular fa-calendar-xmark" style="font-size: 26px; margin-bottom: 8px; display: block; color: #cbd5e1;"></i>
          No classes scheduled yet.
        </div>
      `;
    } else {
      scheduleListContainer.innerHTML = userSchedules.map(item => `
        <div class="schedule-item-row">
          <div class="schedule-time">${item.startTime || item.time}</div>
          <div class="schedule-details">
            <span class="schedule-subject">${item.subject}</span>
            <span class="schedule-room">${item.room} • ${item.day || 'Everyday'}</span>
          </div>
        </div>
      `).join('');
    }
  }

  
  const taskListContainer = document.getElementById('dashboardTasksList');
  const userTasks = JSON.parse(localStorage.getItem(TASK_STORAGE_KEY) || '[]');
  const taskDueCount = document.getElementById('taskDueCount');

  const pendingTasks = userTasks.filter(t => !t.completed);
  if (taskDueCount) {
    taskDueCount.textContent = pendingTasks.length;
  }

  if (taskListContainer) {
    if (userTasks.length === 0) {
      taskListContainer.innerHTML = `
        <div style="text-align: center; color: #94a3b8; padding: 32px 0; font-size: 13px;">
          <i class="fa-regular fa-clipboard" style="font-size: 26px; margin-bottom: 8px; display: block; color: #cbd5e1;"></i>
          No tasks found.
        </div>
      `;
    } else {
      taskListContainer.innerHTML = userTasks.map(task => `
        <div class="task-item-row ${task.completed ? 'task-completed' : ''}">
          <div class="task-left">
            ${task.completed 
              ? '<i class="fa-solid fa-circle-check check-completed-icon"></i>' 
              : '<div class="checkbox-custom"></div>'}
            <span class="task-name">${task.title}</span>
          </div>
          <span class="task-due-tag ${task.tagClass || 'tag-gray'}">${task.dueDateLabel || 'No due date'}</span>
        </div>
      `).join('');
    }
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
