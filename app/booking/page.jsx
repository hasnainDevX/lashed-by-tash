import { Suspense } from "react";
import BookHero from "../components/BookHero";
import BookInquiry from "../components/BookInquiry";
import Footer from "../components/Footer";
import InstagramFeed from "../components/InstagramFeed";

export const metadata = {
  title: "Book an Appointment | Lashed by Tash",
  description:
    "Book your lash appointment in Steinbach, MB. Classic, Wet Set, and YY full sets, plus fills — by appointment only.",
};

const BookPage = () => {
  return (
    <>
      <BookHero />
      <Suspense fallback={null}>
        <BookInquiry />
      </Suspense>
      <InstagramFeed />
      <Footer />
    </>
  );
};

export default BookPage;