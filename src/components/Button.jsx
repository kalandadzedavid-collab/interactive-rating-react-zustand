import { useRatingStore } from "../store/useRatingStore"

const Button = ({rating}) => {

const select = useRatingStore((state) => state.select)
const selected = useRatingStore((state) => state.selected)

  return (
    <button onClick={() => select(rating)} className={`${selected === rating ? `bg-[#FC7614] text-black` : `bg-[#262E38] text-gray-400`} cursor-pointer hover:bg-white hover:text-black w-10 h-10  rounded-full 
text-sm
font-bold
font-['Overpass']
leading-6
tracking-tight`}>
        {rating}
    </button>
  )
}

export default Button
