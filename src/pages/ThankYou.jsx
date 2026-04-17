import { useRatingStore } from "../store/useRatingStore";

const ThankYou = () => {

    const selected = useRatingStore((state) => state.selected);

  return (
    <div className="text-center flex flex-col items-center pt-8.5 px-6 w-80 h-96 bg-[radial-gradient(ellipse_98.96%_98.96%_at_50.00%_0.00%,#232A34_0%,#181E27_100%)] rounded-2xl" >

    <img src="payment.svg" alt="" />
    <button className="my-6 w-40 h-8 bg-[#262E38] rounded-3xl text-orange-500
text-sm
font-normal
font-['Overpass']
leading-5">You selected {selected} out of 5</button>

<h1
        className="text-white
text-2xl
font-bold
font-['Overpass'] mb-2.5"
      >
        Thank you!
      </h1>
      <p
        className="text-gray-400
text-sm
font-normal
font-['Overpass']
leading-5 mb-6"
      >
        We appreciate you taking the time to give a rating. If you ever need more support, don’t hesitate to get in touch!
      </p>
    </div>
  )
}

export default ThankYou
