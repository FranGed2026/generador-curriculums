// Estado de la aplicación
let currentStep = 1;
let selectedTemplate = 1;
let selectedPalette = 1;
let cvData = {
    personal: {},
    experience: [],
    education: [],
    skills: []
};

// Paletas de colores - 30 opciones profesionales
const colorPalettes = [
    { id: 1, name: 'Fuego Clásico', colors: ['#E63946', '#F77F00', '#FCBF49', '#DC2F02'] },
    { id: 2, name: 'Océano Profundo', colors: ['#03045E', '#0077B6', '#00B4D8', '#90E0EF'] },
    { id: 3, name: 'Bosque Natural', colors: ['#2D6A4F', '#40916C', '#52B788', '#74C69D'] },
    { id: 4, name: 'Elegancia Púrpura', colors: ['#5A189A', '#7209B7', '#9D4EDD', '#C77DFF'] },
    { id: 5, name: 'Sunset Vibes', colors: ['#FF6B6B', '#FFA07A', '#FFD93D', '#6BCB77'] },
    { id: 6, name: 'Profesional Azul', colors: ['#1B4965', '#2E6F95', '#5FA8D3', '#9AC5DB'] },
    { id: 7, name: 'Rosa Moderno', colors: ['#D8315B', '#E85D75', '#FF9AA2', '#FFB3C1'] },
    { id: 8, name: 'Tech Neón', colors: ['#00F5FF', '#00D9FF', '#0099CC', '#006699'] },
    { id: 9, name: 'Tierra Cálida', colors: ['#8B4513', '#A0522D', '#CD853F', '#DEB887'] },
    { id: 10, name: 'Menta Fresca', colors: ['#0EAD69', '#1DD3B0', '#95E1D3', '#C4FFF9'] },
    { id: 11, name: 'Lavanda Suave', colors: ['#9B59B6', '#BB8FCE', '#D7BDE2', '#E8DAEF'] },
    { id: 12, name: 'Cielo Nórdico', colors: ['#4A5899', '#6B7FBF', '#8FA9E6', '#B3C7FF'] },
    { id: 13, name: 'Coral Vibrante', colors: ['#FF6F61', '#FF8A80', '#FFAB91', '#FFCCBC'] },
    { id: 14, name: 'Dorado Ejecutivo', colors: ['#B8860B', '#DAA520', '#FFD700', '#FFF8DC'] },
    { id: 15, name: 'Verde Esmeralda', colors: ['#064420', '#0F7346', '#18A368', '#2CD98A'] },
    { id: 16, name: 'Índigo Místico', colors: ['#1A1A40', '#2E2E5F', '#40407F', '#5D5D9F'] },
    { id: 17, name: 'Naranja Energía', colors: ['#F26419', '#F67E22', '#FF9F1C', '#FFB627'] },
    { id: 18, name: 'Gris Corporativo', colors: ['#2C3E50', '#34495E', '#566573', '#7F8C8D'] },
    { id: 19, name: 'Magenta Creativo', colors: ['#C71585', '#DA3E8F', '#ED6B9A', '#FF99C2'] },
    { id: 20, name: 'Turquesa Tropical', colors: ['#006D77', '#0096A5', '#29BFD3', '#6DE3F0'] },
    { id: 21, name: 'Burdeos Elegante', colors: ['#6D1B3D', '#8B2755', '#A9336D', '#C73F85'] },
    { id: 22, name: 'Lima Fresco', colors: ['#84A307', '#A0C238', '#BCE269', '#D7FF9A'] },
    { id: 23, name: 'Azul Medianoche', colors: ['#0A1931', '#185179', '#1E88A8', '#4AA3D0'] },
    { id: 24, name: 'Rojo Vino', colors: ['#6A0136', '#940048', '#B80059', '#DC006A'] },
    { id: 25, name: 'Cielo Pastel', colors: ['#B4D4FF', '#86B6F6', '#176B87', '#053B50'] },
    { id: 26, name: 'Amarillo Solar', colors: ['#F4D03F', '#F8E559', '#FCEC73', '#FFF38D'] },
    { id: 27, name: 'Verde Militar', colors: ['#3D5A3D', '#5C7857', '#7D9671', '#9FB48B'] },
    { id: 28, name: 'Azul Eléctrico', colors: ['#0066FF', '#3385FF', '#66A3FF', '#99C2FF'] },
    { id: 29, name: 'Chocolate Premium', colors: ['#5C3D2E', '#7A5548', '#986D62', '#B6857C'] },
    { id: 30, name: 'Fucsia Moderno', colors: ['#E91E63', '#F06292', '#F48FB1', '#F8BBD0'] }
];

// Plantillas de CV - Catálogo extenso
const templates = [
    { id: 1, name: 'Profesional Moderno', category: 'Profesional', description: 'Diseño limpio y contemporáneo ideal para profesionales' },
    { id: 2, name: 'Creativo Minimalista', category: 'Creativo', description: 'Estilo minimalista con toque artístico' },
    { id: 3, name: 'Ejecutivo Elegante', category: 'Ejecutivo', description: 'Formato elegante para altos cargos' },
    { id: 4, name: 'Tech Developer', category: 'Tecnología', description: 'Diseñado para desarrolladores y tech' },
    { id: 5, name: 'Startup Dinámico', category: 'Startup', description: 'Fresco y dinámico para startups' },
    { id: 6, name: 'Académico Formal', category: 'Académico', description: 'Formato clásico para ambientes académicos' },
    { id: 7, name: 'Diseñador Gráfico', category: 'Creativo', description: 'Especial para portafolios creativos' },
    { id: 8, name: 'Marketing Pro', category: 'Marketing', description: 'Orientado a profesionales de marketing' },
    { id: 9, name: 'Gerencial', category: 'Ejecutivo', description: 'Para posiciones gerenciales y directivas' },
    { id: 10, name: 'Consultor Senior', category: 'Consultoría', description: 'Ideal para consultores experimentados' },
    { id: 11, name: 'Ingeniero', category: 'Ingeniería', description: 'Diseño técnico y estructurado' },
    { id: 12, name: 'Data Scientist', category: 'Tecnología', description: 'Para científicos de datos y analistas' },
    { id: 13, name: 'UX/UI Designer', category: 'Diseño', description: 'Enfocado en diseño de experiencia' },
    { id: 14, name: 'Product Manager', category: 'Producto', description: 'Para gestores de producto' },
    { id: 15, name: 'Freelancer', category: 'Independiente', description: 'Versátil para trabajadores independientes' },
    { id: 16, name: 'Financiero', category: 'Finanzas', description: 'Profesional financiero y contable' },
    { id: 17, name: 'Legal Pro', category: 'Legal', description: 'Para abogados y profesionales legales' },
    { id: 18, name: 'Healthcare', category: 'Salud', description: 'Sector salud y medicina' },
    { id: 19, name: 'Educador', category: 'Educación', description: 'Para docentes y educadores' },
    { id: 20, name: 'Sales Expert', category: 'Ventas', description: 'Orientado a ventas y comercial' }
];

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    initializeForm();
    renderTemplates();
    renderColorPalettes();
    loadSavedData();
});

// Navegación entre pasos
function nextStep() {
    if (currentStep === 1) {
        if (!validateForm()) {
            alert('Por favor completa los campos obligatorios (marcados con *)');
            return;
        }
        collectFormData();
    }
    
    if (currentStep === 2 && !selectedTemplate) {
        alert('Por favor selecciona una plantilla');
        return;
    }
    
    if (currentStep === 2) {
        generatePreview();
    }
    
    if (currentStep < 3) {
        currentStep++;
        updateSteps();
    }
}

function prevStep() {
    if (currentStep > 1) {
        currentStep--;
        updateSteps();
    }
}

function goToStep(step) {
    currentStep = step;
    updateSteps();
}

function updateSteps() {
    document.querySelectorAll('.step').forEach(step => step.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    
    document.querySelector(`.step-${currentStep}`).classList.add('active');
    document.querySelector(`.nav-btn[data-step="${currentStep}"]`).classList.add('active');
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Botones de navegación del header
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const step = parseInt(btn.dataset.step);
        if (step < currentStep || (step === 2 && currentStep >= 2) || (step === 3 && currentStep === 3)) {
            goToStep(step);
        }
    });
});

// Inicialización del formulario
function initializeForm() {
    addExperience();
    addEducation();
}

// Agregar experiencia laboral
function addExperience() {
    const container = document.getElementById('experienceContainer');
    const index = cvData.experience.length;
    
    const item = document.createElement('div');
    item.className = 'experience-item';
    item.innerHTML = `
        <div class="item-header">
            <div class="item-number">${index + 1}</div>
            ${index > 0 ? `<button type="button" class="btn-remove" onclick="removeExperience(${index})">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
            </button>` : ''}
        </div>
        <div class="form-grid">
            <div class="form-group">
                <label>Puesto</label>
                <input type="text" data-exp="${index}" data-field="position" placeholder="Ej: Desarrollador Frontend">
            </div>
            <div class="form-group">
                <label>Empresa</label>
                <input type="text" data-exp="${index}" data-field="company" placeholder="Ej: Tech Corp">
            </div>
            <div class="form-group">
                <label>Fecha Inicio</label>
                <input type="text" data-exp="${index}" data-field="startDate" placeholder="Ej: Ene 2020">
            </div>
            <div class="form-group">
                <label>Fecha Fin</label>
                <input type="text" data-exp="${index}" data-field="endDate" placeholder="Ej: Actualidad">
            </div>
        </div>
        <div class="form-group">
            <label>Descripción</label>
            <textarea data-exp="${index}" data-field="description" rows="3" placeholder="Describe tus responsabilidades y logros..."></textarea>
        </div>
    `;
    
    container.appendChild(item);
    cvData.experience.push({});
}

function removeExperience(index) {
    cvData.experience.splice(index, 1);
    renderExperiences();
}

function renderExperiences() {
    const container = document.getElementById('experienceContainer');
    container.innerHTML = '';
    cvData.experience = [];
    cvData.experience.forEach(() => addExperience());
}

// Agregar educación
function addEducation() {
    const container = document.getElementById('educationContainer');
    const index = cvData.education.length;
    
    const item = document.createElement('div');
    item.className = 'education-item';
    item.innerHTML = `
        <div class="item-header">
            <div class="item-number">${index + 1}</div>
            ${index > 0 ? `<button type="button" class="btn-remove" onclick="removeEducation(${index})">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
            </button>` : ''}
        </div>
        <div class="form-grid">
            <div class="form-group">
                <label>Título</label>
                <input type="text" data-edu="${index}" data-field="degree" placeholder="Ej: Ingeniería Informática">
            </div>
            <div class="form-group">
                <label>Institución</label>
                <input type="text" data-edu="${index}" data-field="institution" placeholder="Ej: Universidad XYZ">
            </div>
            <div class="form-group">
                <label>Fecha Inicio</label>
                <input type="text" data-edu="${index}" data-field="startDate" placeholder="Ej: 2016">
            </div>
            <div class="form-group">
                <label>Fecha Fin</label>
                <input type="text" data-edu="${index}" data-field="endDate" placeholder="Ej: 2020">
            </div>
        </div>
    `;
    
    container.appendChild(item);
    cvData.education.push({});
}

function removeEducation(index) {
    cvData.education.splice(index, 1);
    renderEducations();
}

function renderEducations() {
    const container = document.getElementById('educationContainer');
    container.innerHTML = '';
    cvData.education = [];
    cvData.education.forEach(() => addEducation());
}

// Gestión de habilidades
function addSkill() {
    const input = document.getElementById('skillInput');
    const skill = input.value.trim();
    
    if (skill && !cvData.skills.includes(skill)) {
        cvData.skills.push(skill);
        renderSkills();
        input.value = '';
    }
}

function removeSkill(skill) {
    cvData.skills = cvData.skills.filter(s => s !== skill);
    renderSkills();
}

function renderSkills() {
    const container = document.getElementById('skillsContainer');
    container.innerHTML = cvData.skills.map(skill => `
        <span class="skill-tag">
            ${skill}
            <button type="button" onclick="removeSkill('${skill}')">×</button>
        </span>
    `).join('');
}

// Evento Enter para agregar habilidad
document.addEventListener('DOMContentLoaded', () => {
    const skillInput = document.getElementById('skillInput');
    if (skillInput) {
        skillInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                addSkill();
            }
        });
    }
});

// Validación del formulario
function validateForm() {
    const required = ['fullName', 'profession', 'email'];
    return required.every(field => {
        const input = document.getElementById(field);
        return input && input.value.trim() !== '';
    });
}

// Recolectar datos del formulario
function collectFormData() {
    // Datos personales
    cvData.personal = {
        fullName: document.getElementById('fullName').value,
        profession: document.getElementById('profession').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        location: document.getElementById('location').value,
        website: document.getElementById('website').value,
        summary: document.getElementById('summary').value
    };
    
    // Experiencia
    cvData.experience = [];
    document.querySelectorAll('[data-exp]').forEach(input => {
        const index = parseInt(input.dataset.exp);
        const field = input.dataset.field;
        if (!cvData.experience[index]) cvData.experience[index] = {};
        cvData.experience[index][field] = input.value;
    });
    
    // Educación
    cvData.education = [];
    document.querySelectorAll('[data-edu]').forEach(input => {
        const index = parseInt(input.dataset.edu);
        const field = input.dataset.field;
        if (!cvData.education[index]) cvData.education[index] = {};
        cvData.education[index][field] = input.value;
    });
    
    saveData();
}

// Guardar datos en localStorage
function saveData() {
    try {
        // Usar variables en memoria en lugar de localStorage
        window.cvDataBackup = JSON.stringify(cvData);
    } catch (e) {
        console.log('Datos guardados en memoria');
    }
}

// Cargar datos guardados
function loadSavedData() {
    try {
        // Cargar desde memoria si existe
        const saved = window.cvDataBackup;
        if (saved) {
            cvData = JSON.parse(saved);
            populateForm();
        }
    } catch (e) {
        console.log('No hay datos previos');
    }
}

// Poblar formulario con datos guardados
function populateForm() {
    if (cvData.personal) {
        Object.keys(cvData.personal).forEach(key => {
            const input = document.getElementById(key);
            if (input) input.value = cvData.personal[key] || '';
        });
    }
    
    if (cvData.skills) {
        renderSkills();
    }
}

// Renderizar plantillas
function renderTemplates() {
    const grid = document.getElementById('templatesGrid');
    grid.innerHTML = templates.map(template => `
        <div class="template-card ${template.id === selectedTemplate ? 'selected' : ''}" 
             onclick="selectTemplate(${template.id})">
            <div class="template-preview">
                <span class="template-badge">${template.category}</span>
                <div class="template-mockup">
                    ${getTemplateMockup(template.id)}
                </div>
            </div>
            <div class="template-info">
                <h3>${template.name}</h3>
                <p>${template.description}</p>
            </div>
        </div>
    `).join('');
}

// Generar mockup único para cada plantilla
function getTemplateMockup(id) {
    const mockups = {
        1: `
            <div style="height: 22%; background: linear-gradient(135deg, #E63946 0%, #F77F00 100%); border-radius: 4px 4px 0 0;"></div>
            <div style="padding: 10px;">
                <div style="height: 8px; background: #ddd; margin-bottom: 8px; border-radius: 4px; width: 85%;"></div>
                <div style="height: 6px; background: #eee; width: 65%; margin-bottom: 12px; border-radius: 4px;"></div>
                <div style="height: 5px; background: #f0f0f0; margin-bottom: 4px; border-radius: 3px;"></div>
                <div style="height: 5px; background: #f0f0f0; margin-bottom: 4px; border-radius: 3px;"></div>
                <div style="height: 5px; background: #f0f0f0; width: 75%; border-radius: 3px;"></div>
            </div>
        `,
        2: `
            <div style="display: flex; padding: 10px; gap: 8px;">
                <div style="width: 30%; background: linear-gradient(180deg, #E63946 0%, #F77F00 100%); border-radius: 4px;"></div>
                <div style="flex: 1;">
                    <div style="height: 10px; background: #ddd; margin-bottom: 6px; border-radius: 3px;"></div>
                    <div style="height: 6px; background: #eee; width: 70%; margin-bottom: 8px; border-radius: 3px;"></div>
                    <div style="height: 4px; background: #f0f0f0; margin-bottom: 3px; border-radius: 2px;"></div>
                    <div style="height: 4px; background: #f0f0f0; margin-bottom: 3px; border-radius: 2px;"></div>
                    <div style="height: 4px; background: #f0f0f0; width: 80%; border-radius: 2px;"></div>
                </div>
            </div>
        `,
        3: `
            <div style="height: 18%; background: #1a1a1a; border-radius: 4px 4px 0 0;"></div>
            <div style="padding: 10px; background: #f8f8f8; height: 82%;">
                <div style="height: 9px; background: #333; margin-bottom: 8px; border-radius: 4px; width: 80%;"></div>
                <div style="height: 6px; background: #999; width: 60%; margin-bottom: 10px; border-radius: 4px;"></div>
                <div style="height: 5px; background: #ddd; margin-bottom: 4px; border-radius: 3px;"></div>
                <div style="height: 5px; background: #ddd; margin-bottom: 4px; border-radius: 3px;"></div>
            </div>
        `,
        4: `
            <div style="padding: 10px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); height: 30%; border-radius: 4px 4px 0 0;">
                <div style="height: 8px; background: rgba(255,255,255,0.9); margin-bottom: 5px; border-radius: 3px; width: 70%;"></div>
                <div style="height: 5px; background: rgba(255,255,255,0.7); width: 50%; border-radius: 3px;"></div>
            </div>
            <div style="padding: 10px;">
                <div style="height: 5px; background: #e0e0e0; margin-bottom: 4px; border-radius: 3px;"></div>
                <div style="height: 5px; background: #e0e0e0; margin-bottom: 4px; border-radius: 3px;"></div>
                <div style="height: 5px; background: #e0e0e0; width: 85%; border-radius: 3px;"></div>
            </div>
        `,
        5: `
            <div style="padding: 10px;">
                <div style="display: flex; gap: 6px; margin-bottom: 8px;">
                    <div style="width: 35px; height: 35px; background: linear-gradient(135deg, #F77F00, #FCBF49); border-radius: 50%;"></div>
                    <div style="flex: 1;">
                        <div style="height: 7px; background: #ddd; margin-bottom: 4px; border-radius: 3px; width: 80%;"></div>
                        <div style="height: 5px; background: #eee; width: 60%; border-radius: 3px;"></div>
                    </div>
                </div>
                <div style="height: 5px; background: #f0f0f0; margin-bottom: 3px; border-radius: 3px;"></div>
                <div style="height: 5px; background: #f0f0f0; margin-bottom: 3px; border-radius: 3px;"></div>
                <div style="height: 5px; background: #f0f0f0; width: 90%; border-radius: 3px;"></div>
            </div>
        `,
        6: `
            <div style="padding: 10px; border-bottom: 3px solid #E63946;">
                <div style="height: 9px; background: #333; margin-bottom: 5px; border-radius: 2px; width: 75%; margin: 0 auto 5px;"></div>
                <div style="height: 6px; background: #666; width: 55%; border-radius: 2px; margin: 0 auto;"></div>
            </div>
            <div style="padding: 10px;">
                <div style="height: 5px; background: #e5e5e5; margin-bottom: 4px; border-radius: 2px;"></div>
                <div style="height: 5px; background: #e5e5e5; margin-bottom: 4px; border-radius: 2px;"></div>
                <div style="height: 5px; background: #e5e5e5; width: 80%; border-radius: 2px;"></div>
            </div>
        `,
        7: `
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding: 10px; height: 100%;">
                <div>
                    <div style="height: 25px; background: linear-gradient(135deg, #E63946, #F77F00); border-radius: 4px; margin-bottom: 6px;"></div>
                    <div style="height: 4px; background: #eee; margin-bottom: 3px; border-radius: 2px;"></div>
                    <div style="height: 4px; background: #eee; margin-bottom: 3px; border-radius: 2px;"></div>
                </div>
                <div>
                    <div style="height: 4px; background: #f0f0f0; margin-bottom: 3px; border-radius: 2px;"></div>
                    <div style="height: 4px; background: #f0f0f0; margin-bottom: 3px; border-radius: 2px;"></div>
                    <div style="height: 4px; background: #f0f0f0; margin-bottom: 3px; border-radius: 2px;"></div>
                    <div style="height: 4px; background: #f0f0f0; width: 70%; border-radius: 2px;"></div>
                </div>
            </div>
        `,
        8: `
            <div style="padding: 10px;">
                <div style="height: 20%; background: linear-gradient(90deg, #E63946 0%, #F77F00 50%, #FCBF49 100%); border-radius: 4px; margin-bottom: 8px;"></div>
                <div style="height: 7px; background: #ddd; margin-bottom: 5px; border-radius: 3px; width: 85%;"></div>
                <div style="height: 5px; background: #eee; width: 65%; margin-bottom: 8px; border-radius: 3px;"></div>
                <div style="display: flex; gap: 4px;">
                    <div style="flex: 1; height: 20px; background: #f5f5f5; border-radius: 3px;"></div>
                    <div style="flex: 1; height: 20px; background: #f5f5f5; border-radius: 3px;"></div>
                </div>
            </div>
        `,
        9: `
            <div style="background: linear-gradient(135deg, #C1121F 0%, #E63946 100%); height: 25%; border-radius: 4px 4px 0 0;"></div>
            <div style="padding: 10px; background: white;">
                <div style="height: 8px; background: #333; margin-bottom: 6px; border-radius: 3px; width: 70%;"></div>
                <div style="height: 5px; background: #888; width: 50%; margin-bottom: 8px; border-radius: 3px;"></div>
                <div style="border-left: 3px solid #E63946; padding-left: 8px;">
                    <div style="height: 4px; background: #ddd; margin-bottom: 3px; border-radius: 2px;"></div>
                    <div style="height: 4px; background: #ddd; width: 85%; border-radius: 2px;"></div>
                </div>
            </div>
        `,
        10: `
            <div style="padding: 10px; border-left: 4px solid #F77F00;">
                <div style="height: 8px; background: #333; margin-bottom: 6px; border-radius: 3px; width: 75%;"></div>
                <div style="height: 5px; background: #666; width: 55%; margin-bottom: 10px; border-radius: 3px;"></div>
                <div style="background: #fef6f4; padding: 8px; border-radius: 4px; margin-bottom: 6px;">
                    <div style="height: 4px; background: #E63946; width: 40%; margin-bottom: 4px; border-radius: 2px;"></div>
                    <div style="height: 3px; background: #ddd; margin-bottom: 2px; border-radius: 2px;"></div>
                    <div style="height: 3px; background: #ddd; width: 80%; border-radius: 2px;"></div>
                </div>
            </div>
        `,
        11: `
            <div style="padding: 10px; background: #f0f0f0; height: 100%;">
                <div style="background: white; padding: 8px; border-radius: 4px; border-top: 3px solid #E63946;">
                    <div style="height: 7px; background: #333; margin-bottom: 5px; border-radius: 2px; width: 70%;"></div>
                    <div style="height: 5px; background: #999; width: 50%; margin-bottom: 6px; border-radius: 2px;"></div>
                    <div style="height: 4px; background: #ddd; margin-bottom: 3px; border-radius: 2px;"></div>
                    <div style="height: 4px; background: #ddd; width: 85%; border-radius: 2px;"></div>
                </div>
            </div>
        `,
        12: `
            <div style="padding: 10px;">
                <div style="background: linear-gradient(135deg, #0f2027, #203a43, #2c5364); padding: 8px; border-radius: 4px; margin-bottom: 6px;">
                    <div style="height: 6px; background: rgba(255,255,255,0.9); margin-bottom: 4px; border-radius: 2px; width: 70%;"></div>
                    <div style="height: 4px; background: rgba(255,255,255,0.7); width: 50%; border-radius: 2px;"></div>
                </div>
                <div style="display: flex; gap: 4px; margin-bottom: 4px;">
                    <div style="flex: 1; height: 15px; background: #E63946; border-radius: 3px;"></div>
                    <div style="flex: 1; height: 15px; background: #F77F00; border-radius: 3px;"></div>
                    <div style="flex: 1; height: 15px; background: #FCBF49; border-radius: 3px;"></div>
                </div>
            </div>
        `,
        13: `
            <div style="display: flex; height: 100%;">
                <div style="width: 35%; background: linear-gradient(180deg, #E63946, #F77F00); padding: 8px;">
                    <div style="width: 25px; height: 25px; background: white; border-radius: 50%; margin: 0 auto 6px;"></div>
                    <div style="height: 3px; background: rgba(255,255,255,0.8); margin-bottom: 3px; border-radius: 2px;"></div>
                    <div style="height: 3px; background: rgba(255,255,255,0.8); margin-bottom: 3px; border-radius: 2px;"></div>
                </div>
                <div style="flex: 1; padding: 8px;">
                    <div style="height: 6px; background: #333; margin-bottom: 4px; border-radius: 2px; width: 80%;"></div>
                    <div style="height: 4px; background: #999; width: 60%; margin-bottom: 6px; border-radius: 2px;"></div>
                    <div style="height: 3px; background: #ddd; margin-bottom: 2px; border-radius: 2px;"></div>
                    <div style="height: 3px; background: #ddd; width: 90%; border-radius: 2px;"></div>
                </div>
            </div>
        `,
        14: `
            <div style="padding: 10px;">
                <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 8px;">
                    <div style="width: 30px; height: 30px; background: linear-gradient(135deg, #E63946, #F77F00); border-radius: 4px;"></div>
                    <div style="flex: 1;">
                        <div style="height: 6px; background: #333; margin-bottom: 3px; border-radius: 2px; width: 75%;"></div>
                        <div style="height: 4px; background: #999; width: 55%; border-radius: 2px;"></div>
                    </div>
                </div>
                <div style="height: 4px; background: #e5e5e5; margin-bottom: 3px; border-radius: 2px;"></div>
                <div style="height: 4px; background: #e5e5e5; margin-bottom: 3px; border-radius: 2px;"></div>
                <div style="height: 4px; background: #e5e5e5; width: 80%; border-radius: 2px;"></div>
            </div>
        `,
        15: `
            <div style="padding: 10px; text-align: center;">
                <div style="width: 40px; height: 40px; background: linear-gradient(135deg, #E63946, #F77F00); border-radius: 50%; margin: 0 auto 6px;"></div>
                <div style="height: 7px; background: #333; margin: 0 auto 4px; border-radius: 3px; width: 70%;"></div>
                <div style="height: 5px; background: #999; margin: 0 auto 8px; border-radius: 3px; width: 50%;"></div>
                <div style="height: 3px; background: #e0e0e0; margin-bottom: 2px; border-radius: 2px;"></div>
                <div style="height: 3px; background: #e0e0e0; margin-bottom: 2px; border-radius: 2px;"></div>
            </div>
        `,
        16: `
            <div style="padding: 10px; background: linear-gradient(to bottom, white 0%, #f8f9fa 100%); height: 100%;">
                <div style="text-align: center; padding-bottom: 8px; border-bottom: 2px solid #E63946;">
                    <div style="height: 8px; background: #333; margin: 0 auto 4px; border-radius: 3px; width: 65%;"></div>
                    <div style="height: 5px; background: #666; margin: 0 auto; border-radius: 3px; width: 45%;"></div>
                </div>
                <div style="padding-top: 8px;">
                    <div style="height: 4px; background: #ddd; margin-bottom: 3px; border-radius: 2px;"></div>
                    <div style="height: 4px; background: #ddd; width: 85%; border-radius: 2px;"></div>
                </div>
            </div>
        `,
        17: `
            <div style="padding: 10px; border: 2px solid #333; margin: 5px; height: calc(100% - 10px); background: white;">
                <div style="border-bottom: 3px double #E63946; padding-bottom: 6px; margin-bottom: 6px;">
                    <div style="height: 8px; background: #1a1a1a; margin-bottom: 4px; border-radius: 2px; width: 70%;"></div>
                    <div style="height: 5px; background: #666; width: 50%; border-radius: 2px;"></div>
                </div>
                <div style="height: 4px; background: #e5e5e5; margin-bottom: 3px; border-radius: 2px;"></div>
                <div style="height: 4px; background: #e5e5e5; width: 90%; border-radius: 2px;"></div>
            </div>
        `,
        18: `
            <div style="padding: 10px;">
                <div style="background: linear-gradient(135deg, #00b4d8, #0077b6); padding: 8px; border-radius: 4px; margin-bottom: 6px;">
                    <div style="height: 6px; background: white; margin-bottom: 4px; border-radius: 2px; width: 70%;"></div>
                    <div style="height: 4px; background: rgba(255,255,255,0.8); width: 50%; border-radius: 2px;"></div>
                </div>
                <div style="height: 4px; background: #ddd; margin-bottom: 3px; border-radius: 2px;"></div>
                <div style="height: 4px; background: #ddd; margin-bottom: 3px; border-radius: 2px;"></div>
                <div style="height: 4px; background: #ddd; width: 80%; border-radius: 2px;"></div>
            </div>
        `,
        19: `
            <div style="padding: 10px; background: linear-gradient(to bottom, #fef6f4 0%, white 100%); height: 100%;">
                <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 8px; padding-bottom: 6px; border-bottom: 2px solid #F77F00;">
                    <div style="width: 28px; height: 28px; background: linear-gradient(135deg, #E63946, #F77F00); border-radius: 50%;"></div>
                    <div style="flex: 1;">
                        <div style="height: 6px; background: #333; margin-bottom: 3px; border-radius: 2px; width: 70%;"></div>
                        <div style="height: 4px; background: #999; width: 50%; border-radius: 2px;"></div>
                    </div>
                </div>
                <div style="height: 4px; background: #e5e5e5; margin-bottom: 3px; border-radius: 2px;"></div>
                <div style="height: 4px; background: #e5e5e5; width: 85%; border-radius: 2px;"></div>
            </div>
        `,
        20: `
            <div style="padding: 10px;">
                <div style="background: linear-gradient(135deg, #ff6b6b, #ee5a6f); padding: 8px; border-radius: 4px; margin-bottom: 6px; position: relative;">
                    <div style="height: 7px; background: white; margin-bottom: 4px; border-radius: 2px; width: 65%;"></div>
                    <div style="height: 5px; background: rgba(255,255,255,0.9); width: 45%; border-radius: 2px;"></div>
                    <div style="position: absolute; top: 8px; right: 8px; width: 20px; height: 20px; background: #FCBF49; border-radius: 50%;"></div>
                </div>
                <div style="height: 4px; background: #ddd; margin-bottom: 3px; border-radius: 2px;"></div>
                <div style="height: 4px; background: #ddd; width: 90%; border-radius: 2px;"></div>
            </div>
        `
    };
    
    return mockups[id] || mockups[1];
}

function selectTemplate(id) {
    selectedTemplate = id;
    renderTemplates();
}

// Renderizar paletas de colores
function renderColorPalettes() {
    const grid = document.getElementById('colorPalettesGrid');
    grid.innerHTML = colorPalettes.map(palette => `
        <div class="color-palette-card ${palette.id === selectedPalette ? 'selected' : ''}" 
             onclick="selectPalette(${palette.id})">
            <div class="palette-check">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                    <polyline points="20 6 9 17 4 12"/>
                </svg>
            </div>
            <div class="palette-colors">
                ${palette.colors.map(color => `<div class="palette-color" style="background: ${color};"></div>`).join('')}
            </div>
            <div class="palette-name">${palette.name}</div>
        </div>
    `).join('');
}

function selectPalette(id) {
    selectedPalette = id;
    renderColorPalettes();
}

// Generar vista previa
function generatePreview() {
    const preview = document.getElementById('cvPreview');
    const template = templates.find(t => t.id === selectedTemplate);
    
    showLoading();
    
    setTimeout(() => {
        preview.innerHTML = generateTemplateHTML(template);
        hideLoading();
    }, 800);
}

// Generar HTML según plantilla
function generateTemplateHTML(template) {
    const palette = colorPalettes.find(p => p.id === selectedPalette);
    const styles = getTemplateStyles(template.id, palette);
    
    return `
        <div style="${styles.container}">
            <!-- Header -->
            <div style="${styles.header}">
                <h1 style="${styles.name}">${cvData.personal.fullName || 'Nombre Completo'}</h1>
                <p style="${styles.profession}">${cvData.personal.profession || 'Profesión'}</p>
            </div>
            
            <!-- Contacto -->
            <div style="${styles.contact}">
                ${cvData.personal.email ? `<span style="${styles.contactItem}">✉ ${cvData.personal.email}</span>` : ''}
                ${cvData.personal.phone ? `<span style="${styles.contactItem}">📱 ${cvData.personal.phone}</span>` : ''}
                ${cvData.personal.location ? `<span style="${styles.contactItem}">📍 ${cvData.personal.location}</span>` : ''}
                ${cvData.personal.website ? `<span style="${styles.contactItem}">🌐 ${cvData.personal.website}</span>` : ''}
            </div>
            
            <!-- Resumen -->
            ${cvData.personal.summary ? `
                <div style="${styles.section}">
                    <h2 style="${styles.sectionTitle}">Resumen Profesional</h2>
                    <p style="${styles.text}">${cvData.personal.summary}</p>
                </div>
            ` : ''}
            
            <!-- Experiencia -->
            ${cvData.experience.length && cvData.experience[0].position ? `
                <div style="${styles.section}">
                    <h2 style="${styles.sectionTitle}">Experiencia Laboral</h2>
                    ${cvData.experience.map(exp => exp.position ? `
                        <div style="${styles.item}">
                            <h3 style="${styles.itemTitle}">${exp.position}</h3>
                            <p style="${styles.itemSubtitle}">${exp.company} | ${exp.startDate} - ${exp.endDate}</p>
                            ${exp.description ? `<p style="${styles.text}">${exp.description}</p>` : ''}
                        </div>
                    ` : '').join('')}
                </div>
            ` : ''}
            
            <!-- Educación -->
            ${cvData.education.length && cvData.education[0].degree ? `
                <div style="${styles.section}">
                    <h2 style="${styles.sectionTitle}">Educación</h2>
                    ${cvData.education.map(edu => edu.degree ? `
                        <div style="${styles.item}">
                            <h3 style="${styles.itemTitle}">${edu.degree}</h3>
                            <p style="${styles.itemSubtitle}">${edu.institution} | ${edu.startDate} - ${edu.endDate}</p>
                        </div>
                    ` : '').join('')}
                </div>
            ` : ''}
            
            <!-- Habilidades -->
            ${cvData.skills.length ? `
                <div style="${styles.section}">
                    <h2 style="${styles.sectionTitle}">Habilidades</h2>
                    <div style="${styles.skills}">
                        ${cvData.skills.map(skill => `<span style="${styles.skillTag}">${skill}</span>`).join('')}
                    </div>
                </div>
            ` : ''}
        </div>
    `;
}

// Estilos por plantilla
function getTemplateStyles(templateId, palette) {
    const colors = palette.colors;
    const primary = colors[0];
    const secondary = colors[1];
    const accent = colors[2];
    const light = colors[3];
    
    const baseStyles = {
        container: 'font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; line-height: 1.6;',
        header: `background: linear-gradient(135deg, ${primary} 0%, ${secondary} 100%); color: white; padding: 40px; text-align: center; border-radius: 10px 10px 0 0;`,
        name: 'font-size: 36px; margin: 0 0 10px 0; font-weight: 700;',
        profession: 'font-size: 20px; margin: 0; opacity: 0.95;',
        contact: `display: flex; flex-wrap: wrap; gap: 20px; padding: 20px; background: #f8f9fa; justify-content: center; border-bottom: 3px solid ${primary};`,
        contactItem: 'font-size: 14px; color: #666;',
        section: 'padding: 30px; border-bottom: 1px solid #eee;',
        sectionTitle: `color: ${primary}; font-size: 24px; margin-bottom: 20px; padding-bottom: 10px; border-bottom: 2px solid ${secondary};`,
        item: 'margin-bottom: 25px;',
        itemTitle: 'font-size: 18px; color: #2b2d42; margin-bottom: 5px;',
        itemSubtitle: 'color: #8d99ae; font-size: 14px; margin-bottom: 10px;',
        text: 'color: #555; font-size: 15px; line-height: 1.6;',
        skills: 'display: flex; flex-wrap: wrap; gap: 10px;',
        skillTag: `background: linear-gradient(135deg, ${primary}, ${secondary}); color: white; padding: 8px 16px; border-radius: 20px; font-size: 14px; font-weight: 600;`
    };
    
    // Variaciones según ID de plantilla
    const variations = {
        2: { 
            header: `${baseStyles.header.replace('center', 'left')} padding-left: 50px;` 
        },
        3: { 
            header: `background: ${primary}; color: white; padding: 40px; text-align: center; border-radius: 10px 10px 0 0;` 
        },
        4: { 
            header: `background: linear-gradient(135deg, ${primary} 0%, ${secondary} 100%); color: white; padding: 40px; text-align: center; border-radius: 10px 10px 0 0;`,
            sectionTitle: `color: ${secondary}; font-size: 24px; margin-bottom: 20px; padding-bottom: 10px; border-bottom: 2px solid ${accent};`
        },
        5: { 
            sectionTitle: `color: ${secondary}; font-size: 24px; margin-bottom: 20px; padding-bottom: 10px; border-bottom: 2px solid ${primary};` 
        },
        6: {
            header: `${baseStyles.header} border-bottom: 4px solid ${accent};`
        },
        7: {
            skillTag: `background: ${accent}; color: white; padding: 8px 16px; border-radius: 20px; font-size: 14px; font-weight: 600;`
        },
        8: {
            header: `background: linear-gradient(90deg, ${primary} 0%, ${secondary} 50%, ${accent} 100%); color: white; padding: 40px; text-align: center; border-radius: 10px 10px 0 0;`
        },
        9: {
            header: `background: linear-gradient(135deg, ${primary} 0%, ${secondary} 100%); color: white; padding: 40px; text-align: center; border-radius: 10px 10px 0 0;`,
            contact: `display: flex; flex-wrap: wrap; gap: 20px; padding: 20px; background: ${light}20; justify-content: center; border-bottom: 3px solid ${primary};`
        },
        10: {
            section: `padding: 30px; border-bottom: 1px solid #eee; border-left: 4px solid ${accent};`
        },
        11: {
            header: `background: white; color: ${primary}; padding: 40px; text-align: center; border-radius: 10px 10px 0 0; border-bottom: 5px solid ${secondary};`,
            name: `font-size: 36px; margin: 0 0 10px 0; font-weight: 700; color: ${primary};`,
            profession: `font-size: 20px; margin: 0; opacity: 0.95; color: ${secondary};`
        },
        12: {
            skillTag: `background: ${primary}; color: white; padding: 8px 16px; border-radius: 5px; font-size: 14px; font-weight: 600;`
        }
    };
    
    return { ...baseStyles, ...(variations[templateId] || {}) };
}

// Loading
function showLoading() {
    document.getElementById('loadingOverlay').classList.add('active');
}

function hideLoading() {
    document.getElementById('loadingOverlay').classList.remove('active');
}

// Exportar a PDF
function exportToPDF() {
    showLoading();
    
    // Crear una ventana temporal con estilos optimizados para impresión
    const printWindow = window.open('', '_blank');
    const palette = colorPalettes.find(p => p.id === selectedPalette);
    const template = templates.find(t => t.id === selectedTemplate);
    
    const printContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
            <title>CV_${escapeHtml(cvData.personal.fullName || 'Curriculum')}</title>
            <style>
                @page {
                    margin: 20mm;
                    size: A4;
                }
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                    -webkit-print-color-adjust: exact;
                    print-color-adjust: exact;
                    color-adjust: exact;
                }
                body {
                    font-family: Arial, Helvetica, sans-serif;
                    line-height: 1.6;
                    color: #333;
                    background: white;
                }
                .cv-container {
                    max-width: 100%;
                    margin: 0 auto;
                    background: white;
                }
                .cv-header {
                    background: ${palette.colors[0]};
                    background-image: linear-gradient(135deg, ${palette.colors[0]} 0%, ${palette.colors[1]} 100%);
                    color: white;
                    padding: 40px 30px;
                    text-align: center;
                    page-break-inside: avoid;
                }
                .cv-header h1 {
                    font-size: 36px;
                    margin-bottom: 10px;
                    font-weight: 700;
                    color: white;
                }
                .cv-header p {
                    font-size: 20px;
                    opacity: 0.95;
                    color: white;
                }
                .cv-contact {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 15px;
                    padding: 20px 30px;
                    background: #f8f9fa;
                    justify-content: center;
                    border-bottom: 3px solid ${palette.colors[0]};
                    page-break-inside: avoid;
                }
                .cv-contact span {
                    font-size: 13px;
                    color: #666;
                    white-space: nowrap;
                }
                .cv-section {
                    padding: 25px 30px;
                    border-bottom: 1px solid #eee;
                    page-break-inside: avoid;
                }
                .cv-section h2 {
                    color: ${palette.colors[0]};
                    font-size: 22px;
                    margin-bottom: 15px;
                    padding-bottom: 8px;
                    border-bottom: 2px solid ${palette.colors[1]};
                    page-break-after: avoid;
                }
                .cv-item {
                    margin-bottom: 20px;
                    page-break-inside: avoid;
                }
                .cv-item h3 {
                    font-size: 17px;
                    color: #2b2d42;
                    margin-bottom: 5px;
                    font-weight: 600;
                }
                .cv-item p.subtitle {
                    color: #8d99ae;
                    font-size: 13px;
                    margin-bottom: 8px;
                }
                .cv-item p.text {
                    color: #555;
                    font-size: 14px;
                    line-height: 1.6;
                }
                .cv-skills {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 8px;
                    page-break-inside: avoid;
                }
                .cv-skill {
                    background: ${palette.colors[0]};
                    background-image: linear-gradient(135deg, ${palette.colors[0]}, ${palette.colors[1]});
                    color: white;
                    padding: 6px 14px;
                    border-radius: 15px;
                    font-size: 13px;
                    font-weight: 600;
                    display: inline-block;
                    page-break-inside: avoid;
                }
                @media print {
                    body {
                        -webkit-print-color-adjust: exact !important;
                        print-color-adjust: exact !important;
                        color-adjust: exact !important;
                    }
                    .cv-header,
                    .cv-skill {
                        -webkit-print-color-adjust: exact !important;
                        print-color-adjust: exact !important;
                    }
                }
            </style>
        </head>
        <body>
            ${generatePrintableHTML(palette)}
            <script>
                window.onload = function() {
                    setTimeout(function() {
                        window.print();
                    }, 250);
                };
            </script>
        </body>
        </html>
    `;
    
    printWindow.document.write(printContent);
    printWindow.document.close();
    
    setTimeout(() => {
        hideLoading();
    }, 1000);
}

// Función para escapar HTML y evitar problemas de codificación
function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Generar HTML optimizado para impresión
function generatePrintableHTML(palette) {
    return `
        <div class="cv-container">
            <div class="cv-header">
                <h1>${escapeHtml(cvData.personal.fullName || 'Nombre Completo')}</h1>
                <p>${escapeHtml(cvData.personal.profession || 'Profesión')}</p>
            </div>
            
            <div class="cv-contact">
                ${cvData.personal.email ? `<span>✉ ${escapeHtml(cvData.personal.email)}</span>` : ''}
                ${cvData.personal.phone ? `<span>📱 ${escapeHtml(cvData.personal.phone)}</span>` : ''}
                ${cvData.personal.location ? `<span>📍 ${escapeHtml(cvData.personal.location)}</span>` : ''}
                ${cvData.personal.website ? `<span>🌐 ${escapeHtml(cvData.personal.website)}</span>` : ''}
            </div>
            
            ${cvData.personal.summary ? `
                <div class="cv-section">
                    <h2>Resumen Profesional</h2>
                    <p class="text">${escapeHtml(cvData.personal.summary)}</p>
                </div>
            ` : ''}
            
            ${cvData.experience.length && cvData.experience[0].position ? `
                <div class="cv-section">
                    <h2>Experiencia Laboral</h2>
                    ${cvData.experience.map(exp => exp.position ? `
                        <div class="cv-item">
                            <h3>${escapeHtml(exp.position)}</h3>
                            <p class="subtitle">${escapeHtml(exp.company)} | ${escapeHtml(exp.startDate)} - ${escapeHtml(exp.endDate)}</p>
                            ${exp.description ? `<p class="text">${escapeHtml(exp.description)}</p>` : ''}
                        </div>
                    ` : '').join('')}
                </div>
            ` : ''}
            
            ${cvData.education.length && cvData.education[0].degree ? `
                <div class="cv-section">
                    <h2>Educación</h2>
                    ${cvData.education.map(edu => edu.degree ? `
                        <div class="cv-item">
                            <h3>${escapeHtml(edu.degree)}</h3>
                            <p class="subtitle">${escapeHtml(edu.institution)} | ${escapeHtml(edu.startDate)} - ${escapeHtml(edu.endDate)}</p>
                        </div>
                    ` : '').join('')}
                </div>
            ` : ''}
            
            ${cvData.skills.length ? `
                <div class="cv-section">
                    <h2>Habilidades</h2>
                    <div class="cv-skills">
                        ${cvData.skills.map(skill => `<span class="cv-skill">${escapeHtml(skill)}</span>`).join('')}
                    </div>
                </div>
            ` : ''}
        </div>
    `;
}

// Exportar a Word
function exportToWord() {
    showLoading();
    
    setTimeout(() => {
        const palette = colorPalettes.find(p => p.id === selectedPalette);
        
        // Crear documento Word con estilos mejorados
        const header = `
            <html xmlns:o='urn:schemas-microsoft-com:office:office' 
                  xmlns:w='urn:schemas-microsoft-com:office:word' 
                  xmlns='http://www.w3.org/TR/REC-html40'>
            <head>
                <meta charset='utf-8'>
                <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
                <title>CV</title>
                <!--[if gte mso 9]>
                <xml>
                    <w:WordDocument>
                        <w:View>Print</w:View>
                        <w:Zoom>100</w:Zoom>
                    </w:WordDocument>
                </xml>
                <![endif]-->
                <style>
                    body {
                        font-family: Arial, Helvetica, sans-serif;
                        line-height: 1.6;
                        color: #333;
                        margin: 0;
                        padding: 0;
                    }
                    .cv-header {
                        background-color: ${palette.colors[0]};
                        color: white;
                        padding: 40px 30px;
                        text-align: center;
                        mso-pattern: linear-gradient(135deg, ${palette.colors[0]} 0%, ${palette.colors[1]} 100%);
                    }
                    .cv-header h1 {
                        font-size: 32pt;
                        margin: 0 0 10px 0;
                        font-weight: bold;
                        color: white;
                        mso-style-name: 'CV Header 1';
                    }
                    .cv-header p {
                        font-size: 16pt;
                        margin: 0;
                        color: white;
                    }
                    .cv-contact {
                        padding: 20px 30px;
                        background-color: #f8f9fa;
                        border-bottom: 3pt solid ${palette.colors[0]};
                        text-align: center;
                    }
                    .cv-contact span {
                        font-size: 11pt;
                        color: #666;
                        margin: 0 10px;
                        display: inline-block;
                    }
                    .cv-section {
                        padding: 25px 30px;
                        border-bottom: 1pt solid #eeeeee;
                    }
                    .cv-section h2 {
                        color: ${palette.colors[0]};
                        font-size: 18pt;
                        margin: 0 0 15px 0;
                        padding-bottom: 8px;
                        border-bottom: 2pt solid ${palette.colors[1]};
                        font-weight: bold;
                    }
                    .cv-item {
                        margin-bottom: 20px;
                    }
                    .cv-item h3 {
                        font-size: 14pt;
                        color: #2b2d42;
                        margin: 0 0 5px 0;
                        font-weight: bold;
                    }
                    .cv-item .subtitle {
                        color: #8d99ae;
                        font-size: 11pt;
                        margin: 0 0 8px 0;
                    }
                    .cv-item .text {
                        color: #555;
                        font-size: 11pt;
                        line-height: 1.6;
                        margin: 0;
                    }
                    .cv-skills {
                        margin: 0;
                        padding: 0;
                    }
                    .cv-skill {
                        background-color: ${palette.colors[0]};
                        color: white;
                        padding: 6px 14px;
                        border-radius: 15px;
                        font-size: 11pt;
                        font-weight: bold;
                        display: inline-block;
                        margin: 4px;
                    }
                </style>
            </head>
            <body>
        `;
        
        const content = `
            <div class="cv-header">
                <h1>${escapeHtml(cvData.personal.fullName || 'Nombre Completo')}</h1>
                <p>${escapeHtml(cvData.personal.profession || 'Profesión')}</p>
            </div>
            
            <div class="cv-contact">
                ${cvData.personal.email ? `<span>✉ ${escapeHtml(cvData.personal.email)}</span>` : ''}
                ${cvData.personal.phone ? `<span>📱 ${escapeHtml(cvData.personal.phone)}</span>` : ''}
                ${cvData.personal.location ? `<span>📍 ${escapeHtml(cvData.personal.location)}</span>` : ''}
                ${cvData.personal.website ? `<span>🌐 ${escapeHtml(cvData.personal.website)}</span>` : ''}
            </div>
            
            ${cvData.personal.summary ? `
                <div class="cv-section">
                    <h2>Resumen Profesional</h2>
                    <p class="text">${escapeHtml(cvData.personal.summary)}</p>
                </div>
            ` : ''}
            
            ${cvData.experience.length && cvData.experience[0].position ? `
                <div class="cv-section">
                    <h2>Experiencia Laboral</h2>
                    ${cvData.experience.map(exp => exp.position ? `
                        <div class="cv-item">
                            <h3>${escapeHtml(exp.position)}</h3>
                            <p class="subtitle">${escapeHtml(exp.company)} | ${escapeHtml(exp.startDate)} - ${escapeHtml(exp.endDate)}</p>
                            ${exp.description ? `<p class="text">${escapeHtml(exp.description)}</p>` : ''}
                        </div>
                    ` : '').join('')}
                </div>
            ` : ''}
            
            ${cvData.education.length && cvData.education[0].degree ? `
                <div class="cv-section">
                    <h2>Educación</h2>
                    ${cvData.education.map(edu => edu.degree ? `
                        <div class="cv-item">
                            <h3>${escapeHtml(edu.degree)}</h3>
                            <p class="subtitle">${escapeHtml(edu.institution)} | ${escapeHtml(edu.startDate)} - ${escapeHtml(edu.endDate)}</p>
                        </div>
                    ` : '').join('')}
                </div>
            ` : ''}
            
            ${cvData.skills.length ? `
                <div class="cv-section">
                    <h2>Habilidades</h2>
                    <div class="cv-skills">
                        ${cvData.skills.map(skill => `<span class="cv-skill">${escapeHtml(skill)}</span>`).join(' ')}
                    </div>
                </div>
            ` : ''}
        `;
        
        const footer = '</body></html>';
        const html = header + content + footer;
        
        const blob = new Blob(['\ufeff', html], {
            type: 'application/msword'
        });
        
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `CV_${cvData.personal.fullName || 'Curriculum'}.doc`;
        link.click();
        
        URL.revokeObjectURL(url);
        hideLoading();
    }, 1000);
}