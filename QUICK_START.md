# PupCradle Launch Checklist — Quick Start

## What You Have Now

✅ Clean HTML landing page (no Higgsfield dependencies)
✅ Professional design with Tailwind CSS
✅ Email signup form ready to connect
✅ Mobile-responsive (works on all devices)
✅ Ready to host anywhere

## What To Do RIGHT NOW (Today)

### 1️⃣ Get Your Hero Image (10 minutes)

From pupcradle.higgsfield.app:
- Screenshot or download the dog in the hammock image
- Save as `pupcradle-hero.webp` or `.jpg`
- Place in the `images/` folder

### 2️⃣ Set Up Email Service (10 minutes)

**Choose ONE:**

**Option A: Formspree** (easiest, free)
- Go to https://formspree.io
- Sign up
- Create a new form
- Copy your Form ID
- Paste into `script.js` (line with `YOUR_FORM_ID`)

**Option B: Shopify Email** (best, since you use Shopify)
- Go to Shopify Admin → Marketing → Email
- Create new email list "PupCradle"
- Contact Shopify support for API endpoint
- Add endpoint to `script.js`

### 3️⃣ Deploy to Netlify (15 minutes)

1. Create GitHub account (github.com)
2. Create new repo called `pupcradle`
3. Upload: index.html, styles.css, script.js, images/
4. Go to netlify.com
5. Connect GitHub → Select `pupcradle` repo
6. Done! Your site is live

You'll get a free URL like: `pupcradle.netlify.app`

### 4️⃣ Connect pupcradle.com (10 minutes)

In Netlify:
1. Site settings → Domain management
2. Add custom domain → `pupcradle.com`
3. Netlify shows you a CNAME record

In Cloudflare:
1. Go to pupcradle.com DNS records
2. **Remove** the old CNAME pointing to Higgsfield
3. **Add new CNAME** from Netlify (they'll tell you the target)
4. Wait 5-30 minutes for DNS to propagate
5. Visit pupcradle.com — it works! 🎉

### 5️⃣ Export Subscriber List (5 minutes) — DO THIS TODAY

Before you abandon Higgsfield:
1. Log into Higgsfield
2. Find where subscriber emails are stored (D1 database)
3. Export as CSV
4. Save the file somewhere safe
5. Upload to your new email platform

**If you don't do this, those emails are lost forever.**

---

## Timeline

| Step | Time | Deadline |
|------|------|----------|
| Get hero image | 10 min | Today |
| Set up email | 10 min | Today |
| Deploy to Netlify | 15 min | Today |
| Connect pupcradle.com | 10 min | Today |
| Export subscribers | 5 min | **TODAY BEFORE YOU DELETE ANYTHING** |
| **Total** | **~50 minutes** | **Today** |

---

## Common Issues & Fixes

**"Images not showing after deploy"**
- Make sure `images/` folder was uploaded to GitHub
- Check filename matches in HTML (pupcradle-hero.webp)

**"Form submissions aren't working"**
- Check browser console (F12)
- Verify Formspree Form ID is correct
- Go to formspree.io to test the form there first

**"Domain still shows Higgsfield site"**
- DNS takes 5-30 minutes
- Check at whatsmydns.net
- Clear browser cache

**"Can't find where to export emails from Higgsfield"**
- Go to Higgsfield project → Settings
- Look for "Database" or "D1"
- Export as CSV
- If stuck, contact Higgsfield support

---

## Files You Have

```
📦 pupcradle-portable/
├── 📄 index.html              ← Main page
├── 🎨 styles.css              ← Styling
├── ⚙️  script.js               ← Email handler
├── 📁 images/
│   └── 🖼️  pupcradle-hero.webp ← Add your image here
├── 📖 README.md               ← Full guide
└── ✅ QUICK_START.md          ← This file
```

---

## After Launch

Once everything is live:

✅ Test the signup form (submit a test email)
✅ Check on mobile phone
✅ Share pupcradle.com link with your audience
✅ Start collecting emails
✅ Run Google Ads test (use pupcradle.com link)
✅ Monitor signups in your email platform

---

## Key Reminders

🚨 **Export those subscriber emails TODAY** — don't wait

✅ You now own everything:
- The code (you can modify it anytime)
- The domain (pupcradle.com is yours)
- The hosting (Netlify account)
- The subscriber list (your email platform)

❌ You're no longer dependent on:
- Higgsfield's platform
- Higgsfield's database
- Custom domain limitations

---

## Questions?

- Netlify issues → Check netlify.com/docs
- DNS issues → Check whatsmydns.net
- Email issues → Check your email platform's setup guide
- General → This README.md has everything

You've got this! 🐕 Let's launch PupCradle! 🚀
