/* ==========================================
   CARGADOR DINÁMICO DE VISTAS (APP.JS)
   ========================================== */

async function loadView(viewName, element) {
    const contentArea = document.getElementById('content-area');
    if (!contentArea) return;

    try {
        const response = await fetch(`views/${viewName}.html`);

        if (!response.ok) {
            throw new Error(`No se pudo encontrar la vista 'views/${viewName}.html'.`);
        }

        const htmlText = await response.text();
        contentArea.innerHTML = htmlText;

        if (element) {
            document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
            element.classList.add('active');
        }

        // Cuando se abre "Mis Open Class", dibuja las tarjetas automáticamente
        if (viewName === 'openclass') {
            renderOpenClass();
        }

    } catch (error) {
        console.error("Error al cargar la vista:", error);
        contentArea.innerHTML = `
            <div class="card" style="padding: 20px; background: #fff; border: 1px solid #e5e5e5; border-radius: 8px;">
                <p style="color: red; font-weight: bold;">No se pudo cargar la vista dinámicamente.</p>
                <p style="font-size: 0.9rem; color: #555;">Recuerda ejecutar el proyecto usando un servidor local como <strong>Live Server</strong> en VS Code.</p>
            </div>
        `;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const defaultBtn = document.querySelector('.nav-btn.active');
    loadView('asignaturas', defaultBtn);
});

// Dibuja las tarjetas de "Mis Open Class" leyendo la lista ASIGNATURAS
function renderOpenClass() {
    const grid = document.getElementById('openclass-grid');
    if (!grid || typeof ASIGNATURAS === 'undefined') return;

    grid.innerHTML = ASIGNATURAS.map(materia => `
        <article class="card course-card" style="background: #ffffff; border: 1px solid #e0e0e0; border-radius: 10px; padding: 25px; box-shadow: 0 2px 6px rgba(0,0,0,0.04); display: flex; flex-direction: column; justify-content: space-between; transition: transform 0.2s, box-shadow 0.2s;">
            <div>
                <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 15px;">
                    <div style="width: 48px; height: 48px; border-radius: 8px; background-color: #e8f5e9; color: #008a00; display: flex; align-items: center; justify-content: center; font-size: 1.4rem;">
                        <i class="fa-solid ${materia.icono}"></i>
                    </div>
                    <div>
                        <span style="font-size: 0.75rem; font-weight: 700; color: #008a00; text-transform: uppercase; letter-spacing: 0.5px;">${materia.estado}</span>
                        <h2 style="font-size: 1.25rem; font-weight: 700; color: #222; margin: 2px 0 0 0;">${materia.nombre}</h2>
                    </div>
                </div>
                <p style="font-size: 0.88rem; color: #666; line-height: 1.5; margin-bottom: 20px;">
                    ${materia.descripcion}
                </p>
            </div>

            <div style="border-top: 1px solid #f0f0f0; padding-top: 15px; display: flex; justify-content: space-between; align-items: center;">
                <span style="font-size: 0.82rem; color: #777; font-weight: 600;">
                    <i class="fa-solid fa-video" style="color: #008a00; margin-right: 5px;"></i> ${materia.sesiones} ${materia.sesiones === 1 ? 'Sesión' : 'Sesiones'}
                </span>
                <a href="${materia.rutaOpenClass}" style="background-color: #008a00; color: #ffffff; font-weight: bold; padding: 10px 18px; border-radius: 6px; font-size: 0.88rem; text-decoration: none; display: flex; align-items: center; gap: 8px;">
                    Ver grabaciones <i class="fa-solid fa-arrow-right"></i>
                </a>
            </div>
        </article>
    `).join('');
}