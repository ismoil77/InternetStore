import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined'
import { LogOut, ShoppingBag, User } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
const UserMenu = () => {
	const [open, setOpen] = useState(false)
	const menuRef = useRef(null)

	useEffect(() => {
		const handler = e => {
			if (menuRef.current && !menuRef.current.contains(e.target)) {
				setOpen(false)
			}
		}
		document.addEventListener('mousedown', handler)
		return () => document.removeEventListener('mousedown', handler)
	}, [])

	return (
		<div className='relative' ref={menuRef}>
			<button
				onClick={() => setOpen(!open)}
				className={`w-9 h-9 flex items-center justify-center rounded-full border transition
    ${
			open
				? 'bg-red-500 text-white hover:bg-red-600'
				: 'bg-white text-black hover:bg-gray-200'
		}
  `}
			>
				<PersonOutlineOutlinedIcon fontSize='medium' />
			</button>

			{/* меню */}
			{open && (
				<div className='absolute right-0 mt-3 w-48 bg-neutral-900 text-white rounded-lg shadow-lg overflow-hidden z-50 opacity-80'>
					<ul className='flex flex-col'>
						<li className='flex items-center gap-2 px-4 py-3 hover:bg-neutral-800 cursor-pointer'>
							<Link to='/myProfile'>
								<User size={18} /> Account
							</Link>
						</li>
						<li className='flex items-center gap-2 px-4 py-3 hover:bg-neutral-800 cursor-pointer'>
							<ShoppingBag size={18} /> My Order
						</li>
						<Link to={'/logIn'}>
							{' '}
							<li
								onClick={() => localStorage.removeItem('accessToken')}
								className='flex items-center gap-2 px-4 py-3 hover:bg-neutral-800 cursor-pointer'
							>
								<Link to="/"></Link><LogOut onClick={()=>localStorage.removeItem('accessToken')} size={18} /> Logout
							</li>
						</Link>
					</ul>
				</div>
			)}
		</div>
	)
}

export default UserMenu
