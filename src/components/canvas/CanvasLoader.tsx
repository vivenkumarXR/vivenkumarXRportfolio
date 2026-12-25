import { Html, useProgress } from '@react-three/drei'

export default function CanvasLoader() {
  const { progress } = useProgress()
  return (
    <Html center>
      <div className="flex flex-col items-center">
        <span className="w-8 h-8 border-2 border-[#804dee] border-t-transparent rounded-full animate-spin" />
        <p className="text-[#aaa6c3] text-xs mt-3 font-medium">{progress.toFixed(0)}%</p>
      </div>
    </Html>
  )
}
