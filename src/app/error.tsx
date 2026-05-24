"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#111a2c] px-6 text-[#e7edf9]">
      <section className="w-full max-w-md rounded-xl border border-[#33415d] bg-[#17233a] p-6 shadow-2xl text-center">
        <h1 className="text-xl font-semibold text-white">Etwas ist schiefgelaufen</h1>
        <p className="mt-2 text-sm text-[#c8d3eb]">
          {error.digest ? `Fehlercode: ${error.digest}` : "Ein unerwarteter Fehler ist aufgetreten."}
        </p>
        <button
          onClick={reset}
          className="mt-5 rounded-lg bg-[#00B050] px-4 py-2 text-sm font-medium text-white hover:bg-[#00963f]"
        >
          Erneut versuchen
        </button>
      </section>
    </main>
  );
}
