// Check if user is logged in on page load
document.addEventListener('DOMContentLoaded', function() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const userName = localStorage.getItem('userName');

    if (isLoggedIn === 'true' && userName) {
        showMainContent(userName);
    } else {
        showLoginScreen();
    }
});

// Function to show login screen
function showLoginScreen() {
    document.getElementById('login-screen').style.display = 'flex';
    document.getElementById('register-screen').style.display = 'none';
    document.getElementById('main-content').style.display = 'none';
}

// Function to show register screen
function showRegister() {
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('register-screen').style.display = 'flex';
    document.getElementById('main-content').style.display = 'none';
}

// Function to show login screen from register
function showLogin() {
    document.getElementById('login-screen').style.display = 'flex';
    document.getElementById('register-screen').style.display = 'none';
    document.getElementById('main-content').style.display = 'none';
}

// Function to show main content after login
function showMainContent(userName) {
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('register-screen').style.display = 'none';
    document.getElementById('main-content').style.display = 'block';
    document.getElementById('user-info').textContent = `Bienvenue, ${userName}`;
}

// Function to logout
function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userName');
    showLoginScreen();
}

// Global variables for templates and preview
let selectedTemplate = 'modern';
let portfolioData = {};

// Function to select template (removed as template selection is no longer used)
function selectTemplate(template) {
    selectedTemplate = template;
}

// Function to update live preview (removed as per user request)
function updatePreview() {
    // Live preview functionality removed
}

// Function to generate template-specific preview
function generateTemplatePreview(template, data) {
    switch(template) {
        case 'modern':
            return generateModernTemplate(data);
        case 'classic':
            return generateClassicTemplate(data);
        case 'creative':
            return generateCreativeTemplate(data);
        default:
            return generateModernTemplate(data);
    }
}

// Modern template
function generateModernTemplate(data) {
    return `
        <div class="modern-template">
            <div class="modern-header">
                <h1>${data.name}</h1>
                <div class="modern-contact">
                    <p>${data.email} ${data.phone ? '• ' + data.phone : ''}</p>
                </div>
            </div>
            <div class="modern-bio">
                <p>${data.bio}</p>
            </div>
            <div class="modern-skills">
                <h3>Compétences</h3>
                <div class="skills-grid">
                    ${data.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                </div>
            </div>
            ${data.experience ? `
            <div class="modern-section">
                <h3>Expérience</h3>
                <p>${data.experience}</p>
            </div>
            ` : ''}
            ${data.projects ? `
            <div class="modern-section">
                <h3>Projets</h3>
                <p>${data.projects}</p>
            </div>
            ` : ''}
        </div>
    `;
}

// Classic template
function generateClassicTemplate(data) {
    return `
        <div class="classic-template">
            <div class="classic-header">
                <h1>${data.name}</h1>
                <div class="classic-contact">
                    <p><strong>Email:</strong> ${data.email}</p>
                    ${data.phone ? `<p><strong>Téléphone:</strong> ${data.phone}</p>` : ''}
                </div>
            </div>
            <div class="classic-bio">
                <h3>À propos</h3>
                <p>${data.bio}</p>
            </div>
            ${data.education ? `
            <div class="classic-section">
                <h3>Éducation</h3>
                <p>${data.education}</p>
            </div>
            ` : ''}
            ${data.experience ? `
            <div class="classic-section">
                <h3>Expérience professionnelle</h3>
                <p>${data.experience}</p>
            </div>
            ` : ''}
            <div class="classic-skills">
                <h3>Compétences</h3>
                ${data.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
            </div>
        </div>
    `;
}

// Creative template
function generateCreativeTemplate(data) {
    return `
        <div class="creative-template">
            <div class="creative-header">
                <h1>${data.name}</h1>
                <div class="creative-bio">
                    <p>${data.bio}</p>
                </div>
            </div>
            <div class="creative-grid">
                <div class="creative-section">
                    <h3>Contact</h3>
                    <p>${data.email}</p>
                    ${data.phone ? `<p>${data.phone}</p>` : ''}
                </div>
                <div class="creative-section">
                    <h3>Compétences</h3>
                    <div class="skills-list">
                        ${data.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                    </div>
                </div>
                ${data.projects ? `
                <div class="creative-section">
                    <h3>Projets</h3>
                    <p>${data.projects}</p>
                </div>
                ` : ''}
                ${data.hobbies ? `
                <div class="creative-section">
                    <h3>Loisirs</h3>
                    <p>${data.hobbies}</p>
                </div>
                ` : ''}
            </div>
        </div>
    `;
}



// Function to close live preview
function closeLivePreview() {
    document.getElementById('live-preview-sidebar').style.display = 'none';
}

// Function to show the portfolio creation form
function showPortfolioForm() {
    document.getElementById('portfolio-form').style.display = 'block';
    document.getElementById('portfolio-preview').style.display = 'none';
    document.getElementById('live-preview-sidebar').style.display = 'none';
    // Scroll to the form
    document.getElementById('portfolio-form').scrollIntoView({ behavior: 'smooth' });
}

// Handle form submission
document.getElementById('portfolioForm').addEventListener('submit', function(event) {
    event.preventDefault();

    // Get form data
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const bio = document.getElementById('bio').value;
    const education = document.getElementById('education').value;
    const experience = document.getElementById('experience').value;
    const skills = document.getElementById('skills').value.split(',').map(skill => skill.trim());
    const projects = document.getElementById('projects').value;
    const projectImages = document.getElementById('projectImages').files;
    const hobbies = document.getElementById('hobbies').value;

    // Generate preview
    generatePreview(name, email, phone, bio, education, experience, skills, projects, projectImages, hobbies);

    // Hide form and show preview
    document.getElementById('portfolio-form').style.display = 'none';
    document.getElementById('portfolio-preview').style.display = 'block';
    document.getElementById('portfolio-preview').scrollIntoView({ behavior: 'smooth' });
});

// Function to generate portfolio preview
function generatePreview(name, email, phone, bio, education, experience, skills, projects, projectImages, hobbies) {
    const previewContent = document.getElementById('preview-content');

    let imagesHtml = '';
    if (projectImages && projectImages.length > 0) {
        imagesHtml = '<div class="preview-project-images"><h4>Images des projets</h4><div class="image-gallery">';
        for (let i = 0; i < projectImages.length; i++) {
            const file = projectImages[i];
            const url = URL.createObjectURL(file);
            imagesHtml += `<img src="${url}" alt="Image du projet ${i + 1}" class="project-image">`;
        }
        imagesHtml += '</div></div>';
    }

    previewContent.innerHTML = `
        <div class="preview-name">${name}</div>
        <div class="preview-contact">
            <p><strong>Email:</strong> ${email}</p>
            ${phone ? `<p><strong>Téléphone:</strong> ${phone}</p>` : ''}
        </div>
        <div class="preview-bio">${bio}</div>
        ${education ? `
        <div class="preview-education">
            <h3>Éducation</h3>
            <p>${education}</p>
        </div>
        ` : ''}
        ${experience ? `
        <div class="preview-experience">
            <h3>Expérience professionnelle</h3>
            <p>${experience}</p>
        </div>
        ` : ''}
        <div class="preview-skills">
            <h3>Compétences</h3>
            ${skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
        </div>
        <div class="preview-projects">
            <h3>Projets</h3>
            <p>${projects}</p>
            ${imagesHtml}
        </div>
        ${hobbies ? `
        <div class="preview-hobbies">
            <h3>Loisirs et intérêts</h3>
            <p>${hobbies}</p>
        </div>
        ` : ''}
    `;
}

// Function to export as PDF (placeholder)
function exportPDF() {
    alert('Fonctionnalité d\'export PDF à implémenter. Pour l\'instant, vous pouvez imprimer la page.');
    window.print();
}

// Function to edit portfolio
function editPortfolio() {
    document.getElementById('portfolio-preview').style.display = 'none';
    document.getElementById('portfolio-form').style.display = 'block';
    document.getElementById('portfolio-form').scrollIntoView({ behavior: 'smooth' });
}

// Function to share portfolio online
function sharePortfolio() {
    // Generate a unique shareable URL
    const shareId = generateShareId();
    const shareUrl = `${window.location.origin}${window.location.pathname}?share=${shareId}`;

    // Store portfolio data for sharing
    const portfolioToShare = {
        template: selectedTemplate,
        data: portfolioData,
        timestamp: new Date().toISOString()
    };
    localStorage.setItem(`shared_${shareId}`, JSON.stringify(portfolioToShare));

    // Copy to clipboard
    navigator.clipboard.writeText(shareUrl).then(() => {
        alert('Lien de partage copié dans le presse-papiers ! Partagez-le avec vos contacts.');
    }).catch(() => {
        alert('Impossible de copier le lien. Voici l\'URL : ' + shareUrl);
    });
}

// Function to generate unique share ID
function generateShareId() {
    return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

// Function to load shared portfolio
function loadSharedPortfolio(shareId) {
    const sharedData = localStorage.getItem(`shared_${shareId}`);
    if (sharedData) {
        const { template, data } = JSON.parse(sharedData);
        const previewHtml = generateTemplatePreview(template, data);
        document.getElementById('preview-content').innerHTML = previewHtml;
        document.getElementById('portfolio-preview').style.display = 'block';
        document.getElementById('main-content').style.display = 'block';
        document.getElementById('login-screen').style.display = 'none';
        document.getElementById('register-screen').style.display = 'none';
        document.getElementById('portfolio-form').style.display = 'none';
    } else {
        alert('Portfolio partagé introuvable ou expiré.');
    }
}

// Check for share parameter on page load
document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const shareId = urlParams.get('share');

    if (shareId) {
        loadSharedPortfolio(shareId);
        return;
    }

    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const userName = localStorage.getItem('userName');

    if (isLoggedIn === 'true' && userName) {
        showMainContent(userName);
    } else {
        showLoginScreen();
    }
});

// Modal functions
function openLoginModal() {
    document.getElementById('loginModal').style.display = 'block';
}

function openRegisterModal() {
    document.getElementById('registerModal').style.display = 'block';
}

function closeModal() {
    document.getElementById('loginModal').style.display = 'none';
    document.getElementById('registerModal').style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const loginModal = document.getElementById('loginModal');
    const registerModal = document.getElementById('registerModal');
    if (event.target == loginModal) {
        loginModal.style.display = 'none';
    }
    if (event.target == registerModal) {
        registerModal.style.display = 'none';
    }
}

// Handle login form
document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    // Simple authentication simulation
    const storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
    const user = storedUsers.find(u => u.email === email);

    if (user) {
        if (user.password === password) {
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userName', user.name);
            showMainContent(user.name);
        } else {
            alert('Mot de passe incorrect.');
        }
    } else {
        alert('Email incorrect.');
    }
});

// Handle register form
document.getElementById('registerForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;

    // Check if user already exists
    const storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
    const existingUser = storedUsers.find(u => u.email === email);

    if (existingUser) {
        alert('Un compte avec cet email existe déjà.');
        return;
    }

    // Add new user
    storedUsers.push({ name, email, password });
    localStorage.setItem('users', JSON.stringify(storedUsers));

    // Auto login after registration
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userName', name);
    showMainContent(name);
});
