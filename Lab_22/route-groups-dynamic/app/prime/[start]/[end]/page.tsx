import Link from "next/link";

function isPrime(num: number): boolean {
  if (num < 2) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

export default async function PrimeRangePage({
  params,
}: {
  params: Promise<{ start: string; end: string }>;
}) {
  const { start, end } = await params;
  const startNum = Number(start);
  const endNum = Number(end);

  const valid =
    Number.isInteger(startNum) && Number.isInteger(endNum) && startNum <= endNum;

  const primes: number[] = [];
  if (valid) {
    for (let n = startNum; n <= endNum; n++) {
      if (isPrime(n)) primes.push(n);
    }
  }

  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <div className="rounded-xl border bg-white p-6 shadow-sm space-y-4">
        <h1 className="text-2xl font-bold">
          Prime Numbers Between {start} and {end}
        </h1>
        {!valid ? (
          <p className="text-red-600">
            Please provide valid integer values where start &lt;= end.
          </p>
        ) : (
          <>
            <p className="text-slate-600">Found {primes.length} prime numbers:</p>
            <div className="flex flex-wrap gap-2">
              {primes.map((p) => (
                <span
                  key={p}
                  className="rounded-md bg-blue-50 px-3 py-1 font-mono text-sm text-blue-800 border border-blue-200"
                >
                  {p}
                </span>
              ))}
            </div>
          </>
        )}
        <Link href="/" className="inline-block text-sm text-blue-600 underline">
          ← Back to Home
        </Link>
      </div>
    </main>
  );
}
