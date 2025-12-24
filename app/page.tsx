import GoogleLoginButton from "./components/GoogleLoginButton";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-2xl font-bold mb-8">Google OAuth Token Demo</h1>
      <GoogleLoginButton />
    </main>
  );
}
