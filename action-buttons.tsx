@import 'tailwindcss';
@import 'tw-animate-css';

@custom-variant dark (&:is(.dark *));

:root {
  --background: oklch(0.08 0.02 260);
  --foreground: oklch(0.98 0 0);
  --card: oklch(0.12 0.02 260);
  --card-foreground: oklch(0.98 0 0);
  --popover: oklch(0.12 0.02 260);
  --popover-foreground: oklch(0.98 0 0);
  --primary: oklch(0.75 0.18 45);
  --primary-foreground: oklch(0.1 0 0);
  --secondary: oklch(0.2 0.02 260);
  --secondary-foreground: oklch(0.98 0 0);
  --muted: oklch(0.2 0.02 260);
  --muted-foreground: oklch(0.6 0 0);
  --accent: oklch(0.75 0.18 45);
  --accent-foreground: oklch(0.1 0 0);
  --destructive: oklch(0.577 0.245 27.325);
  --destructive-foreground: oklch(0.98 0 0);
  --border: oklch(0.25 0.02 260);
  --input: oklch(0.18 0.02 260);
  --ring: oklch(0.75 0.18 45);
  --chart-1: oklch(0.75 0.18 45);
  --chart-2: oklch(0.6 0.2 280);
  --chart-3: oklch(0.7 0.15 140);
  --chart-4: oklch(0.828 0.189 84.429);
  --chart-5: oklch(0.769 0.188 70.08);
  --radius: 0.75rem;
  
  /* ApexVault Custom Colors */
  --apex-gold: oklch(0.78 0.15 65);
  --apex-orange: oklch(0.7 0.2 45);
  --apex-purple: oklch(0.5 0.25 280);
  --apex-blue: oklch(0.55 0.2 250);
  --apex-green: oklch(0.65 0.2 145);
  --apex-yellow: oklch(0.85 0.15 90);
  --apex-positive: oklch(0.7 0.2 145);
  --apex-negative: oklch(0.6 0.25 25);
}

.dark {
  --background: oklch(0.08 0.02 260);
  --foreground: oklch(0.98 0 0);
  --card: oklch(0.12 0.02 260);
  --card-foreground: oklch(0.98 0 0);
  --popover: oklch(0.12 0.02 260);
  --popover-foreground: oklch(0.98 0 0);
  --primary: oklch(0.75 0.18 45);
  --primary-foreground: oklch(0.1 0 0);
  --secondary: oklch(0.2 0.02 260);
  --secondary-foreground: oklch(0.98 0 0);
  --muted: oklch(0.2 0.02 260);
  --muted-foreground: oklch(0.6 0 0);
  --accent: oklch(0.75 0.18 45);
  --accent-foreground: oklch(0.1 0 0);
  --destructive: oklch(0.577 0.245 27.325);
  --destructive-foreground: oklch(0.98 0 0);
  --border: oklch(0.25 0.02 260);
  --input: oklch(0.18 0.02 260);
  --ring: oklch(0.75 0.18 45);
}

@theme inline {
  --font-sans: 'Inter', 'Geist', sans-serif;
  --font-mono: 'Geist Mono', monospace;
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-chart-5: var(--chart-5);
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-background text-foreground;
  }
}

/* Custom Animations */
@keyframes pulse-glow {
  0%, 100% { box-shadow: 0 0 20px rgba(247, 147, 26, 0.3); }
  50% { box-shadow: 0 0 40px rgba(247, 147, 26, 0.6); }
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

@keyframes gradient-shift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes scale-in {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes slide-in-right {
  from {
    opacity: 0;
    transform: translateX(20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes count-up {
  from { opacity: 0; }
  to { opacity: 1; }
}

.animate-pulse-glow {
  animation: pulse-glow 2s infinite;
}

.animate-float {
  animation: float 3s ease-in-out infinite;
}

.animate-gradient {
  background-size: 200% 200%;
  animation: gradient-shift 3s ease infinite;
}

.animate-shimmer {
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
  background-size: 200% 100%;
  animation: shimmer 2s infinite;
}

.animate-fade-in-up {
  animation: fade-in-up 0.5s ease-out forwards;
}

.animate-scale-in {
  animation: scale-in 0.3s ease-out forwards;
}

.animate-slide-in-right {
  animation: slide-in-right 0.4s ease-out forwards;
}

/* Theme Gradients */
.theme-bitcoin {
  --theme-gradient: linear-gradient(135deg, #f7931a 0%, #ffb347 50%, #f7931a 100%);
  --theme-color: #f7931a;
}

.theme-ethereum {
  --theme-gradient: linear-gradient(135deg, #627eea 0%, #a855f7 50%, #627eea 100%);
  --theme-color: #627eea;
}

.theme-dogecoin {
  --theme-gradient: linear-gradient(135deg, #c3a634 0%, #22c55e 50%, #c3a634 100%);
  --theme-color: #c3a634;
}

/* Glass Effect */
.glass {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.glass-card {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

/* Scrollbar Styling */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 3px;
}

::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.3);
}

/* Number animations */
.tabular-nums {
  font-variant-numeric: tabular-nums;
}
