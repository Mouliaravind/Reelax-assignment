import { ArrowLeft } from "lucide-react"

export default function BackButton() {
  return (
    <button
      className="
        flex
        items-center
        gap-2
        text-[15px]
        text-[#6B7280]
        font-medium
        mb-5
      "
    >
      <ArrowLeft size={18} />
      Back to plans
    </button>
  )
}