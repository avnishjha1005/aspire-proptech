"use server";

import { z } from "zod";

const inquirySchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  phone: z
    .string()
    .min(10, "Please enter a valid phone number")
    .regex(/^[+]?[\d\s-]{10,15}$/, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email address"),
  company: z.string().optional(),
  projectType: z.string().optional(),
  message: z.string().optional(),
});

export type InquiryState = {
  success: boolean;
  errors?: Record<string, string[]>;
  message?: string;
};

export async function submitInquiry(
  _prevState: InquiryState,
  formData: FormData
): Promise<InquiryState> {
  const raw = {
    fullName: formData.get("fullName") as string,
    phone: formData.get("phone") as string,
    email: formData.get("email") as string,
    company: formData.get("company") as string,
    projectType: formData.get("projectType") as string,
    message: formData.get("message") as string,
  };

  const result = inquirySchema.safeParse(raw);

  if (!result.success) {
    return {
      success: false,
      errors: result.error.flatten().fieldErrors,
      message: "Please fix the errors below.",
    };
  }

  try {
    // In production, integrate with email service (e.g., Resend, SendGrid, Nodemailer)
    // For now, log the submission and return success
    console.log("New inquiry received:", result.data);

    // Example: Send email notification
    // await sendEmail({
    //   to: process.env.CONTACT_EMAIL_TO,
    //   subject: `New Inquiry from ${result.data.fullName}`,
    //   body: formatInquiryEmail(result.data),
    // });

    return {
      success: true,
      message: "Thank you! We've received your inquiry and will get back to you within 24 hours.",
    };
  } catch {
    return {
      success: false,
      message: "Something went wrong. Please try again or contact us directly.",
    };
  }
}

const careerSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .min(10, "Please enter a valid phone number")
    .regex(/^[+]?[\d\s-]{10,15}$/, "Please enter a valid phone number"),
  position: z.string().min(1, "Please select a position"),
  linkedIn: z.string().url("Please enter a valid URL").optional().or(z.literal("")),
  coverLetter: z.string().optional(),
});

export type CareerState = {
  success: boolean;
  errors?: Record<string, string[]>;
  message?: string;
};

export async function submitApplication(
  _prevState: CareerState,
  formData: FormData
): Promise<CareerState> {
  const raw = {
    fullName: formData.get("fullName") as string,
    email: formData.get("email") as string,
    phone: formData.get("phone") as string,
    position: formData.get("position") as string,
    linkedIn: formData.get("linkedIn") as string,
    coverLetter: formData.get("coverLetter") as string,
  };

  const result = careerSchema.safeParse(raw);

  if (!result.success) {
    return {
      success: false,
      errors: result.error.flatten().fieldErrors,
      message: "Please fix the errors below.",
    };
  }

  try {
    console.log("New application received:", result.data);

    return {
      success: true,
      message: "Your application has been submitted successfully! We'll review it and get back to you soon.",
    };
  } catch {
    return {
      success: false,
      message: "Something went wrong. Please try again or email us directly at careers@aspireproptech.com.",
    };
  }
}
