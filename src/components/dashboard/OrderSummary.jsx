import {
  Wallet,
  Tag,
  ChevronUp,
  ArrowUp
} from "lucide-react"

export default function OrderSummary() {
  return (
    <div className="flex flex-col gap-5">

      {/* TOP CARD */}
      <div
        className="
          bg-white
          rounded-[12px]
          p-5
          shadow-[0px_1px_2px_rgba(16,24,40,0.04)]
        "
      >

        {/* HEADING */}
        <h2
          className="
            text-[18px]
            leading-[28px]
            font-semibold
            tracking-[-0.4px]
            text-[#111827]
            mb-5
          "
        >
          Order Summary
        </h2>

        {/* PLAN CARD */}
        <div
          className="
            border
            border-[#D9E2FF]
            rounded-[8px]
            bg-white
            px-5
            py-4
            mb-4
          "
        >

          <div className="flex justify-between items-start">

            {/* LEFT */}
            <div>

              <div className="flex items-end">

                <h3
                  className="
                    text-[28px]
                    leading-none
                    font-bold
                    text-[#111827]
                  "
                >
                  ₹4,999
                </h3>

                <span
                  className="
                    text-[14px]
                    text-[#6B7280]
                    ml-1
                    mb-[2px]
                  "
                >
                  /month
                </span>

              </div>

              <p
                className="
                  text-[13px]
                  leading-[20px]
                  text-[#6B7280]
                  mt-3
                "
              >
                Includes 5,000 credits/mo.
              </p>

            </div>

            {/* RIGHT */}
            <div >

              <p
                className="
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-[1.2px]
                  text-[#4F6EF7]
                  mb-[2px]
                "
              >
                Selected Plan
              </p>

              <h4
                className="
                  text-[16px]
                  font-semibold
                  text-[#111827]
                "
              >
                Startup
              </h4>

            </div>

          </div>

        </div>

        {/* UPGRADE BUTTON */}
        <button
          className="
            w-full
            h-[40px]
            rounded-full
            border
            border-[#C7D2FE]
            bg-[#F5F7FF]
            flex
            items-center
            justify-center
            gap-2
            text-[#4F6EF7]
            text-[13px]
            font-medium
          "
        >

          <div
            className="
              w-[18px]
              h-[18px]
              rounded-full
              border
              border-[#4F6EF7]
              flex
              items-center
              justify-center
            "
          >
            <ArrowUp
              size={11}
              strokeWidth={2.2}
            />
          </div>

          Upgrade to Growth Plan

        </button>

      </div>

      {/* BOTTOM CARD */}
      <div
        className="
          bg-white
          rounded-[12px]
          p-5
          shadow-[0px_1px_2px_rgba(16,24,40,0.04)]
        "
      >

        {/* WALLET CARD */}
        <div
          className="
            border
            border-[#E5E7EB]
            rounded-[8px]
            px-4
            py-3
            flex
            items-center
            justify-between
            mb-4
            bg-white
          "
        >

          {/* LEFT */}
          <div className="flex items-center gap-3">

            {/* ICON */}
            <div
              className="
                w-8
                h-8
                rounded-[6px]
                bg-[#F5F7FF]
                flex
                items-center
                justify-center
              "
            >
              <Wallet
                size={15}
                className="text-[#4F6EF7]"
                strokeWidth={1.8}
              />
            </div>

            {/* TEXT */}
            <div>

              <h4
                className="
                  text-[14px]
                  leading-none
                  font-semibold
                  text-[#111827]
                  mb-[4px]
                "
              >
                Wallet Balance
              </h4>

              <p
                className="
                  text-[12px]
                  text-[#6B7280]
                "
              >
                ₹500.00 available
              </p>

            </div>

          </div>

          {/* APPLY BUTTON */}
          <button
            className="
              h-[36px]
              px-5
              border
              border-[#D9E2FF]
              rounded-[6px]
              bg-white
              text-[#4F6EF7]
              text-[13px]
              font-medium
            "
          >
            Apply
          </button>

        </div>

        {/* COUPON CARD */}
        <div
          className="
            border
            border-[#E5E7EB]
            rounded-[8px]
            overflow-hidden
          "
        >

          {/* HEADER */}
          <div
            className="
              h-[44px]
              px-4
              border-b
              border-[#E5E7EB]
              flex
              items-center
              justify-between
            "
          >

            <div className="flex items-center gap-2">

              <Tag
                size={15}
                className="text-[#6B7280]"
                strokeWidth={1.8}
              />

              <h4
                className="
                  text-[14px]
                  font-medium
                  text-[#111827]
                "
              >
                Apply Coupon
              </h4>

            </div>

            <ChevronUp
              size={16}
              className="text-[#6B7280]"
              strokeWidth={1.8}
            />

          </div>

          {/* BODY */}
          <div className="p-3">

            {/* INPUT */}
            <div className="flex gap-2 mb-3">

              <input
                type="text"
                placeholder="Enter coupon code"
                className="
                  flex-1
                  h-[40px]
                  border
                  border-[#E5E7EB]
                  rounded-[4px]
                  px-4
                  bg-[#F8FAFC]
                  text-[13px]
                  text-[#111827]
                  placeholder:text-[#B0B5BE]
                  outline-none
                "
              />

              <button
                className="
                  h-[40px]
                  px-4
                  border
                  border-[#D9E2FF]
                  rounded-[4px]
                  bg-white
                  text-[#4F6EF7]
                  text-[13px]
                  font-medium
                "
              >
                Apply
              </button>

            </div>

            {/* COUPONS */}
            <div className="flex flex-col gap-2">

              {/* ACTIVE */}
              <div
                className="
                  border
                  border-[#4F6EF7]
                  bg-[#FAFBFF]
                  rounded-[6px]
                  px-4
                  py-[10px]
                  flex
                  items-center
                  justify-between
                "
              >

                <div className="flex items-center gap-2">

                  <h5
                    className="
                      text-[13px]
                      font-semibold
                      text-[#111827]
                    "
                  >
                    WELCOME20
                  </h5>

                  <p
                    className="
                      text-[10px]
                      text-[#6B7280]
                      mt-[2px]
                    "
                  >
                    20% off on your first month
                  </p>

                </div>

                <div
  className="
    w-[14px]
    h-[14px]
    rounded-full
    border-[4px]
    border-[#4F6EF7]
  "
/>

              </div>

              {/* INACTIVE */}
              <div
                className="
                  border
                  border-[#E5E7EB]
                  rounded-[6px]
                  px-4
                  py-[10px]
                  flex
                  items-center
                  justify-between
                "
              >

                <div className="flex items-center gap-2">

                  <h5
                    className="
                      text-[13px]
                      font-semibold
                      text-[#111827]
                    "
                  >
                    ANNUAL50
                  </h5>

                  <p
                    className="
                      text-[10px]
                      text-[#6B7280]
                      mt-[2px]
                    "
                  >
                    50% off on annual plans
                  </p>

                </div>

                <div
                  className="
                    w-[14px]
                    h-[14px]
                    rounded-full
                    border
                    border-[#9CA3AF]
                  "
                />

              </div>

            </div>

          </div>

        </div>

        {/* PRICING */}
        <div className="mt-5">

          {/* SUBTOTAL */}
          <div className="flex justify-between mb-3">

            <span className="text-[14px] text-[#6B7280]">
              Subtotal
            </span>

            <span className="text-[14px] font-medium text-[#111827]">
              ₹14,999.00
            </span>

          </div>

          {/* TAX */}
          <div className="flex justify-between mb-5">

            <span className="text-[14px] text-[#6B7280]">
              Tax (18% GST)
            </span>

            <span className="text-[14px] font-medium text-[#111827]">
              ₹1,079.64
            </span>

          </div>

          {/* DIVIDER */}
          <div className="border-t border-[#E5E7EB] mb-5" />

          {/* TOTAL */}
          <div className="flex justify-between items-center mb-5">

            <h3
              className="
                text-[18px]
                font-semibold
                text-[#111827]
              "
            >
              Total due today
            </h3>

            <h2
              className="
                text-[28px]
                leading-none
                font-bold
                text-[#4670F9]
              "
            >
              16,078.64
            </h2>

          </div>

          {/* PAYMENT BUTTON */}
          <button
            className="
              w-full
              h-[44px]
              bg-[#4670F9]
              rounded-[4px]
              text-white
              text-[14px]
              font-medium
            "
          >
            Proceed to Payment
          </button>

        </div>

      </div>

    </div>
  )
}