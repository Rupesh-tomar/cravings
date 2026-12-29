import CravingfoodTabl from "../assets/CravingfoodTabl.webp";
const Login = () => {
  return (
    <>
      <div className="h-[90vh] w-full  relative">
        <img
          src={CravingfoodTabl}
          alt="food"
          className="h-full w-full object-cover"
        />

        <div className=" absolute h-full w-full top-0  flex justify-center items-center">
          <div className=" h-[500px] w-7xl">
            <div className="bg-white h-full w-[62vh] rounded-xl flex flex-col items-center rounded-1xl">
              <h1 className=" w-full h-0.5 text-4xl  font-bold text-center py-2 text-orange-400 ">
                Welcome Back
              </h1>

              <p className=" p-4 mt-5 ">Login to your Cravings account</p>

              <form className=" flex flex-col ">
                <label className="py-2">Email</label>
                <input
                  type="text"
                  placeholder="Entre your name"
                  className="bg-white border  border-gray-300 focus:border- focus:outline-orange-400 rounded py-2 px-4 w-full"
                />
                <label className="py-2">Password</label>
                <input
                  type="password"
                  placeholder="Entre your password"
                  className="bg-white border  border-gray-300  focus:outline-orange-400  rounded py-2 px-4 w-full"
                />

                <div className=" w-full mt-4">
                  <input type="checkbox" className="m" />
                  <span className="ml-1">Remmember</span>
                  
                  <a href="" className="pl-40 font-bold  text-orange-400 hover:underline cursor-pointer ">
                    Forget password?
                  </a>
                </div>

                <button className=" bg-amber-600 rounded mt-5 py-3 text-white font-bold">
                  Login
                </button>
              </form>
              <div className="flex items-center w-85 gap-3 mt-5 ">
                <span className="w-20 border-t border-gray-300"></span>

                <p className="text-gray-500 whitespace-nowrap">
                  Don't have an account?
                </p>

                <span className="w-20 border-t border-gray-300"></span>
              </div>

              <div className=" mt-7">
                <a
                  href="/forgot-password"
                  className=" text-orange-400 font-bold hover:underline cursor-pointer"
                >
                 Create an account
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
