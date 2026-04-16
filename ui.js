// ==================== UI Management System ====================

class UIManager {
  constructor() {
    this.initializeUI();
  }

  // Initialize UI on page load
  initializeUI() {
    this.updateStudentsDisplay();
    this.updateSubjectsDisplay();
    this.updateAnnouncementsDisplay();
    this.updateTopStudentsDisplay();
    this.updateLinksDisplay();
    this.startClock();
  }

  // ==================== Students Display ====================
  
  updateStudentsDisplay() {
    const students = dataManager.getStudents();
    const stats = dataManager.getStudentStats();
    const tbody = document.getElementById('studentsTableBody');
    const noMessage = document.getElementById('noStudentsMessage');

    // Update stats
    document.getElementById('malesCount').textContent = stats.males;
    document.getElementById('femalesCount').textContent = stats.females;
    document.getElementById('totalCount').textContent = stats.total;

    // Update table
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
        </tr>
      `).join('');
    }
  }

  // ==================== Subjects Display ====================
  
  updateSubjectsDisplay() {
    const subjects = dataManager.getSubjects();
    const grid = document.getElementById('subjectsGrid');
    const noMessage = document.getElementById('noSubjectsMessage');

    if (subjects.length === 0) {
      grid.innerHTML = '';
      noMessage.style.display = 'block';
    } else {
      noMessage.style.display = 'none';
      grid.innerHTML = subjects.map(subject => `
        <div class="subject-card">
          <div class="subject-name">${subject.name}</div>
          <div class="subject-coefficient">المعامل: ${subject.coefficient}</div>
        </div>
      `).join('');
    }
  }

  // ==================== Announcements Display ====================
  
  updateAnnouncementsDisplay() {
    const announcements = dataManager.getAnnouncements();
    const container = document.getElementById('announcementsContainer');
    const noMessage = document.getElementById('noAnnouncementsMessage');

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
          <div class="announcement-card ${typeClass}">
            <span class="announcement-type ${typeClass}">${announcement.type}</span>
            <div class="announcement-title">
              ${announcement.subject ? announcement.subject + ' - ' : ''}${announcement.type}
            </div>
            <div class="announcement-date">📅 ${date}</div>
            ${announcement.description ? `<div class="announcement-description">${announcement.description}</div>` : ''}
          </div>
        `;
      }).join('');
    }
  }

  // ==================== Top Students Display ====================
  
  updateTopStudentsDisplay() {
    const topStudent = dataManager.getTopStudent();
    const bestAverage = dataManager.getBestAverage();

    document.getElementById('topStudent').textContent = topStudent || '-';
    document.getElementById('bestAverage').textContent = bestAverage || '-';
  }

  // ==================== Links Display ====================
  
  updateLinksDisplay() {
    const links = dataManager.getLinks();

    document.getElementById('schoolMapLink').href = links.schoolMap || '#';
    document.getElementById('schoolFacebookLink').href = links.schoolFacebook || '#';
    document.getElementById('developerFacebookLink').href = links.devFacebook || '#';
    document.getElementById('developerInstagramLink').href = links.devInstagram || '#';
    document.getElementById('developerTelegramLink').href = links.devTelegram || '#';

    // Disable links if not set
    if (!links.schoolMap) document.getElementById('schoolMapLink').style.pointerEvents = 'none';
    if (!links.schoolFacebook) document.getElementById('schoolFacebookLink').style.pointerEvents = 'none';
    if (!links.devFacebook) document.getElementById('developerFacebookLink').style.pointerEvents = 'none';
    if (!links.devInstagram) document.getElementById('developerInstagramLink').style.pointerEvents = 'none';
    if (!links.devTelegram) document.getElementById('developerTelegramLink').style.pointerEvents = 'none';
  }

  // ==================== Digital Clock ====================
  
  startClock() {
    const updateClock = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const seconds = String(now.getSeconds()).padStart(2, '0');
      document.getElementById('clockDisplay').textContent = `${hours}:${minutes}:${seconds}`;
    };

    updateClock();
    setInterval(updateClock, 1000);
  }

  // ==================== Refresh All ==================== 
  
  refreshAll() {
    this.updateStudentsDisplay();
    this.updateSubjectsDisplay();
    this.updateAnnouncementsDisplay();
    this.updateTopStudentsDisplay();
    this.updateLinksDisplay();
  }
}

// Create global instance
const uiManager = new UIManager();
