"use client"

import { Star, Quote } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function Testimonials() {
  const testimonials = [
    {
      name: "Анна Петрова",
      role: "Студентка",
      image: "/young-woman-smiling.png",
      rating: 5,
      text: "Максим — потрясающий педагог! За полгода занятий я научилась контролировать дыхание и значительно расширила диапазон. Теперь пою в местной группе!",
    },
    {
      name: "Дмитрий Соколов",
      role: "Музыкант",
      image: "/young-man-musician.jpg",
      rating: 5,
      text: "Обратился к Максиму для подготовки к прослушиванию в музыкальный вуз. Благодаря его методике и поддержке успешно поступил! Рекомендую всем.",
    },
    {
      name: "Елена Волкова",
      role: "Начинающая певица",
      image: "/woman-singer.jpg",
      rating: 5,
      text: "Всегда мечтала научиться петь, но стеснялась. Максим создал комфортную атмосферу, где я смогла раскрыться. Теперь пение — моё любимое хобби!",
    },
    {
      name: "Игорь Морозов",
      role: "Предприниматель",
      image: "/businessman-smiling.jpg",
      rating: 5,
      text: "Занимаюсь для себя, чтобы снять стресс. Максим подобрал интересный репертуар и научил базовым техникам. Очень доволен результатом!",
    },
    {
      name: "Мария Кузнецова",
      role: "Актриса",
      image: "/actress-portrait.png",
      rating: 5,
      text: "Готовилась к мюзиклу и нужна была работа над вокалом. Максим помог поставить голос и справиться с волнением перед выступлением. Спектакль прошёл отлично!",
    },
    {
      name: "Алексей Новиков",
      role: "Школьник",
      image: "/teenage-boy.png",
      rating: 5,
      text: "Занимаюсь уже год. Максим объясняет всё понятно и интересно. Участвовал в школьном конкурсе и занял первое место. Спасибо!",
    },
  ]

  const [isVisible, setIsVisible] = useState(false)
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="testimonials" className="py-24 sm:py-32 relative overflow-hidden" ref={sectionRef}>
      <div className="absolute top-20 right-10 w-[400px] h-[400px] bg-gradient-to-br from-primary/15 to-secondary/15 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-[400px] h-[400px] bg-gradient-to-br from-accent/15 to-primary/15 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div
            className={`text-center mb-16 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight mb-4 text-balance">
              Отзывы <span className="gradient-text">учеников</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
              Истории успеха моих учеников — моя главная награда. Читайте, что говорят те, кто уже начал свой вокальный
              путь.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                className={`bg-card/80 backdrop-blur-sm border-2 border-border/50 rounded-2xl p-6 transition-all duration-500 relative ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                } ${hoveredCard === index ? "border-primary/70 shadow-xl shadow-primary/20 -translate-y-2" : ""}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <Quote
                  className={`absolute top-4 right-4 w-8 h-8 transition-all duration-300 ${
                    hoveredCard === index ? "text-primary/30 scale-110" : "text-primary/10"
                  }`}
                />

                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 fill-primary text-primary transition-transform duration-300 ${
                        hoveredCard === index ? "scale-110" : ""
                      }`}
                      style={{ transitionDelay: `${i * 50}ms` }}
                    />
                  ))}
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-6 relative z-10">"{testimonial.text}"</p>

                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div
                      className={`absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-full blur-sm transition-opacity duration-300 ${
                        hoveredCard === index ? "opacity-100" : "opacity-50"
                      }`}
                    />
                    <img
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      className="relative w-12 h-12 rounded-full object-cover border-2 border-background"
                    />
                  </div>
                  <div>
                    <div
                      className={`font-semibold text-sm transition-colors duration-300 ${
                        hoveredCard === index ? "text-primary" : ""
                      }`}
                    >
                      {testimonial.name}
                    </div>
                    <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
