# Serenify Features Guide

## 🎨 Visual Design

### Color Palette
- **Lavender**: #c9a0dc - Primary accent
- **Sky Blue**: #a8d8ea - Secondary accent  
- **Peach**: #ffeef8 - Background tint
- **Mint**: #e0f4ff - Background tint

### Typography
- Font: Poppins (Google Fonts)
- Weights: 300, 400, 500, 600, 700

## 🧭 Navigation

### Pages
1. **Home (/)** - Landing page with hero and features
2. **Mood Tracker (/mood)** - Daily mood logging
3. **Journal (/journal)** - Private journaling space
4. **Affirmations (/affirmations)** - Positive daily messages
5. **About (/about)** - App info and user profile

### Navigation Features
- Sticky navbar with blur effect
- Responsive hamburger menu on mobile
- Dark mode toggle
- Smooth page transitions

## ✨ Animations

### Framer Motion Effects
- Page transitions (fade in/out)
- Button hover scaling
- Card hover lift
- Success message animations
- Floating background elements
- Chart bar animations

### CSS Animations
- Gradient shifts
- Bubble floating
- Fade in scale
- Smooth color transitions

## 📱 Responsive Design

### Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### Mobile Optimizations
- Collapsible navigation menu
- Touch-friendly button sizes
- Optimized font sizes
- Stacked layouts

## 🎯 Interactive Features

### Mood Tracker
- 5 mood options (Happy, Calm, Neutral, Sad, Anxious)
- Visual selection feedback
- Dynamic background color change
- Weekly mood chart
- Save confirmation animation

### Journal
- Auto-resizing textarea
- Character count (optional)
- Save with visual feedback
- Past entries display
- Date stamping

### Affirmations
- 10 pre-loaded affirmations
- Random selection
- Favorite system with heart icon
- Smooth text transitions
- Favorites collection display

### Dark Mode
- Toggle in navbar
- Smooth theme transition
- Preserved across pages
- Adjusted colors for readability

## 🎭 Microinteractions

1. **Button Hover**: Scale up + shadow increase
2. **Card Hover**: Lift effect
3. **Link Hover**: Underline animation
4. **Icon Hover**: Rotation + scale
5. **Input Focus**: Border glow
6. **Save Success**: Pop-in animation

## 🔧 Technical Features

### State Management
- React useState for local state
- No external state library needed
- Component-level state

### Routing
- React Router DOM v6
- Client-side routing
- Smooth transitions between pages

### Performance
- Lazy loading ready
- Optimized animations (GPU-accelerated)
- Minimal re-renders
- Vite for fast builds

## 🎨 Customization Guide

### Change Colors
Edit `src/App.css` gradient values:
```css
background: linear-gradient(135deg, #YOUR_COLOR_1, #YOUR_COLOR_2);
```

### Add New Affirmations
Edit `src/pages/Affirmations.jsx`:
```javascript
const affirmations = [
  "Your new affirmation here",
  // ... more
];
```

### Modify Mood Options
Edit `src/pages/MoodTracker.jsx`:
```javascript
const moods = [
  { emoji: '😊', label: 'Happy', color: '#ffd89b' },
  // ... add more
];
```

## 🚀 Future Enhancements

Potential features to add:
- [ ] Local storage persistence
- [ ] Export journal entries
- [ ] Mood analytics/insights
- [ ] Custom affirmations
- [ ] Reminder notifications
- [ ] Multiple themes
- [ ] User authentication
- [ ] Cloud sync
- [ ] Meditation timer
- [ ] Breathing exercises

## 📊 Data Structure

### Mood Entry
```javascript
{
  date: "Nov 11, 2025",
  mood: "Happy",
  emoji: "😊",
  color: "#ffd89b"
}
```

### Journal Entry
```javascript
{
  date: "Nov 11, 2025",
  content: "Today was a good day...",
  id: "unique-id"
}
```

### Affirmation
```javascript
{
  text: "You are worthy of love",
  isFavorite: true
}
```

## 🎓 Learning Resources

This project demonstrates:
- React functional components
- React Hooks (useState, useEffect)
- React Router navigation
- Framer Motion animations
- CSS Grid & Flexbox
- Responsive design
- Component composition
- Props and state management
