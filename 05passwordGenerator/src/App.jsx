import { useState, useCallback, useEffect, useRef } from 'react'

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setnumberAllowed] = useState(false);
  const [charAllowed, setcharAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);

  //useRef hook
  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numberAllowed) {
      str += "0123456789"
    }
    if(charAllowed) {
      str += "!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~"
    }

    for(let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length)
      pass += str.charAt(char);
    }

    setPassword(pass)
    setCopied(false)
    
  }, [length, numberAllowed, charAllowed, setPassword])

  const copyPasswordToClipboard = useCallback(async () => {
    passwordRef.current?.select()
    // passwordRef.current?.setSelectionRange(0, 99);
    try {
      await window.navigator.clipboard.writeText(password)
      setCopied(true)
    } catch (error) {
      console.log("Copy failed", error)
    }
  }, [password])

  useEffect( ()=> { passwordGenerator() }, [length, numberAllowed, charAllowed, passwordGenerator])

  useEffect(() => {
    if(!copied) return 
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  },[copied])

  return (
    <>
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 bg-gray-800 text-orange-500'>
        <h1 className='text-white text-center my-3'>Password Generator</h1>
        <div className='flex shadow rounded-lg overflow-hidden mb-4 bg-white'>
          <input
            type='text' 
            value={password}
            className='outline-none w-full py-1 px-3'
            placeholder='Password'
            readOnly
            ref={passwordRef}
          />
          <button onClick={copyPasswordToClipboard} className={` text-white px-3 py-0.5 shrink-0 w-24 cursor-pointer transition duration-200 active:scale-95 ${copied ? "bg-green-600" : "bg-blue-700 hover:bg-blue-800"}`}>
          {copied ? "Copied!" : "Copy"}
          </button>
        </div>

        <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input 
              type='range' 
              min={6}
              max={100}
              value={length}
                className='cursor-pointer'
                onChange={(e) => {setLength(e.target.value)}}
            />
            <label>Length: {length}</label>
          </div>

          <div className='flex items-center gap-x-1'>
            <input 
              type='checkbox' 
              checked={numberAllowed}
              id="numberInput"
              onChange={() => {
                setnumberAllowed((prev) => !prev)
              }}
            />
            <label htmlFor='numberInput'>Numbers</label>
          </div>

          <div className='flex items-center gap-x-1'>
            <input 
              type='checkbox' 
              checked={charAllowed}
              id="charInput"
              onChange={() => {
                setcharAllowed((prev) => !prev)
              }}
            />
            <label htmlFor='charInput'>Characters</label>
          </div>

        </div>

      </div>
    </>
  )
}

export default App
