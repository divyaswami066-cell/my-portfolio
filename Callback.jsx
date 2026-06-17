import { useState, useCallback } from 'react'

function Child({ onClick }) {
  console.log("Child rendered")
  return <button onClick={onClick}>Click Me</button>
}

export default function CallbackDemo() {
  const [count, setCount] = useState(0)
  const [text, setText] = useState("")

  const handleClick = useCallback(() => {
    setCount(c => c + 1)
  }, []) // empty array = function won't recreate on every render

  return (
    <div>
      <h2>useCallback Demo</h2>
      <p>Count: {count}</p>
      <Child onClick={handleClick} />
      <input 
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Type something..."
      />
    </div>
  )
}