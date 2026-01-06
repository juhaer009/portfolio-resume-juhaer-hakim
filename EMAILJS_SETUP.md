# EmailJS Setup Guide

## Step 1: Create EmailJS Account
1. Go to [EmailJS.com](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

## Step 2: Create Email Service
1. In your EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the setup instructions for your provider
5. Note down your **Service ID**

## Step 3: Create Email Template
1. Go to "Email Templates" in your dashboard
2. Click "Create New Template"
3. Use this template structure:

```
Subject: New Contact Form Message from {{name}}

From: {{name}}
Email: {{email}}

Message:
{{message}}

---
This message was sent from your portfolio contact form.
```

4. Save the template and note down your **Template ID**

## Step 4: Get Public Key
1. Go to "Account" > "General"
2. Find your **Public Key** (User ID)

## Step 5: Update Contact.jsx
Replace these values in `src/components/Contact.jsx`:

```javascript
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID' // Replace with your service ID
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID' // Replace with your template ID  
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY' // Replace with your public key
```

## Step 6: Test the Form
1. Run your development server: `npm run dev`
2. Navigate to the contact section
3. Fill out and submit the form
4. Check your email (juhaerhakim@gmail.com) for the message

## Template Variables
The form sends these variables to your email template:
- `{{name}}` - User's name
- `{{email}}` - User's email address  
- `{{message}}` - User's message

## Security Notes
- The public key is safe to expose in frontend code
- EmailJS handles the actual email sending securely
- Free tier includes 200 emails/month
- Consider upgrading for higher volume

## Troubleshooting
- Check browser console for error messages
- Verify all IDs are correct
- Ensure email service is properly configured
- Test with a simple template first