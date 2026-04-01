import { useSelector, useDispatch } from 'react-redux'
import { increment } from './counterSlice'

function Counter() {
    // Mengambil nilai counter(state) dari Redux store
  const count = useSelector(state => state.counter.value)
    // Mengirim perintah untuk mengubah state dengan dispatch action increment 
  const dispatch = useDispatch()

  return (
    <>
      <p>{count}</p>
      {/* ketika tombol diklik, dispatch akan memanggil action increment yang akan mengubah state counter di Redux store */}
      <button onClick={() => dispatch(increment())}>Tambah</button>
    </>
  )
}

