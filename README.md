# 🌸 Flower Drawing Studio

A beautiful, interactive web-based application for creating and customizing flowers. Draw, design, and save your floral masterpieces!

## Features

### 🎨 Flower Customization
- **Petal Properties**
  - Adjustable number of petals (3-20)
  - Variable petal length and width
  - Multiple petal shapes: Ellipse, Pointed, Rounded, Heart
  - Customizable petal colors with gradient effects

- **Stem Properties**
  - Adjustable stem thickness
  - Curved stem with customizable curvature
  - Custom stem color
  - Optional decorative leaves

- **Flower Center**
  - Adjustable center size
  - Custom center color
  - Decorative dotted pattern

### ✏️ Drawing Tools
- **Generate Flower**: Create flowers with current settings
- **Free Draw**: Draw freely on the canvas with customizable brush
- **Eraser**: Remove parts of your drawing
- **Brush customization**: Adjustable size and color

### 💾 Save & Gallery
- **Save Image**: Download your creation as PNG
- **Gallery**: Save multiple flowers to your personal gallery
- **Load from Gallery**: Click any gallery image to load it back to the canvas
- **Delete**: Remove flowers from your gallery
- **Persistent Storage**: Gallery is saved in browser localStorage

### 🎲 Additional Features
- **Random Flower Generator**: Create random flower designs with one click
- **Clear Canvas**: Start fresh anytime
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Touch Support**: Draw with your finger on touch devices

## Getting Started

### Installation
1. Clone or download this repository
2. Open `index.html` in a modern web browser

No build process or dependencies required!

### Usage

1. **Create a Flower**:
   - Adjust the sliders and color pickers in the control panel
   - Click "🌺 Generate Flower" to create your flower
   - Use "🎲 Random Flower" for inspiration

2. **Customize Your Drawing**:
   - Switch to "✏️ Free Draw" mode to add details
   - Adjust brush size and color as needed
   - Use "🧹 Eraser" to remove unwanted parts

3. **Save Your Work**:
   - Click "💾 Save Image" to download as PNG
   - Click "➕ Add to Gallery" to save to your gallery
   - Click on any gallery image to reload it to the canvas

## Technical Details

### Technologies Used
- **HTML5 Canvas**: For rendering and drawing
- **Vanilla JavaScript**: No frameworks required
- **CSS3**: Modern styling with gradients and animations
- **LocalStorage API**: For persistent gallery storage

### Browser Support
Works in all modern browsers that support:
- HTML5 Canvas
- ES6 JavaScript
- CSS Grid and Flexbox
- LocalStorage API

### Performance
- Smooth real-time drawing
- Efficient canvas rendering
- Responsive across all screen sizes
- Optimized for mobile devices

## File Structure

```
flower-drawing-app/
├── index.html          # Main HTML structure
├── styles.css          # Styling and responsive design
├── app.js              # Application logic and canvas rendering
└── README.md           # Documentation
```

## Customization

### Adding New Petal Shapes
Edit the `drawPetal` method in `app.js` and add new cases to the switch statement.

### Changing Color Schemes
Modify the color arrays in the `randomizeFlower` method.

### Adjusting Canvas Size
Change the `canvas.width` and `canvas.height` values in the constructor.

## Tips for Best Results

1. Start with the "🎲 Random Flower" button for inspiration
2. Use 8-12 petals for realistic flowers
3. Combine generated flowers with free draw for unique designs
4. Save your favorites to the gallery before experimenting
5. Try different petal shapes for variety

## License

This project is open source and available for personal and commercial use.

## Credits

Created as a demonstration of HTML5 Canvas capabilities and interactive web design.

---

Enjoy creating beautiful flowers! 🌺🌻🌼🌷🌹
