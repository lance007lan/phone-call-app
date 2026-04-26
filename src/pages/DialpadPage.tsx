import Dialpad from '@/components/Dialpad/Dialpad'

export default function DialpadPage() {
  return (
    <div className="flex flex-col h-full">
      <div className="px-4 pt-4 pb-2">
        <h1 className="text-xl font-semibold">Keypad</h1>
      </div>
      <div className="flex-1 flex items-center justify-center">
        <Dialpad />
      </div>
    </div>
  )
}
