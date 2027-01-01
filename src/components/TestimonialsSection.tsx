import React from 'react';
import { testimonials } from '../content';
import { MessageSquareQuote, Quote, CheckCircle } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials" className="relative z-30 mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 py-16 sm:py-20 select-none">
      {/* Bold Highlighted Header */}
      <div>
        <div className="inline-flex items-center gap-2 rounded-full border border-line/80 bg-field/80 px-3.5 py-1 font-mono text-xs font-semibold tracking-wider text-mute uppercase backdrop-blur-md">
          <MessageSquareQuote className="size-3.5 text-disc" />
          <span>Client Feedback</span>
        </div>
        <h2 className="mt-3 font-headline text-4xl sm:text-6xl lg:text-[4.75rem] xl:text-[5.5rem] font-black uppercase tracking-[-0.03em] text-ink leading-[0.98]">
          TRUSTED BY <span className="text-stroke-disc">TEAMS</span> &amp;{' '}
          <span className="text-disc">BRANDS.</span>
        </h2>
        <p className="mt-0 sm:-mt-1 lg:-mt-1.5 font-sans text-xl sm:text-2xl lg:text-[1.65rem] xl:text-[1.75rem] leading-snug text-mute">
          Short, direct feedback from leaders and collaborators across design sprints.
        </p>
      </div>

      {/* 2x2 Clean High-Contrast Quote Grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {testimonials.map((item, idx) => (
          <div
            key={idx}
            data-reveal="pop"
            style={{ transitionDelay: `${(idx % 2) * 80}ms` }}
            className="group relative flex flex-col justify-between rounded-3xl border border-line/80 bg-field/70 p-6 sm:p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-disc/40 hover:shadow-xl active:scale-[0.985]"
          >
            <div>
              <Quote className="size-7 text-disc/70 group-hover:text-disc transition-colors" />

              <p className="mt-4 font-display text-lg sm:text-xl font-medium leading-relaxed text-ink/85">
                "{item.quote}
                <span className="font-bold text-disc">{item.highlight}</span>"
              </p>
            </div>

            <div className="mt-6 flex items-center gap-3.5 border-t border-line/50 pt-5">
              <img
                src={item.avatar}
                alt={item.author}
                className="size-11 rounded-full object-cover border border-line/70 shadow-xs"
              />
              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="font-display text-base font-bold text-ink">
                    {item.author}
                  </h4>
                  <span title="Verified Collaborator" className="inline-flex">
                    <CheckCircle className="size-3.5 text-disc" />
                  </span>
                </div>
                <p className="font-mono text-xs text-mute">
                  {item.role} · <strong className="text-ink/90">{item.company}</strong>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
