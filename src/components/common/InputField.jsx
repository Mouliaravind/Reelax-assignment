export default function InputField({
  label,
  placeholder,
  optional = false,
  type = "text",
}) {
  return (
    <div className="flex flex-col gap-3">
      
      {/* Label */}
      <label className="text-[16px] font-normal text-[#2B2B2B]">
        
        {label}

        {optional && (
          <span className="text-[#8E8E8E] ml-1">
            (Optional)
          </span>
        )}

      </label>

      {/* Input */}
      <input
        type={type}
        placeholder={placeholder}
        className="
          h-[44px]
          w-full
          rounded-[4px]
          border
          border-[#E5E7EB]
          bg-[#F8FAFC]
          px-4
          text-[14px]
          leading-[24px]
          text-[#111827]
          placeholder:text-[#B0B5BE]
          outline-none
        "
      />
    </div>
  )
}