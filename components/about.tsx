"use client"

import { Music, Award, Users, Heart } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function About() {
  const features = [
    {
      icon: Music,
      title: "Профессионализм",
      description: "Высшее музыкальное образование и постоянное совершенствование навыков",
    },
    {
      icon: Users,
      title: "Индивидуальный подход",
      description: "Программа обучения адаптируется под ваши цели и возможности",
    },
    {
      icon: Award,
      title: "Проверенные методики",
      description: "Современные техники вокала, основанные на мировом опыте",
    },
    {
      icon: Heart,
      title: "Любовь к музыке",
      description: "Создаю атмосферу, где каждый может раскрыть свой потенциал",
    },
  ]

  const [isVisible, setIsVisible] = useState(false)
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null)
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
    <section id="about" className="py-24 sm:py-32 relative overflow-hidden" ref={sectionRef}>
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-gradient-to-br from-accent/10 to-primary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div
            className={`text-center mb-16 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight mb-4 text-balance">
              О <span className="gradient-text">преподавателе</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
              Привет! Я Максим — профессиональный вокальный педагог с многолетним опытом. Моя миссия — помочь каждому
              найти и развить свой уникальный голос.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div
              className={`relative transition-all duration-1000 delay-200 ${
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 rounded-3xl blur-2xl opacity-50" />
              <div className="relative aspect-square rounded-3xl overflow-hidden border-2 border-primary/30 bg-card group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <img
                  src="/professional-male-vocal-coach-with-microphone-in-s.jpg"
                  alt="Максим - вокальный педагог"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            </div>

            <div
              className={`space-y-6 transition-all duration-1000 delay-300 ${
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
              }`}
            >
              <div className="space-y-4">
                <h3 className="text-2xl font-bold gradient-text font-display">Мой путь в музыке</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Я начал свой путь в музыке более 15 лет назад. Получил классическое музыкальное образование и прошел
                  обучение у ведущих вокальных педагогов России и Европы.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  За годы работы я помог сотням учеников достичь своих целей — от преодоления страха сцены до
                  поступления в музыкальные вузы и участия в профессиональных проектах.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Я верю, что каждый человек может научиться петь красиво. Главное — правильный подход, терпение и
                  любовь к музыке.
                </p>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                onMouseEnter={() => setHoveredFeature(index)}
                onMouseLeave={() => setHoveredFeature(null)}
                className={`bg-card/80 backdrop-blur-sm border-2 border-border/50 rounded-2xl p-6 transition-all duration-500 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                } ${hoveredFeature === index ? "border-primary/70 shadow-xl shadow-primary/20 -translate-y-1" : ""}`}
                style={{ transitionDelay: `${400 + index * 100}ms` }}
              >
                <div
                  className={`bg-gradient-to-br from-primary/20 to-secondary/20 w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 ${
                    hoveredFeature === index ? "scale-110 rotate-3" : ""
                  }`}
                >
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3
                  className={`text-lg font-semibold mb-2 transition-colors duration-300 ${
                    hoveredFeature === index ? "text-primary" : ""
                  }`}
                >
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
