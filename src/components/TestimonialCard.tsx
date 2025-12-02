interface TestimonialCardProps {
  name: string;
  location: string;
  rating: number;
  text: string;
}

export function TestimonialCard({ name, location, rating, text }: TestimonialCardProps) {
  const stars = '\u2605'.repeat(rating) + '\u2606'.repeat(5 - rating);

  return (
    <div className="testimonial-card">
      <div className="stars">{stars}</div>
      <blockquote>&ldquo;{text}&rdquo;</blockquote>
      <div className="reviewer">
        <span className="reviewer-name">{name}</span>
        <span className="reviewer-location">{location}</span>
      </div>
    </div>
  );
}
