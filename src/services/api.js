
import axios from 'axios'

const commonAPI = axios.create({
  baseURL: 'https://mingleo-backend-1.onrender.com'
})

export default commonAPI
