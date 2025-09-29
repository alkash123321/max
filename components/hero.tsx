"use client"

import { Button } from "@/components/ui/button"
import { Mic2, Sparkles, ArrowRight, Music } from "lucide-react"
import { useState } from "react"

export function Hero() {
  const [hoveredButton, setHoveredButton] = useState<string | null>(null)

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-gradient-to-br from-accent/20 to-primary/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-br from-secondary/10 to-accent/10 rounded-full blur-3xl" />

        <div className="absolute top-1/3 right-1/4 opacity-5 animate-pulse" style={{ animationDelay: "2s" }}>
          <Music className="w-32 h-32 text-primary" />
        </div>
        <div className="absolute bottom-1/3 left-1/4 opacity-5 animate-pulse" style={{ animationDelay: "3s" }}>
          <Music className="w-24 h-24 text-secondary" />
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-8">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-accent blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />
              <div className="relative bg-card/90 backdrop-blur-sm border-2 border-primary/30 rounded-3xl p-6 group-hover:scale-110 group-hover:border-primary/60 transition-all duration-500 shadow-lg group-hover:shadow-2xl group-hover:shadow-primary/30">
                <Mic2 className="w-12 h-12 text-primary group-hover:rotate-12 transition-transform duration-500" />
                <Sparkles className="w-5 h-5 text-secondary absolute -top-1 -right-1 animate-pulse" />
              </div>
            </div>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 text-balance leading-tight">
            Раскройте силу
            <br />
            <span className="gradient-text">вашего голоса</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto text-pretty leading-relaxed">
            Профессиональные уроки вокала для начинающих и опытных певцов. Индивидуальный подход, современные методики,
            результат с первого занятия.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button
              size="lg"
              onMouseEnter={() => setHoveredButton("primary")}
              onMouseLeave={() => setHoveredButton(null)}
              className="group relative bg-gradient-to-r from-primary via-accent to-secondary bg-[length:200%_100%] hover:bg-[position:100%_0] transition-all duration-500 text-primary-foreground text-base px-8 shadow-xl shadow-primary/40 hover:shadow-2xl hover:shadow-primary/50 overflow-hidden"
              style={{
                transform: hoveredButton === "primary" ? "scale(1.05)" : "scale(1)",
              }}
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              <Mic2 className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform duration-300" />
              Записаться на урок
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onMouseEnter={() => setHoveredButton("secondary")}
              onMouseLeave={() => setHoveredButton(null)}
              className="text-base px-8 bg-transparent border-2 border-primary/30 hover:border-primary hover:bg-primary/5 transition-all duration-300"
              style={{
                transform: hoveredButton === "secondary" ? "scale(1.05)" : "scale(1)",
              }}
            >
              Узнать больше
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center group cursor-default">
              <div className="font-display text-3xl sm:text-4xl font-bold gradient-text mb-2 transition-transform duration-300 group-hover:scale-110">
                15+
              </div>
              <div className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                лет опыта
              </div>
            </div>
            <div className="text-center border-x border-border/50 group cursor-default">
              <div className="font-display text-3xl sm:text-4xl font-bold gradient-text mb-2 transition-transform duration-300 group-hover:scale-110">
                500+
              </div>
              <div className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                учеников
              </div>
            </div>
            <div className="text-center group cursor-default">
              <div className="font-display text-3xl sm:text-4xl font-bold gradient-text mb-2 transition-transform duration-300 group-hover:scale-110">
                98%
              </div>
              <div className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                довольных
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2 hover:border-primary transition-colors cursor-pointer">
          <div className="w-1 h-2 bg-gradient-to-b from-primary to-secondary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  )
}
