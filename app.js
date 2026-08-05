// ==========================================
// 1. ÇOKLU DİL SÖZLÜĞÜ (TR / EN)
// ==========================================
let currentLang = 'tr';

const dict = {
    tr: {
        mainTitle: "Anı Köşemiz 📸",
        mainSubtitle: "Aynı odaya bağlanın, fotoğrafları sırayla yükleyip şeridi birlikte doldurun!",
        sec0Title: "🌐 0. Online Kabin Bağlantısı",
        hostBtn: "🏠 Oda Kur",
        joinBtn: "🤝 Odaya Katıl",
        roomCodeLabel: "Oda Kodun:",
        hostWaitDesc: "Arkadaşına bu kodu gönder ve bağlanmasını bekle...",
        joinCodeLabel: "Arkadaşının Gönderdiği Kodu Gir:",
        connectBtn: "Bağlan",
        connectedMsg: "🟢 Kabine Birlikte Girdiniz!",
        waitingMsg: "⏳ Bekleniyor...",
        sec1Title: "🖼️ 1. Çerçeve Seçin",
        tplPink: "Pembe Şerit",
        tplFilm: "Film Şeridi",
        tplCustom: "Özel PNG Yükle",
        uploadLabel: "İndirdiğiniz Tasarımı Seçin:",
        multiStripLabel: "✂️ Çoklu şablon algılandı! Birini seçin:",
        slotsFoundText: "Adet Şeffaf Poz Penceresi Otomatik Bulundu!",
        sec2Title: "📷 2. Sıradaki Pozu Ekle",
        photoChoiceLabel: "Seçimini Yap:",
        camBtn: "📸 Kamera ile Çek",
        galleryBtn: "📁 Galeriden Seç",
        sec3Title: "🎨 3. Filtre & Metin",
        optOriginal: "Orijinal Renk",
        optBw: "Siyah Beyaz",
        optSepia: "Nostaljik Sepya",
        downloadBtn: "💾 Ortak Çıktıyı İndir",
        previewTitle: "👀 Canlı Önizleme",
        camModalTitle: "📸 Canlı Kamera",
        camSnapBtn: "Kayıt / Çek 📸",
        camCancelBtn: "İptal",
        magicWandMsg: "🪄 <b>SİHİRLİ DEĞNEK:</b> Şablondaki boşluklardan birine tıklayın!",
        slotsFoundMsg: "✨ Adet Pencere Bulundu!",
        turnComplete: "🎉 Şerit Tamamlandı! Aşağıdan İndirebilirsiniz.",
        turnHostWait: "☝️ Lütfen yukarıdan bir çerçeve seçin.",
        turnGuestWait: "⏳ Oda sahibinin çerçeve seçmesi bekleniyor...",
        turnMine: "👉 Sıra Sende! Fotoğraf Ekle",
        turnTheirs: "⏳ Sıra arkadaşında, fotoğraf seçmesi bekleniyor...",
        connConnecting: "Bağlanıyor...",
        validCodeAlert: "Geçerli bir oda kodu girin!",
        camErrorAlert: "Kamera erişimi sağlanamadı!"
    },
    en: {
        mainTitle: "Our Memory Booth 📸",
        mainSubtitle: "Connect to the same room, take turns adding photos, and fill the strip together!",
        sec0Title: "🌐 0. Online Booth Connection",
        hostBtn: "🏠 Create Room",
        joinBtn: "🤝 Join Room",
        roomCodeLabel: "Room Code:",
        hostWaitDesc: "Send this code to your friend and wait for them to join...",
        joinCodeLabel: "Enter Room Code from Friend:",
        connectBtn: "Connect",
        connectedMsg: "🟢 Connected to the Booth Together!",
        waitingMsg: "⏳ Waiting...",
        sec1Title: "🖼️ 1. Select Frame",
        tplPink: "Pink Strip",
        tplFilm: "Film Strip",
        tplCustom: "Custom PNG",
        uploadLabel: "Select your downloaded design:",
        multiStripLabel: "✂️ Multiple templates detected! Choose one:",
        slotsFoundText: "Transparent Photo Slots Automatically Found!",
        sec2Title: "📷 2. Add Next Pose",
        photoChoiceLabel: "Choose method:",
        camBtn: "📸 Take with Camera",
        galleryBtn: "📁 Choose Gallery",
        sec3Title: "🎨 3. Filter & Text",
        optOriginal: "Original Color",
        optBw: "Black & White",
        optSepia: "Vintage Sepia",
        downloadBtn: "💾 Download Shared Strip",
        previewTitle: "👀 Live Preview",
        camModalTitle: "📸 Live Camera",
        camSnapBtn: "Capture 📸",
        camCancelBtn: "Cancel",
        magicWandMsg: "🪄 <b>MAGIC WAND:</b> Click on one of the empty photo spaces!",
        slotsFoundMsg: "✨ Slots Found!",
        turnComplete: "🎉 Strip Completed! You can download it below.",
        turnHostWait: "☝️ Please select a frame from above.",
        turnGuestWait: "⏳ Waiting for the room owner to select a frame...",
        turnMine: "👉 Your Turn! Add a Photo",
        turnTheirs: "⏳ Partner's turn, waiting for photo...",
        connConnecting: "Connecting...",
        validCodeAlert: "Please enter a valid room code!",
        camErrorAlert: "Camera access could not be granted!"
    }
};

function updateTexts() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[currentLang][key]) {
            el.innerHTML = dict[currentLang][key];
        }
    });
    const langBtn = document.getElementById('langToggleBtn');
    if (langBtn) {
        langBtn.innerText = currentLang === 'tr' ? '🇬🇧 English' : '🇹🇷 Türkçe';
    }
}

document.getElementById('langToggleBtn').addEventListener('click', () => {
    currentLang = currentLang === 'tr' ? 'en' : 'tr';
    updateTexts();
});


// ==========================================
// 2. ARAYÜZ ELEMENTLERİ VE DURUM (STATE)
// ==========================================
const frameUpload = document.getElementById('frameUpload');
const photoUpload = document.getElementById('photoUpload');
const canvas = document.getElementById('photoCanvas');
const ctx = canvas.getContext('2d', { willReadFrequently: true });
const downloadBtn = document.getElementById('downloadBtn');
const filterSelect = document.getElementById('filterSelect');
const bottomText = document.getElementById('bottomText');
const customUploadBox = document.getElementById('customUploadBox');
const statusMsg = document.getElementById('statusMsg');
const slotCount = document.getElementById('slotCount');
const templateBtns = document.querySelectorAll('.template-btn');
const stripSelectorBox = document.getElementById('stripSelectorBox');
const stripThumbnails = document.getElementById('stripThumbnails');

const hostBtn = document.getElementById('hostBtn');
const joinBtn = document.getElementById('joinBtn');
const hostPanel = document.getElementById('hostPanel');
const joinPanel = document.getElementById('joinPanel');
const roomCodeDisplay = document.getElementById('roomCodeDisplay');
const joinCodeInput = document.getElementById('joinCodeInput');
const connectBtn = document.getElementById('connectBtn');
const connectionStatus = document.getElementById('connectionStatus');
const turnIndicator = document.getElementById('turnIndicator');
const frameSection = document.getElementById('frameSection');
const connButtons = document.getElementById('connButtons');

const openCameraBtn = document.getElementById('openCameraBtn');
const cameraModal = document.getElementById('cameraModal');
const cameraPreview = document.getElementById('cameraPreview');
const takeSnapBtn = document.getElementById('takeSnapBtn');
const closeCameraBtn = document.getElementById('closeCameraBtn');

let frameImg = null;
let processedFrameCanvas = null; 
let photos = [];
let slots = [];
let isMagicWandMode = false;
let magicFrameImg = null;
let mediaStream = null;

let peer = null;
let conn = null;
let isHost = false;


// ==========================================
// 3. MULTIPLAYER (PEERJS) BAĞLANTI SİSTEMİ
// ==========================================
hostBtn.addEventListener('click', () => {
    isHost = true;
    connButtons.style.display = 'none';
    hostPanel.style.display = 'block';
    
    const roomCode = Math.random().toString(36).substring(2, 7).toUpperCase();
    roomCodeDisplay.innerText = roomCode;

    peer = new Peer('ani-kosemiz-' + roomCode);

    peer.on('connection', (connection) => {
        conn = connection;
        setupConnection();
    });
});

joinBtn.addEventListener('click', () => {
    isHost = false;
    connButtons.style.display = 'none';
    joinPanel.style.display = 'block';
    frameSection.style.display = 'none'; 
});

connectBtn.addEventListener('click', () => {
    const code = joinCodeInput.value.trim().toUpperCase();
    if (code.length < 5) return alert(dict[currentLang].validCodeAlert);
    
    connectBtn.innerText = dict[currentLang].connConnecting;
    peer = new Peer();
    
    peer.on('open', () => {
        conn = peer.connect('ani-kosemiz-' + code);
        setupConnection();
    });
});

function setupConnection() {
    conn.on('open', () => {
        hostPanel.style.display = 'none';
        joinPanel.style.display = 'none';
        connectionStatus.style.display = 'block';
        turnIndicator.style.display = 'block';
        
        if (isHost && processedFrameCanvas) {
            syncFrameWithGuest();
        }
        updateTurnUI();
    });

    conn.on('data', async (data) => {
        if (data.type === 'frame_sync') {
            processedFrameCanvas = document.createElement('canvas');
            const img = await loadFromURL(data.frameData);
            processedFrameCanvas.width = img.width;
            processedFrameCanvas.height = img.height;
            processedFrameCanvas.getContext('2d').drawImage(img, 0, 0);
            
            slots = data.slots;
            photos = []; 
            
            statusMsg.innerHTML = `✨ <b>${slots.length}</b> ${dict[currentLang].slotsFoundText}`;
            statusMsg.style.display = 'block';
            
            renderCanvas();
            updateTurnUI();
            
        } else if (data.type === 'photo_added') {
            const img = await loadFromURL(data.photoData);
            photos.push(img);
            renderCanvas();
            updateTurnUI();
            
        } else if (data.type === 'text_sync') {
            bottomText.value = data.text;
            renderCanvas();
        } else if (data.type === 'filter_sync') {
            filterSelect.value = data.filter;
            renderCanvas();
        }
    });
}

function updateTurnUI() {
    if (!conn || !conn.open) return;
    
    if (slots.length > 0 && photos.length >= slots.length) {
        turnIndicator.innerHTML = dict[currentLang].turnComplete;
        turnIndicator.className = "turn-indicator turn-mine";
        photoUpload.disabled = true;
        openCameraBtn.disabled = true;
        photoUpload.parentElement.classList.add('locked-input');
        return;
    }

    if (slots.length === 0) {
        turnIndicator.innerHTML = isHost ? dict[currentLang].turnHostWait : dict[currentLang].turnGuestWait;
        turnIndicator.className = "turn-indicator turn-theirs";
        photoUpload.disabled = true;
        openCameraBtn.disabled = true;
        photoUpload.parentElement.classList.add('locked-input');
        return;
    }

    const isMyTurn = isHost ? (photos.length % 2 === 0) : (photos.length % 2 !== 0);

    if (isMyTurn) {
        turnIndicator.innerHTML = dict[currentLang].turnMine;
        turnIndicator.className = "turn-indicator turn-mine";
        photoUpload.disabled = false;
        openCameraBtn.disabled = false;
        photoUpload.parentElement.classList.remove('locked-input');
    } else {
        turnIndicator.innerHTML = dict[currentLang].turnTheirs;
        turnIndicator.className = "turn-indicator turn-theirs";
        photoUpload.disabled = true;
        openCameraBtn.disabled = true;
        photoUpload.parentElement.classList.add('locked-input');
    }
}

function syncFrameWithGuest() {
    if (conn && conn.open && isHost && processedFrameCanvas) {
        const frameBase64 = processedFrameCanvas.toDataURL('image/png');
        conn.send({
            type: 'frame_sync',
            frameData: frameBase64,
            slots: slots
        });
        photos = [];
        updateTurnUI();
    }
}


// ==========================================
// 4. ŞABLON VE SİHİRLİ DEĞNEK İŞLEMLERİ (HOST)
// ==========================================
function createFilmTemplate() {
    const tCanvas = document.createElement('canvas');
    tCanvas.width = 800; tCanvas.height = 2400;
    const tCtx = tCanvas.getContext('2d');
    tCtx.fillStyle = '#111111'; tCtx.fillRect(0, 0, 800, 2400);
    tCtx.fillStyle = '#ffffff';
    for(let y = 20; y < 2400; y += 40) {
        tCtx.fillRect(15, y, 10, 20); tCtx.fillRect(775, y, 10, 20); 
    }
    let startY = 120;
    for (let i = 0; i < 4; i++) {
        tCtx.clearRect(80, startY, 640, 480); startY += 560;
    }
    return tCanvas.toDataURL('image/png');
}

function createPinkTemplate() {
    const tCanvas = document.createElement('canvas');
    tCanvas.width = 800; tCanvas.height = 2400;
    const tCtx = tCanvas.getContext('2d');
    tCtx.fillStyle = '#ffe4e6'; tCtx.fillRect(0, 0, 800, 2400);
    tCtx.font = "40px Arial";
    tCtx.fillText("💖", 50, 80); tCtx.fillText("✨", 700, 100);
    tCtx.fillText("💖", 700, 2300); tCtx.fillText("✨", 50, 2250);
    let startY = 120;
    for (let i = 0; i < 4; i++) {
        tCtx.fillStyle = '#ffffff';
        tCtx.fillRect(65, startY - 15, 670, 510);
        tCtx.clearRect(80, startY, 640, 480); startY += 560;
    }
    return tCanvas.toDataURL('image/png');
}

templateBtns.forEach(btn => {
    btn.addEventListener('click', async (e) => {
        if (!isHost) return;
        
        templateBtns.forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');
        const templateType = e.currentTarget.querySelector('span:nth-child(2)')?.innerText.includes('Özel') || e.currentTarget.querySelector('span:nth-child(2)')?.innerText.includes('Custom') ? 'custom' : 
                             e.currentTarget.querySelector('span:nth-child(2)')?.innerText.includes('Pembe') || e.currentTarget.querySelector('span:nth-child(2)')?.innerText.includes('Pink') ? 'pink' : 'film';

        stripSelectorBox.style.display = 'none'; 
        isMagicWandMode = false;
        canvas.style.cursor = 'default';

        if (templateType === 'custom') {
            customUploadBox.style.display = 'block';
            frameImg = null; processedFrameCanvas = null; slots = [];
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        } else {
            customUploadBox.style.display = 'none';
            const dataUrl = templateType === 'pink' ? createPinkTemplate() : createFilmTemplate();
            frameImg = await loadFromURL(dataUrl);
            processAndPunchHoles(frameImg, {r:255, g:255, b:255, a:0}); 
        }
    });
});

frameUpload.addEventListener('change', async (e) => {
    if (!e.target.files[0] || !isHost) return;
    stripSelectorBox.style.display = 'none';
    
    magicFrameImg = await loadImage(e.target.files[0]);
    canvas.width = magicFrameImg.width;
    canvas.height = magicFrameImg.height;
    ctx.drawImage(magicFrameImg, 0, 0);
    
    statusMsg.innerHTML = dict[currentLang].magicWandMsg;
    statusMsg.style.display = 'block';
    statusMsg.style.backgroundColor = '#fef08a';
    statusMsg.style.color = '#854d0e';
    
    isMagicWandMode = true;
    canvas.style.cursor = 'crosshair';
});

canvas.addEventListener('click', (e) => {
    if (!isMagicWandMode || !magicFrameImg || !isHost) return;
    
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = Math.floor((e.clientX - rect.left) * scaleX);
    const y = Math.floor((e.clientY - rect.top) * scaleY);
    
    const pixelData = ctx.getImageData(x, y, 1, 1).data;
    const targetColor = { r: pixelData[0], g: pixelData[1], b: pixelData[2], a: pixelData[3] };

    isMagicWandMode = false;
    canvas.style.cursor = 'default';
    
    processAndPunchHoles(magicFrameImg, targetColor);
});

function processAndPunchHoles(image, targetColor) {
    const w = image.width; const h = image.height;
    const procCanvas = document.createElement('canvas');
    procCanvas.width = w; procCanvas.height = h;
    const procCtx = procCanvas.getContext('2d', { willReadFrequently: true });
    procCtx.imageSmoothingEnabled = false;
    procCtx.drawImage(image, 0, 0);

    const data = procCtx.getImageData(0, 0, w, h).data;
    const visited = new Uint16Array(w * h); 
    const foundSlots = [];
    let blobId = 1;
    const dx = [1, -1, 0, 0]; const dy = [0, 0, 1, -1];
    const colorTolerance = 45; 

    function isColorMatch(r, g, b, a) {
        if (targetColor.a === 0 && a < 50) return true;
        return Math.abs(r - targetColor.r) <= colorTolerance &&
               Math.abs(g - targetColor.g) <= colorTolerance &&
               Math.abs(b - targetColor.b) <= colorTolerance;
    }

    for (let y = 0; y < h; y += 4) { 
        for (let x = 0; x < w; x += 4) {
            let pIdx = y * w + x;
            if (visited[pIdx]) continue;
            let r = data[(pIdx * 4)], g = data[(pIdx * 4) + 1], b = data[(pIdx * 4) + 2], a = data[(pIdx * 4) + 3];

            if (isColorMatch(r, g, b, a)) {
                blobId++;
                let minX = x, maxX = x, minY = y, maxY = y;
                let stack = [x, y]; visited[pIdx] = blobId; let area = 0;

                while (stack.length > 0) {
                    let cy = stack.pop(), cx = stack.pop(); area++;
                    if (cx < minX) minX = cx; if (cx > maxX) maxX = cx;
                    if (cy < minY) minY = cy; if (cy > maxY) maxY = cy;

                    for (let i = 0; i < 4; i++) {
                        let nx = cx + dx[i], ny = cy + dy[i];
                        if (nx >= 0 && nx < w && ny >= 0 && ny < h) {
                            let nIdx = ny * w + nx;
                            if (!visited[nIdx]) {
                                let na = data[(nIdx * 4) + 3], nr = data[(nIdx * 4)], ng = data[(nIdx * 4) + 1], nb = data[(nIdx * 4) + 2];
                                if (isColorMatch(nr, ng, nb, na)) {
                                    visited[nIdx] = blobId; stack.push(nx, ny);
                                } else { visited[nIdx] = 99999; }
                            }
                        }
                    }
                }
                
                let touchesEdge = (minX <= 2 || minY <= 2 || maxX >= w - 3 || maxY >= h - 3);
                for (let cy = minY; cy <= maxY; cy++) {
                    for (let cx = minX; cx <= maxX; cx++) {
                        let idx = cy * w + cx;
                        if (visited[idx] === blobId) { data[(idx * 4) + 3] = 0; }
                    }
                }

                if (area > (w * h) * 0.01 && !touchesEdge) {
                    const padding = 5; 
                    foundSlots.push({
                        x: Math.max(0, minX - padding), y: Math.max(0, minY - padding),
                        width: (maxX - minX) + (padding * 2), height: (maxY - minY) + (padding * 2)
                    });
                }
            } else { visited[pIdx] = 99999; }
        }
    }
    
    const finalImgData = new ImageData(data, w, h);
    procCtx.putImageData(finalImgData, 0, 0);
    processedFrameCanvas = procCanvas; 
    
    foundSlots.sort((a, b) => a.y - b.y); 
    slots = foundSlots;

    statusMsg.style.backgroundColor = '#dcfce7'; 
    statusMsg.style.color = '#166534';
    statusMsg.innerHTML = `✨ <b>${slots.length}</b> ${dict[currentLang].slotsFoundMsg}`;
    
    renderCanvas();
    syncFrameWithGuest();
}


// ==========================================
// 5. FOTOĞRAF YÜKLEME VE KAMERA İŞLEMLERİ
// ==========================================
photoUpload.addEventListener('change', async (e) => {
    if (!e.target.files[0]) return;
    const base64Photo = await compressImageForWebRTC(e.target.files[0]);
    
    const img = await loadFromURL(base64Photo);
    photos.push(img);
    e.target.value = '';

    renderCanvas();
    updateTurnUI();

    if (conn && conn.open) {
        conn.send({ type: 'photo_added', photoData: base64Photo });
    }
});

openCameraBtn.addEventListener('click', async () => {
    cameraModal.style.display = 'flex';
    try {
        mediaStream = await navigator.mediaDevices.getUserMedia({ 
            video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } }, 
            audio: false 
        });
        cameraPreview.srcObject = mediaStream;
    } catch (err) {
        alert(dict[currentLang].camErrorAlert);
        cameraModal.style.display = 'none';
    }
});

closeCameraBtn.addEventListener('click', () => {
    stopCameraStream();
});

function stopCameraStream() {
    if (mediaStream) {
        mediaStream.getTracks().forEach(track => track.stop());
        mediaStream = null;
    }
    cameraModal.style.display = 'none';
}

takeSnapBtn.addEventListener('click', async () => {
    if (!mediaStream) return;

    const snapCanvas = document.createElement('canvas');
    snapCanvas.width = cameraPreview.videoWidth || 640;
    snapCanvas.height = cameraPreview.videoHeight || 480;
    const snapCtx = snapCanvas.getContext('2d');
    
    snapCtx.translate(snapCanvas.width, 0);
    snapCtx.scale(-1, 1);
    snapCtx.drawImage(cameraPreview, 0, 0, snapCanvas.width, snapCanvas.height);

    const base64Photo = snapCanvas.toDataURL('image/jpeg', 0.85);
    stopCameraStream();

    const img = await loadFromURL(base64Photo);
    photos.push(img);

    renderCanvas();
    updateTurnUI();

    if (conn && conn.open) {
        conn.send({ type: 'photo_added', photoData: base64Photo });
    }
});

bottomText.addEventListener('input', (e) => {
    renderCanvas();
    if (conn && conn.open) conn.send({ type: 'text_sync', text: e.target.value });
});

filterSelect.addEventListener('change', (e) => {
    renderCanvas();
    if (conn && conn.open) conn.send({ type: 'filter_sync', filter: e.target.value });
});


// ==========================================
// 6. ÇİZİM (RENDER) VE YARDIMCILAR
// ==========================================
function renderCanvas() {
    if (!processedFrameCanvas) return;
    const frameW = processedFrameCanvas.width, frameH = processedFrameCanvas.height;
    const hasText = bottomText.value.trim() !== '';
    const textAreaHeight = hasText ? Math.floor(frameW * 0.25) : 0;

    canvas.width = frameW; canvas.height = frameH + textAreaHeight;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (filterSelect.value === 'bw') ctx.filter = 'grayscale(100%)';
    else if (filterSelect.value === 'sepia') ctx.filter = 'sepia(100%)';
    else ctx.filter = 'none';

    for (let i = 0; i < Math.min(slots.length, photos.length); i++) {
        const slot = slots[i], photo = photos[i];
        const slotRatio = slot.width / slot.height, photoRatio = photo.width / photo.height;
        let drawWidth, drawHeight, offsetX, offsetY;

        if (photoRatio > slotRatio) {
            drawHeight = photo.height; drawWidth = photo.height * slotRatio;
            offsetX = (photo.width - drawWidth) / 2; offsetY = 0;
        } else {
            drawWidth = photo.width; drawHeight = photo.width / slotRatio;
            offsetX = 0; offsetY = (photo.height - drawHeight) / 2;
        }
        ctx.drawImage(photo, offsetX, offsetY, drawWidth, drawHeight, slot.x, slot.y, slot.width, slot.height);
    }
    ctx.filter = 'none';
    ctx.drawImage(processedFrameCanvas, 0, 0, frameW, frameH);

    if (hasText) {
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, frameH, canvas.width, textAreaHeight);
        ctx.fillStyle = '#333333';
        ctx.font = `bold ${Math.floor(textAreaHeight * 0.3)}px "Segoe UI", sans-serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(bottomText.value, canvas.width / 2, frameH + (textAreaHeight / 2));
        
        ctx.beginPath(); ctx.setLineDash([15, 15]);
        ctx.moveTo(0, frameH); ctx.lineTo(canvas.width, frameH);
        ctx.strokeStyle = '#cccccc'; ctx.lineWidth = 2; ctx.stroke();
        ctx.setLineDash([]); 
    }
    
    if (slots.length > 0 && photos.length >= slots.length) {
        downloadBtn.style.display = 'block';
    } else {
        downloadBtn.style.display = 'none';
    }
}

downloadBtn.addEventListener('click', () => {
    const finalImageData = canvas.toDataURL('image/png', 1.0);
    const link = document.createElement('a');
    link.download = `our-memory-booth-${new Date().getTime()}.png`;
    link.href = finalImageData; link.click();
});

async function compressImageForWebRTC(file, maxWidth = 1000) {
    const img = await loadImage(file);
    let w = img.width, h = img.height;
    if (w > maxWidth) {
        h = Math.floor((maxWidth / w) * h);
        w = maxWidth;
    }
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = w; tempCanvas.height = h;
    tempCanvas.getContext('2d').drawImage(img, 0, 0, w, h);
    return tempCanvas.toDataURL('image/jpeg', 0.8);
}

function loadImage(file) {
    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => { const img = new Image(); img.onload = () => resolve(img); img.src = e.target.result; };
        reader.readAsDataURL(file);
    });
}

function loadFromURL(url) {
    return new Promise((resolve) => { const img = new Image(); img.onload = () => resolve(img); img.src = url; });
}