import { useState } from 'react'
import './App.css'

type Joke = {
  setup: string
  punchline: string
}

const JOKE_API_URL = 'https://official-joke-api.appspot.com/random_joke'

function App() {
  const [joke, setJoke] = useState<Joke | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [hasError, setHasError] = useState(false)

  const fetchJoke = async () => {
    setIsLoading(true)
    setHasError(false)
    setJoke(null)

    try {
      const response = await fetch(JOKE_API_URL)
      if (!response.ok) {
        throw new Error(`Joke request failed with status ${response.status}`)
      }

      const result: unknown = await response.json()
      if (
        typeof result !== 'object' ||
        result === null ||
        !('setup' in result) ||
        typeof result.setup !== 'string' ||
        !('punchline' in result) ||
        typeof result.punchline !== 'string'
      ) {
        throw new Error('Joke response was invalid')
      }

      setJoke({ setup: result.setup, punchline: result.punchline })
    } catch {
      setHasError(true)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="joke-app">
      <h1>Random Joke</h1>
      <p className="joke-prompt">Click the button to fetch a fresh one.</p>

      <button
        className="fetch-button"
        type="button"
        onClick={fetchJoke}
        disabled={isLoading}
      >
        {isLoading ? 'Fetching...' : 'Fetch joke'}
      </button>

      {hasError && (
        <>
          <p className="joke-error" role="alert">
            Could not fetch a joke. Try again.
          </p>
          <a
            className="retry-link"
            href="#retry"
            onClick={(event) => {
              event.preventDefault()
              void fetchJoke()
            }}
          >
            Try again
          </a>
        </>
      )}

      {joke && (
        <section className="joke-result" aria-live="polite">
          <p>{joke.setup}</p>
          <p>{joke.punchline}</p>
        </section>
      )}
    </main>
  )
}

export default App
