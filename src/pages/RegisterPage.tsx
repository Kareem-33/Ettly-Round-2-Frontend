import MyInput from '../components/MyInput'
import MyButton from '../components/MyButton'
import { HomeIcon, UserPlusIcon } from 'lucide-react'
import useUserStore from '../stores/user.store';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';

const RegisterPage = () => {

  const {register} = useUserStore();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if(!username || !email || !password) return toast.error("Please fill in all required fields.");
    if(password.length < 6) return toast.error("Password must be at least 6 characters long.");
    register({username, email, password});
  }

  return (
    <div className='text-center w-1/2  mx-auto'>
      <h1 className='text-3xl font-bold mb-10 flex items-start gap-5 justify-between'>
        Register Page
        <Link to="/" className='underline text-white ml-2 rounded bg-blue-600 p-2'><HomeIcon size={20} /></Link>
      </h1>
        <form noValidate className='space-y-5 mb-3' onSubmit={handleSubmit}>
        <MyInput label="Username:" type="name" name="username" required value={username} onChange={(e) => setUsername(e.target.value)} />
        <MyInput label="Email:" type="email" name="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <MyInput label="Password:" type="password" name="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        <MyButton type="submit" text="Register" icon={UserPlusIcon} className='w-full' />
      </form>
      <Link to="/login" className='underline text-blue-600'>Already have an account?</Link>
    </div>
  )
}

export default RegisterPage