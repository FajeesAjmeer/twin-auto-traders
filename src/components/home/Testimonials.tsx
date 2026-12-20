import { Star } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase, type Review } from "@/lib/supabase";
import Reveal from "@/components/motion/Reveal";

const Testimonials = () => {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    const fetchReviews = async () => {
      try {
        const { data, error } = await supabase
          .from("reviews")
          .select("id,name,location,rating,text,approved,created_at")
          .eq("approved", true)
          .order("created_at", { ascending: false })
          .abortSignal(controller.signal);

        if (active && !error && data) {
          setReviews(data.filter(review =>
            review.approved === true &&
            typeof review.name === "string" && Boolean(review.name.trim()) &&
            typeof review.text === "string" && Boolean(review.text.trim()) &&
            Number.isInteger(review.rating) && review.rating >= 1 && review.rating <= 5
          ));
        }
      } catch {
        // Missing or unavailable review data must never create testimonials.
      }
    };

    void fetchReviews();
    return () => { active = false; controller.abort(); };
  }, []);

  // Don't render a blank section, loading placeholder or invented reviews.
  if (!reviews.length) return null;

  return (
    <section className="py-20 bg-background" aria-labelledby="customer-reviews-heading">
      <div className="container mx-auto px-4">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <h2 id="customer-reviews-heading" className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            What Our Customers Say
          </h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <Reveal key={review.id} delay={Math.min(index * 0.1, 0.3)} className="bg-card rounded-xl p-6 card-shadow hover:elevated-shadow transition-all duration-300">
              <div className="flex gap-1 mb-4" aria-label={`${review.rating} out of 5 stars`}>
                {Array.from({ length: review.rating }, (_, star) => <Star key={star} className="w-5 h-5 fill-primary text-primary" aria-hidden="true"/>)}
              </div>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">"{review.text}"</p>
              <div className="border-t border-border pt-4">
                <p className="font-semibold text-sm">{review.name}</p>
                {review.location && <p className="text-xs text-muted-foreground">{review.location}</p>}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
