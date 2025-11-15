import React, {useId} from 'react'

function InputBox({
    label,
    amount,
    OnamountChange,
    OncurrencyChange,
    currencyoption = [],
    selectedCurrency = 'usd',
    amountdisabled = false,
    currencydisabled = false,
    className = '',

})
{
    const id = useId();
    return (
        <div className={`bg-white p-3 rounded-lg flex text-sm ${className}`}>
            <div className='w-1/2'>
                <label htmlFor={id} className='mb-2 inline-block'>{label}</label>
                <input
                    id = {id}
                    type='number'
                    value = {amount}
                    placeholder = 'Amount'
                    disabled = {amountdisabled}
                    className='outline-none w-full bg-transparent py-1.5'
                    onChange={(e)=> OnamountChange && OnamountChange(Number(e.target.value))}/>
            </div>

            <div className='w-1/2 flex flex-wrap justify-end text-right'>
                <p className='mb-2 w-full'>Currency Type</p>
                <select className='bg-gray-400 rounded-lg cursor-pointer outline-none px-1 py-1'
                    value={selectedCurrency}
                    onChange={(e)=>OncurrencyChange && OncurrencyChange(e.target.value)}
                    disabled = {currencydisabled}
                >
                    {currencyoption.map((currency)=>(
                        <option key={currency} value={currency}>{currency}</option>
                    ))}
                </select>
            </div>
        </div>
    )
}

export default InputBox;