import { useState } from 'react'
import { Input } from './components'
import './App.css'
import useCurrencyInfo from './hooks/useCurrencyInfo'
import bgImage from './images/currency01.avif'
function App() {
    const [amount , setAmount] = useState(0)
    const [from , setFrom] = useState("usd")
    const[to,setTo] = useState("inr")
    const [convertAmount , setConvertAmount] = useState(0)

    const currencyInfo = useCurrencyInfo(from);

    const options = Object.keys(currencyInfo || {});

    const swap = () =>{
      setFrom(to)
      setTo(from)
      setConvertAmount(amount)
      setAmount(convertAmount)
    }

    const convert =  () => {
       setConvertAmount(amount * currencyInfo[to])
    } 
  
return (
    <>
      <div
        className="w-full min-h-screen bg-cover bg-center bg-no-repeat flex justify-center items-center px-4 py-10"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div className="w-full max-w-lg rounded-3xl bg-white/20 backdrop-blur-xl border border-white/30 shadow-2xl p-6 sm:p-10">

          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white drop-shadow-lg">
              Currency Converter
            </h1>
            <p className="text-white/80 mt-2 text-sm">
              Convert currencies quickly and easily
            </p>
          </div>

          <form onSubmit={(e) => {
            e.preventDefault();
            convert()
          }}>
            <div className="bg-white/90 rounded-2xl p-4 shadow-lg space-y-5">

              <Input
                label="From"
                amount={amount}
                currencyOptions={options}
                onCurrencyChange={(curr) => setFrom(curr)}
                selectCurrency={from}
                onAmountChange={(amount) => setAmount(amount)}
                classname="border border-gray-200 rounded-xl"
              />

              <div className="flex justify-center -my-2 relative z-10">
                <button
                  type="button"
                  onClick={swap}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-7 py-2 rounded-full shadow-lg transition-all duration-200 hover:scale-105 active:scale-95"
                >
                  ⇅ SWAP
                </button>
              </div>

              <Input
                label="To"
                amount={convertAmount}
                currencyOptions={options}
                onCurrencyChange={(curr) => setTo(curr)}
                amountDisable
                selectCurrency={to}
                classname="border border-gray-200 rounded-xl"
              />

            </div>

            <button
              type="submit"
              className="w-full mt-6 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold text-lg py-4 rounded-xl shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-95"
            >
              Convert {from.toUpperCase()} to {to.toUpperCase()}
            </button>
          </form>

        </div>
      </div>
    </>
)

}

export default App
