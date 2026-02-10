"use client";

import { VideoHero } from "@/components/ui/video-hero";
import { useState } from "react";

export function VideoHeroWrapper() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFormSubmit = async (formData: {
    name: string;
    email: string;
    employmentType: string;
    referenceVideo: string;
    budget: string;
    companyWebsite: string;
    hiringTimeline: string;
    commitmentFee: boolean;
    bookSession: boolean;
  }) => {
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/submit-form", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        // Redirect based on user selection
        if (formData.commitmentFee) {
          // Ready to pay - redirect to payment
          window.location.href = "https://checkout.dodopayments.com/buy/pdt_0NY8BrmG3q01ZbaNbaKQq?quantity=1";
        } else if (formData.bookSession) {
          // Book session first - redirect to booking
          window.location.href = "https://checkout.dodopayments.com/buy/pdt_0NY8BrmG3q01ZbaNbaKQq?quantity=1";
        }
      } else {
        alert(
          `Error: ${result.error || "Failed to submit form"}. Please try again.`
        );
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("An error occurred while submitting the form. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <VideoHero
      logo="Editor Placement"
      title="Hire Top-Tier Video Editors"
      highlightedText="For Your Team"
      subtitle="We help companies hire in-house editors who truly understand their niche, content style, and workflow. Direct, long-term fits with no agency layers."
      onSubmit={handleFormSubmit}
    />
  );
}
