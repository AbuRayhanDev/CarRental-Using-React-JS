import React from 'react'

const Login = ({ setShowLogin }) => {
    return (
        <div onClick={() => setShowLogin(false)} className='fixed top-0 bottom-0 left-0 right-0 z-100 flex items-center text-sm text-gray-600 bg-black/50'>


            <form onClick={e => e.stopPropagation()} class="bg-white rounded-lg shadow-xl text-sm text-gray-500 border border-gray-200 p-8 py-12 w-80 sm:w-[352px] m-auto">
                <p class="text-2xl font-medium text-center">
                    <span class="text-primary">User</span> Login
                </p>

                <div class="mt-4">
                    <label class="block">Email</label>
                    <input type="email" placeholder="type here" required
                        class="border border-gray-200 rounded w-full p-2 mt-1 outline-primary" />
                </div>

                <div class="mt-4">
                    <label class="block">Password</label>
                    <input type="password" placeholder="type here" required
                        class="border border-gray-200 rounded w-full p-2 mt-1 outline-primary" />
                </div>

                <p class="mt-4">
                    Create an account? <a href="#" class="text-primary">Click here</a>
                </p>

                <button type="submit" class="bg-primary hover:bg-blue-800 transition-all text-white w-full py-2 rounded-md mt-4 cursor-pointer">
                    Login
                </button>
            </form>

        </div>
    )
}

export default Login