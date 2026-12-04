// app/sign-in/[[...sign-in]]/page.tsx
import { SignIn } from '@clerk/nextjs';
import Navigation from '@/components/layout/navigation';

export default function SignInPage() {
  return (
    <main className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] transition-colors duration-200 flex flex-col">
      <Navigation />
      <div className="flex-1 flex items-center justify-center px-4 pt-24 pb-12">
        <SignIn
          appearance={{
            elements: {
              rootBox: 'mx-auto w-full max-w-md',
              card: 'rounded-2xl border border-white/[0.12] bg-[#090909] shadow-2xl',
              headerTitle: 'font-display text-3xl font-normal uppercase tracking-wide text-[#f5f5f5]',
              headerSubtitle: 'font-body text-[#8f8f8f]',
              formButtonPrimary:
                'bg-[#c9a747] hover:bg-[#efd689] text-[#010101] rounded-full font-bold uppercase tracking-wide',
              formFieldInput:
                'border border-white/[0.14] bg-[#121212] text-[#f5f5f5] rounded-xl font-body focus:border-[#c9a747] focus:ring-0',
              formFieldLabel: 'font-body font-semibold text-[#f5f5f5]',
              footerActionLink: 'text-[#c9a747] hover:text-[#efd689] font-body',
              identityPreviewEditButton: 'text-[#c9a747]',
              formFieldAction: 'text-[#c9a747]',
            },
          }}
          routing="path"
          path="/sign-in"
          signUpUrl="/sign-up"
          forceRedirectUrl="/blueprint"
        />
      </div>
    </main>
  );
}
