import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Star, X } from "lucide-react";
import Button from "./Button";

type Testimonial = {
  name: string;
  text: string;
  rating: number;
};

type TestimonialsSectionProps = {
  testimonials: Testimonial[];
};

const TestimonialCard = ({ name, text, rating }: Testimonial) => (
  <div className="flex flex-col gap-3 rounded-xl bg-white p-5 shadow-2xl shadow-black">
    <div className="flex gap-1">
      {Array.from({ length: rating }).map((_, index) => (
        <Star key={index} className="h-5 w-5 fill-orange-500 text-orange-500" />
      ))}
    </div>
    <p className="text-sm text-orange-500">&ldquo;{text}&rdquo;</p>
    <p className="text-lg font-bold">{name}</p>
  </div>
);

const TestimonialsSection = ({ testimonials }: TestimonialsSectionProps) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentTestimonial = testimonials[currentIndex];

  const goNext = () =>
    setCurrentIndex((index) => (index + 1) % testimonials.length);

  const goPrevious = () =>
    setCurrentIndex(
      (index) => (index - 1 + testimonials.length) % testimonials.length,
    );

  useEffect(() => {
    if (!modalOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [modalOpen]);

  return (
    <div className="m-5 flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-orange-500 bg-amber-100 p-7">
      <h2 className="text-2xl font-bold text-orange-500">O que nossos clientes dizem</h2>
      <hr className="w-full border-orange-500" />

      <div className="hidden w-full grid-cols-3 gap-4 md:grid">
        {testimonials.map((testimonial) => (
          <TestimonialCard key={testimonial.name} {...testimonial} />
        ))}
      </div>

      <div className="flex w-full flex-col gap-4 md:hidden">
        <TestimonialCard {...currentTestimonial} />
        <Button
          text="Ver todos os depoimentos"
          className="bg-orange-500 text-white hover:bg-orange-800"
          onClick={() => setModalOpen(true)}
        />
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 md:hidden">
          <button
            type="button"
            className="absolute inset-0"
            onClick={() => setModalOpen(false)}
            aria-label="Fechar depoimentos"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="depoimentos-modal-titulo"
            className="relative z-10 flex w-full max-h-[85vh] flex-col gap-4 rounded-t-2xl bg-amber-100 p-6"
          >
            <div className="flex items-center justify-between">
              <h3
                id="depoimentos-modal-titulo"
                className="text-lg font-bold text-orange-500"
              >
                Depoimentos
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full p-1 text-orange-500 transition-colors hover:bg-orange-500/10"
                aria-label="Fechar depoimentos"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <TestimonialCard {...currentTestimonial} />

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={goPrevious}
                className="rounded-full p-2 text-orange-500 transition-colors hover:bg-orange-500/10"
                aria-label="Depoimento anterior"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setCurrentIndex(index)}
                    className={`h-2 w-2 rounded-full transition-colors ${
                      index === currentIndex ? "bg-orange-500" : "bg-orange-300"
                    }`}
                    aria-label={`Ir para depoimento ${index + 1}`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={goNext}
                className="rounded-full p-2 text-orange-500 transition-colors hover:bg-orange-500/10"
                aria-label="Próximo depoimento"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TestimonialsSection;
