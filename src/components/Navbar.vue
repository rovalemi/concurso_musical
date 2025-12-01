<script setup>
import { RouterLink } from 'vue-router'
import { useGameStore } from '@/stores/gameStore'
const gameStore = useGameStore()
</script>

<template>
    <nav class="navbar">
        <div class="nav-container">
            <div class="nav-brand">
                <RouterLink to="/">
                    <span class="brand-icon">🎸</span>
                    <span class="brand-text">MUSIC QUIZ</span>
                </RouterLink>
            </div>

            <div class="nav-links">
                <RouterLink to="/" class="nav-link">INICIO</RouterLink>
                <RouterLink to="/game" class="nav-link">JUGAR</RouterLink>
                <RouterLink to="/ranking" class="nav-link">RANKING</RouterLink>
            </div>

            <div v-if="gameStore.playerName" class="nav-player">
                <span class="player-icon">🎯</span>
                <span class="player-name">{{ gameStore.playerName }}</span>
            </div>

            <div class="nav-glow"></div>
        </div>
    </nav>
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: rgba(10, 14, 39, 0.85);
  backdrop-filter: blur(20px);
  border-bottom: 2px solid rgba(138, 43, 226, 0.3);
  box-shadow: 
    0 4px 20px rgba(138, 43, 226, 0.2),
    0 0 40px rgba(0, 191, 255, 0.1);
  z-index: 1000;
}

.nav-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 1.2rem 2.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
  z-index: 2;
}

.nav-brand a {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  text-decoration: none;
  transition: transform 0.3s;
}

.nav-brand a:hover {
  transform: scale(1.05);
}

.brand-icon {
  font-size: 2rem;
  filter: drop-shadow(0 0 10px rgba(138, 43, 226, 0.8));
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
}

.brand-text {
  font-family: 'Orbitron', sans-serif;
  font-size: 1.8rem;
  font-weight: 900;
  background: linear-gradient(135deg, #8a2be2 0%, #00bfff 50%, #ff1493 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: 2px;
  text-shadow: 0 0 30px rgba(138, 43, 226, 0.5);
}

.nav-links {
  display: flex;
  gap: 1.5rem;
}

.nav-link {
  color: #e0e0e0;
  text-decoration: none;
  font-size: 1.1rem;
  font-weight: 600;
  padding: 0.6rem 1.5rem;
  border-radius: 8px;
  position: relative;
  transition: all 0.3s;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.nav-link::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  border-radius: 8px;
  background: linear-gradient(135deg, rgba(138, 43, 226, 0.2), rgba(0, 191, 255, 0.2));
  opacity: 0;
  transition: opacity 0.3s;
}

.nav-link:hover::before {
  opacity: 1;
}

.nav-link:hover {
  color: #fff;
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(138, 43, 226, 0.4);
}

.nav-link.router-link-active {
  background: linear-gradient(135deg, #8a2be2, #00bfff);
  color: #fff;
  box-shadow: 
    0 4px 20px rgba(138, 43, 226, 0.6),
    0 0 30px rgba(0, 191, 255, 0.4);
}

.nav-link.router-link-active::before {
  opacity: 0;
}

.nav-player {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #fff;
  font-weight: 700;
  font-size: 1.1rem;
  padding: 0.7rem 1.5rem;
  background: linear-gradient(135deg, rgba(138, 43, 226, 0.3), rgba(0, 191, 255, 0.3));
  border-radius: 25px;
  border: 1px solid rgba(138, 43, 226, 0.5);
  box-shadow: 0 0 20px rgba(138, 43, 226, 0.3);
}

.player-icon {
  font-size: 1.3rem;
}

.nav-glow {
  position: absolute;
  bottom: -2px;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, 
    transparent,
    #8a2be2,
    #00bfff,
    #ff1493,
    #00bfff,
    #8a2be2,
    transparent
  );
  animation: glow-move 3s linear infinite;
}

@keyframes glow-move {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

@media (max-width: 768px) {
  .nav-container {
    padding: 1rem;
    flex-wrap: wrap;
    gap: 1rem;
  }
  
  .brand-text {
    font-size: 1.3rem;
  }
  
  .nav-links {
    gap: 0.5rem;
  }
  
  .nav-link {
    font-size: 0.9rem;
    padding: 0.5rem 1rem;
  }
}
</style>