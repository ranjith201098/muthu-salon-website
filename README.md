# 🌸 Elegance Beauty Salon - Luxury Indian Salon Website

A stunning, minimal, luxury-themed single-page website for a beauty parlour/salon with Indian aesthetic influences.

## ✨ Features

- **100% Frontend** - Pure HTML5, CSS3, and Vanilla JavaScript
- **No Dependencies** - No frameworks, no build process, no backend
- **Custom SVG Illustrations** - All graphics created inline, no external images
- **Smooth Animations** - CSS transitions and IntersectionObserver API
- **Fully Responsive** - Optimized for all screen sizes
- **SEO Optimized** - Proper meta tags, semantic HTML, Open Graph tags
- **Accessibility** - Keyboard navigation, ARIA labels, semantic structure

## 🎨 Design

**Color Palette:**
- Ivory/Off-white backgrounds (#fef8f3, #f9f3ee)
- Soft rose/blush pink accents (#e8b4bc, #ffd4dc)
- Gold highlights (#d4a06c)
- Charcoal text (#333333)

**Typography:**
- Headings: Playfair Display (serif)
- Body: Poppins (sans-serif)

## 📁 Project Structure

```
/
├── index.html          # Main HTML file with all sections
├── css/
│   └── style.css      # Complete styling with animations
└── js/
    └── main.js        # Interactive features and scroll effects
```

## 🚀 Deployment

### Option 1: Local Viewing
Simply open `index.html` in any modern browser:
- Double-click `index.html`, or
- Right-click > Open with > Your Browser

### Option 2: Netlify
1. Create account at [netlify.com](https://netlify.com)
2. Drag and drop the entire folder to Netlify
3. Your site is live!

### Option 3: GitHub Pages
1. Create a GitHub repository
2. Upload all files to the repository
3. Go to Settings > Pages
4. Select main branch as source
5. Your site will be available at `username.github.io/repository-name`

### Option 4: Any Web Server
Upload all files to any web hosting service. No special configuration needed!

## 📱 Sections

1. **Hero** - Eye-catching intro with custom SVG illustration
2. **About** - Salon story and why choose us
3. **Services** - 5 key services with custom icons
4. **Pricing** - 3 package tiers with featured bridal package
5. **Gallery** - 6 SVG-based beauty showcases
6. **Location** - Google Maps integration with contact info
7. **Contact** - Booking form with WhatsApp/Call quick actions
8. **Footer** - Social links and credits

## 🎯 Key Features

### Smooth Scroll Navigation
- Click any nav link for smooth scrolling
- Active link highlights based on scroll position
- Sticky navbar with scroll effects

### Interactive Elements
- Service cards with hover animations
- Pricing cards with elegant transitions
- Gallery items with overlay effects
- Form with floating labels
- Notification system for user feedback

### Animations
- Fade-in effects on page load
- Scroll-reveal animations using IntersectionObserver
- Hover effects on all interactive elements
- Smooth transitions throughout

## 📞 Contact Form

The form currently logs to console (F12 to view) since there's no backend.

**To connect to a backend:**
1. Replace the form submission handler in `js/main.js`
2. Send data to your API endpoint
3. Or integrate with services like Formspree, Web3Forms, etc.

## 🛠️ Customization

### Change Colors
Edit CSS custom properties in `css/style.css`:
```css
:root {
    --color-ivory: #fef8f3;
    --color-rose: #e8b4bc;
    --color-gold: #d4a06c;
    /* ... */
}
```

### Update Content
Edit text directly in `index.html`:
- Company name
- Service descriptions
- Pricing packages
- Contact information

### Modify Services
Add/remove service cards in the Services section of `index.html`

### Change Map Location
Replace the Google Maps iframe `src` with your coordinates

## 🌐 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)

**Features used:**
- CSS Grid & Flexbox
- CSS Custom Properties
- IntersectionObserver API
- ES6+ JavaScript

## 📊 Performance

✅ No external dependencies
✅ Inline SVGs (no HTTP requests for images)
✅ Minimal CSS/JS file sizes
✅ Fast page load
✅ Optimized animations

## 📝 License

Free to use for personal and commercial projects.

## 💡 Tips

1. **Add Google Analytics** - Insert GA code in `<head>` for tracking
2. **Connect Form** - Use Formspree, EmailJS, or custom backend
3. **Add WhatsApp** - Update phone number in WhatsApp link
4. **Customize Maps** - Use your actual business location
5. **Social Media** - Update footer social media links

## 🎓 Credits

- Font: Google Fonts (Playfair Display, Poppins)
- Icons: Custom SVG illustrations
- Design: Modern luxury Indian aesthetic
- Built with: Pure HTML5, CSS3, Vanilla JavaScript

---

**Made with ❤️ for Beauty & Elegance**

Need help? Check the code comments in each file for detailed explanations!
