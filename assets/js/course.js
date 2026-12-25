/* ==========================================
   AULA VIRTUAL - LÓGICA DE CURSO Y ACORDEONES
   ========================================== */

function toggleAccordion(blockId) {
    const block = document.getElementById(blockId);
    if (!block) return;

    const isOpen = block.classList.contains('open');
    block.classList.toggle('open');

    const icon = block.querySelector('.accordion-icon');
    if (icon) {
        if (isOpen) {
            icon.classList.remove('fa-chevron-down');
            icon.classList.add('fa-chevron-right');
        } else {
            icon.classList.remove('fa-chevron-right');
            icon.classList.add('fa-chevron-down');
        }
    }
}

function toggleAllAccordions() {
    const blocks = document.querySelectorAll('.accordion-block');
    const allOpen = Array.from(blocks).every(b => b.classList.contains('open'));

    blocks.forEach(block => {
        if (allOpen) {
            block.classList.remove('open');
            const icon = block.querySelector('.accordion-icon');
            if (icon) {
                icon.classList.remove('fa-chevron-down');
                icon.classList.add('fa-chevron-right');
            }
        } else {
            block.classList.add('open');
            const icon = block.querySelector('.accordion-icon');
            if (icon) {
                icon.classList.remove('fa-chevron-right');
                icon.classList.add('fa-chevron-down');
            }
        }
    });
}

function toggleUnit(unitId, btnElement) {
    const content = document.getElementById(unitId);
    const collapsedWeeks = document.getElementById(`${unitId}-collapsed-weeks`);
    if (!content) return;

    const isOpening = content.style.display === 'none' || content.style.display === '';

    if (isOpening) {
        content.style.display = 'block';
        if (collapsedWeeks) collapsedWeeks.style.display = 'none';
        btnElement.textContent = '[-]';

        // Carga de videos de Google Drive según la unidad desglosada
        if (unitId === 'unit-1' && typeof DrivePlayer !== 'undefined') {
            DrivePlayer.render('drive-unit1-video', 'https://drive.google.com/file/d/1ojCfw9q2rV0QkD0qNpABMeZ8YXA-V3iE/view?usp=drive_link');
        } else if (unitId === 'unit-2' && typeof DrivePlayer !== 'undefined') {
            DrivePlayer.render('drive-unit2-video', 'https://drive.google.com/file/d/1IV6qo-3ejnCeQnWtRRwlsbf733VvWk9k/view?usp=sharing');
        } else if (unitId === 'unit-3' && typeof DrivePlayer !== 'undefined') {
            DrivePlayer.render('drive-unit3-video', 'https://drive.google.com/file/d/1wb1baD13cykzgzMOo-UFN7bEX1wPkmv_/view?usp=sharing');
        } else if (unitId === 'unit-4' && typeof DrivePlayer !== 'undefined') {
            DrivePlayer.render('drive-unit4-video', 'https://drive.google.com/file/d/1OVtBZsAmoWji2jcQuDilSrZVzcYDK-zn/view?usp=sharing');
        } else if (unitId === 'unit-5' && typeof DrivePlayer !== 'undefined') {
            DrivePlayer.render('drive-unit5-video', 'https://drive.google.com/file/d/1a9AiMennOZPTYwgT9Eis28xDJuU57sIo/view?usp=sharing');
        }
    } else {
        content.style.display = 'none';
        if (collapsedWeeks) collapsedWeeks.style.display = 'flex';
        btnElement.textContent = '[+]';
    }
}

function showSubSection(sectionName) {
    const temario = document.getElementById('sub-temario');
    const introduccion = document.getElementById('sub-introduccion');

    if (sectionName === 'temario') {
        if (temario) temario.style.display = 'block';
        if (introduccion) introduccion.style.display = 'none';
    } else if (sectionName === 'introduccion') {
        if (temario) temario.style.display = 'none';
        if (introduccion) introduccion.style.display = 'block';

        if (typeof DrivePlayer !== 'undefined') {
            DrivePlayer.render('drive-intro-player', 'https://drive.google.com/file/d/1LRdSxjbCaJFTYEhwjn26AC-WwydaslHk/view?usp=drive_link');
        }
    }
}