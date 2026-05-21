import InputField from "../common/InputField"
import PrimaryButton from "../common/PrimaryButton"

export default function BillingForm() {
  return (
    <div
      className="
      mb-4
        w-full
      "
    >
      
     <h1
  className="
    text-[26px]
    leading-[40px]
    tracking-[-0.9px]
    font-semibold
    text-[#111827]
    mb-6
  "
>
  Review your details
</h1>

<h2
  className="
    text-[18px]
    font-semibold
    text-[#4B4B4B]
    mb-8
  "
>
  Billing Information
</h2>

      <div className="grid grid-cols-2 gap-6">
        
        <InputField
          label="Company Name"
          placeholder="abhigyan"
        />

        <InputField
          label="Email"
          placeholder="abhigyan.pandey@getreelax.com"
        />

        <InputField
  label="GST Number"
  placeholder="GST Number"
  optional
/>

<InputField
  label="PAN Number"
  placeholder="PAN Number"
  optional
/>

        <InputField
          label="Premise/House no."
          placeholder="Premise/House no."
        />

        <InputField
          label="Street"
          placeholder="Street"
        />

        <InputField
          label="State"
          placeholder="Select state"
        />

        <InputField
          label="City"
          placeholder="Select city"
        />

        <InputField
          label="Country"
          placeholder="India"
        />

        <InputField
          label="Pin Code"
          placeholder="Pincode"
        />
      </div>

      <div className="border-t border-[#E5E7EB] mt-10 pt-6 flex justify-end gap-4">
        
        <button
          className="
            h-[44px]
            px-6
            border
            border-[#E5E7EB]
            rounded-[6px]
            text-[14px]
            font-medium
            bg-white
          "
        >
          Cancel
        </button>

        <PrimaryButton text="Save Details" />
      </div>
    </div>
  )
}