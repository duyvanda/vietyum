import Link from "next/link";

export default function WelcomePage() {
  return (
    <div className="bg-background text-on-background antialiased h-[100dvh] w-full overflow-hidden flex flex-col relative">
      {/* Hero Image Background */}
      <div className="absolute inset-0 z-0 h-[65%]">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage:
              'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCj1DLCPDl7PH0VEVg8J-5sjoIHAcPXFrPnQlnM6YevSf-SibJm4_wWnzmw5qnIZmQvjHcfhPcbFZVS2eJaTX26x88cEq-7ge0WHrXfjVvzNesrgugSmYNNKnNaC0sx-jL3nXW0zPTIHCsSSGJuCzAs4ZvwqgjcJV7vpQ1jB_xbbhKJPqgwd7FOcAH26oXDGBGWEiPZluIJJIqc3MA4HN4AuhRBk_p_9gBJ6MkG_IxWK4N5ia1dpUF7ZtTuSCK7BOvzGdOk6rXQsIro")',
          }}
        />
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-black/60 via-black/20 to-transparent" />
      </div>

      {/* Branding */}
      <div className="relative z-10 pt-12 px-margin-mobile flex flex-col items-center w-full justify-center">
        <h1 className="font-display-lg text-display-lg text-surface drop-shadow-lg text-center w-full">
          VietYum
        </h1>
        <p className="font-body-lg text-body-lg text-surface/90 mt-stack-sm drop-shadow text-center max-w-[280px]">
          Curated culinary journeys across Vietnam.
        </p>
      </div>

      {/* Bottom Auth Sheet */}
      <div className="absolute bottom-0 left-0 w-full bg-surface rounded-t-[32px] z-20 px-margin-mobile pt-10 pb-12 flex flex-col shadow-[0_-12px_40px_rgba(0,0,0,0.15)] h-[45%] justify-between">
        <div className="flex flex-col gap-stack-sm items-center">
          <h2 className="font-headline-md text-headline-md text-on-surface text-center">
            Welcome, International Foreigner
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant text-center max-w-[260px]">
            Sign in to access your reservations and saved experiences.
          </p>
        </div>

        <div className="flex flex-col gap-stack-md w-full mt-stack-lg">
          {/* Apple */}
          <Link
            href="/discover"
            className="w-full flex items-center justify-center gap-3 py-4 bg-on-surface text-surface rounded-xl hover:bg-on-surface/90 transition-colors active:scale-[0.98]"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.04 2.34-.84 3.73-.78 1.41.05 2.62.63 3.37 1.7-2.91 1.69-2.39 5.56.55 6.72-.73 1.83-1.63 3.65-2.73 4.53zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.33 2.35-1.89 4.31-3.74 4.25z" />
            </svg>
            <span className="font-title-lg text-title-lg">Continue with Apple</span>
          </Link>

          {/* Google */}
          <Link
            href="/discover"
            className="w-full flex items-center justify-center gap-3 py-4 bg-surface-container-lowest border border-outline-variant text-on-surface rounded-xl hover:bg-surface-container-low transition-colors active:scale-[0.98]"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            <span className="font-title-lg text-title-lg">Continue with Google</span>
          </Link>
        </div>

        <div className="mt-stack-md text-center">
          <p className="font-caption text-caption text-on-surface-variant/80">
            By continuing, you agree to our{" "}
            <a className="underline text-on-surface-variant hover:text-primary transition-colors" href="#">
              Terms of Service
            </a>
          </p>
        </div>
        <div className="mt-stack-sm text-center opacity-60">
          <p className="font-caption text-caption text-on-surface-variant">
            Inspired from VietnamMM
          </p>
        </div>
      </div>
    </div>
  );
}

