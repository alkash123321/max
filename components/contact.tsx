"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin, Instagram, Youtube, Send, Sparkles } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function Contact() {
  const contactInfo = [
    {
      icon: Phone,
      label: "Телефон",
      value: "+7 (999) 123-45-67",
      href: "tel:+79991234567",
    },
    {
      icon: Mail,
      label: "Email",
      value: "maxim.vocal@example.com",
      href: "mailto:maxim.vocal@example.com",
    },
    {
      icon: MapPin,
      label: "Адрес",
      value: "Москва, ул. Примерная, 123",
      href: "#",
    },
  ]

  const socialLinks = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Youtube, href: "#", label: "YouTube" },
    { icon: Send, href: "#", label: "Telegram" },
  ]

  const [isVisible, setIsVisible] = useState(false)
  const [focusedInput, setFocusedInput] = useState<string | null>(null)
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
    <section
      id="contact"
      className="py-24 sm:py-32 bg-gradient-to-b from-background to-muted/30 relative overflow-hidden"
      ref={sectionRef}
    >
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-gradient-to-br from-secondary/10 to-primary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div
            className={`text-center mb-16 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight mb-4 text-balance">
              Свяжитесь <span className="gradient-text">со мной</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
              Готовы начать свой вокальный путь? Напишите мне, и мы обсудим ваши цели и подберём подходящую программу
              обучения.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div
              className={`bg-card/80 backdrop-blur-sm border-2 border-border/50 rounded-3xl p-8 transition-all duration-500 hover:border-primary/30 ${
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
              }`}
            >
              <h3 className="text-2xl font-bold mb-6 gradient-text font-display">Отправить сообщение</h3>
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Ваше имя
                  </label>
                  <Input
                    id="name"
                    placeholder="Иван Иванов"
                    onFocus={() => setFocusedInput("name")}
                    onBlur={() => setFocusedInput(null)}
                    className={`bg-background border-2 transition-all duration-300 ${
                      focusedInput === "name" ? "border-primary shadow-lg shadow-primary/20" : ""
                    }`}
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="ivan@example.com"
                    onFocus={() => setFocusedInput("email")}
                    onBlur={() => setFocusedInput(null)}
                    className={`bg-background border-2 transition-all duration-300 ${
                      focusedInput === "email" ? "border-primary shadow-lg shadow-primary/20" : ""
                    }`}
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-2">
                    Телефон
                  </label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+7 (999) 123-45-67"
                    onFocus={() => setFocusedInput("phone")}
                    onBlur={() => setFocusedInput(null)}
                    className={`bg-background border-2 transition-all duration-300 ${
                      focusedInput === "phone" ? "border-primary shadow-lg shadow-primary/20" : ""
                    }`}
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Сообщение
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Расскажите о своих целях и опыте в вокале..."
                    rows={5}
                    onFocus={() => setFocusedInput("message")}
                    onBlur={() => setFocusedInput(null)}
                    className={`bg-background resize-none border-2 transition-all duration-300 ${
                      focusedInput === "message" ? "border-primary shadow-lg shadow-primary/20" : ""
                    }`}
                  />
                </div>

                <Button className="group w-full bg-gradient-to-r from-primary via-secondary to-accent bg-[length:200%_100%] hover:bg-[position:100%_0] transition-all duration-500 text-primary-foreground shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 relative overflow-hidden">
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                  <Sparkles className="w-4 h-4 mr-2 group-hover:rotate-180 transition-transform duration-500" />
                  Отправить
                </Button>
              </form>
            </div>

            <div
              className={`space-y-8 transition-all duration-1000 delay-200 ${
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
              }`}
            >
              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    className="flex items-start gap-4 group p-4 rounded-2xl hover:bg-card/50 transition-all duration-300 border-2 border-transparent hover:border-primary/30"
                  >
                    <div className="bg-gradient-to-br from-primary/20 to-secondary/20 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">{item.label}</div>
                      <div className="font-medium group-hover:text-primary transition-colors duration-300">
                        {item.value}
                      </div>
                    </div>
                  </a>
                ))}
              </div>

              <div className="bg-card/80 backdrop-blur-sm border-2 border-border/50 rounded-3xl p-8 hover:border-primary/30 transition-all duration-500">
                <h3 className="text-xl font-bold mb-4 font-display">Социальные сети</h3>
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                  Подписывайтесь на мои соцсети, чтобы следить за новостями, получать полезные советы и видеть
                  выступления учеников.
                </p>
                <div className="flex gap-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      aria-label={social.label}
                      className="bg-gradient-to-br from-primary/20 to-secondary/20 w-12 h-12 rounded-xl flex items-center justify-center hover:scale-110 transition-all duration-300 group border-2 border-transparent hover:border-primary/50"
                    >
                      <social.icon className="w-5 h-5 text-primary group-hover:scale-110 transition-transform duration-300" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="bg-card/80 backdrop-blur-sm border-2 border-border/50 rounded-3xl p-8 hover:border-primary/30 transition-all duration-500">
                <h3 className="text-xl font-bold mb-4 font-display">Часы работы</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between group p-2 rounded-lg hover:bg-primary/5 transition-colors">
                    <span className="text-muted-foreground">Понедельник - Пятница</span>
                    <span className="font-medium group-hover:text-primary transition-colors">10:00 - 21:00</span>
                  </div>
                  <div className="flex justify-between group p-2 rounded-lg hover:bg-primary/5 transition-colors">
                    <span className="text-muted-foreground">Суббота</span>
                    <span className="font-medium group-hover:text-primary transition-colors">11:00 - 19:00</span>
                  </div>
                  <div className="flex justify-between group p-2 rounded-lg hover:bg-primary/5 transition-colors">
                    <span className="text-muted-foreground">Воскресенье</span>
                    <span className="font-medium group-hover:text-primary transition-colors">Выходной</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-24 relative z-10">
        <div className="max-w-6xl mx-auto pt-8 border-t border-border">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">© 2025 Максим. Все права защищены.</p>
            <p className="text-sm text-muted-foreground">Сделано с любовью к музыке</p>
          </div>
        </div>
      </div>
    </section>
  )
}
