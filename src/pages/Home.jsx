import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import { useRatingStore } from "../store/useRatingStore";

const Home = () => {
  const selected = useRatingStore((state) => state.selected);
  const navigate = useNavigate();
  function handleSubmit() {
    console.log(selected);
    selected !== null && navigate("/thank-you");
  }

  return (
    <div className="p-6 w-81 h-96 bg-[radial-gradient(ellipse_98.96%_98.96%_at_50.00%_0.00%,#232A34_0%,#181E27_100%)] rounded-2xl">
      <img className="mb-4" src="star.svg" alt="" />
      <h1
        className="text-white
text-2xl
font-bold
font-['Overpass'] mb-2.5"
      >
        How did we do?
      </h1>
      <p
        className="text-gray-400
text-sm
font-normal
font-['Overpass']
leading-5 mb-6"
      >
        Please let us know how we did with your support request. All feedback is
        appreciated to help us improve our offering!
      </p>

      <div className="flex justify-between mb-8">
        <Button rating="1" />
        <Button rating="2" />
        <Button rating="3" />
        <Button rating="4" />
        <Button rating="5" />
      </div>

      <button
        onClick={() => handleSubmit()}
        className="hover:bg-white cursor-pointer w-72 h-11 bg-orange-500 rounded-3xl text-neutral-900
text-sm
font-bold
font-['Overpass']
tracking-widest"
      >
        SUBMIT
      </button>
    </div>
  );
};

export default Home;
