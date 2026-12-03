import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

  // Browser tab title for this page
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Page not found | Akoya Premium Laundry";

    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#1d1d1d] px-6 py-16 text-center">
     

      <p className="text-8xl font-light leading-none text-[#d4af37] sm:text-9xl">
        404
      </p>

      <div className="mx-auto mt-6 h-px w-24 bg-[#d4af37]/60" />

      <h1 className="mt-6 text-2xl font-light text-white sm:text-3xl">
        Page not found
      </h1>

      <p className="mt-3 max-w-md text-base text-neutral-400">
        The page you are looking for does not exist, or the link is no longer
        valid.
      </p>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <Link
          to="/"
          className="rounded-full bg-[#d4af37] px-6 py-2.5 text-sm font-semibold text-neutral-900 sm:px-8 sm:py-3 transition hover:bg-white active:scale-95"
        >
          Back to home
        </Link>

        <button
          type="button"
          onClick={() => navigate(-1)}
          className="rounded-full border border-[#d4af37] px-6 py-2.5 text-sm font-semibold text-[#d4af37] sm:px-8 sm:py-3 transition hover:bg-[#d4af37]/15 active:scale-95"
        >
          Go back
        </button>
      </div>
    </main>
  );
};

export default NotFound;