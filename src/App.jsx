import axios from 'axios'
import { useEffect, useState } from 'react'
import Card from './components/Card'
const App = () => {
  const [userData, setuserData] = useState([])
  const [index, setindex] = useState(1)
  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
    setuserData(response.data)
  }
  useEffect(() => {
    getData()
  }, [index])

    let printUserData = <h1 className='text-xs bg-gray-400 absolute -translate-x-1/2 -translate-y-1/2'>Loading</h1>
    if (userData.length > 0) {
      printUserData = userData.map(function(elem, index) {

        return <div key={index}>
          <Card elem={elem} index={index} />
        </div>
       
      })
    }
  
  return (
    <div className='bg-black h-screen pl-4 overflow-auto text-white'>
      <h1 className='fixed bg-red-500 text-6xl'>{index}</h1>
      
      <div className='flex flex-wrap gap-4 py-2 mt-4 items-center '>
        {printUserData}
      </div>
      <div className='flex justify-center gap-4 mt-4'>
        <button
        className='bg-amber-400 text-black hover:bg-amber-500 cursor-pointer active:scale-95 font-medium p-4 rounded'
        onClick={() => {
          if (index > 1) {
            setindex(index - 1)
          }
        }}>
          prev
        </button>
        <h3 className='mt-2 px-1 '>Page {index}</h3>
        <button onClick={() => {
          setindex(index + 1)
        }} 
        
          className='bg-amber-400 text-black hover:bg-amber-500 cursor-pointer active:scale-95 font-medium p-4 rounded'>
          next
        </button>
      </div>
    </div>

  )
}

export default App