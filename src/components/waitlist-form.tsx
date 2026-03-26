"use client"

import { useState } from "react"
import { ArrowRight, CheckCircle, Loader2 } from "lucide-react"
import { submitEmail } from "@/app/actions"

type FormState = "idle" | "submitting" | "success" | "error"

export const WaitlistForm = () => {
  const [state, setState] = useState<FormState>("idle")
  const [email, setEmail] = useState("")
  const [errorMessage, setErrorMessage] = useState("")

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (state === "submitting") return

    setState("submitting")
    setErrorMessage("")

    try {
      await submitEmail(email)
      setState("success")
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      )
      setState("error")
    }
  }

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value)
    if (state === "error") {
      setState("idle")
      setErrorMessage("")
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.currentTarget.form?.requestSubmit()
    }
  }

  if (state === "success") {
    return (
      <div
        className="flex flex-col items-center gap-3 py-2"
        role="status"
        aria-live="polite"
      >
        <div className="flex size-12 items-center justify-center rounded-full bg-card border border-border">
          <CheckCircle
            className="size-5"
            style={{ color: "var(--brand)" }}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </div>
        <p className="text-base font-medium text-foreground">
          You&apos;re in.
        </p>
        <p className="text-sm text-muted-foreground">
          We&apos;ll reach out when we launch.
        </p>
      </div>
    )
  }

  const isSubmitting = state === "submitting"

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Waitlist signup form"
    >
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <label htmlFor="waitlist-email" className="sr-only">
            Email address
          </label>
          <input
            id="waitlist-email"
            type="email"
            name="email"
            value={email}
            onChange={handleEmailChange}
            onKeyDown={handleKeyDown}
            placeholder="your@email.com"
            autoComplete="email"
            required
            disabled={isSubmitting}
            aria-invalid={state === "error"}
            aria-describedby={state === "error" ? "waitlist-error" : undefined}
            className="h-12 w-full rounded-xl border px-4 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none transition-colors duration-150 focus:ring-2 disabled:cursor-not-allowed disabled:opacity-50"
            style={{
              background: "var(--card)",
              borderColor:
                state === "error"
                  ? "rgba(239,68,68,0.6)"
                  : "var(--border)",
              boxShadow:
                state === "error"
                  ? "0 0 0 3px rgba(239,68,68,0.1)"
                  : undefined,
            }}
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting || !email.trim()}
          aria-label="Join the waitlist"
          className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl px-6 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          style={{
            background: "var(--primary)",
            color: "var(--primary-foreground)",
          }}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              <span>Joining…</span>
            </>
          ) : (
            <>
              <span>Join the waitlist</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      {state === "error" && errorMessage && (
        <p
          id="waitlist-error"
          role="alert"
          className="mt-3 text-xs"
          style={{ color: "rgb(239,68,68)" }}
        >
          {errorMessage}
        </p>
      )}
    </form>
  )
}
