class FlowerDrawingApp {
    constructor() {
        this.canvas = document.getElementById('drawingCanvas');
        this.ctx = this.canvas.getContext('2d');
        
        this.canvas.width = 800;
        this.canvas.height = 600;
        
        this.isDrawing = false;
        this.currentTool = 'flower';
        this.gallery = [];
        
        this.initializeControls();
        this.initializeEventListeners();
        this.loadGalleryFromStorage();
        this.drawFlower();
    }

    initializeControls() {
        this.controls = {
            petalCount: document.getElementById('petalCount'),
            petalLength: document.getElementById('petalLength'),
            petalWidth: document.getElementById('petalWidth'),
            petalShape: document.getElementById('petalShape'),
            petalColor: document.getElementById('petalColor'),
            centerColor: document.getElementById('centerColor'),
            centerSize: document.getElementById('centerSize'),
            stemColor: document.getElementById('stemColor'),
            stemThickness: document.getElementById('stemThickness'),
            stemCurve: document.getElementById('stemCurve'),
            addLeaves: document.getElementById('addLeaves'),
            brushSize: document.getElementById('brushSize'),
            brushColor: document.getElementById('brushColor')
        };

        const sliders = [
            { id: 'petalCount', valueId: 'petalCountValue' },
            { id: 'petalLength', valueId: 'petalLengthValue' },
            { id: 'petalWidth', valueId: 'petalWidthValue' },
            { id: 'centerSize', valueId: 'centerSizeValue' },
            { id: 'stemThickness', valueId: 'stemThicknessValue' },
            { id: 'stemCurve', valueId: 'stemCurveValue' },
            { id: 'brushSize', valueId: 'brushSizeValue' }
        ];

        sliders.forEach(slider => {
            const input = document.getElementById(slider.id);
            const display = document.getElementById(slider.valueId);
            input.addEventListener('input', (e) => {
                display.textContent = e.target.value;
                if (this.currentTool === 'flower') {
                    this.drawFlower();
                }
            });
        });

        Object.values(this.controls).forEach(control => {
            if (control.type === 'color' || control.tagName === 'SELECT' || control.type === 'checkbox') {
                control.addEventListener('change', () => {
                    if (this.currentTool === 'flower') {
                        this.drawFlower();
                    }
                });
            }
        });
    }

    initializeEventListeners() {
        document.getElementById('drawFlowerBtn').addEventListener('click', () => {
            this.setTool('flower');
            this.drawFlower();
        });

        document.getElementById('freeDrawBtn').addEventListener('click', () => {
            this.setTool('draw');
        });

        document.getElementById('eraserBtn').addEventListener('click', () => {
            this.setTool('eraser');
        });

        document.getElementById('clearBtn').addEventListener('click', () => {
            this.clearCanvas();
        });

        document.getElementById('saveBtn').addEventListener('click', () => {
            this.saveImage();
        });

        document.getElementById('addToGalleryBtn').addEventListener('click', () => {
            this.addToGallery();
        });

        document.getElementById('randomBtn').addEventListener('click', () => {
            this.randomizeFlower();
        });

        this.canvas.addEventListener('mousedown', (e) => this.startDrawing(e));
        this.canvas.addEventListener('mousemove', (e) => this.draw(e));
        this.canvas.addEventListener('mouseup', () => this.stopDrawing());
        this.canvas.addEventListener('mouseout', () => this.stopDrawing());

        this.canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            const touch = e.touches[0];
            const mouseEvent = new MouseEvent('mousedown', {
                clientX: touch.clientX,
                clientY: touch.clientY
            });
            this.canvas.dispatchEvent(mouseEvent);
        });

        this.canvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
            const touch = e.touches[0];
            const mouseEvent = new MouseEvent('mousemove', {
                clientX: touch.clientX,
                clientY: touch.clientY
            });
            this.canvas.dispatchEvent(mouseEvent);
        });

        this.canvas.addEventListener('touchend', (e) => {
            e.preventDefault();
            const mouseEvent = new MouseEvent('mouseup', {});
            this.canvas.dispatchEvent(mouseEvent);
        });
    }

    setTool(tool) {
        this.currentTool = tool;
        
        document.querySelectorAll('.tool-buttons .btn').forEach(btn => {
            btn.classList.remove('active-tool');
        });

        if (tool === 'flower') {
            document.getElementById('drawFlowerBtn').classList.add('active-tool');
            this.canvas.style.cursor = 'crosshair';
        } else if (tool === 'draw') {
            document.getElementById('freeDrawBtn').classList.add('active-tool');
            this.canvas.style.cursor = 'crosshair';
        } else if (tool === 'eraser') {
            document.getElementById('eraserBtn').classList.add('active-tool');
            this.canvas.style.cursor = 'grab';
        }
    }

    getCanvasCoordinates(e) {
        const rect = this.canvas.getBoundingClientRect();
        const scaleX = this.canvas.width / rect.width;
        const scaleY = this.canvas.height / rect.height;
        
        return {
            x: (e.clientX - rect.left) * scaleX,
            y: (e.clientY - rect.top) * scaleY
        };
    }

    startDrawing(e) {
        if (this.currentTool === 'flower') return;
        
        this.isDrawing = true;
        const coords = this.getCanvasCoordinates(e);
        this.lastX = coords.x;
        this.lastY = coords.y;
    }

    draw(e) {
        if (!this.isDrawing || this.currentTool === 'flower') return;

        const coords = this.getCanvasCoordinates(e);
        const x = coords.x;
        const y = coords.y;

        this.ctx.beginPath();
        this.ctx.moveTo(this.lastX, this.lastY);
        this.ctx.lineTo(x, y);
        
        if (this.currentTool === 'draw') {
            this.ctx.strokeStyle = this.controls.brushColor.value;
            this.ctx.globalCompositeOperation = 'source-over';
        } else if (this.currentTool === 'eraser') {
            this.ctx.globalCompositeOperation = 'destination-out';
        }
        
        this.ctx.lineWidth = this.controls.brushSize.value;
        this.ctx.lineCap = 'round';
        this.ctx.lineJoin = 'round';
        this.ctx.stroke();

        this.lastX = x;
        this.lastY = y;
    }

    stopDrawing() {
        this.isDrawing = false;
        this.ctx.globalCompositeOperation = 'source-over';
    }

    clearCanvas() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    drawFlower() {
        this.clearCanvas();
        
        const centerX = this.canvas.width / 2;
        const flowerY = this.canvas.height * 0.35;
        const stemStartY = flowerY;
        const stemEndY = this.canvas.height * 0.9;
        
        const stemCurve = parseInt(this.controls.stemCurve.value);
        const stemThickness = parseInt(this.controls.stemThickness.value);
        const stemColor = this.controls.stemColor.value;
        const addLeaves = this.controls.addLeaves.checked;
        
        this.drawStem(centerX, stemStartY, centerX, stemEndY, stemCurve, stemThickness, stemColor, addLeaves);
        
        const petalCount = parseInt(this.controls.petalCount.value);
        const petalLength = parseInt(this.controls.petalLength.value);
        const petalWidth = parseInt(this.controls.petalWidth.value);
        const petalShape = this.controls.petalShape.value;
        const petalColor = this.controls.petalColor.value;
        
        this.drawPetals(centerX, flowerY, petalCount, petalLength, petalWidth, petalShape, petalColor);
        
        const centerSize = parseInt(this.controls.centerSize.value);
        const centerColor = this.controls.centerColor.value;
        this.drawCenter(centerX, flowerY, centerSize, centerColor);
    }

    drawStem(startX, startY, endX, endY, curve, thickness, color, addLeaves) {
        this.ctx.strokeStyle = color;
        this.ctx.lineWidth = thickness;
        this.ctx.lineCap = 'round';
        
        this.ctx.beginPath();
        this.ctx.moveTo(startX, startY);
        
        const controlX = startX + curve;
        const controlY = (startY + endY) / 2;
        
        this.ctx.quadraticCurveTo(controlX, controlY, endX, endY);
        this.ctx.stroke();
        
        if (addLeaves) {
            const leaf1Y = startY + (endY - startY) * 0.3;
            const leaf1X = startX + curve * 0.3;
            this.drawLeaf(leaf1X, leaf1Y, 30, 15, -45, color);
            
            const leaf2Y = startY + (endY - startY) * 0.5;
            const leaf2X = startX + curve * 0.5;
            this.drawLeaf(leaf2X, leaf2Y, 35, 18, 45, color);
        }
    }

    drawLeaf(x, y, length, width, angle, color) {
        this.ctx.save();
        this.ctx.translate(x, y);
        this.ctx.rotate((angle * Math.PI) / 180);
        
        this.ctx.fillStyle = color;
        this.ctx.beginPath();
        this.ctx.ellipse(0, 0, width / 2, length / 2, 0, 0, Math.PI * 2);
        this.ctx.fill();
        
        this.ctx.strokeStyle = this.darkenColor(color, 20);
        this.ctx.lineWidth = 1.5;
        this.ctx.beginPath();
        this.ctx.moveTo(0, -length / 2);
        this.ctx.lineTo(0, length / 2);
        this.ctx.stroke();
        
        this.ctx.restore();
    }

    drawPetals(centerX, centerY, count, length, width, shape, color) {
        const angleStep = (Math.PI * 2) / count;
        
        for (let i = 0; i < count; i++) {
            const angle = angleStep * i;
            this.drawPetal(centerX, centerY, angle, length, width, shape, color);
        }
    }

    drawPetal(centerX, centerY, angle, length, width, shape, color) {
        this.ctx.save();
        this.ctx.translate(centerX, centerY);
        this.ctx.rotate(angle);
        
        const gradient = this.ctx.createRadialGradient(0, 0, 0, 0, 0, length);
        gradient.addColorStop(0, this.lightenColor(color, 20));
        gradient.addColorStop(1, color);
        this.ctx.fillStyle = gradient;
        
        this.ctx.beginPath();
        
        switch (shape) {
            case 'ellipse':
                this.ctx.ellipse(0, -length / 2, width / 2, length / 2, 0, 0, Math.PI * 2);
                break;
                
            case 'pointed':
                this.ctx.moveTo(0, 0);
                this.ctx.quadraticCurveTo(width / 2, -length / 3, 0, -length);
                this.ctx.quadraticCurveTo(-width / 2, -length / 3, 0, 0);
                break;
                
            case 'rounded':
                this.ctx.moveTo(0, -5);
                this.ctx.bezierCurveTo(
                    width / 2, -length / 4,
                    width / 2, -length * 0.75,
                    0, -length
                );
                this.ctx.bezierCurveTo(
                    -width / 2, -length * 0.75,
                    -width / 2, -length / 4,
                    0, -5
                );
                break;
                
            case 'heart':
                this.ctx.moveTo(0, -5);
                const topY = -length * 0.7;
                const topX = width / 4;
                this.ctx.bezierCurveTo(topX, topY - 15, topX + 10, topY, 0, -length);
                this.ctx.bezierCurveTo(-topX - 10, topY, -topX, topY - 15, 0, -5);
                break;
        }
        
        this.ctx.fill();
        
        this.ctx.strokeStyle = this.darkenColor(color, 20);
        this.ctx.lineWidth = 1;
        this.ctx.stroke();
        
        this.ctx.restore();
    }

    drawCenter(x, y, size, color) {
        const gradient = this.ctx.createRadialGradient(x, y, 0, x, y, size);
        gradient.addColorStop(0, this.lightenColor(color, 30));
        gradient.addColorStop(1, color);
        
        this.ctx.fillStyle = gradient;
        this.ctx.beginPath();
        this.ctx.arc(x, y, size, 0, Math.PI * 2);
        this.ctx.fill();
        
        this.ctx.strokeStyle = this.darkenColor(color, 30);
        this.ctx.lineWidth = 2;
        this.ctx.stroke();
        
        const dotCount = 12;
        const dotRadius = size * 0.6;
        for (let i = 0; i < dotCount; i++) {
            const angle = (Math.PI * 2 * i) / dotCount;
            const dotX = x + Math.cos(angle) * dotRadius;
            const dotY = y + Math.sin(angle) * dotRadius;
            
            this.ctx.fillStyle = this.darkenColor(color, 40);
            this.ctx.beginPath();
            this.ctx.arc(dotX, dotY, 2, 0, Math.PI * 2);
            this.ctx.fill();
        }
    }

    lightenColor(color, percent) {
        const num = parseInt(color.replace('#', ''), 16);
        const amt = Math.round(2.55 * percent);
        const R = Math.min(255, ((num >> 16) & 0xFF) + amt);
        const G = Math.min(255, ((num >> 8) & 0xFF) + amt);
        const B = Math.min(255, (num & 0xFF) + amt);
        return '#' + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
    }

    darkenColor(color, percent) {
        const num = parseInt(color.replace('#', ''), 16);
        const amt = Math.round(2.55 * percent);
        const R = Math.max(0, ((num >> 16) & 0xFF) - amt);
        const G = Math.max(0, ((num >> 8) & 0xFF) - amt);
        const B = Math.max(0, (num & 0xFF) - amt);
        return '#' + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
    }

    randomizeFlower() {
        this.controls.petalCount.value = Math.floor(Math.random() * 15) + 5;
        this.controls.petalLength.value = Math.floor(Math.random() * 100) + 40;
        this.controls.petalWidth.value = Math.floor(Math.random() * 70) + 20;
        this.controls.centerSize.value = Math.floor(Math.random() * 30) + 15;
        this.controls.stemThickness.value = Math.floor(Math.random() * 15) + 4;
        this.controls.stemCurve.value = Math.floor(Math.random() * 80) + 10;
        
        const shapes = ['ellipse', 'pointed', 'rounded', 'heart'];
        this.controls.petalShape.value = shapes[Math.floor(Math.random() * shapes.length)];
        
        const colors = [
            '#ff69b4', '#ff1493', '#ff6347', '#ffa500', '#ffff00',
            '#9370db', '#ba55d3', '#ff00ff', '#ff69b4', '#ff8c00',
            '#ff4500', '#dc143c', '#ff6eb4', '#ffc0cb', '#db7093'
        ];
        this.controls.petalColor.value = colors[Math.floor(Math.random() * colors.length)];
        
        const centerColors = ['#ffff00', '#ffa500', '#ff6347', '#8b4513', '#ff1493'];
        this.controls.centerColor.value = centerColors[Math.floor(Math.random() * centerColors.length)];
        
        const stemColors = ['#228b22', '#006400', '#32cd32', '#3cb371', '#2e8b57'];
        this.controls.stemColor.value = stemColors[Math.floor(Math.random() * stemColors.length)];
        
        document.querySelectorAll('[id$="Value"]').forEach(element => {
            const inputId = element.id.replace('Value', '');
            const input = document.getElementById(inputId);
            if (input) {
                element.textContent = input.value;
            }
        });
        
        this.drawFlower();
    }

    saveImage() {
        const link = document.createElement('a');
        link.download = `flower-${Date.now()}.png`;
        link.href = this.canvas.toDataURL();
        link.click();
    }

    addToGallery() {
        const imageData = this.canvas.toDataURL();
        this.gallery.unshift(imageData);
        this.saveGalleryToStorage();
        this.renderGallery();
    }

    renderGallery() {
        const galleryElement = document.getElementById('gallery');
        galleryElement.innerHTML = '';
        
        if (this.gallery.length === 0) {
            galleryElement.innerHTML = '<p style="text-align: center; color: #999; grid-column: 1 / -1;">No flowers yet. Create and add some to your gallery!</p>';
            return;
        }
        
        this.gallery.forEach((imageData, index) => {
            const item = document.createElement('div');
            item.className = 'gallery-item';
            
            const img = document.createElement('img');
            img.src = imageData;
            img.alt = `Flower ${index + 1}`;
            
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.innerHTML = '×';
            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.removeFromGallery(index);
            });
            
            img.addEventListener('click', () => {
                this.loadImageToCanvas(imageData);
            });
            
            item.appendChild(img);
            item.appendChild(deleteBtn);
            galleryElement.appendChild(item);
        });
    }

    loadImageToCanvas(imageData) {
        const img = new Image();
        img.onload = () => {
            this.clearCanvas();
            this.ctx.drawImage(img, 0, 0);
        };
        img.src = imageData;
    }

    removeFromGallery(index) {
        this.gallery.splice(index, 1);
        this.saveGalleryToStorage();
        this.renderGallery();
    }

    saveGalleryToStorage() {
        try {
            localStorage.setItem('flowerGallery', JSON.stringify(this.gallery));
        } catch (e) {
            console.warn('Could not save gallery to localStorage:', e);
        }
    }

    loadGalleryFromStorage() {
        try {
            const stored = localStorage.getItem('flowerGallery');
            if (stored) {
                this.gallery = JSON.parse(stored);
                this.renderGallery();
            }
        } catch (e) {
            console.warn('Could not load gallery from localStorage:', e);
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new FlowerDrawingApp();
});
