import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  try {
    const dataFile = path.join(process.cwd(), "data", "submissions.json");

    // Check if file exists
    if (!fs.existsSync(dataFile)) {
      return NextResponse.json({ submissions: [] }, { status: 200 });
    }

    // Read and parse the file
    const fileContent = fs.readFileSync(dataFile, "utf8");
    const submissions = JSON.parse(fileContent);

    return NextResponse.json(
      { submissions: submissions.reverse() }, // Most recent first
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error reading submissions:", error);
    return NextResponse.json(
      { error: "Failed to load submissions", submissions: [] },
      { status: 500 }
    );
  }
}
