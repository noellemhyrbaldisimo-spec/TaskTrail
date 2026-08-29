document.addEventListener('DOMContentLoaded', () => {
  
  function showView(viewId) {
    document.querySelectorAll('.settings-view').forEach(v => v.classList.remove('active'));
    document.getElementById(viewId).classList.add('active');
  }

  document.getElementById('btnGoToNotifPref').addEventListener('click', () => showView('view-notif-pref'));
  document.getElementById('btnGoToTaskPref').addEventListener('click', () => showView('view-task-pref'));
  
  document.querySelectorAll('.btn-back-settings').forEach(btn => {
    btn.addEventListener('click', () => showView('view-settings-main'));
  });

  
  const defaultNotifs = {
    task_reminders: true,
    task_updates: true,
    class_reminders: true,
    schedule_updates: true,
    reviewer_updates: true,
    reviewer_shared: true,
    post_interactions: true,
    new_posts: true
  };

  const savedNotifs = JSON.parse(localStorage.getItem('user_notif_prefs') || JSON.stringify(defaultNotifs));

  document.querySelectorAll('#view-notif-pref input[type="checkbox"]').forEach(input => {
    const key = input.getAttribute('data-type');
    if (savedNotifs[key] !== undefined) {
      input.checked = savedNotifs[key];
    }
    input.addEventListener('change', () => {
      savedNotifs[key] = input.checked;
      localStorage.setItem('user_notif_prefs', JSON.stringify(savedNotifs));
    });
  });

  
  const defaultTasks = {
    defaultView: 'List View',
    showCompleted: true,
    groupBy: 'Priority',
    sortBy: 'Due Date (Earliest)',
    reminderTime: '30 minutes before',
    overdueReminder: false
  };

  const savedTasks = JSON.parse(localStorage.getItem('user_task_prefs') || JSON.stringify(defaultTasks));

  document.getElementById('prefDefaultTaskView').value = savedTasks.defaultView;
  document.getElementById('prefShowCompletedTasks').checked = savedTasks.showCompleted;
  document.getElementById('prefGroupTaskBy').value = savedTasks.groupBy;
  document.getElementById('prefSortTasksBy').value = savedTasks.sortBy;
  document.getElementById('prefDefaultReminderTime').value = savedTasks.reminderTime;
  document.getElementById('prefOverdueReminders').checked = savedTasks.overdueReminder;

  
  document.getElementById('prefDefaultTaskView').addEventListener('change', (e) => {
    savedTasks.defaultView = e.target.value;
    localStorage.setItem('user_task_prefs', JSON.stringify(savedTasks));
  });

  document.getElementById('prefShowCompletedTasks').addEventListener('change', (e) => {
    savedTasks.showCompleted = e.target.checked;
    localStorage.setItem('user_task_prefs', JSON.stringify(savedTasks));
  });

  document.getElementById('prefGroupTaskBy').addEventListener('change', (e) => {
    savedTasks.groupBy = e.target.value;
    localStorage.setItem('user_task_prefs', JSON.stringify(savedTasks));
  });

  document.getElementById('prefSortTasksBy').addEventListener('change', (e) => {
    savedTasks.sortBy = e.target.value;
    localStorage.setItem('user_task_prefs', JSON.stringify(savedTasks));
  });

  document.getElementById('prefDefaultReminderTime').addEventListener('change', (e) => {
    savedTasks.reminderTime = e.target.value;
    localStorage.setItem('user_task_prefs', JSON.stringify(savedTasks));
  });

  document.getElementById('prefOverdueReminders').addEventListener('change', (e) => {
    savedTasks.overdueReminder = e.target.checked;
    localStorage.setItem('user_task_prefs', JSON.stringify(savedTasks));
  });

  
  document.getElementById('settingsLogoutBtn').addEventListener('click', () => {
    if (confirm('Are you sure you want to log out?')) {
      localStorage.removeItem('currentUser');
      window.location.href = 'login.html';
    }
  });
});
