import React, { useEffect, useRef, useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import moenImg from "@/assets/moen.png";
import gameMusic from "@/assets/gamemusic1.mp3";
import { ArrowLeft, Play, Pause, RotateCcw, Heart, Coins, Trophy, Volume2, MousePointer } from "lucide-react";
import { Link } from "react-router-dom";

interface Player {
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  onGround: boolean;
  health: number;
  maxHealth: number;
  cash: number;
  canDoubleJump: boolean;
  hasDoubleJumped: boolean;
}

interface Enemy {
  x: number;
  y: number;
  vx: number;
  width: number;
  height: number;
  health: number;
  maxHealth: number;
  type: 'walker' | 'jumper' | 'shooter';
  shootCooldown: number;
}

interface Bullet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  isPlayerBullet: boolean;
  width: number;
  height: number;
}

interface Coin {
  x: number;
  y: number;
  width: number;
  height: number;
  value: number;
  collected?: boolean;
}

interface Platform {
  x: number;
  y: number;
  width: number;
  height: number;
  type: 'solid' | 'breakable' | 'moving' | 'spike';
  movementRange?: { startX: number; endX: number };
  moveSpeed?: number;
  moveDirection?: number;
}

interface Portal {
  x: number;
  y: number;
  width: number;
  height: number;
  animation: number;
  active: boolean;
}

interface Floor {
  platforms: Platform[];
  enemies: Enemy[];
  coins: Coin[];
  spikes: Platform[];
  background: string;
  name: string;
  goal?: { x: number; y: number; width: number; height: number };
  portal?: Portal;
}

interface Level {
  floors: Floor[];
  playerStart: { x: number; y: number };
  name: string;
  theme: string;
}

const GRAVITY = 0.6;
const JUMP_FORCE = -14;
const DOUBLE_JUMP_FORCE = -11;
const MOVE_SPEED = 6;
const BULLET_SPEED = 10;

// Enhanced level system with 5 floors per level  
const levels: Level[] = [
  {
    name: "مغامرة مؤين الملحمية",
    theme: "#1a1a2e",
    playerStart: { x: 50, y: 400 },
    floors: [
      // Floor 1 - The Beginning
      {
        name: "بداية المغامرة",
        background: "#667eea",
        platforms: [
          { x: 0, y: 450, width: 200, height: 25, type: 'solid' },
          { x: 250, y: 400, width: 120, height: 25, type: 'solid' },
          { x: 420, y: 350, width: 150, height: 25, type: 'moving', movementRange: { startX: 400, endX: 600 }, moveSpeed: 2, moveDirection: 1 },
          { x: 650, y: 300, width: 150, height: 25, type: 'solid' },
        ],
        enemies: [
          { x: 270, y: 360, vx: 1, width: 35, height: 35, health: 2, maxHealth: 2, type: 'walker', shootCooldown: 0 },
          { x: 680, y: 260, vx: 0, width: 30, height: 30, health: 1, maxHealth: 1, type: 'jumper', shootCooldown: 0 },
        ],
        coins: [
          { x: 300, y: 370, width: 25, height: 25, value: 50 },
          { x: 450, y: 320, width: 25, height: 25, value: 75 },
          { x: 720, y: 270, width: 30, height: 30, value: 100 },
        ],
        spikes: [
          { x: 200, y: 430, width: 40, height: 15, type: 'spike' }
        ],
        portal: { x: 720, y: 260, width: 60, height: 80, animation: 0, active: false }
      },
      // Floor 2 - Forest of Challenges
      {
        name: "غابة التحديات",
        background: "#11998e",
        platforms: [
          { x: 0, y: 380, width: 120, height: 25, type: 'solid' },
          { x: 170, y: 330, width: 80, height: 25, type: 'breakable' },
          { x: 300, y: 280, width: 120, height: 25, type: 'moving', movementRange: { startX: 280, endX: 480 }, moveSpeed: 3, moveDirection: 1 },
          { x: 550, y: 230, width: 100, height: 25, type: 'moving', movementRange: { startX: 530, endX: 650 }, moveSpeed: 2, moveDirection: -1 },
          { x: 700, y: 180, width: 100, height: 25, type: 'solid' },
        ],
        enemies: [
          { x: 190, y: 300, vx: 1, width: 35, height: 35, health: 3, maxHealth: 3, type: 'walker', shootCooldown: 0 },
          { x: 330, y: 250, vx: 0, width: 30, height: 30, health: 2, maxHealth: 2, type: 'shooter', shootCooldown: 0 },
          { x: 720, y: 140, vx: 1, width: 30, height: 30, health: 2, maxHealth: 2, type: 'jumper', shootCooldown: 0 },
        ],
        coins: [
          { x: 200, y: 300, width: 25, height: 25, value: 100 },
          { x: 350, y: 250, width: 25, height: 25, value: 150 },
          { x: 580, y: 200, width: 25, height: 25, value: 200 },
          { x: 730, y: 150, width: 30, height: 30, value: 250 },
        ],
        spikes: [
          { x: 130, y: 360, width: 60, height: 15, type: 'spike' },
          { x: 260, y: 360, width: 40, height: 15, type: 'spike' }
        ],
        portal: { x: 750, y: 140, width: 60, height: 80, animation: 0, active: false }
      },
      // Floor 3
      {
        name: "الطابق الثالث", 
        background: "#ff6b35",
        platforms: [
          { x: 0, y: 350, width: 120, height: 20, type: 'solid' },
          { x: 150, y: 300, width: 60, height: 20, type: 'breakable' },
          { x: 240, y: 250, width: 80, height: 20, type: 'moving', movementRange: { startX: 200, endX: 350 }, moveSpeed: 3, moveDirection: 1 },
          { x: 400, y: 200, width: 100, height: 20, type: 'solid' },
          { x: 550, y: 250, width: 150, height: 20, type: 'solid' },
        ],
        enemies: [
          { x: 170, y: 280, vx: 1, width: 25, height: 25, health: 2, maxHealth: 2, type: 'walker', shootCooldown: 0 },
          { x: 270, y: 230, vx: 0, width: 25, height: 25, health: 2, maxHealth: 2, type: 'shooter', shootCooldown: 0 },
          { x: 420, y: 180, vx: 1, width: 25, height: 25, health: 1, maxHealth: 1, type: 'jumper', shootCooldown: 0 },
        ],
        coins: [
          { x: 180, y: 270, width: 15, height: 15, value: 35 },
          { x: 280, y: 220, width: 15, height: 15, value: 40 },
          { x: 600, y: 220, width: 15, height: 15, value: 50 },
        ],
        spikes: [
          { x: 220, y: 330, width: 40, height: 10, type: 'spike' },
          { x: 380, y: 330, width: 30, height: 10, type: 'spike' }
        ],
        portal: { x: 620, y: 210, width: 60, height: 80, animation: 0, active: false }
      },
      // Floor 4
      {
        name: "الطابق الرابع",
        background: "#4ecdc4", 
        platforms: [
          { x: 0, y: 250, width: 100, height: 20, type: 'solid' },
          { x: 130, y: 200, width: 50, height: 20, type: 'breakable' },
          { x: 200, y: 180, width: 70, height: 20, type: 'moving', movementRange: { startX: 180, endX: 300 }, moveSpeed: 4, moveDirection: 1 },
          { x: 320, y: 150, width: 60, height: 20, type: 'breakable' },
          { x: 400, y: 200, width: 200, height: 20, type: 'solid' },
        ],
        enemies: [
          { x: 150, y: 180, vx: 0, width: 25, height: 25, health: 3, maxHealth: 3, type: 'shooter', shootCooldown: 0 },
          { x: 230, y: 160, vx: 1, width: 25, height: 25, health: 2, maxHealth: 2, type: 'jumper', shootCooldown: 0 },
          { x: 450, y: 180, vx: 1, width: 25, height: 25, health: 3, maxHealth: 3, type: 'walker', shootCooldown: 0 },
        ],
        coins: [
          { x: 160, y: 170, width: 15, height: 15, value: 60 },
          { x: 240, y: 150, width: 15, height: 15, value: 70 },
          { x: 500, y: 170, width: 15, height: 15, value: 80 },
        ],
        spikes: [
          { x: 110, y: 230, width: 50, height: 10, type: 'spike' },
          { x: 290, y: 230, width: 40, height: 10, type: 'spike' }
        ],
        portal: { x: 550, y: 170, width: 60, height: 80, animation: 0, active: false }
      },
      // Floor 5 (Boss Floor)
      {
        name: "طابق الزعيم",
        background: "#8e44ad",
        platforms: [
          { x: 0, y: 150, width: 200, height: 20, type: 'solid' },
          { x: 250, y: 180, width: 100, height: 20, type: 'moving', movementRange: { startX: 230, endX: 400 }, moveSpeed: 3, moveDirection: 1 },
          { x: 450, y: 150, width: 200, height: 20, type: 'solid' },
          { x: 700, y: 130, width: 100, height: 40, type: 'solid' }, // Goal platform
        ],
        enemies: [
          { x: 100, y: 130, vx: 0, width: 35, height: 35, health: 2, maxHealth: 2, type: 'shooter', shootCooldown: 0 }, // Boss (reduced from 5 to 2)
          { x: 280, y: 160, vx: 1, width: 25, height: 25, health: 1, maxHealth: 1, type: 'walker', shootCooldown: 0 }, // Reduced from 2 to 1
          { x: 500, y: 130, vx: 0, width: 25, height: 25, health: 1, maxHealth: 1, type: 'shooter', shootCooldown: 0 }, // Reduced from 3 to 1
        ],
        coins: [
          { x: 120, y: 120, width: 15, height: 15, value: 100 },
          { x: 300, y: 150, width: 15, height: 15, value: 150 },
          { x: 720, y: 100, width: 20, height: 20, value: 200 }, // Bonus coin
        ],
        spikes: [
          { x: 220, y: 130, width: 60, height: 10, type: 'spike' },
          { x: 420, y: 130, width: 60, height: 10, type: 'spike' }
        ],
        goal: { x: 720, y: 110, width: 50, height: 50 } // Goal for final floor
      }
    ]
  }
];

const MoenParkour: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const keysRef = useRef<Set<string>>(new Set());
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  
  const [currentLevel, setCurrentLevel] = useState(0);
  const [currentFloor, setCurrentFloor] = useState(0);
  const [youtubeUrl] = useState("https://youtu.be/VFE3slVdK3g?si=5oai3hztkgLPAG0f");
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [portalAnimation, setPortalAnimation] = useState(0);
  const [gameState, setGameState] = useState<'menu' | 'playing' | 'paused' | 'won' | 'lost'>('menu');
  const [gameData, setGameData] = useState<{
    player: Player;
    enemies: Enemy[];
    bullets: Bullet[];
    coins: Coin[];
    platforms: Platform[];
    spikes: Platform[];
    lastShot: number;
    score: number;
    lastSafeX: number;
    lastSafeY: number;
  } | null>(null);

  const initFloor = useCallback((levelIndex: number, floorIndex: number) => {
    const level = levels[levelIndex];
    const floor = level.floors[floorIndex];
    
    const player: Player = {
      x: level.playerStart.x,
      y: level.playerStart.y,
      vx: 0,
      vy: 0,
      width: 60,
      height: 60,
      onGround: false,
      health: 100,
      maxHealth: 100,
      cash: gameData?.player.cash || 0, // Preserve cash between floors
      canDoubleJump: true,
      hasDoubleJumped: false,
    };

    // Snap initial spawn to the top of the nearest platform under spawn X
    const spawnCenterX = player.x + player.width / 2;
    const candidates = floor.platforms.filter(p => p.type !== 'spike' && spawnCenterX >= p.x && spawnCenterX <= p.x + p.width);
    if (candidates.length) {
      const platformBelow = candidates.reduce((prev, curr) => (curr.y > prev.y ? curr : prev), candidates[0]);
      player.y = platformBelow.y - player.height;
    }

    setGameData({
      player,
      enemies: [...floor.enemies],
      bullets: [],
      coins: [...floor.coins],
      platforms: [...floor.platforms],
      spikes: [...floor.spikes],
      lastShot: 0,
      score: gameData?.score || 0, // Preserve score between floors
      lastSafeX: player.x,
      lastSafeY: player.y,
    });
  }, [gameData]);

  const checkCollision = (rect1: any, rect2: any) => {
    return rect1.x < rect2.x + rect2.width &&
           rect1.x + rect1.width > rect2.x &&
           rect1.y < rect2.y + rect2.height &&
           rect1.y + rect1.height > rect2.y;
  };

  // Mouse controls for jumping and shooting with targeting
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const rect = canvas.getBoundingClientRect();
        mouseRef.current = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top
        };
      }
    };

    const handleMouseClick = (e: MouseEvent) => {
      if (gameState === 'playing' && gameData) {
        const player = gameData.player;
        const canvas = canvasRef.current;
        
        if (canvas) {
          const rect = canvas.getBoundingClientRect();
          const mouseX = e.clientX - rect.left;
          const mouseY = e.clientY - rect.top;
          
          // Left click - Jump
          if (e.button === 0) {
            if (player.onGround) {
              player.vy = JUMP_FORCE;
              player.onGround = false;
              player.hasDoubleJumped = false;
            } else if (!player.hasDoubleJumped && player.canDoubleJump) {
              player.vy = DOUBLE_JUMP_FORCE;
              player.hasDoubleJumped = true;
            }
          }
          
          // Right click OR Any click for shooting with mouse targeting
          if ((e.button === 2 || e.button === 0) && Date.now() - gameData.lastShot > 100) {
            // Calculate direction from player to mouse
            const playerCenterX = player.x + player.width / 2;
            const playerCenterY = player.y + player.height / 2;
            
            const deltaX = mouseX - playerCenterX;
            const deltaY = mouseY - playerCenterY;
            const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
            
            // Normalize and apply bullet speed
            const normalizedVx = (deltaX / distance) * BULLET_SPEED;
            const normalizedVy = (deltaY / distance) * BULLET_SPEED;
            
            gameData.bullets.push({
              x: playerCenterX,
              y: playerCenterY,
              vx: isNaN(normalizedVx) ? BULLET_SPEED : normalizedVx,
              vy: isNaN(normalizedVy) ? 0 : normalizedVy,
              isPlayerBullet: true,
              width: 8,
              height: 4,
            });
            gameData.lastShot = Date.now();
          }
        }
      }
    };

    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault(); // Prevent right-click context menu
    };

    const canvas = canvasRef.current;
    if (canvas) {
      canvas.addEventListener('click', handleMouseClick);
      canvas.addEventListener('contextmenu', handleContextMenu);
      canvas.addEventListener('mousedown', handleMouseClick);
      canvas.addEventListener('mousemove', handleMouseMove);
      return () => {
        canvas.removeEventListener('click', handleMouseClick);
        canvas.removeEventListener('contextmenu', handleContextMenu);
        canvas.removeEventListener('mousedown', handleMouseClick);
        canvas.removeEventListener('mousemove', handleMouseMove);
      };
    }
  }, [gameState, gameData]);

  const updateGame = useCallback(() => {
    if (!gameData || gameState !== 'playing') return;

    const canvas = canvasRef.current!;
    const level = levels[currentLevel];
    const floor = level.floors[currentFloor];
    const keys = keysRef.current;
    
    // Create new game state
    const newGameData = { ...gameData };
    const player = { ...newGameData.player };
    const enemies = [...newGameData.enemies];
    const bullets = [...newGameData.bullets];
    const coins = [...newGameData.coins];
    const platforms = [...newGameData.platforms];
    const spikes = [...newGameData.spikes];

    // Player movement
    if (keys.has('arrowleft') || keys.has('a') || keys.has('keya')) {
      player.vx = -MOVE_SPEED;
    } else if (keys.has('arrowright') || keys.has('d') || keys.has('keyd')) {
      player.vx = MOVE_SPEED;
    } else {
      player.vx = 0;
    }

    // Keyboard jumping
    if ((keys.has('arrowup') || keys.has('w') || keys.has('keyw') || keys.has(' ') || keys.has('space')) && player.onGround) {
      player.vy = JUMP_FORCE;
      player.onGround = false;
      player.hasDoubleJumped = false;
    } else if ((keys.has('arrowup') || keys.has('w') || keys.has('keyw') || keys.has(' ') || keys.has('space')) && !player.onGround && !player.hasDoubleJumped && player.canDoubleJump) {
      player.vy = DOUBLE_JUMP_FORCE;
      player.hasDoubleJumped = true;
    }

    // Keyboard shooting (default forward direction)
    if ((keys.has('x') || keys.has('keyx')) && Date.now() - newGameData.lastShot > 150) {
      bullets.push({
        x: player.x + player.width,
        y: player.y + player.height / 2,
        vx: BULLET_SPEED,
        vy: 0,
        isPlayerBullet: true,
        width: 8,
        height: 4,
      });
      newGameData.lastShot = Date.now();
    }

    // Apply gravity to player
    player.vy += GRAVITY;
    player.x += player.vx;
    player.y += player.vy;

    // Platform collision for player
    player.onGround = false;
    for (const platform of platforms) {
      if (platform.type === 'moving' && platform.movementRange && platform.moveSpeed && platform.moveDirection !== undefined) {
        platform.x += platform.moveSpeed * platform.moveDirection;
        if (platform.x <= platform.movementRange.startX || platform.x + platform.width >= platform.movementRange.endX) {
          platform.moveDirection *= -1;
        }
      }

      if (checkCollision(player, platform)) {
        if (platform.type === 'spike') {
          player.health -= 20; // Spike damage
        } else {
          // Landing on top
          if (player.vy > 0 && player.y < platform.y) {
            player.y = platform.y - player.height;
            player.vy = 0;
            player.onGround = true;
            player.hasDoubleJumped = false;
            // Update last safe standing position
            newGameData.lastSafeX = player.x;
            newGameData.lastSafeY = player.y;
          }
          // Hitting from below
          else if (player.vy < 0 && player.y > platform.y) {
            player.y = platform.y + platform.height;
            player.vy = 0;
          }
          // Side collision
          else if (player.vx > 0) {
            player.x = platform.x - player.width;
            player.vx = 0;
          } else if (player.vx < 0) {
            player.x = platform.x + platform.width;
            player.vx = 0;
          }
        }
      }
    }

    // Spike collision
    for (const spike of spikes) {
      if (checkCollision(player, spike)) {
        player.health -= 15;
      }
    }

    // Boundary collision for player
    if (player.x < 0) player.x = 0;
    if (player.x + player.width > canvas.width) player.x = canvas.width - player.width;
    if (player.y > canvas.height) {
      // Respawn at last safe position instead of dying
      const safeX = newGameData.lastSafeX ?? level.playerStart.x;
      let safeY = newGameData.lastSafeY as number | undefined;
      if (safeY == null) {
        const centerX = safeX + player.width / 2;
        const cands = platforms.filter(p => p.type !== 'spike' && centerX >= p.x && centerX <= p.x + p.width);
        if (cands.length) {
          const plat = cands.reduce((prev, curr) => (curr.y > prev.y ? curr : prev), cands[0]);
          safeY = plat.y - player.height;
        } else {
          safeY = level.playerStart.y;
        }
      }
      player.x = safeX;
      player.y = safeY;
      player.vx = 0;
      player.vy = 0;
      // Prevent zero health loop
      player.health = Math.max(10, player.health);
    }

    // Update enemies with better boundary logic
    for (let i = enemies.length - 1; i >= 0; i--) {
      const enemy = enemies[i];
      
      if (enemy.type === 'walker') {
        enemy.x += enemy.vx;
        
        // Better boundary checking - reverse direction if hitting screen edges or platform edges
        let onPlatform = false;
        let nearEdge = false;
        
        for (const platform of platforms) {
          if (enemy.y + enemy.height >= platform.y - 5 && 
              enemy.y + enemy.height <= platform.y + platform.height + 10 &&
              enemy.x + enemy.width > platform.x && 
              enemy.x < platform.x + platform.width) {
            onPlatform = true;
            
            // Check if near platform edges
            if (enemy.vx > 0 && enemy.x + enemy.width >= platform.x + platform.width - 10) {
              nearEdge = true;
            } else if (enemy.vx < 0 && enemy.x <= platform.x + 10) {
              nearEdge = true;
            }
            break;
          }
        }
        
        // Reverse direction if not on platform or near edge or hitting screen bounds
        if (!onPlatform || nearEdge || enemy.x <= 0 || enemy.x + enemy.width >= canvas.width) {
          enemy.vx *= -1;
          // Keep enemy within bounds
          enemy.x = Math.max(0, Math.min(canvas.width - enemy.width, enemy.x));
        }
      } else if (enemy.type === 'shooter' && enemy.shootCooldown <= 0) {
        // Shoot at player if in range
        const distToPlayer = Math.abs(enemy.x - player.x);
        if (distToPlayer < 250) {
          const bulletDirection = player.x > enemy.x ? 1 : -1;
          bullets.push({
            x: enemy.x + enemy.width / 2,
            y: enemy.y + enemy.height / 2,
            vx: BULLET_SPEED * bulletDirection * 0.6,
            vy: 0,
            isPlayerBullet: false,
            width: 6,
            height: 3,
          });
          enemy.shootCooldown = 80; // Cooldown frames
        }
      } else if (enemy.type === 'jumper') {
        enemy.x += enemy.vx;
        
        // Keep jumper within bounds
        if (enemy.x <= 0 || enemy.x + enemy.width >= canvas.width) {
          enemy.vx *= -1;
          enemy.x = Math.max(0, Math.min(canvas.width - enemy.width, enemy.x));
        }
        
        // Random jump
        if (Math.random() < 0.008) {
          enemy.vx = (Math.random() - 0.5) * 6;
        }
      }

      if (enemy.shootCooldown > 0) enemy.shootCooldown--;

      // Enemy collision with player
      if (checkCollision(enemy, player)) {
        player.health -= 8;
      }
    }

    // Update bullets
    for (let i = bullets.length - 1; i >= 0; i--) {
      const bullet = bullets[i];
      bullet.x += bullet.vx;
      bullet.y += bullet.vy;

      // Remove bullets that go off screen
      if (bullet.x < 0 || bullet.x > canvas.width || bullet.y < 0 || bullet.y > canvas.height) {
        bullets.splice(i, 1);
        continue;
      }

      // Bullet collision with platforms
      for (const platform of platforms) {
        if (checkCollision(bullet, platform)) {
          bullets.splice(i, 1);
          break;
        }
      }

      // Bullet collision with enemies (player bullets only)
      if (bullet.isPlayerBullet) {
        for (let j = enemies.length - 1; j >= 0; j--) {
          if (checkCollision(bullet, enemies[j])) {
            enemies[j].health--;
            bullets.splice(i, 1);
            if (enemies[j].health <= 0) {
              newGameData.score += 50;
              enemies.splice(j, 1);
            }
            break;
          }
        }
      }
      // Enemy bullets hitting player
      else if (checkCollision(bullet, player)) {
        player.health -= 8;
        bullets.splice(i, 1);
      }
    }

    // Coin collection
    for (let i = coins.length - 1; i >= 0; i--) {
      if (checkCollision(player, coins[i])) {
        player.cash += coins[i].value;
        newGameData.score += coins[i].value;
        coins.splice(i, 1);
      }
    }

    // Goal collision (only on final floor)
    if (floor.goal && checkCollision(player, floor.goal)) {
      if (currentLevel < levels.length - 1) {
        setCurrentLevel(prev => prev + 1);
        setCurrentFloor(0);
        setTimeout(() => initFloor(currentLevel + 1, 0), 100);
      } else {
        setGameState('won');
      }
      return;
    }

    // Check portal activation and collision
    if (floor.portal && enemies.length === 0 && coins.length === 0) {
      floor.portal.active = true;
      
      if (checkCollision(player, floor.portal)) {
        if (currentFloor < level.floors.length - 1) {
          const nextFloor = currentFloor + 1;
          setCurrentFloor(nextFloor);
          setTimeout(() => initFloor(currentLevel, nextFloor), 300);
        } else {
          // Completed all floors in this level
          if (currentLevel < levels.length - 1) {
            setCurrentLevel(prev => prev + 1);
            setCurrentFloor(0);
            setTimeout(() => initFloor(currentLevel + 1, 0), 300);
          } else {
            setGameState('won');
          }
        }
        return;
      }
    }

    // Check death
    if (player.health <= 0) {
      // Respawn instead of game over
      const safeX = newGameData.lastSafeX ?? level.playerStart.x;
      let safeY = newGameData.lastSafeY as number | undefined;
      if (safeY == null) {
        const centerX = safeX + player.width / 2;
        const cands = platforms.filter(p => p.type !== 'spike' && centerX >= p.x && centerX <= p.x + p.width);
        if (cands.length) {
          const plat = cands.reduce((prev, curr) => (curr.y > prev.y ? curr : prev), cands[0]);
          safeY = plat.y - player.height;
        } else {
          safeY = level.playerStart.y;
        }
      }
      player.x = safeX;
      player.y = safeY;
      player.vx = 0;
      player.vy = 0;
      player.health = player.maxHealth;
      // Continue playing
    }

    // Update game data
    newGameData.player = player;
    newGameData.enemies = enemies;
    newGameData.bullets = bullets;
    newGameData.coins = coins;
    newGameData.platforms = platforms;
    newGameData.spikes = spikes;
    setGameData(newGameData);
  }, [gameData, gameState, currentLevel, currentFloor, initFloor]);

  const render = useCallback(() => {
    if (!gameData || !canvasRef.current || !imgRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d')!;
    const level = levels[currentLevel];
    const floor = level.floors[currentFloor];

    // Clear canvas with gradient background
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, floor.background);
    gradient.addColorStop(1, '#000020');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw platforms with enhanced graphics
    gameData.platforms.forEach(platform => {
      const platformGradient = ctx.createLinearGradient(platform.x, platform.y, platform.x, platform.y + platform.height);
      
      if (platform.type === 'solid') {
        platformGradient.addColorStop(0, '#8B4513');
        platformGradient.addColorStop(1, '#654321');
      } else if (platform.type === 'breakable') {
        platformGradient.addColorStop(0, '#CD853F');
        platformGradient.addColorStop(1, '#A0522D');
      } else if (platform.type === 'moving') {
        platformGradient.addColorStop(0, '#4A90E2');
        platformGradient.addColorStop(1, '#2E5C8A');
      } else if (platform.type === 'spike') {
        platformGradient.addColorStop(0, '#FF4444');
        platformGradient.addColorStop(1, '#CC0000');
      }
      
      ctx.fillStyle = platformGradient;
      ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
      
      // Add border
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 2;
      ctx.strokeRect(platform.x, platform.y, platform.width, platform.height);
    });

    // Draw spikes
    gameData.spikes.forEach(spike => {
      ctx.fillStyle = '#FF0000';
      ctx.fillRect(spike.x, spike.y, spike.width, spike.height);
      
      // Draw spike points
      for (let i = 0; i < spike.width; i += 6) {
        ctx.beginPath();
        ctx.moveTo(spike.x + i, spike.y + spike.height);
        ctx.lineTo(spike.x + i + 3, spike.y);
        ctx.lineTo(spike.x + i + 6, spike.y + spike.height);
        ctx.closePath();
        ctx.fill();
      }
    });

    // Draw goal (if exists on this floor)
    if (floor.goal) {
      const goalGradient = ctx.createRadialGradient(
        floor.goal.x + floor.goal.width/2, floor.goal.y + floor.goal.height/2, 0,
        floor.goal.x + floor.goal.width/2, floor.goal.y + floor.goal.height/2, floor.goal.width/2
      );
      goalGradient.addColorStop(0, '#FFD700');
      goalGradient.addColorStop(1, '#FFA500');
      ctx.fillStyle = goalGradient;
      ctx.fillRect(floor.goal.x, floor.goal.y, floor.goal.width, floor.goal.height);
      
      ctx.fillStyle = '#FF6B35';
      ctx.font = 'bold 14px Arial';
      ctx.fillText('هدف', floor.goal.x + 15, floor.goal.y + 30);
    }

    // Draw epic portals with advanced animations
    if (floor.portal) {
      const portal = floor.portal;
      const time = Date.now() * 0.01;
      
      if (portal.active) {
        // Portal glow effect
        const portalGradient = ctx.createRadialGradient(
          portal.x + portal.width/2, portal.y + portal.height/2, 0,
          portal.x + portal.width/2, portal.y + portal.height/2, portal.width
        );
        portalGradient.addColorStop(0, `rgba(0, 255, 255, ${0.8 + Math.sin(time) * 0.2})`);
        portalGradient.addColorStop(0.5, `rgba(138, 43, 226, ${0.6 + Math.cos(time * 1.5) * 0.2})`);
        portalGradient.addColorStop(1, 'rgba(0, 0, 255, 0.1)');
        
        // Outer ring
        ctx.fillStyle = portalGradient;
        ctx.beginPath();
        ctx.arc(portal.x + portal.width/2, portal.y + portal.height/2, portal.width/2 + 10, 0, Math.PI * 2);
        ctx.fill();
        
        // Inner portal
        const innerGradient = ctx.createRadialGradient(
          portal.x + portal.width/2, portal.y + portal.height/2, 0,
          portal.x + portal.width/2, portal.y + portal.height/2, portal.width/2
        );
        innerGradient.addColorStop(0, `rgba(255, 255, 255, ${0.9 + Math.sin(time * 2) * 0.1})`);
        innerGradient.addColorStop(0.3, `rgba(0, 255, 255, ${0.7 + Math.cos(time) * 0.3})`);
        innerGradient.addColorStop(1, `rgba(138, 43, 226, ${0.5 + Math.sin(time * 0.5) * 0.2})`);
        
        ctx.fillStyle = innerGradient;
        ctx.beginPath();
        ctx.arc(portal.x + portal.width/2, portal.y + portal.height/2, portal.width/2, 0, Math.PI * 2);
        ctx.fill();
        
        // Rotating energy rings
        for (let i = 0; i < 3; i++) {
          ctx.strokeStyle = `rgba(0, 255, 255, ${0.6 - i * 0.2})`;
          ctx.lineWidth = 3;
          ctx.beginPath();
          const radius = (portal.width/2 - 10) - i * 8;
          const rotation = time + i * Math.PI / 3;
          
          for (let angle = 0; angle < Math.PI * 2; angle += 0.2) {
            const x = portal.x + portal.width/2 + Math.cos(angle + rotation) * radius;
            const y = portal.y + portal.height/2 + Math.sin(angle + rotation) * radius;
            if (angle === 0) {
              ctx.moveTo(x, y);
            } else {
              ctx.lineTo(x, y);
            }
          }
          ctx.stroke();
        }
        
        // Portal text with glow
        ctx.shadowColor = '#00FFFF';
        ctx.shadowBlur = 10;
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('🌀 بوابة 🌀', portal.x + portal.width/2, portal.y + portal.height + 20);
        ctx.shadowBlur = 0;
        ctx.textAlign = 'left';
      } else {
        // Inactive portal (subtle indication)
        ctx.fillStyle = `rgba(100, 100, 200, ${0.3 + Math.sin(time * 0.5) * 0.1})`;
        ctx.strokeStyle = 'rgba(150, 150, 255, 0.5)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(portal.x + portal.width/2, portal.y + portal.height/2, portal.width/2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        
        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.font = '10px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('🔒', portal.x + portal.width/2, portal.y + portal.height/2 + 4);
        ctx.textAlign = 'left';
      }
    }

    // Draw coins with glow effect
    gameData.coins.forEach(coin => {
      const coinGradient = ctx.createRadialGradient(
        coin.x + coin.width/2, coin.y + coin.height/2, 0,
        coin.x + coin.width/2, coin.y + coin.height/2, coin.width/2
      );
      coinGradient.addColorStop(0, '#FFD700');
      coinGradient.addColorStop(1, '#FFA500');
      
      ctx.fillStyle = coinGradient;
      ctx.beginPath();
      ctx.arc(coin.x + coin.width/2, coin.y + coin.height/2, coin.width/2, 0, Math.PI * 2);
      ctx.fill();
      
      // Add sparkle effect
      ctx.fillStyle = '#FFFF00';
      ctx.font = 'bold 10px Arial';
      ctx.fillText('$', coin.x + coin.width/2 - 3, coin.y + coin.height/2 + 3);
    });

    // Draw enemies with health bars
    gameData.enemies.forEach(enemy => {
      const enemyGradient = ctx.createLinearGradient(enemy.x, enemy.y, enemy.x, enemy.y + enemy.height);
      
      if (enemy.type === 'walker') {
        enemyGradient.addColorStop(0, '#FF6666');
        enemyGradient.addColorStop(1, '#FF4444');
      } else if (enemy.type === 'shooter') {
        enemyGradient.addColorStop(0, '#FF8866');
        enemyGradient.addColorStop(1, '#FF6644');
      } else {
        enemyGradient.addColorStop(0, '#FFAA44');
        enemyGradient.addColorStop(1, '#FF8844');
      }
      
      ctx.fillStyle = enemyGradient;
      ctx.fillRect(enemy.x, enemy.y, enemy.width, enemy.height);
      
      // Enhanced health bar
      const healthBarY = enemy.y - 12;
      const healthPercentage = enemy.health / enemy.maxHealth;
      
      // Background
      ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
      ctx.fillRect(enemy.x - 2, healthBarY, enemy.width + 4, 8);
      
      // Health gradient
      const healthGradient = ctx.createLinearGradient(enemy.x, healthBarY, enemy.x + enemy.width, healthBarY);
      if (healthPercentage > 0.6) {
        healthGradient.addColorStop(0, '#00FF00');
        healthGradient.addColorStop(1, '#88FF88');
      } else if (healthPercentage > 0.3) {
        healthGradient.addColorStop(0, '#FFFF00');
        healthGradient.addColorStop(1, '#FFAA00');
      } else {
        healthGradient.addColorStop(0, '#FF0000');
        healthGradient.addColorStop(1, '#FF6666');
      }
      
      ctx.fillStyle = healthGradient;
      ctx.fillRect(enemy.x, healthBarY + 2, enemy.width * healthPercentage, 4);
    });

    // Draw enhanced bullets with targeting crosshair
    gameData.bullets.forEach(bullet => {
      if (bullet.isPlayerBullet) {
        // Player bullets with enhanced glow
        const bulletGradient = ctx.createRadialGradient(
          bullet.x + bullet.width/2, bullet.y + bullet.height/2, 0,
          bullet.x + bullet.width/2, bullet.y + bullet.height/2, bullet.width
        );
        bulletGradient.addColorStop(0, '#00FFFF');
        bulletGradient.addColorStop(1, '#0088FF');
        ctx.fillStyle = bulletGradient;
        
        // Trail effect
        ctx.shadowColor = '#00FFFF';
        ctx.shadowBlur = 12;
        ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
        ctx.shadowBlur = 0;
      } else {
        // Enemy bullets
        ctx.fillStyle = '#FF4444';
        ctx.shadowColor = '#FF4444';
        ctx.shadowBlur = 6;
        ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
        ctx.shadowBlur = 0;
      }
    });

    // Draw mouse targeting crosshair
    if (gameState === 'playing') {
      const mouse = mouseRef.current;
      ctx.strokeStyle = 'rgba(0, 255, 255, 0.8)';
      ctx.lineWidth = 2;
      
      // Crosshair
      ctx.beginPath();
      ctx.moveTo(mouse.x - 10, mouse.y);
      ctx.lineTo(mouse.x + 10, mouse.y);
      ctx.moveTo(mouse.x, mouse.y - 10);
      ctx.lineTo(mouse.x, mouse.y + 10);
      ctx.stroke();
      
      // Targeting circle
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, 15, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Draw player (Moen character) with enhanced pro effects
    if (imgRef.current) {
      const time = Date.now() * 0.008;
      
      // Epic multi-layered glow effect
      ctx.shadowColor = `hsl(${180 + Math.sin(time) * 60}, 100%, 70%)`;
      ctx.shadowBlur = 25 + Math.sin(time * 2) * 5;
      ctx.drawImage(imgRef.current, gameData.player.x, gameData.player.y, gameData.player.width, gameData.player.height);
      
      ctx.shadowColor = `hsl(${240 + Math.cos(time) * 30}, 80%, 60%)`;
      ctx.shadowBlur = 15;
      ctx.drawImage(imgRef.current, gameData.player.x, gameData.player.y, gameData.player.width, gameData.player.height);
      
      ctx.shadowBlur = 0;
      ctx.drawImage(imgRef.current, gameData.player.x, gameData.player.y, gameData.player.width, gameData.player.height);
      
      // Animated energy aura
      const auraIntensity = 0.7 + Math.sin(time * 3) * 0.3;
      ctx.strokeStyle = `rgba(0, 255, 255, ${auraIntensity})`;
      ctx.lineWidth = 2 + Math.sin(time * 4) * 1;
      ctx.strokeRect(
        gameData.player.x - 3 - Math.sin(time) * 2, 
        gameData.player.y - 3 - Math.cos(time) * 2, 
        gameData.player.width + 6 + Math.sin(time) * 4, 
        gameData.player.height + 6 + Math.cos(time) * 4
      );
      
      // Energy particles around player
      for (let i = 0; i < 8; i++) {
        const angle = (time + i * Math.PI / 4) % (Math.PI * 2);
        const radius = 35 + Math.sin(time * 2 + i) * 5;
        const x = gameData.player.x + gameData.player.width/2 + Math.cos(angle) * radius;
        const y = gameData.player.y + gameData.player.height/2 + Math.sin(angle) * radius;
        
        ctx.fillStyle = `rgba(${100 + i * 20}, 255, 255, ${0.6 + Math.sin(time * 3 + i) * 0.4})`;
        ctx.beginPath();
        ctx.arc(x, y, 2 + Math.sin(time * 4 + i) * 1, 0, Math.PI * 2);
        ctx.fill();
      }
    }

  }, [gameData, currentLevel, currentFloor]);

  const gameLoop = useCallback(() => {
    updateGame();
    render();
    rafRef.current = requestAnimationFrame(gameLoop);
  }, [updateGame, render]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Resize canvas
    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      canvas.width = Math.floor(rect.width);
      canvas.height = Math.floor(rect.height);
    };
    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    // Load image
    const img = new Image();
    imgRef.current = img;
    img.src = moenImg;

    // Keyboard event listeners
    const handleKeyDown = (e: KeyboardEvent) => {
      keysRef.current.add(e.key.toLowerCase());
      keysRef.current.add(e.code.toLowerCase());
      if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'ArrowDown' || e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysRef.current.delete(e.key.toLowerCase());
      keysRef.current.delete(e.code.toLowerCase());
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  useEffect(() => {
    if (gameState === 'playing') {
      rafRef.current = requestAnimationFrame(gameLoop);
    } else if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }
    
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [gameState, gameLoop]);

  const startGame = () => {
    setCurrentLevel(0);
    setCurrentFloor(0);
    initFloor(0, 0);
    setGameState('playing');
  };

  const pauseGame = () => {
    setGameState(gameState === 'paused' ? 'playing' : 'paused');
  };

  const resetGame = () => {
    setGameState('menu');
    setCurrentLevel(0);
    setCurrentFloor(0);
    setGameData(null);
  };

  const selectLevel = (levelIndex: number) => {
    setCurrentLevel(levelIndex);
    setCurrentFloor(0);
    initFloor(levelIndex, 0);
    setGameState('playing');
  };

  const toggleMusic = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio(gameMusic);
      audioRef.current.loop = true;
      audioRef.current.volume = 0.5;
    }
    
    if (musicPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(error => {
        console.log('Audio playback failed:', error);
      });
    }
    setMusicPlaying(!musicPlaying);
  };

  return (
    <div className="min-h-screen bg-gradient-game p-4">
      <div className="container mx-auto">
        {/* Header with enhanced UI */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" asChild className="border-primary/50 hover:border-primary">
              <Link to="/moen">
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </Button>
            <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              🎮 لعبة معين الباركور 🎮
            </h1>
          </div>

          {/* Simple Music Controls */}
          <div className="flex items-center gap-2">
            <Button 
              onClick={toggleMusic} 
              variant={musicPlaying ? "default" : "outline"} 
              className={musicPlaying ? "shadow-neon animate-pulse" : "shadow-glow"}
            >
              <Volume2 className="h-4 w-4 mr-2" />
              {musicPlaying ? "🎵 توقف الموسيقى" : "🎵 تشغيل الموسيقى"}
            </Button>
          </div>

          {gameState === 'playing' && (
            <div className="flex gap-2">
              <Button onClick={pauseGame} variant="outline">
                <Pause className="h-4 w-4" />
              </Button>
              <Button onClick={resetGame} variant="outline">
                <RotateCcw className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>

        {/* Enhanced Game UI */}
        {gameData && gameState === 'playing' && (
          <div className="grid grid-cols-3 gap-4 mb-4">
            {/* Health Bar */}
            <Card className="p-4 bg-gradient-to-r from-destructive/20 to-primary/20 border-primary/30 shadow-glow">
              <div className="flex items-center gap-2 mb-2">
                <Heart className="h-5 w-5 text-destructive" />
                <span className="font-bold text-foreground">الصحة</span>
              </div>
              <div className="relative h-6 bg-background/30 rounded-full overflow-hidden">
                <div 
                  className="absolute inset-0 bg-gradient-health rounded-full transition-all duration-300"
                  style={{ width: `${(gameData.player.health / gameData.player.maxHealth) * 100}%` }}
                />
                <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-foreground">
                  {gameData.player.health}/{gameData.player.maxHealth}
                </div>
              </div>
            </Card>

            {/* Money Display */}
            <Card className="p-4 bg-gradient-money border-primary/30 shadow-glow">
              <div className="flex items-center gap-2 mb-2">
                <Coins className="h-5 w-5 text-yellow-500" />
                <span className="font-bold text-foreground">المصاري</span>
              </div>
              <div className="text-2xl font-bold text-center text-yellow-600">
                ${gameData.player.cash}
              </div>
            </Card>

            {/* Score Display */}
            <Card className="p-4 bg-gradient-score border-primary/30 shadow-glow">
              <div className="flex items-center gap-2 mb-2">
                <Trophy className="h-5 w-5 text-purple-500" />
                <span className="font-bold text-foreground">النقاط</span>
              </div>
              <div className="text-2xl font-bold text-center text-purple-600">
                {gameData.score}
              </div>
            </Card>
          </div>
        )}

        {/* Level Progress */}
        {gameData && gameState === 'playing' && (
          <Card className="p-3 mb-4 bg-background/80 border-primary/30">
            <div className="flex items-center justify-between">
              <span className="font-bold">المرحلة: {currentLevel + 1} | الطابق: {currentFloor + 1}/5</span>
              <span className="text-sm text-muted-foreground">
                {levels[currentLevel].floors[currentFloor].name}
              </span>
            </div>
          </Card>
        )}

        {gameState === 'menu' && (
          <Card className="p-8 text-center max-w-2xl mx-auto bg-background/90 backdrop-blur-lg border-primary/30 shadow-glow">
            <h2 className="text-3xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
              🌟 مرحباً بك في لعبة معين الباركور! 🌟
            </h2>
            <p className="mb-6 text-muted-foreground">
              اجتز 5 طوابق مليئة بالتحديات والأعداء واجمع النقود وأتقن فن الباركور!
            </p>
            <div className="grid grid-cols-1 gap-4 mb-6">
              {levels.map((level, index) => (
                <Button
                  key={index}
                  onClick={() => selectLevel(index)}
                  variant={index === 0 ? "default" : "outline"}
                  className="h-auto p-6 flex flex-col shadow-elegant hover:shadow-glow transition-all"
                >
                  <span className="font-bold text-lg">المرحلة {index + 1}</span>
                  <span className="text-sm">{level.name}</span>
                  <span className="text-xs text-muted-foreground">{level.floors.length} طوابق</span>
                </Button>
              ))}
            </div>
            <Button onClick={startGame} size="lg" className="text-lg px-8 py-6 shadow-glow hover:shadow-neon transition-all">
              🚀 ابدأ المغامرة 🚀
            </Button>
          </Card>
        )}

        {gameState === 'paused' && (
          <Card className="p-6 text-center max-w-md mx-auto mb-4 bg-background/90 backdrop-blur-lg border-primary/30">
            <h3 className="text-xl font-bold mb-4">⏸️ اللعبة متوقفة</h3>
            <div className="space-y-2">
              <Button onClick={pauseGame} className="w-full">▶️ استكمل</Button>
              <Button onClick={resetGame} variant="outline" className="w-full">🏠 القائمة الرئيسية</Button>
            </div>
          </Card>
        )}

        {gameState === 'won' && (
          <Card className="p-6 text-center max-w-md mx-auto mb-4 bg-gradient-to-br from-green-500/20 to-primary/20 backdrop-blur-lg border-green-500/30">
            <h3 className="text-2xl font-bold mb-4 text-green-400">🎉 انتصار! 🎉</h3>
            <p className="mb-4">أنهيت جميع المراحل! النقاط النهائية: {gameData?.score}</p>
            <Button onClick={resetGame} className="w-full">🔄 العب مرة أخرى</Button>
          </Card>
        )}

        {gameState === 'lost' && (
          <Card className="p-6 text-center max-w-md mx-auto mb-4 bg-gradient-to-br from-destructive/20 to-primary/20 backdrop-blur-lg border-destructive/30">
            <h3 className="text-2xl font-bold mb-4 text-destructive">💀 انتهت اللعبة</h3>
            <p className="mb-4">حظ أوفر في المرة القادمة! النقاط: {gameData?.score}</p>
            <div className="space-y-2">
              <Button onClick={() => { initFloor(currentLevel, currentFloor); setGameState('playing'); }} className="w-full">
                🔄 أعد المحاولة
              </Button>
              <Button onClick={resetGame} variant="outline" className="w-full">🏠 القائمة الرئيسية</Button>
            </div>
          </Card>
        )}

        {/* Enhanced Game Canvas */}
        <div className="relative w-full h-[70vh] rounded-xl overflow-hidden border-2 border-primary/30 bg-background shadow-neon">
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
        </div>

        {/* Enhanced Instructions */}
        <Card className="mt-4 p-6 bg-background/90 backdrop-blur-lg border-primary/30 shadow-elegant">
          <h3 className="font-bold mb-4 text-xl text-center">🎮 كيفية اللعب:</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold mb-2">🎯 الحركة:</h4>
              <ul className="text-sm space-y-1">
                <li>• استخدم WASD أو الأسهم للحركة والقفز</li>
                <li>• <MousePointer className="inline h-4 w-4" /> كليك في أي مكان للقفز والإطلاق نحو الماوس</li>
                <li>• مسافة للقفز المضاعف في الهواء</li>
                <li>• اضغط X للإطلاق الأمامي أو انقر بالماوس للاستهداف</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">🎯 الهدف:</h4>
              <ul className="text-sm space-y-1">
                <li>• اجمع العملات الذهبية للنقاط</li>
                <li>• اهزم جميع الأعداء لتفعيل البوابة 🌀</li>
                <li>• ادخل البوابة للانتقال للطابق التالي</li>
                <li>• تجنب الأشواك الحمراء!</li>
                <li>• وصل للهدف الذهبي في الطابق الأخير</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default MoenParkour;