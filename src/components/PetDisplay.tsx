import { usePetStore } from '@/store/petStore'
import { useEffect, useState } from 'react'

export default function PetDisplay() {
  const { hunger, happiness, energy, isEating, isPlaying, isSleeping, pet, message, clearMessage } = usePetStore()
  const [showHearts, setShowHearts] = useState(false)

  useEffect(() => {
    if (message) {
      const timer = setTimeout(clearMessage, 3000)
      return () => clearTimeout(timer)
    }
  }, [message, clearMessage])

  const handlePet = () => {
    pet()
    setShowHearts(true)
    setTimeout(() => setShowHearts(false), 1500)
  }

  const getBodyStateClass = () => {
    if (isSleeping) return 'state-sleep'
    if (isEating) return 'state-eat'
    if (isPlaying) return 'state-jump'
    if (happiness < 20) return 'state-sad'
    if (happiness > 70) return 'state-jump'
    return 'state-idle'
  }

  const getEyeClass = () => {
    if (isSleeping) return 'closed'
    if (happiness < 20) return 'sad blinking'
    return 'blinking'
  }

  const getMouthClass = () => {
    if (isSleeping) return 'sleeping'
    if (isEating) return 'eating'
    if (happiness > 70 || isPlaying) return 'happy'
    if (happiness < 20) return 'sad'
    return 'normal'
  }

  const getSceneClass = () => {
    return isSleeping ? 'sleep-mode' : ''
  }

  return (
    <div className="relative w-full h-80 flex items-center justify-center">
      <div className={`pet-scene ${getSceneClass()}`} onClick={handlePet} style={{ cursor: 'pointer' }}>
        <div className="pet-scene-ground" />
        <div className="pet-shadow" />

        <div className={`pet-body-group ${getBodyStateClass()}`}>
          {/* 头部 */}
          <div className="pet-head">
            <div className="pet-hair-back" />
            <div className="pet-ear left" />
            <div className="pet-ear right" />
            <div className="pet-face">
              <div className={`pet-eyes ${getEyeClass()}`}>
                <div className="pet-eye" />
                <div className="pet-eye" />
              </div>
              <div className="pet-glasses">
                <div className="pet-glasses-bridge" />
                <div className="pet-glasses-leg-left" />
                <div className="pet-glasses-leg-right" />
              </div>
              <div className={`pet-mouth ${getMouthClass()}`} />
              <div className="pet-cheek left" />
              <div className="pet-cheek right" />
            </div>
            <div className="pet-hair-top">
              <div className="pet-hair-strand" />
            </div>
          </div>

          {/* 躯干 - 条纹T恤 */}
          <div className="pet-torso">
            <div className="pet-shirt">
              <div className="pet-shirt-neck" />
            </div>
            <div className="pet-shirt-sleeve-left" />
            <div className="pet-shirt-sleeve-right" />
          </div>

          {/* 手臂 */}
          <div className="pet-arm left" />
          <div className="pet-arm right" />

          {/* 裤子 - 浅色宽松裤 */}
          <div className="pet-pants">
            <div className="pet-pants-body" />
            <div className="pet-pants-waist" />
          </div>

          {/* 腿 */}
          <div className="pet-leg left" />
          <div className="pet-leg right" />

          {/* 睡觉特效 */}
          {isSleeping && (
            <>
              <div className="pet-zzz">Z</div>
              <div className="pet-zzz">z</div>
              <div className="pet-zzz">z</div>
            </>
          )}

          {/* 悲伤特效 */}
          {happiness < 20 && !isSleeping && (
            <div className="pet-sweat">💧</div>
          )}
        </div>

        {/* 爱心特效 */}
        {showHearts && (
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
            {[...Array(5)].map((_, i) => (
              <span
                key={i}
                className="absolute text-2xl animate-float-heart"
                style={{
                  left: `${30 + Math.random() * 40}%`,
                  top: `${20 + Math.random() * 30}%`,
                  animationDelay: `${i * 0.1}s`,
                }}
              >
                ❤️
              </span>
            ))}
          </div>
        )}
      </div>

      {message && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur px-4 py-2 rounded-full shadow-lg animate-fade-in">
          <span className="text-purple-600 font-medium">{message}</span>
        </div>
      )}

      <div className="absolute top-4 right-4 flex flex-col gap-2">
        <div className={`px-3 py-1 rounded-full text-xs font-medium ${
          energy > 50 ? 'bg-green-100 text-green-600' : energy > 20 ? 'bg-yellow-100 text-yellow-600' : 'bg-red-100 text-red-600'
        }`}>
          ⚡ {Math.round(energy)}%
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-medium ${
          happiness > 50 ? 'bg-pink-100 text-pink-600' : happiness > 20 ? 'bg-yellow-100 text-yellow-600' : 'bg-red-100 text-red-600'
        }`}>
          ❤️ {Math.round(happiness)}%
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-medium ${
          hunger > 50 ? 'bg-orange-100 text-orange-600' : hunger > 20 ? 'bg-yellow-100 text-yellow-600' : 'bg-red-100 text-red-600'
        }`}>
          🍖 {Math.round(hunger)}%
        </div>
      </div>
    </div>
  )
}