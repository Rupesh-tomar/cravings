import CravingfoodTabl from "../assets/CravingfoodTabl.webp";

const Register = () => {
  return (
    <>
      <div className="h-[90vh] w-full  relative">
        <img
          src={CravingfoodTabl}
          alt="food"
          className="h-full w-full object-cover"
        />

        <div className=" absolute h-full w-full top-0  flex justify-center items-center">
          <div className=" h-[89vh] w-7xl flex justify-end">
            <div className="bg-white h-full w-[65vh] rounded-xl flex flex-col items-center rounded-1xl ">
              <h1 className="font-bold mt-4 text-3xl text-orange-400">
                Create Account
              </h1>

              <p className="p-2">Join us as a Customer, Restaurant, or Rider</p>

              <form className=" flex flex-col w-full px-8 ">
                <label className="py-2">Register As:</label>
                <div className=" flex gap-4">
                  <input type="Radio" name="role" />
                  <span className="text-gray-700">Customer</span>
                  <input type="Radio" name="role" />
                  <span className="text-gray-700">restaurant</span>
                  <input type="Radio" name="role" />
                  <span className="text-gray-700">Rider</span>
                </div>
                <div className="flex flex-col py-4 gap-5">
                  <input
                    type="text"
                    placeholder="Entre your full Name"
                    className="border border-gray-400 p-2 rounded focus:outline-orange-500 "
                  />
                  <input
                    type="text"
                    placeholder="Entre your full email"
                    className="border  border-gray-400 p-2 rounded  focus:outline-orange-500"
                  />
                  <input
                    type="text"
                    placeholder="Entre your phone number"
                    className="border  border-gray-400 p-2 rounded  focus:outline-orange-500"
                  />
                  <input
                    type="text"
                    placeholder="Entre your password"
                    className="border  border-gray-400 p-2 rounded  focus:outline-orange-500"
                  />
                  <input
                    type="text"
                    placeholder="Confirm password"
                    className="border  border-gray-400 p-2 rounded  focus:outline-orange-500"
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <div className=" w-full">
                    <input type="checkbox" className="m" />
                    <span className="ml-1 text-gray-600 ">
                      I agree to the{" "}
                      <a
                        href=""
                        className="text-orange-400 hover:underline cursor-pointer"
                      >
                        terms and condition{" "}
                      </a>
                    </span>
                  </div>
                  <div className="">
                    <button className=" w-full gap-4  bg-amber-600 rounded p-4 py-3 text-white font-bold">
                      Register
                    </button>
                  </div>

                  <div className=" text-center">
                    <p className=" text-gray-700">
                      Already register? 
                      <a
                        href=""
                        className="text-orange-400 hover:underline cursor-pointer"
                      >
                        <span className="p-1 ">Login here</span>
                      </a>
                    </p>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
