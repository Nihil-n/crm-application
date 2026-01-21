# CRM Images & Assets

This folder contains all images, logos, and assets for your CRM application.

## Folder Structure

```
public/images/
├── logo.png              # Company/App logo (used in navbar)
├── favicon.ico           # Browser tab icon
├── avatars/             # User profile pictures
│   ├── user1.png
│   └── user2.png
└── icons/               # Custom icons
    ├── customers.svg
    ├── deals.svg
    └── tasks.svg
```

## How to Add Your Logo

### Option 1: Using an Existing Logo
1. Take your logo file (PNG or JPG)
2. Save it as `logo.png` in this folder
3. The navbar will automatically display it

### Option 2: Using Placeholder
Use an online logo generator:
- https://www.canva.com (free)
- https://looka.com (AI logo generator)
- https://www.designevo.com (free logo maker)

## Logo Requirements

- **Format:** PNG or JPG
- **Size:** Minimum 200x200 pixels
- **Aspect Ratio:** Square (1:1) preferred
- **Background:** Transparent PNG recommended

## Adding User Avatars

Place user profile pictures in the `avatars/` folder:

```
public/images/avatars/user1.png
public/images/avatars/user2.png
```

Then reference in your code:

```javascript
<img src="/images/avatars/user1.png" alt="User" className="user-avatar" />
```

## File Size Guidelines

- **Logo:** Keep under 200KB
- **Avatar:** Keep under 100KB
- **Icons:** Keep under 50KB

## Currently Supported Format

- PNG (recommended for transparency)
- JPG/JPEG
- SVG (scalable vector graphics)

## Tips

1. Keep brand consistent with your logo design
2. Use high contrast colors for better visibility
3. Test logos on different screen sizes
4. Use transparent backgrounds for flexibility

---

**Ready to add your logo?** Simply drop your files here and the app will automatically use them!
