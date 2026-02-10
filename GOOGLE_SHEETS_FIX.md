# Fix Google Sheets Connection

The current script URL is returning a 401 error. Here's how to fix it:

## Method 1: Redeploy the Apps Script (Recommended)

1. **Open your Google Apps Script**: https://script.google.com/home
2. Find your project and open it
3. **Delete ALL code** and paste this EXACT code:

```javascript
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);
    
    sheet.appendRow([
      data.Timestamp || new Date().toISOString(),
      data.Name || "",
      data.Email || "",
      data["Employment Type"] || "",
      data["Reference Video"] || "",
      data.Budget || "",
      data["Company Website"] || "",
      data["Hiring Timeline"] || "",
      data["Commitment Fee"] || "",
      data.Status || "New"
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({
      success: true
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
```

4. **Click Save** (💾)
5. **Click Deploy** → **Manage deployments**
6. **Click the pencil/edit icon** ✏️ on your existing deployment
7. **IMPORTANT**: Change "Version" dropdown to **"New version"**
8. **Verify settings**:
   - Execute as: **Me (your email)**
   - Who has access: **Anyone**
9. **Click "Deploy"**
10. **The URL should stay the same** but now it will work

## Method 2: Create a Brand New Deployment

If Method 1 doesn't work:

1. **Delete the old deployment**:
   - Click Deploy → Manage deployments
   - Click the trash icon 🗑️ next to your deployment
   - Confirm deletion

2. **Create a new deployment**:
   - Click Deploy → New deployment
   - Click gear icon ⚙️ → Select "Web app"
   - Description: "Form Handler v2"
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click Deploy
   - Click "Authorize access"
   - Choose your Google account
   - Click "Advanced" → "Go to [project name] (unsafe)"
   - Click "Allow"
   - **Copy the NEW URL**

3. **Update .env.local** with the new URL

## Method 3: Use Google Forms (Easiest Alternative)

If Apps Script keeps failing, use Google Forms:

1. Create a Google Form with these fields:
   - Name (Short answer)
   - Email (Short answer)
   - Employment Type (Multiple choice)
   - Reference Video (Short answer)
   - Budget (Short answer)
   - Company Website (Short answer)
   - Hiring Timeline (Multiple choice)
   - Commitment Fee (Checkbox)

2. Click the 3 dots → "Get pre-filled link"
3. Fill in dummy data
4. Click "Get link"
5. Copy the URL - it will look like:
   `https://docs.google.com/forms/d/e/FORM_ID/formResponse?entry.123=...`

6. I'll modify the code to work with Google Forms instead

Which method do you want to try?
