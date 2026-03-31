import { Card } from "./components/ui/card"

const App = () => {
  return (
    <div className='justify-center items-center flex h-screen bg-blue-100'>
      <Card className="px-5 w-xl min-h-100">
        <h1 className="font-semibold text-2xl">Welcome</h1>
      </Card>
    </div>
  )
}

export default App