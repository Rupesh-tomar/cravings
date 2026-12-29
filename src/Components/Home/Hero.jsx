import cravingimage from "../../assets/cravingimage1.jpg"
import { BiSearchAlt } from "react-icons/bi";
const Hero = () => {
  return (
    <>
      <div className="h-[90vh] w-full relative ">
        <img
          src={cravingimage}
          alt="craving"
          className="h-full w-full object-cover"
        />

        <div className=" absolute top-0 bg-black/20 transparent w-full h-full flex justify-center items-center">

        <div className=" gap-5 flex flex-col items-center justify-center">

            <h2 className="text-white text-5xl w-lg font-bold text-center">
              Your Favorite Food, Delivered Fast
            </h2>
            <h3 className="text-white text-xl">
              Order from thousands of restaurants and get it delivered to your
              doorstep
            </h3>

            <div className=" flex gap-5">
              <button className="border bg-orange-400 hover:bg-orange-500 text-white border-orange-500 px-5 py-2 rounded " >
              Sign Up
              </button>
             
              <button className="border bg-white hover:bg-gray-100 border-white text-orange-400 px-5 py-2 rounded">
                 Order Now
              </button>
            </div>

           <div className="border border-white rounded-2xl flex gap-2 bg-white p-3 w-4xl">
              <BiSearchAlt className="text-2xl" />
              <input
                type="text"
                name=""
                id=""
                className="focus:outline-0 w-full placeholder:text-orange-300"
                placeholder="Search Restaurant and Dishes..."
              />
            </div>
        </div>

        </div>
      </div>
    </>
  )
}

export default Hero