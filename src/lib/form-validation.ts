export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string;
}

export interface DemoPayload {
  name: string;
  email: string;
  company: string;
  branches: number;
  notes: string;
  website?: string;
}

export type ValidationResult<T> =
  | { ok: true; data: T; isSpam: boolean }
  | { ok: false; error: string; fieldErrors: Record<string, string> };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function stripHeaderNewlines(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function validateContactPayload(
  raw: unknown
): ValidationResult<ContactPayload> {
  if (!raw || typeof raw !== "object") {
    return { ok: false, error: "Invalid request payload.", fieldErrors: {} };
  }

  const body = raw as Record<string, unknown>;
  const website = asString(body.website);
  if (website.length > 0) {
    return {
      ok: true,
      isSpam: true,
      data: { name: "", email: "", subject: "", message: "", website },
    };
  }

  const name = stripHeaderNewlines(asString(body.name));
  const email = stripHeaderNewlines(asString(body.email));
  const subject = stripHeaderNewlines(asString(body.subject));
  const message = asString(body.message);

  const fieldErrors: Record<string, string> = {};

  if (!name || name.length < 2) {
    fieldErrors.name = "Please enter your full name (at least 2 characters).";
  } else if (name.length > 120) {
    fieldErrors.name = "Name must be 120 characters or fewer.";
  }

  if (!email || !EMAIL_RE.test(email) || email.length > 254) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (!subject || subject.length < 2) {
    fieldErrors.subject = "Please enter a subject.";
  } else if (subject.length > 200) {
    fieldErrors.subject = "Subject must be 200 characters or fewer.";
  }

  if (!message || message.length < 5) {
    fieldErrors.message = "Please enter a message (at least 5 characters).";
  } else if (message.length > 5000) {
    fieldErrors.message = "Message must be 5,000 characters or fewer.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      error: "Please check the highlighted fields and try again.",
      fieldErrors,
    };
  }

  return { ok: true, isSpam: false, data: { name, email, subject, message } };
}

export function validateDemoPayload(raw: unknown): ValidationResult<DemoPayload> {
  if (!raw || typeof raw !== "object") {
    return { ok: false, error: "Invalid request payload.", fieldErrors: {} };
  }

  const body = raw as Record<string, unknown>;
  const website = asString(body.website);
  if (website.length > 0) {
    return {
      ok: true,
      isSpam: true,
      data: { name: "", email: "", company: "", branches: 1, notes: "", website },
    };
  }

  const name = stripHeaderNewlines(asString(body.name));
  const email = stripHeaderNewlines(asString(body.email));
  const company = stripHeaderNewlines(asString(body.company));
  const notes = asString(body.notes);

  const rawBranches = body.branches;
  const parsedBranches =
    typeof rawBranches === "number"
      ? rawBranches
      : typeof rawBranches === "string" && rawBranches.trim() !== ""
        ? Number(rawBranches)
        : 1;

  const fieldErrors: Record<string, string> = {};

  if (!name || name.length < 2) {
    fieldErrors.name = "Please enter your full name (at least 2 characters).";
  } else if (name.length > 120) {
    fieldErrors.name = "Name must be 120 characters or fewer.";
  }

  if (!email || !EMAIL_RE.test(email) || email.length > 254) {
    fieldErrors.email = "Please enter a valid work email address.";
  }

  if (!company || company.length < 2) {
    fieldErrors.company = "Please enter your company name.";
  } else if (company.length > 160) {
    fieldErrors.company = "Company name must be 160 characters or fewer.";
  }

  if (
    !Number.isInteger(parsedBranches) ||
    parsedBranches < 1 ||
    parsedBranches > 10000
  ) {
    fieldErrors.branches = "Branches must be a whole number between 1 and 10,000.";
  }

  if (notes.length > 5000) {
    fieldErrors.notes = "Notes must be 5,000 characters or fewer.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      error: "Please check the highlighted fields and try again.",
      fieldErrors,
    };
  }

  return {
    ok: true,
    isSpam: false,
    data: { name, email, company, branches: parsedBranches, notes },
  };
}
