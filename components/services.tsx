"use client"

import { Button } from "@/components/ui/button"
import { Check, Sparkles, Mic2 } from "lucide-react"
import { useState } from "react"

export function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const services = [
    {
      title: "Индивидуальные занятия",
      price: "от 2000₽",
      duration: "60 минут",
      features: [
        "Персональная программа обучения",
        "Работа над техникой дыхания",
        "Развитие диапазона голоса",
        "Работа с репертуаром",
        "Запись прогресса",
        "Домашние задания",
      ],
      popular: true,
    },
    {
      title: "Групповые занятия",
      price: "от 1200₽",
      duration: "90 минут",
      features: [
        "Группы до 6 человек",
        "Вокальные упражнения",
        "Работа над ансамблем",
        "Развитие музыкального слуха",
        "Дружеская атмосфера",
      ],
      popular: false,
    },
    {
      title: "Подготовка к выступлениям",
      price: "от 3000₽",
      duration: "90 минут",
      features: [
        "Работа над сценическим образом",
        "Преодоление страха сцены",
        "Работа с микрофоном",
        "Постановка номера",
        "Репетиции с фонограммой",
      ],
      popular: false,
    },
  ]

  return (
    <section
      id="services"
      className="py-24 sm:py-32 bg-gradient-to-b from-background to-muted/30 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-secondary/20 to-accent/20 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl opacity-50" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight mb-4 text-balance">
              Услуги и <span className="gradient-text">цены</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
              Выберите формат обучения, который подходит именно вам. Первое пробное занятие со скидкой 50%.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`relative bg-card/80 backdrop-blur-sm border-2 rounded-3xl p-8 flex flex-col transition-all duration-500 ${
                  service.popular ? "border-primary shadow-lg shadow-primary/20" : "border-border/50"
                } ${
                  hoveredIndex === index
                    ? "scale-[1.02] shadow-2xl shadow-primary/30 border-primary/70 -translate-y-2"
                    : ""
                }`}
                style={{ transformOrigin: "center" }}
              >
                {service.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                    <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_100%] animate-gradient text-primary-foreground text-sm font-semibold px-4 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
                      <Sparkles className="w-3.5 h-3.5" />
                      Популярное
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="font-display text-2xl font-bold mb-2 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="font-display text-4xl font-bold gradient-text">{service.price}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{service.duration}</p>
                </div>

                <ul className="space-y-3 mb-8 flex-grow">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check
                        className={`w-5 h-5 text-primary flex-shrink-0 mt-0.5 transition-transform duration-300 ${
                          hoveredIndex === index ? "scale-110" : ""
                        }`}
                      />
                      <span className="text-sm text-muted-foreground leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className={
                    service.popular
                      ? "group/btn relative bg-gradient-to-r from-primary via-accent to-secondary bg-[length:200%_100%] hover:bg-[position:100%_0] transition-all duration-500 text-primary-foreground w-full shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 overflow-hidden"
                      : "group/btn w-full border-2 hover:border-primary hover:bg-primary/5 transition-all duration-300"
                  }
                  variant={service.popular ? "default" : "outline"}
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-1000" />
                  <Mic2 className="w-4 h-4 mr-2 group-hover/btn:rotate-12 transition-transform duration-300" />
                  Записаться
                </Button>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-sm text-muted-foreground">
              Занятия проходят в оборудованной студии в центре города. Возможен выезд на дом за дополнительную плату.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
