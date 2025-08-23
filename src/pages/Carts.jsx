import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import API from '../utils/config'

const Carts = () => {
	const [cartItems, setCartItems] = useState([])
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState(null)
	const [couponCode, setCouponCode] = useState('')
	const [isDarkMode, setIsDarkMode] = useState(false)

	// Загрузка товаров из корзины
	const fetchCart = async () => {
		try {
			setLoading(true)
			const res = await API.get('/Cart/get-products-from-cart')
			const data = res.data.data[0]

			setCartItems(data.productsInCart || [])
		} catch (err) {
			console.error('Error fetching cart:', err)
			setError('Failed to load cart items.')
		} finally {
			setLoading(false)
		}
	}

	useEffect(() => {
		fetchCart()
	}, [])

	// Обновление количества
	const updateQuantity = (id, newQty) => {
		if (newQty < 1) return
		setCartItems(prev =>
			prev.map(item => (item.id === id ? { ...item, quantity: newQty } : item))
		)
	}
	async function plusQuantity(id) {
		try {
			await API.put(`/Cart/increase-product-in-cart?id=${id}`)
			fetchCart()
		} catch (error) {
			console.error(error)
		}
	}
	async function minusQuantity(id) {
		try {
			await API.put(`/Cart/reduce-product-in-cart?id=${id}`)
			fetchCart()
		} catch (error) {
			console.error(error)
		}
	}
	// Удаление товара
	const removeItem = async id => {
		try {
			await API.delete(`/Cart/delete-product-from-cart?id=${id}`)
			fetchCart()
		} catch (error) {
			console.error(error)
		}
	}

	// Применение купона
	const applyCoupon = () => {
		alert(`Coupon ${couponCode} applied!`)
	}

	// Подсчёт
	const subtotal = cartItems.reduce(
		(sum, item) => sum + item.product.price * item.quantity,
		0
	)
	const totalWithDiscount = subtotal // Можно добавить логику скидки
	const shipping = 0

	return (
		<div
			className={`min-h-screen transition-colors duration-300 dark:bg-slate-900 dark:text-white ${
				isDarkMode ? 'dark bg-black text-white' : 'bg-gray-50 text-gray-900'
			}`}
		>
			{/* Breadcrumb */}
			<nav className='text-sm text-gray-600 dark:text-gray-400 mb-8'>
				<span className='hover:text-gray-800 dark:hover:text-gray-200 cursor-pointer'>
					Home
				</span>
				<span className='mx-2'>/</span>
				<span className='font-medium'>Cart</span>
			</nav>

			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				{/* Table */}
				<div className='overflow-x-auto rounded-lg shadow-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900'>
					<table className='w-full table-auto dark:bg-slate-900 dark:text-white'>
						<thead className='bg-gray-50 dark:bg-slate-900 dark:text-white'>
							<tr>
								<th className='px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider'>
									Product
								</th>
								<th className='px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider'>
									Price
								</th>
								<th className='px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider'>
									Quantity
								</th>
								<th className='px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider'>
									Subtotal
								</th>
							</tr>
						</thead>
						<tbody className='divide-y divide-gray-200 dark:divide-gray-700'>
							{false ? (
								<tr>
									<td
										colSpan={4}
										className='px-6 py-4 text-center text-gray-500 dark:text-gray-400'
									>
										Loading...
									</td>
								</tr>
							) : error ? (
								<tr>
									<td
										colSpan={4}
										className='px-6 py-4 text-center text-red-600 dark:text-red-400'
									>
										{error}
									</td>
								</tr>
							) : cartItems.length === 0 ? (
								<tr>
									<td
										colSpan={4}
										className='px-6 py-4 text-center text-gray-500 dark:text-gray-400'
									>
										Your cart is empty.
									</td>
								</tr>
							) : (
								cartItems.map(item => (
									<tr
										key={item.product.id}
										className='hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors'
									>
										<td className='px-6 py-4 whitespace-nowrap'>
											<div className='flex items-center'>
												<img
													src={
														'http://37.27.29.18:8002/images/' +
														item.product.image
													}
													alt={item.product.name}
													className='h-12 w-12 rounded object-cover'
												/>
												<div className='ml-4'>
													<p className='text-sm font-medium'>
														{item.product.productName}
													</p>
												</div>
											</div>
										</td>
										<td className='px-6 py-4 whitespace-nowrap text-sm font-medium text-black  dark:text-white'>
											${item.product.price}
										</td>
										<td className='px-6 py-4 whitespace-nowrap'>
											<div className='flex items-center space-x-2'>
												<button
													onClick={() => minusQuantity(item.id)}
													className='w-8 h-8 flex items-center justify-center rounded border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
												>
													-
												</button>
												<span className='w-8 text-center'>{item.quantity}</span>
												<button
													onClick={() => plusQuantity(item.id)}
													className='w-8 h-8 flex items-center justify-center rounded border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
												>
													+
												</button>
											</div>
										</td>
										<td className='px-6 py-4 whitespace-nowrap text-sm font-medium'>
											${(item.product.price * item.quantity).toFixed(2)}
										</td>
										<td className='px-6 py-4 whitespace-nowrap'>
											<button
												onClick={() => removeItem(item.id)}
												className='text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300'
											>
												<svg
													xmlns='http://www.w3.org/2000/svg'
													className='h-5 w-5'
													fill='none'
													viewBox='0 0 24 24'
													stroke='currentColor'
												>
													<path
														strokeLinecap='round'
														strokeLinejoin='round'
														strokeWidth={2}
														d='M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16'
													/>
												</svg>
											</button>
										</td>
									</tr>
								))
							)}
						</tbody>
					</table>
				</div>

				{/* Buttons */}
				<div className='mt-6 flex flex-wrap gap-4'>
					<Link to={'/'}>
						<button className='px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors'>
							Return To Shop
						</button>
					</Link>
					<button
						onClick={fetchCart}
						className='px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors'
					>
						Update Cart
					</button>
					<button
						className='px-4 py-2 border border-red-500 text-red-600 dark:text-red-400 rounded-md hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors'
						onClick={async () => {
							await API.delete('/Cart/clear-cart'), fetchCart()
						}}
					>
						Remove all
					</button>
				</div>

				{/* Coupon and Total */}
				<div className='mt-8 flex flex-col md:flex-row gap-8'>
					{/* Coupon */}
					<div className='flex-1'>
						<div className='flex gap-2'>
							<input
								type='text'
								placeholder='Coupon Code'
								value={couponCode}
								onChange={e => setCouponCode(e.target.value)}
								className='flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800'
							/>
							<button
								onClick={applyCoupon}
								className='px-4 py-2 border border-red-500 text-red-600 dark:text-red-400 rounded-md hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors'
							>
								Apply
							</button>
						</div>
					</div>

					{/* Cart Total */}
					<div className='bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 flex-1'>
						<h3 className='text-lg font-bold mb-4'>Cart Total</h3>
						<div className='space-y-2'>
							<div className='flex justify-between text-sm'>
								<span>Subtotal:</span>
								<span>${subtotal.toFixed(2)}</span>
							</div>
							<div className='flex justify-between text-sm'>
								<span>Shipping:</span>
								<span>Free</span>
							</div>
							<div className='border-t border-gray-200 dark:border-gray-700 pt-2 mt-2'>
								<div className='flex justify-between text-lg font-bold'>
									<span>Total:</span>
									<span>${totalWithDiscount.toFixed(2)}</span>
								</div>
							</div>
						</div>
						<Link to='/checkout'>
							<button className='w-full mt-4 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors'>
								Proceed to checkout
							</button>
						</Link>
					</div>
				</div>
			</div>

			{/* Dark Mode Toggle */}
			<div className='fixed bottom-4 right-4'>
				<button
					onClick={() => setIsDarkMode(!isDarkMode)}
					className='p-3 bg-gray-200 dark:bg-gray-700 rounded-full shadow-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors'
				>
					{isDarkMode ? (
						<svg
							xmlns='http://www.w3.org/2000/svg'
							className='h-6 w-6 text-yellow-400'
							fill='none'
							viewBox='0 0 24 24'
							stroke='currentColor'
						>
							<path
								strokeLinecap='round'
								strokeLinejoin='round'
								strokeWidth={2}
								d='M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z'
							/>
						</svg>
					) : (
						<svg
							xmlns='http://www.w3.org/2000/svg'
							className='h-6 w-6 text-gray-700'
							fill='none'
							viewBox='0 0 24 24'
							stroke='currentColor'
						>
							<path
								strokeLinecap='round'
								strokeLinejoin='round'
								strokeWidth={2}
								d='M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z'
							/>
						</svg>
					)}
				</button>
			</div>
		</div>
	)
}

export default Carts
