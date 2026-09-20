"use client";

const NewsletterForm = () => {
  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <form onSubmit={handleSubmit} className="mt-5 space-y-3">
      <label className="sr-only" htmlFor="footer-email">
        Email address
      </label>

      <input
        id="footer-email"
        type="email"
        required
        placeholder="Email address"
        className="h-12 w-full border border-olive/20 bg-bone px-4 font-sans text-sm outline-none transition-colors placeholder:text-gunmetal/40 focus:border-olive"
      />

      <button
        type="submit"
        className="flex h-12 w-full items-center justify-center bg-olive font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-bone transition-colors hover:bg-olive/90"
      >
        Subscribe
      </button>
    </form>
  );
};

export default NewsletterForm;