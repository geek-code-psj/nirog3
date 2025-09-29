import AuthForm from '@/components/auth/auth-form';

export default function AuthenticationPage() {
  return (
    <div className="flex min-h-[calc(100vh-12rem)] items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <AuthForm />
      </div>
    </div>
  );
}
