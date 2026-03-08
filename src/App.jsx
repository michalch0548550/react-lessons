import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Provider } from 'react-redux'
import {store} from './states/store'
import { Message } from './components/Message'
import { Input } from './components/Input'

function App() {

  return (
    <>
     <Provider store={store}> 
         <Message/>
         <Input/>
     </Provider>
    </>
  )
}
export default App
