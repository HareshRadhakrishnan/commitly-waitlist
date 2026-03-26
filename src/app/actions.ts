"use server"

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const submitEmail = async (email: string): Promise<void> => {
  const trimmed = email.trim().toLowerCase()

  if (!trimmed || !EMAIL_REGEX.test(trimmed)) {
    throw new Error("Please enter a valid email address.")
  }

  const url = process.env.GOOGLE_APPS_SCRIPT_URL

  if (!url) {
    throw new Error("Waitlist is temporarily unavailable. Please try again later.")
  }

  let res: Response

  try {
    res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: trimmed }),
    })
  } catch {
    throw new Error("Network error. Please check your connection and try again.")
  }

  if (!res.ok) {
    throw new Error("Something went wrong. Please try again.")
  }

  let json: { success: boolean; error?: string }

  try {
    json = await res.json()
  } catch {
    throw new Error("Unexpected response. Please try again.")
  }

  if (!json.success) {
    throw new Error("Something went wrong. Please try again.")
  }
}
