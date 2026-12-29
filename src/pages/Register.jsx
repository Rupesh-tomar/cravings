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
    
            <div className=" absolute h-full w-full top-0  flex justify-center items-center border-2">
              <div className=" h-[89vh] w-7xl border flex justify-end">
                <div className="bg-white h-full w-[65vh] rounded-xl flex flex-col items-center rounded-1xl  border">
                  <h1 className="font-bold border mt-4 text-3xl">
                    Create Account
                  </h1>
    
                  <p className="p-2">Join us as a Customer, Restaurant, or Rider</p>
    
                  <form className=" flex flex-col border ">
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
  )
}

export default Register