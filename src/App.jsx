import useStore from './stores/useStore'
import Login from './components/Login'
import Desktop from './components/Desktop'

function App() {
  const isConnected = useStore(state => state.isConnected)

  return (
    <>
      {isConnected ? <Desktop /> : <Login />}
    </>
  )
}

export default App