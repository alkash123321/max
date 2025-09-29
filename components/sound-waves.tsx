"use client"

import { useEffect, useRef } from "react"

export function SoundWaves() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId: number
    let mouseX = 0
    let mouseY = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resize()
    window.addEventListener("resize", resize)

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    window.addEventListener("mousemove", handleMouseMove)

    class Wave {
      y: number
      length: number
      amplitude: number
      frequency: number
      speed: number
      offset: number
      color: string
      particles: Array<{ x: number; y: number; size: number; speed: number }>

      constructor(y: number, color: string, speed: number) {
        this.y = y
        this.length = canvas!.width
        this.amplitude = Math.random() * 60 + 40
        this.frequency = Math.random() * 0.015 + 0.008
        this.speed = speed
        this.offset = Math.random() * Math.PI * 2
        this.color = color
        this.particles = []
        for (let i = 0; i < 3; i++) {
          this.particles.push({
            x: Math.random() * canvas!.width,
            y: this.y,
            size: Math.random() * 3 + 1,
            speed: Math.random() * 0.5 + 0.2,
          })
        }
      }

      draw(time: number) {
        if (!ctx || !canvas) return

        const gradient = ctx.createLinearGradient(0, this.y - 50, 0, this.y + 50)
        gradient.addColorStop(0, this.color.replace(/[\d.]+\)$/g, "0)"))
        gradient.addColorStop(0.5, this.color)
        gradient.addColorStop(1, this.color.replace(/[\d.]+\)$/g, "0)"))

        ctx.beginPath()
        ctx.strokeStyle = gradient
        ctx.lineWidth = 3
        ctx.shadowBlur = 15
        ctx.shadowColor = this.color

        for (let x = 0; x < canvas.width; x += 3) {
          const distanceFromMouse = Math.sqrt(Math.pow(x - mouseX, 2) + Math.pow(this.y - mouseY, 2))
          const mouseInfluence = Math.max(0, 1 - distanceFromMouse / 250)

          const y =
            this.y +
            Math.sin(x * this.frequency + time * this.speed + this.offset) * this.amplitude +
            mouseInfluence * 80 * Math.sin(time * 0.008)

          if (x === 0) {
            ctx.moveTo(x, y)
          } else {
            ctx.lineTo(x, y)
          }
        }

        ctx.stroke()
        ctx.shadowBlur = 0

        this.particles.forEach((particle) => {
          particle.x += particle.speed
          if (particle.x > canvas.width) particle.x = 0

          const waveY =
            this.y + Math.sin(particle.x * this.frequency + time * this.speed + this.offset) * this.amplitude

          ctx.beginPath()
          ctx.arc(particle.x, waveY, particle.size, 0, Math.PI * 2)
          ctx.fillStyle = this.color
          ctx.shadowBlur = 10
          ctx.shadowColor = this.color
          ctx.fill()
          ctx.shadowBlur = 0
        })
      }
    }

    const waves = [
      new Wave(canvas.height * 0.25, "rgba(239, 68, 68, 0.2)", 0.0012),
      new Wave(canvas.height * 0.35, "rgba(249, 115, 22, 0.18)", 0.0018),
      new Wave(canvas.height * 0.45, "rgba(251, 146, 60, 0.15)", 0.0015),
      new Wave(canvas.height * 0.55, "rgba(252, 165, 165, 0.12)", 0.001),
      new Wave(canvas.height * 0.65, "rgba(254, 215, 170, 0.1)", 0.0013),
      new Wave(canvas.height * 0.75, "rgba(253, 186, 116, 0.08)", 0.0009),
    ]

    let time = 0

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      time += 1

      waves.forEach((wave) => wave.draw(time))

      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resize)
      window.removeEventListener("mousemove", handleMouseMove)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />
}
