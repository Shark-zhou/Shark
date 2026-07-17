import { useEffect } from 'react'
import { usePetStore } from '@/store/petStore'
import PetDisplay from '@/components/PetDisplay'
import StatusBar from '@/components/StatusBar'
import ActionButtons from '@/components/ActionButtons'

export default function Home() {
  const { hunger, happiness, energy, updateStats } = usePetStore()

  useEffect(() => {
    const interval = setInterval(updateStats, 3000)
    return () => clearInterval(interval)
  }, [updateStats])

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100">
      <div className="max-w-md mx-auto px-4 py-8">
        <header className="text-center mb-6">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            🐾 我的电子宠物
          </h1>
          <p className="text-gray-500 text-sm mt-2">照顾我，陪我玩耍吧~</p>
        </header>

        <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-6 mb-6">
          <PetDisplay />
        </div>

        <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-4 text-center">状态面板</h2>
          <div className="space-y-4">
            <StatusBar
              label="饱食度"
              value={hunger}
              color="bg-gradient-to-r from-orange-400 to-orange-500"
              bgColor="bg-orange-100"
              icon="🍖"
            />
            <StatusBar
              label="快乐度"
              value={happiness}
              color="bg-gradient-to-r from-pink-400 to-pink-500"
              bgColor="bg-pink-100"
              icon="❤️"
            />
            <StatusBar
              label="能量值"
              value={energy}
              color="bg-gradient-to-r from-green-400 to-green-500"
              bgColor="bg-green-100"
              icon="⚡"
            />
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-4 text-center">互动操作</h2>
          <ActionButtons />
        </div>

        <footer className="text-center mt-8 text-gray-400 text-xs">
          <p>点击宠物可以抚摸哦~</p>
        </footer>
      </div>
    </div>
  )
}