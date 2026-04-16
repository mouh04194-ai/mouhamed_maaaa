// ==================== Admin Panel Logic ====================

const DEFAULT_USERNAME = 'admin';
const DEFAULT_PASSWORD = '1234';

let currentEditingId = null;
let currentEditingType = null;

// ==================== Authentication ====================

document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  loginForm.addEventListener('submit', handleLogin);

  // Check if already logged in
  checkLoginStatus();
});

function handleLogin(e) {
  e.preventDefault();
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  if (username === DEFAULT_USERNAME && password === DEFAULT_PASSWORD) {
    sessionStorage.setItem('adminLoggedIn', 'true');
    showAdminDashboard();
  } else {
    alert('بيانات الدخول غير صحيحة!');
  }
}

function checkLoginStatus() {
  if (sessionStorage.getItem('adminLoggedIn')) {
    showAdminDashboard();
  }
}

function showAdminDashboard() {
  document.getElementById('loginModal').classList.remove('active');
  document.getElementById('adminDashboard').classList.remove('hidden');
  initializeAdminPanel();
}

function handleLogout() {
  sessionStorage.removeItem('adminLoggedIn');
  window.location.reload();
}

document.getElementById('logoutBtn')?.addEventListener('click', handleLogout);

// ==================== Tab Navigation ====================

document.querySelectorAll('.menu-item').forEach(item => {
  item.addEventListener('click', () => {
    const tabName = item.getAttribute('data-tab');
    switchTab(tabName);
  });
});

function switchTab(tabName) {
  // Hide all tabs
  document.querySelectorAll('.tab-content').forEach(tab => {
    tab.classList.remove('active');
  });

  // Remove active class from all menu items
  document.querySelectorAll('.menu-item').forEach(item => {
    item.classList.remove('active');
  });

  // Show selected tab
  const tab = document.getElementById(tabName + '-tab');
  if (tab) {
    tab.classList.add('active');
  }

  // Add active class to clicked menu item
  document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
}

// ==================== Initialize Admin Panel ====================

function initializeAdminPanel() {
  // Students
  document.getElementById('addStudentBtn').addEventListener('click', openStudentModal);
  document.getElementById('studentForm').addEventListener('submit', handleStudentSubmit);
  updateAdminStudentsDisplay();

  // Subjects
  document.getElementById('addSubjectBtn').addEventListener('click', openSubjectModal);
  document.getElementById('subjectForm').addEventListener('submit', handleSubjectSubmit);
  updateAdminSubjectsDisplay();

  // Announcements
  document.getElementById('addAnnouncementBtn').addEventListener('click', openAnnouncementModal);
  document.getElementById('announcementForm').addEventListener('submit', handleAnnouncementSubmit);
  updateAnnouncementsAdminDisplay();

  // Top Students
  document.getElementById('saveTopStudentsBtn').addEventListener('click', handleSaveTopStudents);
  populateStudentSelects();

  // Links
  document.getElementById('saveLinksBtn').addEventListener('click', handleSaveLinks);
  loadLinksForm();

  // Settings
  document.getElementById('saveSettingsBtn').addEventListener('click', handleSaveSettings);
  document.getElementById('resetDataBtn').addEventListener('click', handleResetData);
  loadSettingsForm();

  // Modal close buttons
  document.querySelectorAll('.btn-close, .btn-close-modal').forEach(btn => {
    btn.addEventListener('click', closeAllModals);
  });

  // Close modal when clicking outside
  document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeAllModals();
      }
    });
  });
}

// ==================== Modal Management ====================

function closeAllModals() {
  document.querySelectorAll('.modal').forEach(modal => {
    modal.classList.remove('active');
  });
  currentEditingId = null;
  currentEditingType = null;
}

function openModal(modalId) {
  document.getElementById(modalId).classList.add('active');
}

// ==================== Students Management ====================

function openStudentModal(editId = null) {
  currentEditingId = editId;
  currentEditingType = 'student';
  const modal = document.getElementById('studentModal');
  const form = document.getElementById('studentForm');

  if (editId) {
    const students = dataManager.getStudents();
    const student = students.find(s => s.id === editId);
    if (student) {
      document.getElementById('studentModalTitle').textContent = 'تعديل تلميذ';
      document.getElementById('studentName').value = student.name;
      document.getElementById('studentLastName').value = student.lastName;
      document.getElementById('studentGender').value = student.gender;
    }
  } else {
    document.getElementById('studentModalTitle').textContent = 'إضافة تلميذ';
    form.reset();
  }

  openModal('studentModal');
}

function handleStudentSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('studentName').value;
  const lastName = document.getElementById('studentLastName').value;
  const gender = document.getElementById('studentGender').value;

  if (currentEditingId) {
    dataManager.updateStudent(currentEditingId, name, lastName, gender);
  } else {
    dataManager.addStudent(name, lastName, gender);
  }

  closeAllModals();
  updateAdminStudentsDisplay();
  populateStudentSelects();
  uiManager.updateStudentsDisplay();
}

function deleteStudent(id) {
  if (confirm('هل تريد حذف هذا التلميذ؟')) {
    dataManager.deleteStudent(id);
    updateAdminStudentsDisplay();
    populateStudentSelects();
    uiManager.updateStudentsDisplay();
  }
}

function updateAdminStudentsDisplay() {
  const students = dataManager.getStudents();
  const tbody = document.getElementById('adminStudentsTableBody');
  const noMessage = document.getElementById('noAdminStudentsMessage');

  if (students.length === 0) {
    tbody.innerHTML = '';
    noMessage.style.display = 'block';
  } else {
    noMessage.style.display = 'none';
    tbody.innerHTML = students.map((student, index) => `
      <tr>
        <td>${index + 1}</td>
        <td>${student.name}</td>
        <td>${student.lastName}</td>
        <td>${student.gender}</td>
        <td>
          <div class="action-buttons">
            <button class="btn-edit" onclick="openStudentModal(${student.id})">تعديل</button>
            <button class="btn-delete" onclick="deleteStudent(${student.id})">حذف</button>
          </div>
        </td>
      </tr>
    `).join('');
  }
}

// ==================== Subjects Management ====================

function openSubjectModal(editId = null) {
  currentEditingId = editId;
  currentEditingType = 'subject';
  const modal = document.getElementById('subjectModal');
  const form = document.getElementById('subjectForm');

  if (editId) {
    const subjects = dataManager.getSubjects();
    const subject = subjects.find(s => s.id === editId);
    if (subject) {
      document.getElementById('subjectModalTitle').textContent = 'تعديل مادة';
      document.getElementById('subjectName').value = subject.name;
      document.getElementById('subjectCoefficient').value = subject.coefficient;
    }
  } else {
    document.getElementById('subjectModalTitle').textContent = 'إضافة مادة';
    form.reset();
  }

  openModal('subjectModal');
}

function handleSubjectSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('subjectName').value;
  const coefficient = document.getElementById('subjectCoefficient').value;

  if (currentEditingId) {
    dataManager.updateSubject(currentEditingId, name, coefficient);
  } else {
    dataManager.addSubject(name, coefficient);
  }

  closeAllModals();
  updateAdminSubjectsDisplay();
  updateAnnouncementsAdminDisplay();
  populateStudentSelects();
  uiManager.updateSubjectsDisplay();
}

function deleteSubject(id) {
  if (confirm('هل تريد حذف هذه المادة؟')) {
    dataManager.deleteSubject(id);
    updateAdminSubjectsDisplay();
    updateAnnouncementsAdminDisplay();
    uiManager.updateSubjectsDisplay();
  }
}

function updateAdminSubjectsDisplay() {
  const subjects = dataManager.getSubjects();
  const tbody = document.getElementById('adminSubjectsTableBody');
  const noMessage = document.getElementById('noAdminSubjectsMessage');

  if (subjects.length === 0) {
    tbody.innerHTML = '';
    noMessage.style.display = 'block';
  } else {
    noMessage.style.display = 'none';
    tbody.innerHTML = subjects.map((subject, index) => `
      <tr>
        <td>${index + 1}</td>
        <td>${subject.name}</td>
        <td>${subject.coefficient}</td>
        <td>
          <div class="action-buttons">
            <button class="btn-edit" onclick="openSubjectModal(${subject.id})">تعديل</button>
            <button class="btn-delete" onclick="deleteSubject(${subject.id})">حذف</button>
          </div>
        </td>
      </tr>
    `).join('');
  }
}

// ==================== Announcements Management ====================

function openAnnouncementModal(editId = null) {
  currentEditingId = editId;
  currentEditingType = 'announcement';
  const modal = document.getElementById('announcementModal');
  const form = document.getElementById('announcementForm');

  // Populate subject select
  const subjects = dataManager.getSubjects();
  const subjectSelect = document.getElementById('announcementSubject');
  subjectSelect.innerHTML = '<option value="">لا يوجد</option>' + 
    subjects.map(s => `<option value="${s.name}">${s.name}</option>`).join('');

  if (editId) {
    const announcements = dataManager.getAnnouncements();
    const announcement = announcements.find(a => a.id === editId);
    if (announcement) {
      document.getElementById('announcementModalTitle').textContent = 'تعديل إعلان';
      document.getElementById('announcementType').value = announcement.type;
      document.getElementById('announcementSubject').value = announcement.subject;
      document.getElementById('announcementDate').value = announcement.date;
      document.getElementById('announcementDescription').value = announcement.description;
    }
  } else {
    document.getElementById('announcementModalTitle').textContent = 'إضافة إعلان';
    form.reset();
  }

  openModal('announcementModal');
}

function handleAnnouncementSubmit(e) {
  e.preventDefault();
  const type = document.getElementById('announcementType').value;
  const subject = document.getElementById('announcementSubject').value;
  const date = document.getElementById('announcementDate').value;
  const description = document.getElementById('announcementDescription').value;

  if (currentEditingId) {
    dataManager.updateAnnouncement(currentEditingId, type, subject, date, description);
  } else {
    dataManager.addAnnouncement(type, subject, date, description);
  }

  closeAllModals();
  updateAnnouncementsAdminDisplay();
  uiManager.updateAnnouncementsDisplay();
}

function deleteAnnouncement(id) {
  if (confirm('هل تريد حذف هذا الإعلان؟')) {
    dataManager.deleteAnnouncement(id);
    updateAnnouncementsAdminDisplay();
    uiManager.updateAnnouncementsDisplay();
  }
}

function updateAnnouncementsAdminDisplay() {
  const announcements = dataManager.getAnnouncements();
  const container = document.getElementById('announcementsAdminContainer');
  const noMessage = document.getElementById('noAdminAnnouncementsMessage');

  if (announcements.length === 0) {
    container.innerHTML = '';
    noMessage.style.display = 'block';
  } else {
    noMessage.style.display = 'none';
    container.innerHTML = announcements.map(announcement => {
      const date = new Date(announcement.date).toLocaleDateString('ar-DZ');
      const typeClass = announcement.type === 'فرض' ? 'exam' : 
                       announcement.type === 'اختبار' ? 'test' : 'date';
      
      return `
        <div class="announcement-admin-card">
          <div class="announcement-info">
            <span class="announcement-type ${typeClass}">${announcement.type}</span>
            <div class="announcement-title">
              ${announcement.subject ? announcement.subject + ' - ' : ''}${announcement.type}
            </div>
            <div class="announcement-date">📅 ${date}</div>
            ${announcement.description ? `<div class="announcement-description">${announcement.description}</div>` : ''}
          </div>
          <div class="announcement-admin-actions">
            <button class="btn-edit" onclick="openAnnouncementModal(${announcement.id})">تعديل</button>
            <button class="btn-delete" onclick="deleteAnnouncement(${announcement.id})">حذف</button>
          </div>
        </div>
      `;
    }).join('');
  }
}

// ==================== Top Students ====================

function populateStudentSelects() {
  const students = dataManager.getStudents();
  const select = document.getElementById('topStudentSelect');
  
  select.innerHTML = '<option value="">اختر تلميذ</option>' +
    students.map(s => `<option value="${s.name} ${s.lastName}">${s.name} ${s.lastName}</option>`).join('');

  // Load current values
  const topStudent = dataManager.getTopStudent();
  const bestAverage = dataManager.getBestAverage();
  
  if (topStudent) {
    select.value = topStudent;
  }
  
  document.getElementById('bestAverageInput').value = bestAverage;
}

function handleSaveTopStudents() {
  const topStudent = document.getElementById('topStudentSelect').value;
  const bestAverage = document.getElementById('bestAverageInput').value;

  if (!topStudent && !bestAverage) {
    alert('يرجى ملء حقل واحد على الأقل');
    return;
  }

  if (topStudent) {
    dataManager.setTopStudent(topStudent);
  }
  if (bestAverage) {
    dataManager.setBestAverage(bestAverage);
  }

  alert('تم الحفظ بنجاح!');
  uiManager.updateTopStudentsDisplay();
}

// ==================== Links Management ====================

function loadLinksForm() {
  const links = dataManager.getLinks();
  
  document.getElementById('schoolMapUrl').value = links.schoolMap || '';
  document.getElementById('schoolFacebookUrl').value = links.schoolFacebook || '';
  document.getElementById('devFacebookUrl').value = links.devFacebook || '';
  document.getElementById('devInstagramUrl').value = links.devInstagram || '';
  document.getElementById('devTelegramUrl').value = links.devTelegram || '';
}

function handleSaveLinks() {
  const links = {
    schoolMap: document.getElementById('schoolMapUrl').value,
    schoolFacebook: document.getElementById('schoolFacebookUrl').value,
    devFacebook: document.getElementById('devFacebookUrl').value,
    devInstagram: document.getElementById('devInstagramUrl').value,
    devTelegram: document.getElementById('devTelegramUrl').value
  };

  dataManager.updateLinks(links);
  alert('تم حفظ الروابط بنجاح!');
  uiManager.updateLinksDisplay();
}

// ==================== Settings Management ====================

function loadSettingsForm() {
  const settings = dataManager.getSettings();
  
  document.getElementById('siteTitle').value = settings.siteTitle || '';
  document.getElementById('schoolName').value = settings.schoolName || '';
  document.getElementById('className').value = settings.className || '';
  document.getElementById('welcomeMessage').value = settings.welcomeMessage || '';
  document.getElementById('creatorName').value = settings.creatorName || '';
  document.getElementById('helperName').value = settings.helperName || '';
}

function handleSaveSettings() {
  const settings = {
    siteTitle: document.getElementById('siteTitle').value,
    schoolName: document.getElementById('schoolName').value,
    className: document.getElementById('className').value,
    welcomeMessage: document.getElementById('welcomeMessage').value,
    creatorName: document.getElementById('creatorName').value,
    helperName: document.getElementById('helperName').value
  };

  dataManager.updateSettings(settings);
  alert('تم حفظ الإعدادات بنجاح!');
}

function handleResetData() {
  if (confirm('هل أنت متأكد من رغبتك في مسح جميع البيانات؟ هذا الإجراء لا يمكن التراجع عنه!')) {
    dataManager.resetAllData();
    alert('تم مسح جميع البيانات بنجاح!');
    window.location.reload();
  }
}
