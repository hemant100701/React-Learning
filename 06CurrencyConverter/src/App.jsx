import { useState } from 'react'
import './App.css'
import {InputBox} from '../components/index'
import useCurrencyInfo from '../hooks/useCurrencyInfo'

function App() {
  const [amount, setAmount] = useState(0);
  const [convertedamount, setConvertedAmount] = useState(0);
  const [From, setFrom] = useState('usd');
  const [To, setTo] = useState("inr");

  const currencyInfo = useCurrencyInfo(From)
  const options = Object.keys(currencyInfo);

  const swap = ()=>{
  setFrom((prevFrom) => {
    setTo(prevFrom); 
    return To;
  });

  setAmount((prevAmount) => {
    setConvertedAmount(prevAmount);
    return convertedamount;
  });
}

  const convert = ()=>{
    const num = amount*currencyInfo[To];
    setConvertedAmount(Number(num.toFixed(2)));
  }

  return (
    <>
      <div className='w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat' 
      style={{backgroundImage: `url(https://images.pexels.com/photos/4497591/pexels-photo-4497591.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2)`}}>
        <div className='w-full'>
          <div className='w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30'>

            <form 
              onSubmit={(e)=>{
                e.preventDefault()
                convert();
              }}>
              <div className='w-full mb-1'>
                <InputBox 
                label = "From"
                amount={amount}
                currencyoption={options}
                OncurrencyChange={(currency)=>{setFrom(currency)}}
                OnamountChange={(amount)=>setAmount(amount)}
                selectedCurrency={From}
                />
              </div>
                  <div className='relative w-full h-0.5'>
                    <button className='absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5' onClick={swap}>swap</button>
                  </div>
              <div className='w-full mb-1'>
                  <InputBox 
                  label = "To"
                  currencyoption={options}
                  OncurrencyChange={(currency)=>{setTo(currency)}}
                  //OnamountChange={(x)=>setConvertedAmount(x)}
                  selectedCurrency={To}
                  amount={convertedamount}
                  amountdisabled
                  />
              </div>
              <button
                type='submit'
                className='w-full bg-blue-600 text-white px-4 py-3 rounded-lg'
                >Converting {From.toUpperCase()} to {To.toUpperCase()}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
