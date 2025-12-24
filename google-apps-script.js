/**
 * GOOGLE APPS SCRIPT FOR PORTFOLIO DEPLOYMENT BRIEF
 * 
 * SETUP INSTRUCTIONS:
 * 1. Open your Google Sheet
 * 2. Go to Extensions > Apps Script
 * 3. Delete any existing code and paste this entire script
 * 4. Click "Deploy" > "New deployment"
 * 5. Select type: "Web app"
 * 6. Execute as: "Me"
 * 7. Who has access: "Anyone"
 * 8. Click "Deploy"
 * 9. Copy the Web App URL
 * 10. Add it to your .env.local as: GOOGLE_SHEET_WEBHOOK_URL=<your-url>
 */

function doPost(e) {
    try {
        // Parse the incoming JSON data
        const data = JSON.parse(e.postData.contents);

        // Get the active spreadsheet
        const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

        // If this is the first time, add headers
        if (sheet.getLastRow() === 0) {
            sheet.appendRow([
                'Timestamp',
                'Mode',
                'Name/Service',
                'Email',
                'Tech/Service Type',
                'Description',
                'Source',
                'Status'
            ]);

            // Format header row
            const headerRange = sheet.getRange(1, 1, 1, 8);
            headerRange.setFontWeight('bold');
            headerRange.setBackground('#4285f4');
            headerRange.setFontColor('#ffffff');
        }

        // Prepare the row data based on mode
        let rowData = [];
        const timestamp = new Date(data.timestamp || new Date());
        const mode = data.mode || 'unknown';

        if (mode === 'hire') {
            // Hire mode data
            rowData = [
                timestamp,
                'HIRE',
                data.serviceOrCompany || 'N/A',
                data.email || 'N/A',
                Array.isArray(data.techRequirements) ? data.techRequirements.join(', ') : 'N/A',
                data.description || 'N/A',
                data.source || 'Portfolio',
                'NEW'
            ];
        } else if (mode === 'micro-jobs') {
            // Micro-jobs mode data
            rowData = [
                timestamp,
                'MICRO-JOB',
                data.name || 'N/A',
                data.email || 'N/A',
                data.serviceType || 'N/A',
                data.description || 'N/A',
                data.source || 'Portfolio',
                'NEW'
            ];
        } else {
            // Unknown mode - store raw data
            rowData = [
                timestamp,
                mode.toUpperCase(),
                JSON.stringify(data),
                'N/A',
                'N/A',
                'N/A',
                data.source || 'Portfolio',
                'UNKNOWN'
            ];
        }

        // Append the new row
        sheet.appendRow(rowData);

        // Get the last row number
        const lastRow = sheet.getLastRow();

        // Format the new row
        const newRowRange = sheet.getRange(lastRow, 1, 1, 8);

        // Alternate row colors for better readability
        if (lastRow % 2 === 0) {
            newRowRange.setBackground('#f8f9fa');
        }

        // Format timestamp column
        sheet.getRange(lastRow, 1).setNumberFormat('yyyy-mm-dd hh:mm:ss');

        // Auto-resize columns for better visibility
        sheet.autoResizeColumns(1, 8);

        // Send success response
        return ContentService.createTextOutput(JSON.stringify({
            success: true,
            message: 'Data added successfully',
            row: lastRow,
            mode: mode
        })).setMimeType(ContentService.MimeType.JSON);

    } catch (error) {
        // Log error and return error response
        Logger.log('Error: ' + error.toString());

        return ContentService.createTextOutput(JSON.stringify({
            success: false,
            error: error.toString()
        })).setMimeType(ContentService.MimeType.JSON);
    }
}

/**
 * Optional: Test function to verify the script works
 * Run this function from the Apps Script editor to test
 */
function testDoPost() {
    // Simulate a hire mode request
    const testData = {
        postData: {
            contents: JSON.stringify({
                mode: 'hire',
                serviceOrCompany: 'Test Company',
                email: 'test@example.com',
                techRequirements: ['MERN', 'Next.js', 'TypeScript'],
                description: 'This is a test project description',
                timestamp: new Date().toISOString(),
                source: 'Test'
            })
        }
    };

    const result = doPost(testData);
    Logger.log(result.getContent());
}
