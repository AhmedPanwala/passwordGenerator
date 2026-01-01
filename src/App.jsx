import { useCallback, useEffect, useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [length, setLengh] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState("")
  const [copied, setCopied] = useState(false)

  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (numberAllowed) str += "1234567890"
    if (charAllowed) str += "!@#$%^&*?/><"

    for (let index = 1; index <= length; index++) {

      let Random = Math.floor(Math.random() * str.length + 1)

      pass += str.charAt(Random)
      setPassword(pass)
    }

  }, [length, numberAllowed, charAllowed, setPassword])

  const copyToClipBoard = useCallback(() => {
    passwordRef.current.select()
    window.navigator.clipboard.writeText(password)
    setCopied(true)
  }, [password])

  useEffect(() => {
    passwordGenerator()
  }, [length, numberAllowed, charAllowed, setPassword])
  return (
    <>
      <div className='w-full max-w-fit mx-auto shadow-md rounded-lg px-4 my-16 text-orange-400 bg-gray-700 font-serif text-3xl'>
        <h1 className='text-white text-center mb-4'>Password Generator</h1>
        <div className='overflow-hidden flex shadow rounded-lg mb-4'>
          <input type="text"
            value={password}
            placeholder='Password'
            readOnly
            className='outline-none w-full py-1 px-3 bg-amber-50 mb-4 rounded-lg'
            ref={passwordRef}
          />
          <button
            onClick={copyToClipBoard}
            className={`outline-none text-white px-3 py-0.5 mb-4 rounded-lg mx-3 transition-all duration-300
    ${copied ? "bg-green-600" : "bg-blue-400"}`}
          >
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <div className='text-2xl flex gap-5'>
          <input type="range"
            min={6}
            max={30}
            value={length}
            className='cursor-pointer'
            onChange={(e) => { setLengh(e.target.value) }}
          />
          <label>length: {length}</label>
          <input type="checkbox"
            defaultChecked={numberAllowed}
            id='numberInput'
            onChange={() => { setNumberAllowed((prev) => !prev) }}
          />
          <label htmlFor="numberInput">Number</label>

          <input type="checkbox"
            defaultChecked={charAllowed}
            id='charInput'
            onChange={() => { setCharAllowed((prev) => !prev) }}
          />
          <label htmlFor="charInput">Character</label>



        </div>
      </div>

    </>
  )
}

export default App
