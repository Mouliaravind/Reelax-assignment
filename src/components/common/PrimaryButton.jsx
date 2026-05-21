export default function PrimaryButton({ text }) {
  return (
    <button
      className="
        h-[44px]
        px-6
        bg-[#4F6EF7]
        text-white
        rounded-[6px]
        text-[14px]
        font-medium
      "
    >
      {text}
    </button>
  )
}