import { useEffect, useState } from 'react'
import API from '../utils/config' // Ваш API

export const Profile = () => {
	const [profiles, setProfiles] = useState([])
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState(null)

	// Фильтры и пагинация
	const [userName, setUserName] = useState('')
	const [MeUser, setMeUser] = useState(localStorage.getItem('userName') || '')

	const [pageNumber, setPageNumber] = useState(1)
	const [pageSize, setPageSize] = useState(10)
	const [totalRecords, setTotalRecords] = useState(0)
	const [totalPages, setTotalPages] = useState(0)

	// Загрузка данных
	const fetchProfiles = async () => {
		setLoading(true)
		setError(null)

		try {
			const response = await API.get(
				`/UserProfile/get-user-profiles`,
				{
					params: {
						UserName: '',
						PageNumber: pageNumber,
						PageSize: pageSize,
					},
				}
			)

			const data = response.data

			if (data && data.data) {
				setProfiles(data.data)
				setTotalRecords(data.totalRecord || 0)
				setTotalPages(data.totalPage || 1)
			} else {
				setProfiles([])
				setTotalRecords(0)
				setTotalPages(0)
			}
		} catch (err) {
			console.error('Error fetching profiles:', err)
			setError('Failed to load user profiles.')
		} finally {
			setLoading(false)
		}
	}

	// Загрузка при монтировании и при изменении параметров
	useEffect(() => {
		fetchProfiles()
	}, [userName, pageNumber, pageSize])

	// Обработчик формы
	const handleSubmit = e => {
		e.preventDefault()
		setPageNumber(1) // Сбрасываем страницу при новом поиске
	}

	// Пагинация
	const handleNext = () => {
		if (pageNumber < totalPages) {
			setPageNumber(pageNumber + 1)
		}
	}

	const handlePrev = () => {
		if (pageNumber > 1) {
			setPageNumber(pageNumber - 1)
		}
	}

	return (
		<div className='min-h-screen bg-gray-50 p-6'>
			<div className='max-w-5xl mx-auto'>
				<h1 className='text-3xl font-bold text-gray-800 mb-6'>User Profiles</h1>

				{/* Форма поиска */}
				<form
					onSubmit={handleSubmit}
					className='mb-6 flex flex-col sm:flex-row gap-4'
				>
					<input
						type='text'
						placeholder='Search by username...'
						value={userName}
						onChange={e => setUserName(e.target.value)}
						className='flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
					/>
					<select
						value={pageSize}
						onChange={e => {
							setPageSize(parseInt(e.target.value))
							setPageNumber(1)
						}}
						className='px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
					>
						<option value={5}>5 per page</option>
						<option value={10}>10 per page</option>
						<option value={20}>20 per page</option>
					</select>
					<button
						type='submit'
						className='bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition'
					>
						Search
					</button>
				</form>

				{/* Ошибка */}
				{error && (
					<div className='bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6'>
						{error}
					</div>
				)}

				{/* Загрузка */}
				{loading ? (
					<div className='flex justify-center items-center py-10'>
						<div className='animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500'></div>
					</div>
				) : (
					<>
						{/* Список профилей */}
						<div className='bg-white rounded-lg shadow overflow-hidden'>
							<table className='min-w-full divide-y divide-gray-200'>
								<thead className='bg-gray-50'>
									<tr>
										<th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
											Username
										</th>
										<th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
											User ID
										</th>
										<th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
											Role
										</th>
										<th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
											Avatar
										</th>
									</tr>
								</thead>
								<tbody className='bg-white divide-y divide-gray-200'>
								
									{profiles.length === 0 ? (
										<tr>
											<td
												colSpan='4'
												className='px-6 py-4 text-center text-gray-500'
											>
												No profiles found.
											</td>
										</tr>
									) : (
										profiles.map(profile => (
											<tr key={profile.userId} className='hover:bg-gray-50'>
												<td className='px-6 py-4 whitespace-nowrap text-sm text-gray-900'>
													{profile.userName}
												</td>
												<td className='px-6 py-4 whitespace-nowrap text-sm text-gray-500'>
													{profile.userId}
												</td>
												<td className='px-6 py-4 whitespace-nowrap text-sm text-gray-500'>
													{profile.userRoles
														?.map(role => role.name)
														.join(', ') || 'Unknown'}
												</td>
												<td className='px-6 py-4 whitespace-nowrap'>
													{profile.image ? (
														<img
															src={`http://37.27.29.18:8002/images/${profile.image}`} // ← замените на реальный URL
															alt='Avatar'
															className='h-10 w-10 rounded-full object-cover'
														/>
													) : (
														<div className='h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500'>
															<span className='text-sm font-medium'>
																{profile.userName.charAt(0)}
															</span>
														</div>
													)}
												</td>
											</tr>
										))
									)}
								</tbody>
							</table>
						</div>

						{/* Пагинация */}
						{totalPages > 1 && (
							<div className='flex justify-between items-center mt-6'>
								<button
									onClick={handlePrev}
									disabled={pageNumber === 1}
									className={`px-4 py-2 rounded-md ${
										pageNumber === 1
											? 'bg-gray-200 text-gray-400 cursor-not-allowed'
											: 'bg-gray-200 hover:bg-gray-300 text-gray-700'
									}`}
								>
									Previous
								</button>
								<span className='text-gray-600'>
									Page {pageNumber} of {totalPages}
								</span>
								<button
									onClick={handleNext}
									disabled={pageNumber >= totalPages}
									className={`px-4 py-2 rounded-md ${
										pageNumber >= totalPages
											? 'bg-gray-200 text-gray-400 cursor-not-allowed'
											: 'bg-gray-200 hover:bg-gray-300 text-gray-700'
									}`}
								>
									Next
								</button>
							</div>
						)}
					</>
				)}
			</div>
		</div>
	)
}

export default Profile
