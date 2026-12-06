import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-slate-900">Create Account</h1>
      <p className="text-sm text-slate-600">
        Route: <code>/register</code> inside <code>app/(auth)/register/page.tsx</code>.
      </p>
      <form className="space-y-3">
        <input className="w-full rounded border px-3 py-2" type="text" placeholder="Full Name" />
        <input className="w-full rounded border px-3 py-2" type="email" placeholder="Email" />
        <input className="w-full rounded border px-3 py-2" type="password" placeholder="Password" />
        <button type="button" className="w-full rounded bg-indigo-600 py-2 font-semibold text-white">
          Register
        </button>
      </form>
      <p className="text-sm text-slate-600">
        Already registered? <Link href="/login" className="text-indigo-600 underline">Login</Link>
      </p>
    </div>
  );
}
