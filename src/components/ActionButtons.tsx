import { usePetStore } from '@/store/petStore'

export default function ActionButtons() {
  const { feed, play, sleep, energy, hunger } = usePetStore()

  const getEnergyColor = () => {
    if (energy > 50) return 'bg-green-500 hover:bg-green-600'
    if (energy > 20) return 'bg-yellow-500 hover:bg-yellow-600'
    return 'bg-red-500 hover:bg-red-600'
  }

  const getHungerColor = () => {
    if (hunger > 50) return 'bg-orange-500 hover:bg-orange-600'
    if (hunger > 20) return 'bg-yellow-500 hover:bg-yellow-600'
    return 'bg-red-500 hover:bg-red-600'
  }

  return (
    <div className="flex justify-center gap-4 md:gap-6">
      <button
        onClick={feed}
        className={`flex flex-col items-center gap-2 px-6 py-4 rounded-2xl text-white shadow-lg transform transition-all duration-200 hover:scale-105 active:scale-95 ${getHungerColor()}`}
      >
        <span className="text-3xl">🍖</span>
        <span className="text-sm font-medium">喂食</span>
      </button>

      <button
        onClick={play}
        disabled={energy < 10}
        className={`flex flex-col items-center gap-2 px-6 py-4 rounded-2xl text-white shadow-lg transform transition-all duration-200 hover:scale-105 active:scale-95 ${
          energy < 10 ? 'bg-gray-400 cursor-not-allowed' : 'bg-pink-500 hover:bg-pink-600'
        }`}
      >
        <span className="text-3xl">🎮</span>
        <span className="text-sm font-medium">玩耍</span>
      </button>

      <button
        onClick={sleep}
        className={`flex flex-col items-center gap-2 px-6 py-4 rounded-2xl text-white shadow-lg transform transition-all duration-200 hover:scale-105 active:scale-95 ${getEnergyColor()}`}
      >
        <span className="text-3xl">🛏️</span>
        <span className="text-sm font-medium">睡觉</span>
      </button>
    </div>
  )
}