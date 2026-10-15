import { Star, BadgeCheck } from 'lucide-react';
import { reviews } from '@/data';

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={
            i < Math.round(rating)
              ? 'text-gold fill-gold'
              : 'text-text-muted'
          }
        />
      ))}
    </div>
  );
}

export default function SocialProof() {
  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="text-center mb-14">
          <h2 className="section-heading mb-4">
            Notes from our <span className="gradient-text">community</span>
          </h2>
          <p className="section-subheading mx-auto">
            Stories from people who value the time and care behind handmade work.
          </p>
        </div>

        {/* Masonry grid using CSS columns */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="card-gold break-inside-avoid p-6"
            >
              {/* Header: name + verified */}
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h4 className="font-heading font-bold text-white text-sm">
                    {review.customerName}
                  </h4>
                  {review.isVerified && (
                    <div className="flex items-center gap-1 text-success text-xs mt-0.5">
                      <BadgeCheck size={12} />
                      Verified Purchase
                    </div>
                  )}
                </div>
                <StarRating rating={review.rating} />
              </div>

              {/* Review title */}
              <h5 className="font-heading font-semibold text-gold text-sm mb-2">
                &ldquo;{review.title}&rdquo;
              </h5>

              {/* Review text */}
              <p className="text-text-secondary text-sm leading-relaxed">
                {review.text}
              </p>

              {/* Date */}
              <p className="text-text-muted text-xs mt-3">
                {new Date(review.createdAt).toLocaleDateString('en-IN', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
