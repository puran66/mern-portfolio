# Google Sheets Integration Setup Guide

This guide will help you set up Google Sheets integration to receive deployment brief submissions directly to your Google Sheet.

## 📋 Overview

When someone fills out your "Available for Hire" or "Contact for Micro-jobs" form, the data will be automatically sent to a Google Sheet where you can view it on any device.

## 🚀 Setup Steps

### Step 1: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it something like "Portfolio Leads" or "Deployment Briefs"
4. Keep this tab open

### Step 2: Set Up Google Apps Script

1. In your Google Sheet, click **Extensions** > **Apps Script**
2. Delete any existing code in the editor
3. Copy the entire contents of `google-apps-script.js` from your project
4. Paste it into the Apps Script editor
5. Click the **Save** icon (💾) or press `Ctrl+S`
6. Name your project (e.g., "Portfolio Form Handler")

### Step 3: Deploy as Web App

1. In the Apps Script editor, click **Deploy** > **New deployment**
2. Click the gear icon ⚙️ next to "Select type"
3. Choose **Web app**
4. Fill in the deployment settings:
   - **Description**: "Portfolio form webhook"
   - **Execute as**: **Me** (your Google account)
   - **Who has access**: **Anyone**
5. Click **Deploy**
6. **Authorize** the script:
   - Click **Authorize access**
   - Choose your Google account
   - Click **Advanced** > **Go to [Your Project Name] (unsafe)**
   - Click **Allow**
7. **Copy the Web App URL** - it will look like:
   ```
   https://script.google.com/macros/s/AKfycby.../exec
   ```

### Step 4: Add URL to Your Portfolio

1. In your portfolio project, create or edit `.env.local` file
2. Add this line with your Web App URL:
   ```env
   GOOGLE_SHEET_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
   ```
3. Save the file
4. Restart your development server:
   ```bash
   npm run dev
   ```

## 📊 Google Sheet Structure

Your sheet will automatically create these columns:

| Timestamp | Mode | Name/Service | Email | Tech/Service Type | Description | Source | Status |
|-----------|------|--------------|-------|-------------------|-------------|--------|--------|
| 2024-12-23 14:30 | HIRE | Acme Corp | john@acme.com | MERN, Next.js | Need a dashboard | Portfolio | NEW |
| 2024-12-23 15:45 | MICRO-JOB | Jane Doe | jane@email.com | Bug_Fixing | Fix login issue | Portfolio | NEW |

### Column Descriptions:

- **Timestamp**: When the form was submitted
- **Mode**: HIRE or MICRO-JOB
- **Name/Service**: Company name (hire) or person's name (micro-job)
- **Email**: Contact email
- **Tech/Service Type**: Tech stack (hire) or service type (micro-job)
- **Description**: Project/task description
- **Source**: Always "Portfolio Website"
- **Status**: NEW (you can manually change this to track progress)

## 🧪 Testing

### Test the Google Apps Script

1. In Apps Script editor, select the `testDoPost` function from the dropdown
2. Click **Run** (▶️)
3. Check your Google Sheet - you should see a test row added

### Test the Full Integration

1. Go to your portfolio website (http://localhost:3000)
2. Click "Available for Hire" or "Contact for Micro-jobs"
3. Fill out the form
4. Click submit
5. Check your Google Sheet - the data should appear within seconds!

## 📱 Mobile Access

- Install the **Google Sheets** app on your phone
- Open your "Portfolio Leads" sheet
- You'll get real-time updates whenever someone submits the form
- You can even set up notifications:
  1. In Google Sheets app, tap the three dots (⋮)
  2. Go to **Notification rules**
  3. Set up alerts for "Any changes are made"

## 🔧 Troubleshooting

### Form submits but nothing appears in Google Sheet

1. Check that `GOOGLE_SHEET_WEBHOOK_URL` is set correctly in `.env.local`
2. Verify the Web App is deployed with "Anyone" access
3. Check the Apps Script execution logs:
   - Go to Apps Script editor
   - Click **Executions** (clock icon) on the left
   - Look for errors

### "Authorization required" error

1. Redeploy the Web App
2. Make sure you authorized the script during deployment
3. Try using an incognito browser window when authorizing

### Data appears incorrectly formatted

1. Check that you copied the entire `google-apps-script.js` file
2. Verify the JSON structure being sent matches what the script expects
3. Check the Apps Script logs for parsing errors

## 🔐 Security Notes

- The Web App URL is public but doesn't expose your sheet data
- Only POST requests with valid JSON will be processed
- Consider adding rate limiting if you get spam submissions
- You can always revoke access by undeploying the Web App

## 📝 Customization

### Change Column Names

Edit the header row in the `doPost` function:
```javascript
sheet.appendRow([
  'Date',           // Change 'Timestamp'
  'Type',           // Change 'Mode'
  'Client Name',    // Change 'Name/Service'
  // ... etc
]);
```

### Add Email Notifications

Add this code after `sheet.appendRow(rowData)`:
```javascript
MailApp.sendEmail({
  to: 'your-email@gmail.com',
  subject: 'New Portfolio Lead!',
  body: `New ${mode} request from ${data.email}`
});
```

### Filter by Status

1. Click the filter icon in the header row
2. Filter the "Status" column to show only "NEW" leads
3. Update status to "CONTACTED", "IN PROGRESS", "COMPLETED", etc.

## 🎉 You're All Set!

Your portfolio is now connected to Google Sheets. Every form submission will appear in your sheet instantly, and you can access it from anywhere!
