# Image Presentation Viewer

A beautiful PowerPoint-style presentation viewer for displaying images sequentially.

## Features

- **Full-screen presentation mode** - View images in a clean, distraction-free interface
- **Keyboard Navigation** - Use arrow keys to navigate between slides
- **Progress Bar** - Visual indicator of presentation progress
- **Thumbnail View** - Quick access to all slides via thumbnail grid
- **Touch/Swipe Support** - Swipe left/right on mobile devices
- **Responsive Design** - Works on desktop, tablet, and mobile devices
- **Smooth Transitions** - Beautiful fade-in animations between slides

## How to Use

### Opening the Presentation
Simply open `index.html` in your web browser.

### Navigation Controls

#### Mouse/Touch:
- **Previous Button** (←) - Go to previous slide
- **Next Button** (→) - Go to next slide
- **Thumbnail Button** - Open/close thumbnail panel
- **Fullscreen Button** - Toggle fullscreen mode

#### Keyboard Shortcuts:
- **→ or ↓ or Space** - Next slide
- **← or ↑** - Previous slide
- **Home** - Go to first slide
- **End** - Go to last slide
- **F** - Toggle fullscreen
- **T** - Toggle thumbnail panel
- **Esc** - Close thumbnails/exit fullscreen

#### Touch/Swipe (Mobile):
- **Swipe Left** - Next slide
- **Swipe Right** - Previous slide

## File Structure

```
lms_doxc/
├── index.html      # Main HTML file
├── style.css       # Styling and layout
├── script.js       # JavaScript functionality
├── README.md       # This file
└── 1.png - 68.png  # Image files (68 slides)
```

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## Customization

You can easily customize the presentation by editing:
- **style.css** - Change colors, fonts, sizes, animations
- **script.js** - Modify navigation behavior, add features
- **index.html** - Adjust layout structure

## Notes

- All images (1.png through 68.png) should be in the same directory as index.html
- Images are loaded on-demand for better performance
- Adjacent images are preloaded for smooth transitions
