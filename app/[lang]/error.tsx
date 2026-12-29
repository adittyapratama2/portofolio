"use client";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <main className="mx-auto flex min-h-svh max-w-6xl flex-col justify-center px-4 sm:px-6">
      <h1 className="text-5xl font-extrabold tracking-[-0.035em] sm:text-7xl">Something broke.</h1>
      <p className="mt-4 text-lg text-mute">Terjadi kesalahan. Coba lagi, atau kirim email.</p>
      <button onClick={reset} className="mt-8 w-fit underline decoration-2 underline-offset-4">
        Try again
      </button>
    </main>
  );
}
