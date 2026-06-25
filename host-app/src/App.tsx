import React,{Suspense} from 'react'
import './App.css'

const RemoteButton = React.lazy(() => import('remote_app/Button'))

function App() {
  

  return (
<div>
      <h1>Host App</h1>

      <Suspense fallback={<p>Loading...</p>}>
        <RemoteButton />
      </Suspense>
    </div>
  )
}

export default App
