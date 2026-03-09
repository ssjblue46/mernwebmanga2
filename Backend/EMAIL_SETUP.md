# Email Setup Guide for MangaVerse

## Gmail Configuration

To enable email OTP functionality, you need to configure Gmail SMTP:

### Step 1: Enable 2-Factor Authentication
1. Go to your Google Account settings
2. Navigate to Security
3. Enable 2-Factor Authentication if not already enabled

### Step 2: Generate App Password
1. In Google Account settings, go to Security
2. Under "2-Step Verification", click "App passwords"
3. Select "Mail" and "Other (custom name)"
4. Enter "MangaVerse" as the name
5. Copy the generated 16-character password

### Step 3: Update Configuration
Edit `Backend/email-config.js`:

```javascript
module.exports = {
  service: 'gmail',
  auth: {
    user: 'your-actual-email@gmail.com', // Your Gmail address
    pass: 'your-16-character-app-password' // The app password from Step 2
  },
  from: 'your-actual-email@gmail.com' // Should match the user above
};
```

### Step 4: Test Email
1. Restart your backend server
2. Try logging in with any user
3. Check the user's email for the OTP

## Alternative: Use Console OTP (Fallback)
If email setup fails, OTPs will still be generated and logged to the console for testing.

## Security Notes
- Never commit your actual email credentials to version control
- Use environment variables in production
- The App Password is safer than using your regular Gmail password



