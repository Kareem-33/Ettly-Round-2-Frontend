import { Link } from 'react-router-dom'

const NotFoundPage = () => {
  return (
    <div className='text-center space-y-5'>
      <h1 className='text-2xl font-bold'>Error: 404 - Page Not Found</h1>
      <Link to={"/"} className='text-blue-600 underline'>Back to Home...</Link>
    </div>
  )
}

export default NotFoundPage