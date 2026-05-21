import headerImage from "../../assets/header.png"

export default function HeaderImage() {
  return (
    <div className="w-full">
      <img
        src={headerImage}
        alt="Header"
        className="w-full object-cover"
      />
    </div>
  )
}