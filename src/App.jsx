import { useState, useCallback } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(12)
  const [numbersAllowed, setNumbersAllowed] = useState(false)
  const [symbolsAllowed, setSymbolsAllowed] = useState(false)
  const [password, setPassword] = useState('')

  const generatePassword = useCallback(() => {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
    const numbers = '0123456789'
    const symbols = '!@#$%^&*()_+~`|}{[]:;?><,./-='

    let pool = letters
    if (numbersAllowed) pool += numbers
    if (symbolsAllowed) pool += symbols

    let out = ''
    for (let i = 0; i < Number(length); i++) {
      const idx = Math.floor(Math.random() * pool.length)
      out += pool.charAt(idx)
    }
    setPassword(out)
  }, [length, numbersAllowed, symbolsAllowed])

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Temporary visual check for Tailwind */}
      <div className="w-full text-center py-3 bg-red-500 text-white mb-6">TAILWIND TEST BANNER</div>

      <div className="max-w-md mx-auto bg-white shadow rounded-lg p-6">
        <h1 className="text-xl font-semibold mb-4">Password Generator</h1>

        <div className="mb-3">
          <label className="block text-sm mb-1">Length: {length}</label>
          <input
            type="range"
            min="4"
            max="32"
            value={length}
            onChange={(e) => setLength(e.target.value)}
            className="w-full"
          />
        </div>

        <div className="flex items-center gap-4 mb-4">
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={numbersAllowed} onChange={(e) => setNumbersAllowed(e.target.checked)} />
            Numbers
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={symbolsAllowed} onChange={(e) => setSymbolsAllowed(e.target.checked)} />
            Symbols
          </label>
        </div>

        <div className="flex gap-2 mb-4">
          <input
            readOnly
            value={password}
            placeholder="Your password"
            className="flex-1 px-3 py-2 border rounded"
          />
          <button onClick={generatePassword} className="px-4 py-2 bg-blue-600 text-white rounded">Generate</button>
        </div>

        <div className="text-sm text-gray-500">Click Generate to create a password.</div>
      </div>
    </div>
  )
}

export default App

