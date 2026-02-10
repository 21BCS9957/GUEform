"use client";

import { useEffect, useState } from "react";

interface Submission {
  Timestamp: string;
  Name: string;
  Email: string;
  "Employment Type": string;
  "Reference Video": string;
  Budget: string;
  "Company Website": string;
  "Hiring Timeline": string;
  "Commitment Fee": string;
  Status: string;
}

export default function AdminPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/get-submissions")
      .then((res) => res.json())
      .then((data) => {
        setSubmissions(data.submissions || []);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error loading submissions:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <p className="text-white text-xl">Loading submissions...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8">
          Form Submissions ({submissions.length})
        </h1>

        {submissions.length === 0 ? (
          <p className="text-gray-400">No submissions yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full bg-gray-800 rounded-lg overflow-hidden">
              <thead className="bg-gray-700">
                <tr>
                  <th className="px-4 py-3 text-left text-white">Date</th>
                  <th className="px-4 py-3 text-left text-white">Name</th>
                  <th className="px-4 py-3 text-left text-white">Email</th>
                  <th className="px-4 py-3 text-left text-white">Type</th>
                  <th className="px-4 py-3 text-left text-white">Budget</th>
                  <th className="px-4 py-3 text-left text-white">Timeline</th>
                  <th className="px-4 py-3 text-left text-white">Status</th>
                  <th className="px-4 py-3 text-left text-white">Actions</th>
                </tr>
              </thead>
              <tbody>
                {submissions.map((submission, index) => (
                  <tr
                    key={index}
                    className="border-t border-gray-700 hover:bg-gray-750"
                  >
                    <td className="px-4 py-3 text-gray-300 text-sm">
                      {new Date(submission.Timestamp).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-white">
                      {submission.Name}
                    </td>
                    <td className="px-4 py-3 text-gray-300">
                      <a
                        href={`mailto:${submission.Email}`}
                        className="text-blue-400 hover:underline"
                      >
                        {submission.Email}
                      </a>
                    </td>
                    <td className="px-4 py-3 text-gray-300 text-sm">
                      {submission["Employment Type"]}
                    </td>
                    <td className="px-4 py-3 text-gray-300">
                      {submission.Budget}
                    </td>
                    <td className="px-4 py-3 text-gray-300 text-sm">
                      {submission["Hiring Timeline"]}
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 bg-green-900 text-green-300 rounded text-xs">
                        {submission.Status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <a
                        href={submission["Reference Video"]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:underline text-sm"
                      >
                        View Video
                      </a>
                      {" | "}
                      <a
                        href={submission["Company Website"]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:underline text-sm"
                      >
                        Website
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
