# Email Configuration Guide

The server automatically sends design submissions to `t.habib@thinkbots.io` when configured.

## Quick Setup (Gmail)

### 1. Create an App Password

1. Go to your Google Account: https://myaccount.google.com/
2. Select **Security**
3. Under "Signing in to Google", select **2-Step Verification** (enable if not already)
4. At the bottom, select **App passwords**
5. Select app: **Mail**
6. Select device: **Other** (enter "Senior Jackets Server")
7. Click **Generate**
8. **Copy the 16-character password** (you'll use this below)

### 2. Set Environment Variables

**On Mac/Linux:**
```bash
export EMAIL_USER="your-email@gmail.com"
export EMAIL_PASS="your-16-char-app-password"
node api-server.js 8080
```

**On Windows (Command Prompt):**
```cmd
set EMAIL_USER=your-email@gmail.com
set EMAIL_PASS=your-16-char-app-password
node api-server.js 8080
```

**On Windows (PowerShell):**
```powershell
$env:EMAIL_USER="your-email@gmail.com"
$env:EMAIL_PASS="your-16-char-app-password"
node api-server.js 8080
```

### 3. Create a Startup Script (Recommended)

Create `start-with-email.sh`:

```bash
#!/bin/bash
export EMAIL_USER="your-email@gmail.com"
export EMAIL_PASS="your-16-char-app-password"
node api-server.js 8080
```

Make it executable:
```bash
chmod +x start-with-email.sh
./start-with-email.sh
```

## Alternative: Edit api-server.js Directly

**Not recommended for security**, but you can hardcode credentials:

Edit lines 28-31 in `api-server.js`:
```javascript
const EMAIL_CONFIG = {
  service: 'gmail',
  auth: {
    user: 'your-email@gmail.com',        // Your Gmail
    pass: 'your-16-char-app-password'    // Your App Password
  }
};
```

## Using Other Email Providers

### Outlook/Hotmail
```javascript
const EMAIL_CONFIG = {
  service: 'hotmail',
  auth: {
    user: 'your-email@outlook.com',
    pass: 'your-password'
  }
};
```

### Custom SMTP
```javascript
const EMAIL_CONFIG = {
  host: 'smtp.yourdomain.com',
  port: 587,
  secure: false,
  auth: {
    user: 'your-email@yourdomain.com',
    pass: 'your-password'
  }
};
```

## Testing Email

After starting the server with email configured:

1. Open http://localhost:8080
2. Design a jacket
3. Fill out the form and click "Save"
4. Check the server console - you should see:
   ```
   💾 Save Design Request Received
      ✅ Saved to: design-2025-12-31...json
      📧 Email sent to: t.habib@thinkbots.io
   ```
5. Check `t.habib@thinkbots.io` inbox for the email

## What Gets Emailed

The email includes:
- **Subject**: "New Jacket Design Order - [School Name]"
- **Body**: Customer details, school name, number of jackets
- **Attachment**: Complete design data as JSON file

## Fallback Behavior

If email is **not configured**:
- Design still saves to `saved-designs/` folder
- User sees: "Design saved successfully!"
- Server logs: "⚠️ Email not configured - saved to file only"

If email **fails to send**:
- Design saves to file
- User sees: "Design saved! (Email delivery pending)"
- Server logs the error
- You can manually email the file from `saved-designs/`

## Troubleshooting

### "Email not configured" warning
- Set EMAIL_USER and EMAIL_PASS environment variables
- Or edit api-server.js directly

### "Invalid login" error
- Make sure you're using an **App Password**, not your regular password
- For Gmail, 2-Step Verification must be enabled

### "ENOTFOUND smtp.gmail.com"
- Check your internet connection
- Gmail might be blocked (try another provider)

### Email sends but doesn't arrive
- Check spam folder
- Verify `t.habib@thinkbots.io` is correct
- Try sending to your own email first to test

## Security Best Practices

1. **Never commit credentials** to version control
2. **Use environment variables** instead of hardcoding
3. **Use App Passwords** instead of account passwords
4. **Restrict App Password** to one device/app
5. **Revoke App Passwords** when no longer needed

---

**Created**: December 31, 2025
**Purpose**: Configure automatic email notifications for jacket design submissions
