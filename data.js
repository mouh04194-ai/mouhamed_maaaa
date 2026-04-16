// ==================== Data Management System ====================

class DataManager {
  constructor() {
    this.storageKey = 'momodev_data';
    this.initializeData();
  }

  // Initialize default data
  initializeData() {
    if (!this.getData()) {
      const defaultData = {
        students: [],
        subjects: [],
        announcements: [],
        topStudent: '',
        bestAverage: '',
        links: {
          schoolMap: '',
          schoolFacebook: '',
          devFacebook: '',
          devInstagram: '',
          devTelegram: ''
        },
        settings: {
          siteTitle: 'نظام إدارة قسم جذع مشترك علمي 3',
          schoolName: 'ثانوية أسماء بنت أبي بكر',
          className: 'جذع مشترك علمي 3',
          welcomeMessage: 'مرحباً بكم في الصفحة الرسمية للقسم',
          creatorName: 'معروفي محمد',
          helperName: 'بركاني لقمان'
        }
      };
      this.saveData(defaultData);
    }
  }

  // Get all data
  getData() {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : null;
  }

  // Save all data
  saveData(data) {
    localStorage.setItem(this.storageKey, JSON.stringify(data));
  }

  // ==================== Students Management ====================
  
  getStudents() {
    const data = this.getData();
    return data ? data.students : [];
  }

  addStudent(name, lastName, gender) {
    const data = this.getData();
    const student = {
      id: Date.now(),
      name,
      lastName,
      gender
    };
    data.students.push(student);
    this.saveData(data);
    return student;
  }

  updateStudent(id, name, lastName, gender) {
    const data = this.getData();
    const student = data.students.find(s => s.id === id);
    if (student) {
      student.name = name;
      student.lastName = lastName;
      student.gender = gender;
      this.saveData(data);
    }
    return student;
  }

  deleteStudent(id) {
    const data = this.getData();
    data.students = data.students.filter(s => s.id !== id);
    this.saveData(data);
  }

  getStudentStats() {
    const students = this.getStudents();
    const males = students.filter(s => s.gender === 'ذكر').length;
    const females = students.filter(s => s.gender === 'أنثى').length;
    return {
      males,
      females,
      total: students.length
    };
  }

  // ==================== Subjects Management ====================
  
  getSubjects() {
    const data = this.getData();
    return data ? data.subjects : [];
  }

  addSubject(name, coefficient) {
    const data = this.getData();
    const subject = {
      id: Date.now(),
      name,
      coefficient: parseInt(coefficient)
    };
    data.subjects.push(subject);
    this.saveData(data);
    return subject;
  }

  updateSubject(id, name, coefficient) {
    const data = this.getData();
    const subject = data.subjects.find(s => s.id === id);
    if (subject) {
      subject.name = name;
      subject.coefficient = parseInt(coefficient);
      this.saveData(data);
    }
    return subject;
  }

  deleteSubject(id) {
    const data = this.getData();
    data.subjects = data.subjects.filter(s => s.id !== id);
    this.saveData(data);
  }

  // ==================== Announcements Management ====================
  
  getAnnouncements() {
    const data = this.getData();
    return data ? data.announcements : [];
  }

  addAnnouncement(type, subject, date, description) {
    const data = this.getData();
    const announcement = {
      id: Date.now(),
      type,
      subject: subject || '',
      date,
      description,
      createdAt: new Date().toISOString()
    };
    data.announcements.push(announcement);
    this.saveData(data);
    return announcement;
  }

  updateAnnouncement(id, type, subject, date, description) {
    const data = this.getData();
    const announcement = data.announcements.find(a => a.id === id);
    if (announcement) {
      announcement.type = type;
      announcement.subject = subject || '';
      announcement.date = date;
      announcement.description = description;
      this.saveData(data);
    }
    return announcement;
  }

  deleteAnnouncement(id) {
    const data = this.getData();
    data.announcements = data.announcements.filter(a => a.id !== id);
    this.saveData(data);
  }

  // ==================== Top Students ====================
  
  setTopStudent(studentName) {
    const data = this.getData();
    data.topStudent = studentName;
    this.saveData(data);
  }

  getTopStudent() {
    const data = this.getData();
    return data ? data.topStudent : '';
  }

  setBestAverage(studentName) {
    const data = this.getData();
    data.bestAverage = studentName;
    this.saveData(data);
  }

  getBestAverage() {
    const data = this.getData();
    return data ? data.bestAverage : '';
  }

  // ==================== Links Management ====================
  
  getLinks() {
    const data = this.getData();
    return data ? data.links : {};
  }

  updateLinks(links) {
    const data = this.getData();
    data.links = links;
    this.saveData(data);
  }

  // ==================== Settings Management ====================
  
  getSettings() {
    const data = this.getData();
    return data ? data.settings : {};
  }

  updateSettings(settings) {
    const data = this.getData();
    data.settings = settings;
    this.saveData(data);
  }

  // ==================== Reset Data ====================
  
  resetAllData() {
    localStorage.removeItem(this.storageKey);
    this.initializeData();
  }
}

// Create global instance
const dataManager = new DataManager();
