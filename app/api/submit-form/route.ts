import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      name,
      email,
      employmentType,
      referenceVideo,
      budget,
      companyWebsite,
      hiringTimeline,
      commitmentFee,
    } = body;

    // Validate required fields
    if (!name || !email || !employmentType || !referenceVideo || !budget || !companyWebsite || !hiringTimeline) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Format data for Google Sheets
    const timestamp = new Date().toISOString();
    const formData = {
      Timestamp: timestamp,
      Name: name,
      Email: email,
      "Employment Type": employmentType,
      "Reference Video": referenceVideo,
      Budget: budget,
      "Company Website": companyWebsite,
      "Hiring Timeline": hiringTimeline,
      "Commitment Fee": commitmentFee ? "Yes" : "No",
      Status: "New",
    };

    // Send to n8n webhook (which sends to Notion)
    const N8N_WEBHOOK_URL = process.env.N8N_WEBHOOK_URL;

    console.log("N8N_WEBHOOK_URL exists:", !!N8N_WEBHOOK_URL);

    if (N8N_WEBHOOK_URL) {
      try {
        console.log("Sending to n8n webhook...");
        const response = await fetch(N8N_WEBHOOK_URL, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain",
          },
          body: JSON.stringify(formData),
          redirect: "follow",
        });

        const result = await response.text();
        console.log("n8n webhook response status:", response.status);
        console.log("n8n webhook response:", result);

        if (response.ok) {
          console.log("✅ Successfully sent to n8n → Notion");
        } else {
          console.error("❌ n8n webhook error:", response.status, result);
        }
      } catch (error: any) {
        console.error("Failed to submit to n8n webhook:", error.message);
        // Continue anyway - we'll save to local file
      }
    } else {
      console.error("❌ N8N_WEBHOOK_URL environment variable is not set!");
    }

    // Also save to local JSON file as backup (only in development)
    if (process.env.NODE_ENV === 'development') {
      try {
        const fs = require("fs");
        const path = require("path");
        const dataDir = path.join(process.cwd(), "data");
        const dataFile = path.join(dataDir, "submissions.json");

        // Create data directory if it doesn't exist
        if (!fs.existsSync(dataDir)) {
          fs.mkdirSync(dataDir, { recursive: true });
        }

        // Read existing data
        let submissions = [];
        if (fs.existsSync(dataFile)) {
          const fileContent = fs.readFileSync(dataFile, "utf8");
          submissions = JSON.parse(fileContent);
        }

        // Add new submission
        submissions.push(formData);

        // Write back to file
        fs.writeFileSync(dataFile, JSON.stringify(submissions, null, 2));
      } catch (fsError: any) {
        console.error("Failed to save to local file:", fsError.message);
        // Don't fail the request if local save fails
      }
    }

    return NextResponse.json(
      { success: true, message: "Form submitted successfully" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error submitting form:", error);
    return NextResponse.json(
      { error: "Failed to submit form", details: error.message },
      { status: 500 }
    );
  }
}
