import { msg, type LocalizedMessage } from "@/lib/localized"

export interface ContactPayload {
  name: string
  email: string
  message: string
  rating: number
}

function isValidEmail(email: string): boolean {
  if (email.length > 254 || /\s/.test(email)) return false
  const parts = email.split("@")
  if (parts.length !== 2 || !parts[0]) return false
  const domain = parts[1]
  const dot = domain.lastIndexOf(".")
  return dot > 0 && dot < domain.length - 1
}

export function validate(body: Record<string, unknown>): {
  errors: Record<string, LocalizedMessage>
  value: ContactPayload
} {
  const errors: Record<string, LocalizedMessage> = {}
  const { name, email, message, rating } = body

  if (typeof name !== "string" || name.trim().length < 2)
    errors.name = msg("Please enter at least 2 characters for your name.", "لطفاً نام را با دست‌کم ۲ حرف وارد کنید.")
  else if (name.length > 100)
    errors.name = msg("Please use at most 100 characters for your name.", "نام باید حداکثر ۱۰۰ نویسه داشته باشد.")

  if (typeof email !== "string" || !isValidEmail(email))
    errors.email = msg("Please enter a valid email address.", "لطفاً یک ایمیل معتبر وارد کنید.")

  if (typeof message !== "string" || message.trim().length < 10)
    errors.message = msg("Please write at least 10 characters.", "لطفاً پیامتان را با دست‌کم ۱۰ حرف بنویسید.")
  else if (message.length > 5000)
    errors.message = msg("Please use at most 5,000 characters.", "پیام باید حداکثر ۵۰۰۰ نویسه داشته باشد.")

  const validRating = typeof rating === "number" && Number.isInteger(rating) && rating >= 1 && rating <= 5
  if (!validRating) errors.rating = msg("Please choose a rating.", "لطفاً امتیازتان را انتخاب کنید.")

  return {
    errors,
    value: {
      name: typeof name === "string" ? name.trim() : "",
      email: typeof email === "string" ? email.trim() : "",
      message: typeof message === "string" ? message.trim() : "",
      rating: validRating ? rating : 0,
    },
  }
}
