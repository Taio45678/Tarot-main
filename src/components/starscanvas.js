import React, { useEffect, useRef } from "react";

const StarsCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const stars = [];
    const numberOfStars = 180;
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();

    for (let i = 0; i < numberOfStars; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.8 + 0.2,
        speed: Math.random() * 0.35 + 0.06,
        alpha: Math.random() * 0.5 + 0.35,
        pulse: Math.random() * 0.03 + 0.01,
        hue: Math.random() > 0.7 ? 185 : 270,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const gradient = ctx.createRadialGradient(
        canvas.width * 0.5,
        canvas.height * 0.35,
        30,
        canvas.width * 0.5,
        canvas.height * 0.35,
        canvas.width * 0.7
      );
      gradient.addColorStop(0, "rgba(121, 56, 190, 0.2)");
      gradient.addColorStop(0.45, "rgba(64, 30, 106, 0.12)");
      gradient.addColorStop(1, "rgba(10, 5, 18, 0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      stars.forEach((star) => {
        star.alpha += star.pulse;
        if (star.alpha >= 0.95 || star.alpha <= 0.25) {
          star.pulse *= -1;
        }

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${star.hue}, 85%, 85%, ${star.alpha})`;
        ctx.shadowBlur = 9;
        ctx.shadowColor = `hsla(${star.hue}, 95%, 75%, 0.7)`;
        ctx.fill();
        ctx.shadowBlur = 0;
        star.y -= star.speed;
        if (star.y < 0) {
          star.y = canvas.height;
          star.x = Math.random() * canvas.width;
        }
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener("resize", resizeCanvas);
    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
};

export default StarsCanvas;
