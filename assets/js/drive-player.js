/* ==========================================
   REPRODUCTOR INTEGRADO DE GOOGLE DRIVE
   ========================================== */

const DrivePlayer = {
    getEmbedUrl(fileIdOrUrl) {
        let fileId = fileIdOrUrl;
        
        if (fileIdOrUrl.includes('drive.google.com')) {
            const match = fileIdOrUrl.match(/\/d\/([a-zA-Z0-9_-]+)/);
            if (match && match[1]) {
                fileId = match[1];
            }
        }
        return `https://drive.google.com/file/d/${fileId}/preview`;
    },

    render(containerId, fileIdOrUrl) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const embedUrl = this.getEmbedUrl(fileIdOrUrl);
        
        container.innerHTML = `
            <div class="drive-embed-container" style="position: relative; width: 100%; padding-bottom: 56.25%; height: 0; overflow: hidden; border-radius: 8px; background-color: #000; margin: 16px 0;">
                <iframe src="${embedUrl}" allow="autoplay" allowfullscreen style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: 0;"></iframe>
            </div>
        `;
    }
};