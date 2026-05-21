import BillingForm from "./BillingForm"
import BackButton from "../common/BackButton"
import OrderSummary from "./OrderSummary"
export default function CheckoutPage() {
  return (
    <div className="max-w-[1280px] mx-auto px-6 py-8">

      {/* Back Button */}
      <BackButton />

      {/* Main Content */}
      <div className="flex gap-6 items-start">

        {/* Left Card */}
        <div
          className="
            flex-1
            bg-white
            rounded-[12px]
            px-8
            py-8
          "
        >
          <BillingForm />
        </div>

        {/* Right Section */}
        <div className="w-[360px]">
  <OrderSummary />
</div>

      </div>
    </div>
  )
}