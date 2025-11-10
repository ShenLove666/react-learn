import { useEffect, useState } from 'react'
import './App.css'

type ChildProps = { msg: string }

function Child({ msg }: ChildProps) {
  return <p>{ msg }</p>
}

function Parent() {
  return <Child msg={"来自父组件的消息"} />
}

function App() {
  const [count, setCount] = useState(0)
  const users = ['Tom', 'Jerry', 'Lucy']
  let isLogin = false

  useEffect(() => {
    console.log('组件已挂载')
    return () => {
      console.log('组件已卸载')
    }
  })

  return (
    <>
      {isLogin ? <p>已登录</p> : <p>未登录</p>}
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          当前数量 {count}
        </button>
      </div>
      {users.map((name, i) => <li key={i}>{name}</li>)}
      {/* 父子组件通信 */}
      <Parent />
    </>
  )
}

export default App
