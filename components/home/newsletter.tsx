'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
    }
  }

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-card border border-border rounded-2xl p-8 sm:p-12 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            JOIN THE COLLECTORS CLUB
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Be the first to know about new releases, super treasure hunts, 
            and exclusive deals. Join our community of collectors.
          </p>

          {submitted ? (
            <div className="bg-primary/10 text-primary px-6 py-4 rounded-lg inline-block">
              <p className="font-semibold">Welcome to the club!</p>
              <p className="text-sm mt-1">Check your inbox for confirmation.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-secondary border-border"
                required
              />
              <Button type="submit" size="lg">
                Subscribe
              </Button>
            </form>
          )}

          <p className="text-xs text-muted-foreground mt-6">
            By subscribing, you agree to our Privacy Policy and consent to receive updates.
          </p>
        </div>
      </div>
    </section>
  )
}
