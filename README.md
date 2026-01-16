# Free Image Editor Online

A powerful, free online image editor built with modern web technologies. Edit your images directly in your browser without any software installation!

![Image Editor](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## 🌟 Live Demo

Check out the live demo: [https://webdevservices.in/demo/free-image-editor/](https://webdevservices.in/demo/free-image-editor/)

## ✨ Features

### 🖼️ File Operations

- **Upload Image**: Select images from your device
- **Load from URL**: Load images directly from web URLs
- **Multiple Format Support**: JPEG, PNG, GIF, WebP, and BMP

### 🛠️ Editing Tools

- **Crop**: Drag and resize crop selection with apply/cancel options
- **Resize**: Custom dimensions with aspect ratio lock
- **Rotate**: 90-degree left/right rotation

### 🎨 Filters & Adjustments

- **Brightness**: Adjust lightness/darkness (-100% to +100%)
- **Contrast**: Control light/dark differences (-100% to +100%)
- **Saturation**: Modify color intensity (-100% to +100%)
- **Grayscale**: Convert to black and white
- **Blur**: Apply Gaussian blur effect (0 to 1)
- **Exposure**: Simulate camera exposure changes
- **Hue Rotate**: Shift colors around the color wheel (-180° to +180°)
- **Opacity**: Adjust image transparency (0% to 100%)
- **Invert**: Invert all colors
- **Sepia**: Apply vintage sepia tone

### 💾 Export Options

- **Multiple Formats**: PNG, JPEG, WebP
- **Quality Control**: Adjustable compression for JPEG/WebP
- **One-Click Download**: Save edited images instantly

### 🎯 Additional Features

- **Undo/Redo**: Step back and forward through changes (Ctrl+Z / Ctrl+Y)
- **Dark Mode**: Toggle between light and dark themes
- **Fullscreen Mode**: Distraction-free editing experience
- **Responsive Design**: Works seamlessly on all devices
- **Client-Side Processing**: Your images never leave your browser

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No installation required!

### Installation

1. Clone the repository:

```bash
git clone https://github.com/MrPawanMall/free-image-editor.git
```

2. Navigate to the project directory:

```bash
cd free-image-editor
```

3. Open `index.html` in your web browser:

```bash
# On Windows
start index.html

# On macOS
open index.html

# On Linux
xdg-open index.html
```

Or simply double-click the `index.html` file.

### Using a Local Server (Optional)

For the best experience, you can serve the files using a local web server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (http-server)
npx http-server

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## 📖 How to Use

1. **Upload an Image**
   - Click "Upload File" to select from your device
   - Or paste an image URL and click "Load"

2. **Edit Your Image**
   - Select tools from the left sidebar
   - For filters, click to reveal sliders and adjust in real-time
   - Use Undo/Redo to navigate through changes

3. **Download Your Work**
   - Choose your preferred format (PNG, JPEG, WebP)
   - Adjust quality if needed (JPEG/WebP)
   - Click "Download"

## 🛡️ Privacy & Security

- **100% Client-Side**: All image processing happens in your browser
- **No Server Upload**: Your images are never uploaded to any server
- **No Data Collection**: We don't collect or store any user data
- **Secure**: Works offline once loaded

## 🔧 Technologies Used

- **HTML5**: Structure and semantics
- **Tailwind CSS**: Modern, responsive styling
- **Vanilla JavaScript**: Core functionality
- **Fabric.js**: Canvas manipulation and image processing
- **SweetAlert2**: Beautiful alerts and modals
- **Google Material Symbols**: Icon library

## 📁 Project Structure

```
free-image-editor/
├── index.html          # Main HTML file
├── script.js           # JavaScript functionality
├── README.md           # Project documentation
├── LICENSE             # MIT License
└── .gitignore         # Git ignore rules
```

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Ideas for Contributions

- Add new filters or effects
- Improve mobile responsiveness
- Add keyboard shortcuts
- Implement batch processing
- Add text overlay functionality
- Create preset filter combinations

## 🐛 Bug Reports

Found a bug? Please open an issue with:

- Description of the bug
- Steps to reproduce
- Expected behavior
- Screenshots (if applicable)
- Browser and OS information

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Pawan Mall**

- Website: [webdevservices.in](https://www.webdevservices.in)
- GitHub: [@MrPawanMall](https://github.com/MrPawanMall)

## 🙏 Acknowledgments

- [Fabric.js](http://fabricjs.com/) for the powerful canvas library
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [SweetAlert2](https://sweetalert2.github.io/) for beautiful alerts
- [Google Fonts](https://fonts.google.com/) for Material Symbols

## 📊 Browser Support

| Browser | Supported |
| ------- | --------- |
| Chrome  | ✅ Latest |
| Firefox | ✅ Latest |
| Safari  | ✅ Latest |
| Edge    | ✅ Latest |
| Opera   | ✅ Latest |

## 🔮 Future Enhancements

- [ ] Add more advanced filters
- [ ] Implement layers support
- [ ] Add drawing tools
- [ ] Create mobile app version
- [ ] Add batch processing
- [ ] Implement preset templates
- [ ] Add watermark functionality
- [ ] Support for animated GIFs

## ⭐ Show Your Support

If you find this project helpful, please give it a ⭐ on GitHub!

## 📞 Contact

For questions, suggestions, or collaboration opportunities, visit [webdevservices.in](https://www.webdevservices.in)

---

**Made with ❤️ by Pawan Mall**
