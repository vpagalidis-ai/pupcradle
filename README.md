# PupCradle Portable Landing Page

This is a clean, self-contained version of the PupCradle landing page that can be hosted anywhere and connected to your custom domain `pupcradle.com`.

## What's Included

```
pupcradle-portable/
├── index.html          # Main landing page
├── styles.css          # Custom styling
├── script.js           # Email signup handler
├── images/
│   └── pupcradle-hero.webp  # Hero image
└── README.md           # This file
```

## Setup Instructions

### 1. Preview Locally

**Option A: Using Python**
```bash
cd pupcradle-portable
python -m http.server 8000
# Visit http://localhost:8000
```

**Option B: Using Node.js**
```bash
npx serve
# Visit http://localhost:3000
```

**Option C: Using VS Code**
- Install "Live Server" extension
- Right-click index.html → "Open with Live Server"

### 2. Update Content

Edit `index.html` to change:
- Headline: Search for "Nail Trims Without the Struggle"
- Subheading: Update the main pitch text
- Benefits: Edit the three benefit cards
- Call-to-action text: Change "Get Early Access", "Join the Waitlist", etc.
- Footer: Add your copyright year, links, etc.

### 3. Update Hero Image

1. Replace `images/pupcradle-hero.webp` with your image
   - Keep the filename or update references in `index.html`
   - Recommended: WebP format (better compression)
   - Size: ~600px wide for web

2. In `index.html`, find this line:
   ```html
   <img src="images/pupcradle-hero.webp" alt="PupCradle grooming hammock with dog" ...>
   ```
   Update the `src` if you change the filename.

### 4. Set Up Email Signup

The form currently uses **Formspree** (free tier, no backend needed):

**Setup Steps:**
1. Go to https://formspree.io
2. Sign up (free account)
3. Create a new form
4. Copy your Form ID (looks like `abcdef123`)
5. In `script.js`, find this line:
   ```javascript
   'https://formspree.io/f/YOUR_FORM_ID'
   ```
6. Replace `YOUR_FORM_ID` with your actual Form ID
7. Test by submitting the form on your page

**Alternative Email Services:**

**Shopify Email** (recommended if you have a Shopify store):
- Integrate with Shopify's native email list
- Go to Shopify Admin → Marketing → Email
- Create a new email list
- Ask Shopify support for the API endpoint
- Update `script.js` to post to that endpoint

**Klaviyo** (for email automation):
- Sign up at klaviyo.com
- Create a "web form" integration
- Copy the form embed code
- Replace the form section in `index.html` with Klaviyo's code

**MailerLite** (beginner-friendly):
- Sign up at mailerlite.com
- Create a form
- Get the form embed code
- Replace the form in `index.html`

### 5. Deploy to Netlify (Easiest)

1. **Create a GitHub account** (if you don't have one)
2. **Create a new repository**:
   - Name: `pupcradle`
   - Upload all files (index.html, styles.css, script.js, images/)
3. **Go to netlify.com**
4. **Connect GitHub** and select your `pupcradle` repo
5. Netlify auto-deploys on every push
6. Your site gets a free URL like `pupcradle.netlify.app`

**Alternative Hosts:**

**Vercel** (similar to Netlify):
- Go to vercel.com
- Import your GitHub repo
- Auto-deploys, free domain included

**Cloudflare Pages** (what you already use for Cloudflare):
- Go to dash.cloudflare.com
- Pages → Create project
- Connect GitHub
- Deploy

### 6. Connect Your Custom Domain

Once deployed, connect `pupcradle.com`:

**For Netlify:**
1. Go to Site settings → Domain management
2. Click "Add custom domain"
3. Enter `pupcradle.com`
4. Netlify gives you instructions to point your domain
5. In Cloudflare, add a CNAME record:
   - Name: @ (root)
   - Type: CNAME
   - Target: (Netlify will tell you, usually your-site.netlify.app)

**For Vercel:**
- Very similar process, Vercel guides you

**For Cloudflare Pages:**
- Automatic if domain is managed by Cloudflare

### 7. Export Emails from Higgsfield (IMPORTANT)

Before you leave Higgsfield, export any emails already collected:

1. Go to Higgsfield dashboard
2. Access the D1 database (project settings)
3. Export subscriber list as CSV
4. Import into your new email platform (Shopify Email, Klaviyo, etc.)
5. **Do this immediately** — those emails are trapped in Higgsfield's database otherwise

---

## File Structure Explained

**index.html**
- Complete landing page with HTML structure
- Uses Tailwind CSS for styling (via CDN, no install needed)
- Responsive design (works on mobile, tablet, desktop)
- Includes all sections: hero, benefits, signup, footer

**styles.css**
- Custom styles and animations
- Fallback styles if Tailwind has issues
- CSS variables for easy color changes

**script.js**
- Handles email form submission
- Sends data to Formspree (or your email service)
- Shows success/error messages to users

**images/**
- Contains your hero image
- Keep WebP format for better compression
- Compress if over 500KB

---

## Customization

### Change Colors

In `index.html`, find classes like:
- `bg-blue-600` → Change to `bg-green-600`, `bg-purple-600`, etc.
- `text-white` → Built-in color options

Or edit `styles.css`:
```css
:root {
    --primary-blue: #2563eb;  /* Change this hex code */
}
```

### Change Typography

In `styles.css`, adjust:
- `font-size` for heading sizes
- `line-height` for spacing
- `font-family` for font choice

### Add More Sections

Copy a section's `<section>` block, paste, and modify the content.

---

## Troubleshooting

**Form not submitting?**
- Check browser console (F12 → Console tab)
- Make sure you updated the Formspree Form ID in script.js
- Test at formspree.io that your form works there

**Images not showing?**
- Check file path: `images/pupcradle-hero.webp`
- Make sure image file is in the `images/` folder
- Verify filename spelling matches

**Styling looks broken?**
- Clear browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete)
- Try in a different browser
- Check that styles.css is in the same folder

**Domain not working?**
- DNS changes take 5-30 minutes to propagate
- Check your DNS records in Cloudflare
- Run a DNS lookup tool: mxtoolbox.com or whatsmydns.net

---

## Next Steps

1. ✅ Download this folder
2. ✅ Update content and images
3. ✅ Set up email service (Formspree, Shopify, Klaviyo, etc.)
4. ✅ Deploy to Netlify, Vercel, or Cloudflare Pages
5. ✅ Connect pupcradle.com
6. ✅ Export subscriber list from Higgsfield
7. ✅ Test everything works

---

## Support

For issues:
- Netlify docs: https://docs.netlify.com
- Vercel docs: https://vercel.com/docs
- Formspree docs: https://formspree.io/docs
- Cloudflare Pages docs: https://developers.cloudflare.com/pages/

You now own the entire website — the code, the domain, the hosting, and the subscriber list. No more dependence on Higgsfield.

Good luck! 🚀
