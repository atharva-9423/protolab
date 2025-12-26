// Admin Panel JavaScript

class AdminPanel {
    constructor() {
        this.currentSection = 'dashboard';
        this.data = this.loadData();
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupForms();
        this.setupButtons();
        this.setupModals();
        this.updateDashboard();
        this.addDemoData();
    }

    // Data Management
    loadData() {
        const saved = localStorage.getItem('adminPanelData');
        return saved ? JSON.parse(saved) : {
            videos: [],
            notes: [],
            sessions: [],
            homework: [],
            tests: [],
            doubts: [],
            activity: []
        };
    }

    saveData() {
        localStorage.setItem('adminPanelData', JSON.stringify(this.data));
        this.updateDashboard();
    }

    addDemoData() {
        if (this.data.videos.length === 0) {
            // Add demo data if none exists
            this.data.videos = [
                {
                    id: Date.now(),
                    title: 'Introduction to Algebra',
                    description: 'Basic concepts of algebra for beginners',
                    url: 'https://example.com/video1.mp4',
                    duration: 45,
                    category: 'Mathematics',
                    date: new Date().toLocaleDateString()
                }
            ];

            this.data.notes = [
                {
                    id: Date.now() + 1,
                    title: 'Chapter 5: Quadratic Equations',
                    content: 'Understanding quadratic equations and solutions',
                    category: 'Mathematics',
                    file: 'notes.pdf',
                    date: new Date().toLocaleDateString()
                }
            ];

            this.data.sessions = [
                {
                    id: Date.now() + 2,
                    title: 'Doubt Clearing Session',
                    date: '2025-01-05',
                    time: '15:00',
                    duration: 60,
                    link: 'https://meet.google.com/example',
                    description: 'Open session for clarifying doubts',
                    enrolledStudents: 45
                }
            ];

            this.data.doubts = [
                {
                    id: Date.now() + 3,
                    title: 'How to solve complex fractions?',
                    content: 'Can someone explain the method for solving complex fractions?',
                    asker: 'Student Name',
                    status: 'pending',
                    date: new Date().toLocaleDateString()
                }
            ];

            this.saveData();
        }
    }

    // Navigation
    setupNavigation() {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const section = e.currentTarget.getAttribute('data-section');
                this.switchSection(section);
            });
        });
    }

    switchSection(section) {
        // Update navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-section="${section}"]`).classList.add('active');

        // Update content
        document.querySelectorAll('.content-section').forEach(el => {
            el.classList.remove('active');
        });
        document.getElementById(`${section}-section`).classList.add('active');

        // Update page title
        const titles = {
            dashboard: 'Dashboard',
            videos: 'Video Lectures',
            notes: 'Study Notes',
            sessions: 'Live Sessions',
            homework: 'Homework Management',
            tests: 'Tests Management',
            doubts: 'Doubts & Questions'
        };
        document.getElementById('pageTitle').textContent = titles[section];

        this.currentSection = section;
        this.renderSection(section);
    }

    // Form Setup
    setupForms() {
        // Video Form
        document.getElementById('videoForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const video = {
                id: Date.now(),
                title: document.getElementById('videoTitle').value,
                description: document.getElementById('videoDescription').value,
                url: document.getElementById('videoUrl').value,
                duration: document.getElementById('videoDuration').value || 0,
                category: document.getElementById('videoCategory').value,
                date: new Date().toLocaleDateString()
            };
            this.data.videos.push(video);
            this.addActivity(`Added video: ${video.title}`);
            this.saveData();
            this.hideForm('videoForm');
            document.getElementById('videoForm').reset();
            this.renderVideos();
        });

        // Notes Form
        document.getElementById('noteForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const note = {
                id: Date.now(),
                title: document.getElementById('noteTitle').value,
                content: document.getElementById('noteContent').value,
                category: document.getElementById('noteCategory').value,
                file: document.getElementById('noteFile').value || 'notes.pdf',
                date: new Date().toLocaleDateString()
            };
            this.data.notes.push(note);
            this.addActivity(`Added notes: ${note.title}`);
            this.saveData();
            this.hideForm('noteForm');
            document.getElementById('noteForm').reset();
            this.renderNotes();
        });

        // Session Form
        document.getElementById('sessionForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const session = {
                id: Date.now(),
                title: document.getElementById('sessionTitle').value,
                date: document.getElementById('sessionDate').value,
                time: document.getElementById('sessionTime').value,
                duration: document.getElementById('sessionDuration').value,
                link: document.getElementById('sessionLink').value,
                description: document.getElementById('sessionDescription').value,
                enrolledStudents: 0
            };
            this.data.sessions.push(session);
            this.addActivity(`Scheduled session: ${session.title}`);
            this.saveData();
            this.hideForm('sessionForm');
            document.getElementById('sessionForm').reset();
            this.renderSessions();
        });

        // Homework Form
        document.getElementById('homeworkForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const homework = {
                id: Date.now(),
                title: document.getElementById('homeworkTitle').value,
                description: document.getElementById('homeworkDescription').value,
                dueDate: document.getElementById('homeworkDueDate').value,
                points: document.getElementById('homeworkPoints').value || 10,
                file: document.getElementById('homeworkFile').value || 'homework.pdf',
                date: new Date().toLocaleDateString()
            };
            this.data.homework.push(homework);
            this.addActivity(`Assigned homework: ${homework.title}`);
            this.saveData();
            this.hideForm('homeworkForm');
            document.getElementById('homeworkForm').reset();
            this.renderHomework();
        });

        // Test Form
        document.getElementById('testForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const test = {
                id: Date.now(),
                title: document.getElementById('testTitle').value,
                date: document.getElementById('testDate').value,
                time: document.getElementById('testTime').value,
                duration: document.getElementById('testDuration').value,
                totalQuestions: document.getElementById('testTotalQuestions').value,
                totalMarks: document.getElementById('testTotalMarks').value,
                syllabus: document.getElementById('testSyllabus').value,
                createdDate: new Date().toLocaleDateString()
            };
            this.data.tests.push(test);
            this.addActivity(`Created test: ${test.title}`);
            this.saveData();
            this.hideForm('testForm');
            document.getElementById('testForm').reset();
            this.renderTests();
        });
    }

    // Button Setup
    setupButtons() {
        // Add buttons
        document.getElementById('addVideoBtn').addEventListener('click', () => {
            this.showForm('videoFormContainer');
        });

        document.getElementById('addNoteBtn').addEventListener('click', () => {
            this.showForm('noteFormContainer');
        });

        document.getElementById('addSessionBtn').addEventListener('click', () => {
            this.showForm('sessionFormContainer');
        });

        document.getElementById('addHomeworkBtn').addEventListener('click', () => {
            this.showForm('homeworkFormContainer');
        });

        document.getElementById('addTestBtn').addEventListener('click', () => {
            this.showForm('testFormContainer');
        });

        // Cancel buttons
        document.getElementById('cancelVideoBtn').addEventListener('click', () => {
            this.hideForm('videoFormContainer');
        });

        document.getElementById('cancelNoteBtn').addEventListener('click', () => {
            this.hideForm('noteFormContainer');
        });

        document.getElementById('cancelSessionBtn').addEventListener('click', () => {
            this.hideForm('sessionFormContainer');
        });

        document.getElementById('cancelHomeworkBtn').addEventListener('click', () => {
            this.hideForm('homeworkFormContainer');
        });

        document.getElementById('cancelTestBtn').addEventListener('click', () => {
            this.hideForm('testFormContainer');
        });

        // Logout button
        document.getElementById('logoutBtn').addEventListener('click', () => {
            alert('Logged out successfully!');
        });

        // Profile button
        document.getElementById('profileBtn').addEventListener('click', () => {
            alert('Profile settings coming soon!');
        });

        // Notification button
        document.getElementById('notificationBtn').addEventListener('click', () => {
            alert('You have 3 unread notifications!');
        });

        // Doubt filter
        document.getElementById('doubtFilter').addEventListener('change', (e) => {
            this.filterDoubts(e.target.value);
        });
    }

    // Form Helpers
    showForm(formId) {
        document.getElementById(formId).style.display = 'block';
        document.getElementById(formId).scrollIntoView({ behavior: 'smooth' });
    }

    hideForm(formId) {
        document.getElementById(formId).style.display = 'none';
    }

    // Rendering Functions
    renderVideos() {
        const container = document.getElementById('videosList');
        if (this.data.videos.length === 0) {
            container.innerHTML = '<p class="empty-state">No videos uploaded yet</p>';
            return;
        }

        container.innerHTML = this.data.videos.map(video => `
            <div class="item-card">
                <div class="item-header">
                    <h3>${video.title}</h3>
                    <div class="item-meta">${video.category} • ${video.duration} min</div>
                </div>
                <div class="item-body">
                    <p>${video.description}</p>
                    <small style="color: #999;">${video.date}</small>
                </div>
                <div class="item-footer">
                    <button class="item-btn item-btn-view" onclick="adminPanel.viewItem('video', ${video.id})">View</button>
                    <button class="item-btn item-btn-delete" onclick="adminPanel.deleteItem('videos', ${video.id})">Delete</button>
                </div>
            </div>
        `).join('');
    }

    renderNotes() {
        const container = document.getElementById('notesList');
        if (this.data.notes.length === 0) {
            container.innerHTML = '<p class="empty-state">No notes uploaded yet</p>';
            return;
        }

        container.innerHTML = this.data.notes.map(note => `
            <div class="item-card">
                <div class="item-header">
                    <h3>${note.title}</h3>
                    <div class="item-meta">${note.category}</div>
                </div>
                <div class="item-body">
                    <p>${note.content.substring(0, 100)}...</p>
                    <small style="color: #999;">${note.date}</small>
                </div>
                <div class="item-footer">
                    <button class="item-btn item-btn-view" onclick="adminPanel.viewItem('note', ${note.id})">View</button>
                    <button class="item-btn item-btn-delete" onclick="adminPanel.deleteItem('notes', ${note.id})">Delete</button>
                </div>
            </div>
        `).join('');
    }

    renderSessions() {
        const container = document.getElementById('sessionsList');
        if (this.data.sessions.length === 0) {
            container.innerHTML = '<p class="empty-state">No sessions scheduled yet</p>';
            return;
        }

        container.innerHTML = this.data.sessions.map(session => `
            <div class="item-card">
                <div class="item-header">
                    <h3>${session.title}</h3>
                    <div class="item-meta">${session.date} at ${session.time}</div>
                </div>
                <div class="item-body">
                    <p>${session.description}</p>
                    <p><strong>Duration:</strong> ${session.duration} minutes</p>
                    <p><strong>Enrolled Students:</strong> ${session.enrolledStudents}</p>
                </div>
                <div class="item-footer">
                    <button class="item-btn item-btn-view" onclick="adminPanel.viewItem('session', ${session.id})">View</button>
                    <button class="item-btn item-btn-delete" onclick="adminPanel.deleteItem('sessions', ${session.id})">Delete</button>
                </div>
            </div>
        `).join('');
    }

    renderHomework() {
        const container = document.getElementById('homeworkList');
        if (this.data.homework.length === 0) {
            container.innerHTML = '<p class="empty-state">No homework assigned yet</p>';
            return;
        }

        container.innerHTML = this.data.homework.map(hw => `
            <div class="item-card">
                <div class="item-header">
                    <h3>${hw.title}</h3>
                    <div class="item-meta">Due: ${hw.dueDate} • ${hw.points} points</div>
                </div>
                <div class="item-body">
                    <p>${hw.description}</p>
                    <small style="color: #999;">${hw.date}</small>
                </div>
                <div class="item-footer">
                    <button class="item-btn item-btn-view" onclick="adminPanel.viewItem('homework', ${hw.id})">View</button>
                    <button class="item-btn item-btn-delete" onclick="adminPanel.deleteItem('homework', ${hw.id})">Delete</button>
                </div>
            </div>
        `).join('');
    }

    renderTests() {
        const container = document.getElementById('testsList');
        if (this.data.tests.length === 0) {
            container.innerHTML = '<p class="empty-state">No tests created yet</p>';
            return;
        }

        container.innerHTML = this.data.tests.map(test => `
            <div class="item-card">
                <div class="item-header">
                    <h3>${test.title}</h3>
                    <div class="item-meta">${test.date} at ${test.time}</div>
                </div>
                <div class="item-body">
                    <p><strong>Questions:</strong> ${test.totalQuestions} • <strong>Marks:</strong> ${test.totalMarks}</p>
                    <p><strong>Duration:</strong> ${test.duration} minutes</p>
                    <p><strong>Syllabus:</strong> ${test.syllabus.substring(0, 50)}...</p>
                </div>
                <div class="item-footer">
                    <button class="item-btn item-btn-view" onclick="adminPanel.viewItem('test', ${test.id})">View</button>
                    <button class="item-btn item-btn-delete" onclick="adminPanel.deleteItem('tests', ${test.id})">Delete</button>
                </div>
            </div>
        `).join('');
    }

    renderDoubts() {
        const container = document.getElementById('doubtsList');
        if (this.data.doubts.length === 0) {
            container.innerHTML = '<p class="empty-state">No doubts raised yet</p>';
            return;
        }

        container.innerHTML = this.data.doubts.map(doubt => `
            <div class="doubt-card ${doubt.status}">
                <div class="doubt-header">
                    <h3 class="doubt-title">${doubt.title}</h3>
                    <span class="doubt-status ${doubt.status}">${doubt.status.charAt(0).toUpperCase() + doubt.status.slice(1)}</span>
                </div>
                <p class="doubt-asker"><strong>${doubt.asker}</strong> • ${doubt.date}</p>
                <p class="doubt-content">${doubt.content}</p>
                <div class="doubt-actions">
                    <button class="doubt-btn doubt-btn-reply" onclick="adminPanel.viewItem('doubt', ${doubt.id})">Reply</button>
                    ${doubt.status === 'pending' ? `
                        <button class="doubt-btn doubt-btn-resolve" onclick="adminPanel.resolveDoubt(${doubt.id})">Mark Resolved</button>
                    ` : ''}
                </div>
            </div>
        `).join('');
    }

    renderSection(section) {
        switch(section) {
            case 'videos':
                this.renderVideos();
                break;
            case 'notes':
                this.renderNotes();
                break;
            case 'sessions':
                this.renderSessions();
                break;
            case 'homework':
                this.renderHomework();
                break;
            case 'tests':
                this.renderTests();
                break;
            case 'doubts':
                this.renderDoubts();
                break;
        }
    }

    // Dashboard Update
    updateDashboard() {
        document.getElementById('videoCount').textContent = this.data.videos.length;
        document.getElementById('noteCount').textContent = this.data.notes.length;
        document.getElementById('sessionCount').textContent = this.data.sessions.length;
        document.getElementById('homeworkCount').textContent = this.data.homework.length;
        document.getElementById('testCount').textContent = this.data.tests.length;
        document.getElementById('doubtCount').textContent = this.data.doubts.length;

        this.renderActivity();
    }

    // Activity Management
    addActivity(message) {
        this.data.activity.unshift({
            message: message,
            date: new Date().toLocaleString()
        });
        if (this.data.activity.length > 10) {
            this.data.activity.pop();
        }
    }

    renderActivity() {
        const container = document.getElementById('activityList');
        if (this.data.activity.length === 0) {
            container.innerHTML = '<p class="empty-state">No recent activity</p>';
            return;
        }

        container.innerHTML = this.data.activity.map(activity => `
            <div class="activity-item">
                <span>${activity.message}</span>
                <small>${activity.date}</small>
            </div>
        `).join('');
    }

    // Item Management
    viewItem(type, id) {
        alert(`View ${type} with ID: ${id} - Details modal will open here`);
    }

    deleteItem(section, id) {
        if (confirm('Are you sure you want to delete this item?')) {
            this.data[section] = this.data[section].filter(item => item.id !== id);
            this.addActivity(`Deleted item from ${section}`);
            this.saveData();
            this.renderSection(this.currentSection);
        }
    }

    // Doubt Management
    resolveDoubt(id) {
        const doubt = this.data.doubts.find(d => d.id === id);
        if (doubt) {
            doubt.status = 'resolved';
            this.addActivity(`Resolved doubt: ${doubt.title}`);
            this.saveData();
            this.renderDoubts();
        }
    }

    filterDoubts(status) {
        const container = document.getElementById('doubtsList');
        let filtered = this.data.doubts;

        if (status !== 'all') {
            filtered = filtered.filter(d => d.status === status);
        }

        if (filtered.length === 0) {
            container.innerHTML = '<p class="empty-state">No doubts found</p>';
            return;
        }

        container.innerHTML = filtered.map(doubt => `
            <div class="doubt-card ${doubt.status}">
                <div class="doubt-header">
                    <h3 class="doubt-title">${doubt.title}</h3>
                    <span class="doubt-status ${doubt.status}">${doubt.status.charAt(0).toUpperCase() + doubt.status.slice(1)}</span>
                </div>
                <p class="doubt-asker"><strong>${doubt.asker}</strong> • ${doubt.date}</p>
                <p class="doubt-content">${doubt.content}</p>
                <div class="doubt-actions">
                    <button class="doubt-btn doubt-btn-reply" onclick="adminPanel.viewItem('doubt', ${doubt.id})">Reply</button>
                    ${doubt.status === 'pending' ? `
                        <button class="doubt-btn doubt-btn-resolve" onclick="adminPanel.resolveDoubt(${doubt.id})">Mark Resolved</button>
                    ` : ''}
                </div>
            </div>
        `).join('');
    }

    // Modal Setup
    setupModals() {
        document.getElementById('modalCloseBtn').addEventListener('click', () => {
            document.getElementById('editModal').style.display = 'none';
        });

        document.getElementById('detailsCloseBtn').addEventListener('click', () => {
            document.getElementById('detailsModal').style.display = 'none';
        });

        window.addEventListener('click', (e) => {
            const editModal = document.getElementById('editModal');
            const detailsModal = document.getElementById('detailsModal');
            if (e.target === editModal) editModal.style.display = 'none';
            if (e.target === detailsModal) detailsModal.style.display = 'none';
        });
    }
}

// Initialize Admin Panel
const adminPanel = new AdminPanel();

console.log('Admin Panel loaded successfully');
