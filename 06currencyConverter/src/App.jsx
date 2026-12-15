import { useEffect, useState } from 'react'
import { InputBox } from './components'
import useCurrencyInfo from './hooks/useCurrencyInfo'

function App() {

  const [amount, setAmount] = useState("");
  const [from, setFrom] = useState(() => localStorage.getItem("from") || "usd");
  const [to, setTo] = useState(() => localStorage.getItem("to") || "inr");
  // const [convertedAmount, setConvertedAmount] = useState(0);

  useEffect(() => {
    localStorage.setItem("from", from);
    localStorage.setItem("to", to);
  }, [from, to]);

  const {data: currencyInfo, loading, error} = useCurrencyInfo(from);

  const options = Object.keys(currencyInfo);

  const rate = currencyInfo[to];
  const convertedAmount = loading || error || !rate ? "" : Number((Number(amount) * rate).toFixed(4));

  const swap = () => {
    setFrom(to);
    setTo(from);
    // setConvertedAmount(amount);
    // setAmount(convertedAmount);
  }

  // const convert = () => {
  //   if(!currencyInfo[to]) return;
  //   setConvertedAmount(amount * currencyInfo[to]);
  // }

  return (
      <div
          className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
          style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1580519542036-c47de6196ba5?q=80&w=1742&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D')`,
          }}
      >
          <div className="w-full">
              <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30">
                  <form
                      onSubmit={(e) => {
                          e.preventDefault();
                          // convert()
                      }}
                  >
                      <div className="w-full mb-1">
                          <InputBox
                              label="From"
                              amount={amount}
                              currencyOptions={options}
                              onAmountChange={(amount) => setAmount(amount)}
                              onCurrencyChange={(currency) => setFrom(currency)}
                              selectCurrency={from}
                          />
                      </div>
                      <div className="relative w-full h-0.5">
                          <button
                              type="button"
                              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
                              onClick={swap}
                          >
                              swap
                          </button>
                      </div>
                      <div className="w-full mt-1 mb-4">
                          <InputBox
                              label="To"
                              amount={convertedAmount}
                              currencyOptions={options}
                              onCurrencyChange={(currency) => setTo(currency)}
                              selectCurrency={to}
                              amountDisable
                          />
                      </div>
                      <button type="submit" className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg">
                        {loading && <p>Loading rates...</p>}
                        {error && <p className="text-red-600">{error}</p>}
                        {!loading && !error && rate && (
                          <p>1 {from.toUpperCase()} = {rate} {to.toUpperCase()}</p>
                        )}
                      </button>
                  </form>
              </div>
          </div>
      </div>
  );

}

export default App
