/** @type {import('tailwindcss').Config} */

export default{
    content: [
        "./index.html",
        "./src/**/*.{vue,ts,tsx,jsx,js}",
    ],
    theme:{
        extend:{
            colors:{
                slate:{
                    650: "#3b4557",
                    750: "#283141"
                }
            }
        }
    },
    plugins:[]
}