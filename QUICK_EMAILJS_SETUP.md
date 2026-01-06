# Quick EmailJS Setup (5 minutes)

## Step 1: Create Account
1. Go to https://www.emailjs.com/
2. Click "Sign Up" and create a free account
3. Verify your email

## Step 2: Add Email Service
1. In dashboard, click "Email Services" → "Add New Service"
2. Choose "Gmail" (recommended)
3. Click "Connect Account" and authorize with your Gmail
4. **Copy the Service ID** (looks like: service_xxxxxxx)

## Step 3: Create Template
1. Go to "Email Templates" → "Create New Template"
2. Set template name: "Contact Form"
3. Replace template content with:

```
Subject: New message from {{name}}

Name: {{name}}
Email: {{email}}

Message:
{{message}}

---
Sent from portfolio contact form
```

4. **Copy the Template ID** (looks like: template_xxxxxxx)

## Step 4: Get Public Key
1. Go to "Account" → "General"
2. **Copy the Public Key** (looks like: user_xxxxxxxxxxxxxxx)

## Step 5: Update Your Code
Replace these lines in `src/components/Contact.jsx`:

```javascript
const EMAILJS_SERVICE_ID = 'service_xxxxxxx' // Your service ID
const EMAILJS_TEMPLATE_ID = 'template_xxxxxxx' // Your template ID  
const EMAILJS_PUBLIC_KEY = 'user_xxxxxxxxxxxxxxx' // Your public key
```

## Step 6: Test
1. Save the file
2. Refresh your browser
3. Fill out the contact form
4. Check your Gmail for the message!

## If Still Having Issues:
- Check browser console (F12) for error details
- Verify all IDs are copied correctly (no extra spaces)
- Make sure Gmail service is "Connected" in EmailJS dashboard
- Try a different browser

The form will work immediately after updating these 3 values!