
import React, { useId } from "react";

function Input({
    label,
    amount,
    onAmountChange,
    onCurrencyChange,
    currencyOptions = [],
    selectCurrency = "usd",
    amountDisable = false,
    currencyDisable = false,
    classname = "",
}) {
    const amountInputId = useId();

    return (
        <>
            <div className={`group bg-white p-5 rounded-2xl flex flex-col gap-3 border border-gray-200 shadow-md hover:shadow-xl hover:border-indigo-300 hover:-translate-y-1 transition-all duration-300 ${classname}`}>

                <label
                    htmlFor={amountInputId}
                    className="text-indigo-700 font-extrabold text-sm uppercase tracking-[0.2em] group-hover:text-purple-700 transition-colors duration-300"
                >
                    {label}
                </label>

                <input
                    id={amountInputId}
                    type="number"
                    placeholder="Enter amount"
                    disabled={amountDisable}
                    value={amount}
                    onChange={(e) => onAmountChange && onAmountChange(Number(e.target.value))}
                    className="w-full bg-transparent text-gray-900 text-3xl font-extrabold tracking-tight outline-none placeholder:text-gray-300 focus:text-indigo-700 transition-colors duration-300"
                />
            </div>

            <div className="flex flex-col gap-2 mt-4">
                <p className="text-gray-600 text-xs font-extrabold uppercase tracking-[0.18em]">
                    Currency Type
                </p>

                <select
                    value={selectCurrency}
                    onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
                    disabled={currencyDisable}
                    className="w-full bg-white border-2 border-gray-200 rounded-xl px-4 py-3 text-gray-900 font-bold text-base uppercase tracking-wider shadow-sm hover:shadow-lg hover:border-indigo-400 focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all duration-300 cursor-pointer disabled:opacity-70"
                >
                    {currencyOptions.map((curr) => (
                        <option key={curr} value={curr}>
                            {curr}
                        </option>
                    ))}
                </select>
            </div>
        </>
    );
}

export default Input;
