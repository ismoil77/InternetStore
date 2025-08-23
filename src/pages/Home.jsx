import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import BannerSwiper from '../components/BannerSwiper/BannerSwiper'
import ProductCard from '../components/CartItem'
import CategoryCart from '../components/CategoryCart'
import API from '../utils/config'
import { toast } from 'react-toastify'

const Home = () => {
	const salesRef = useRef(null)
	const categoriesRef = useRef(null)
	const [second, setSecond] = useState(new Date().getSeconds())

	// Обновляем секунды каждую секунду
	useEffect(() => {
		const interval = setInterval(() => {
			setSecond(prev => (prev + 1) % 60)
		}, 1000)
		return () => clearInterval(interval)
	}, [])

	// Прокрутка влево
	const scrollLeft = ref => {
		if (ref.current) {
			ref.current.scrollBy({ left: -300, behavior: 'smooth' })
		}
	}

	const scrollRight = ref => {
		if (ref.current) {
			ref.current.scrollBy({ left: 300, behavior: 'smooth' })
		}
	}
	async function getProducts() {
		// Fetch products from an API or database
		const { data } = await API.get('/Product/get-products')
						

		setProducts(data.data.products)
	}
	async function getCategories() {
		try {
			const { data } = await API.get('/Category/get-categories')
			setCategories(data.data)
		} catch (error) {
			console.error(error)
		}
		// Fetch products from an API or database
	}
	useEffect(() => {
		getProducts(), getCategories()
	}, [])
	const [products, setProducts] = useState([
		{
			id: 1,
			title: 'Product 1',
			price: 100,
			img: './public/Frame 611.svg',
			sale: 20,
		},
		{
			id: 2,
			title: 'Product 2',
			price: 200,
			img: './public/Frame 611.svg',
			sale: 30,
		},
		{
			id: 3,
			title: 'Product 3',
			price: 300,
			img: './public/Frame 611.svg',
			sale: 40,
		},
		{
			id: 4,
			title: 'Product 4',
			price: 400,
			img: './public/Frame 611.svg',
			sale: 50,
		},
		{
			id: 5,
			title: 'Product 5',
			price: 500,
			img: './public/Frame 611.svg',
			sale: 60,
		},
	])

	const [Categories, setCategories] = useState([
		{ id: 1, title: 'Phones', image: './public/Category-CellPhone.svg' },
		{ id: 1, title: 'Phones', image: './public/Category-CellPhone.svg' },
		{ id: 1, title: 'Phones', image: './public/Category-CellPhone.svg' },
		{ id: 1, title: 'Phones', image: './public/Category-CellPhone.svg' },
		{ id: 1, title: 'Phones', image: './public/Category-CellPhone.svg' },
		{ id: 1, title: 'Phones', image: './public/Category-CellPhone.svg' },
		{ id: 1, title: 'Phones', image: './public/Category-CellPhone.svg' },
		{ id: 1, title: 'Phones', image: './public/Category-CellPhone.svg' },
		{ id: 1, title: 'Phones', image: './public/Category-CellPhone.svg' },
		{ id: 1, title: 'Phones', image: './public/Category-CellPhone.svg' },
		{ id: 1, title: 'Phones', image: './public/Category-CellPhone.svg' },
		{ id: 1, title: 'Phones', image: './public/Category-CellPhone.svg' },
		{ id: 1, title: 'Phones', image: './public/Category-CellPhone.svg' },
		{ id: 2, title: 'Laptops', image: './public/Category-Laptop.svg' },
		{ id: 3, title: 'Tablets', image: './public/Category-Tablet.svg' },
		{ id: 4, title: 'Accessories', image: './public/Category-Accessories.svg' },
	])

	return (
		<div className='bg-white dark:bg-gray-900'>
			{/* Hero Section */}
			<section className='flex flex-col md:flex-row mt-[-50px]'>
				<aside className='w-full md:w-1/5 text-lg p-4 md:pr-5 md:pt-12 border-gray-300 dark:border-gray-700 border-r flex flex-col gap-5 font-semibold'>
					<p className='flex justify-between'>
						Woman's Fashion <span>&gt;</span>
					</p>
					<p className='flex justify-between'>
						Men's Fashion <span>&gt;</span>
					</p>
					<p>Electronics</p>
					<p>Home & Lifestyle</p>
					<p>Medicine</p>
					<p>Sports & Outdoor</p>
					<p>Baby's & Toys</p>
					<p>Groceries & Pets</p>
					<p>Health & Beauty</p>
				</aside>
				<main className='w-full md:w-4/5 mx-auto pt-12 px-4'>
					<BannerSwiper />
				</main>
			</section>

			{/* Flash Sales Section */}
			<section className='mt-12'>
				<div className='max-w-7xl mx-auto bg-white dark:bg-gray-900 dark:text-white rounded-xl overflow-hidden'>
					<div className='flex items-center gap-2 ml-6 mt-6'>
						<div className='w-5 h-12 rounded bg-red-600'></div>
						<h1 className='font-bold text-xl'>Today's</h1>
					</div>

					<div className='flex flex-col md:flex-row items-center justify-between py-2 px-6 border-b border-gray-200 dark:border-gray-700'>
						<h2 className='text-2xl md:text-3xl font-bold text-gray-900 dark:text-white'>
							Flash Sales
						</h2>

						{/* Timer */}
						{/* <div className='flex items-center space-x-2 md:space-x-4 my-4 md:my-0'>
							<div className='flex flex-col items-center'>
								<div className='w-12 h-12 md:w-14 md:h-14 bg-gray-900 text-white flex items-center justify-center text-lg md:text-xl font-bold rounded-full'>
									{String(new Date().getDate()).padStart(2, '0')}
								</div>
								<span className='text-xs text-gray-500 mt-1'>Days</span>
							</div>
							<div className='text-gray-400 text-lg'>:</div>
							<div className='flex flex-col items-center'>
								<div className='w-12 h-12 md:w-14 md:h-14 bg-gray-900 text-white flex items-center justify-center text-lg md:text-xl font-bold rounded-full'>
									{String(new Date().getHours()).padStart(2, '0')}
								</div>
								<span className='text-xs text-gray-500 mt-1'>Hours</span>
							</div>
							<div className='text-gray-400 text-lg'>:</div>
							<div className='flex flex-col items-center'>
								<div className='w-12 h-12 md:w-14 md:h-14 bg-gray-900 text-white flex items-center justify-center text-lg md:text-xl font-bold rounded-full'>
									{String(new Date().getMinutes()).padStart(2, '0')}
								</div>
								<span className='text-xs text-gray-500 mt-1'>Minutes</span>
							</div>
							<div className='text-gray-400 text-lg'>:</div>
							<div className='flex flex-col items-center'>
								<div className='w-12 h-12 md:w-14 md:h-14 bg-gray-900 text-white flex items-center justify-center text-lg md:text-xl font-bold rounded-full'>
									{String(second).padStart(2, '0')}
								</div>
								<span className='text-xs text-gray-500 mt-1'>Seconds</span>
							</div>
						</div> */}

						{/* Navigation buttons */}
						<div className='flex gap-2'>
							<button
								className='bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 transition flex items-center justify-center rounded-full text-gray-700 dark:text-white font-semibold w-10 h-10'
								onClick={() => scrollLeft(salesRef)}
							>
								←
							</button>
							<button
								className='bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 transition flex items-center justify-center rounded-full text-gray-700 dark:text-white font-semibold w-10 h-10'
								onClick={() => scrollRight(salesRef)}
							>
								→
							</button>
						</div>
					</div>
				</div>

				{/* Products carousel */}
				<div className='py-8 px-4'>
					<div
						ref={salesRef}
						className='flex gap-2 md:gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory hide-scrollbar'
					>
						{products?.map(product => (
							<div
								key={product.id}
								className='flex-shrink-0 w-64 md:w-72 snap-start'
							>
								<ProductCard
									id={product.id}
									sale={product.discountPrice}
									title={product.productName}
									price={product.price}
									img={product.image}
								/>
							</div>
						))}
					</div>
				</div>
				<div className='py-8 flex justify-center'>
					<Link to='/products'>
						<button className='bg-red-600 hover:bg-red-700 active:bg-red-800 text-white rounded py-3 px-6 md:py-4 md:px-8 text-sm md:text-base'>
							View All Products
						</button>
					</Link>
				</div>
			</section>

			{/* Categories Section */}
			<section className='mt-12'>
				<div className='max-w-7xl mx-auto bg-white dark:bg-gray-900 dark:text-white rounded-xl overflow-hidden'>
					<div className='flex items-center gap-2 ml-6 mt-6'>
						<div className='w-5 h-12 rounded bg-red-600'></div>
						<h1 className='font-bold text-xl'>Categories</h1>
					</div>

					<div className='flex flex-col md:flex-row items-center justify-between py-2 px-6 border-b border-gray-200 dark:border-gray-700'>
						<h2 className='text-2xl md:text-3xl font-bold text-gray-900 dark:text-white'>
							Browse By Category
						</h2>

						{/* Navigation buttons */}
						<div className='flex gap-2 my-4 md:my-0'>
							<button
								className='bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 transition flex items-center justify-center rounded-full text-gray-700 dark:text-white font-semibold w-10 h-10'
								onClick={() => scrollLeft(categoriesRef)}
							>
								←
							</button>
							<button
								className='bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 transition flex items-center justify-center rounded-full text-gray-700 dark:text-white font-semibold w-10 h-10'
								onClick={() => scrollRight(categoriesRef)}
							>
								→
							</button>
						</div>
					</div>
				</div>

				{/* Categories carousel */}
				<div className='py-8 px-4'>
					<div
						ref={categoriesRef}
						className='flex gap-2  md:gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory hide-scrollbar'
					>
						{Categories.map((category, index) => (
							<CategoryCart
								key={`${category.id}-${index}`}
								title={category.categoryName}
								image={category.categoryImage}
							/>
						))}
					</div>
				</div>
			</section>

			{/* This Month Section */}
			<section className='mt-12'>
				<div className='max-w-7xl mx-auto bg-white dark:bg-gray-900 dark:text-white rounded-xl overflow-hidden'>
					<div className='flex items-center gap-2 ml-6 mt-6'>
						<div className='w-5 h-12 rounded bg-red-600'></div>
						<h1 className='font-bold text-xl'>This Month</h1>
					</div>

					<div className='flex flex-col md:flex-row items-center justify-between py-2 px-6 border-b border-gray-200 dark:border-gray-700'>
						<h2 className='text-2xl md:text-3xl font-bold text-gray-900 dark:text-white'>
							Best Selling Products
						</h2>

						<Link to='/products'>
							<button className='bg-red-600 hover:bg-red-700 active:bg-red-800 text-white rounded py-3 px-6 md:py-4 md:px-8 text-sm md:text-base'>
								View All Products
							</button>
						</Link>
					</div>
				</div>

				{/* Products grid */}
				<div className='py-8 px-4'>
					<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
						{products.slice(2, 6).map(product => (
							<div key={product.id}>
								<ProductCard
									id={product.id}
									sale={product.discountPrice}
									title={product.productName}
									price={product.price}
									img={product.image}
								/>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* Second Banner */}
			<section className='w-full px-4 mt-12'>
				<BannerSwiper />
			</section>

			{/* Our Products Section */}
			<section className='mt-12'>
				<div className='max-w-7xl mx-auto bg-white dark:bg-gray-900 dark:text-white rounded-xl overflow-hidden'>
					<div className='flex items-center gap-2 ml-6 mt-6'>
						<div className='w-5 h-12 rounded bg-red-600'></div>
						<h1 className='font-bold text-xl'>Our Products</h1>
					</div>

					<div className='flex items-center justify-between py-2 px-6 border-b border-gray-200 dark:border-gray-700'>
						<h2 className='text-2xl md:text-3xl font-bold text-gray-900 dark:text-white'>
							Explore Our Products
						</h2>
					</div>
				</div>

				{/* Products grid */}
				<div className='py-8 px-4'>
					<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
						{products.slice(0, 8).map(product => (
							<div key={product.id}>
								<ProductCard
									sale={product.discountPrice}
									title={product.productName}
									price={product.price}
									img={product.image}
								/>
							</div>
						))}
					</div>
				</div>

				<div className='py-8 flex justify-center'>
					<Link to='/products'>
						<button className='bg-red-600 hover:bg-red-700 active:bg-red-800 text-white rounded py-3 px-6 md:py-4 md:px-8 text-sm md:text-base'>
							View All Products
						</button>
					</Link>
				</div>
			</section>

			{/* Featured Section */}
			<section className='mt-12 w-full px-4'>
				<div className='max-w-7xl mx-auto bg-white dark:bg-gray-900 dark:text-white rounded-xl overflow-hidden'>
					<div className='flex items-center gap-2 ml-6 mt-6'>
						<div className='w-5 h-12 rounded bg-red-600'></div>
						<h1 className='font-bold text-xl'>Featured</h1>
					</div>

					<div className='flex items-center justify-between py-2 px-6 border-b border-gray-200 dark:border-gray-700'>
						<h2 className='text-2xl md:text-3xl font-bold text-gray-900 dark:text-white'>
							New Arrival
						</h2>
					</div>
				</div>

				<div className='flex flex-col lg:flex-row mt-12 gap-4'>
					<div
						className='bg-black text-white w-full lg:w-1/2 h-96 lg:h-[600px] hover:scale-[1.02] transition-transform duration-500 ease-in-out rounded-lg overflow-hidden relative'
						style={{
							backgroundImage:
								"url('./public/ps5-slim-goedkope-playstation_large 1.png')",
							backgroundSize: 'cover',
							backgroundPosition: 'center',
						}}
					>
						<div className='absolute bottom-0 left-0 p-6 text-lg font-semibold'>
							<h1 className='text-2xl font-bold'>PlayStation 5</h1>
							<p className='text-gray-300 my-2'>
								Black and White version of the PS5 coming out on sale.
							</p>
							<button className='text-white underline'>Shop Now</button>
						</div>
					</div>

					<div className='w-full lg:w-1/2 flex flex-col gap-4'>
						<div
							className='bg-black text-white w-full h-48 lg:h-[292px] hover:scale-[1.02] transition-transform duration-500 ease-in-out rounded-lg overflow-hidden relative'
							style={{
								backgroundImage:
									"url('./public/attractive-woman-wearing-hat-posing-black-background 1.png')",
								backgroundSize: 'cover',
								backgroundPosition: 'center',
							}}
						>
							<div className='absolute bottom-0 left-0 p-6 text-lg font-semibold'>
								<h1 className='text-2xl font-bold'>Women's Collections</h1>
								<p className='text-gray-300 my-2'>
									Black and White version of the PS5 coming out on sale.
								</p>
								<button className='text-white underline'>Shop Now</button>
							</div>
						</div>

						<div className='flex flex-col sm:flex-row gap-4'>
							<div
								className='bg-black text-white w-full sm:w-1/2 h-48 lg:h-[292px] hover:scale-[1.02] transition-transform duration-500 ease-in-out rounded-lg overflow-hidden relative'
								style={{
									backgroundImage: "url('./public/Frame 707.svg')",
									backgroundSize: 'cover',
									backgroundPosition: 'center',
								}}
							>
								<div className='absolute bottom-0 left-0 p-6 text-lg font-semibold'>
									<h1 className='text-2xl font-bold'>Speakers</h1>
									<p className='text-gray-300 my-2'>
										Black and White version of the PS5 coming out on sale.
									</p>
									<button className='text-white underline'>Shop Now</button>
								</div>
							</div>

							<div
								className='bg-black text-white w-full sm:w-1/2 h-48 lg:h-[292px] hover:scale-[1.02] transition-transform duration-500 ease-in-out rounded-lg overflow-hidden relative'
								style={{
									backgroundImage: "url('./public/Frame 706.svg')",
									backgroundSize: 'cover',
									backgroundPosition: 'center',
								}}
							>
								<div className='absolute bottom-0 left-0 p-6 text-lg font-semibold'>
									<h1 className='text-2xl font-bold'>Perfume</h1>
									<p className='text-gray-300 my-2'>
										Black and White version of the PS5 coming out on sale.
									</p>
									<button className='text-white underline'>Shop Now</button>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Hide scrollbar */}
			<style jsx>{`
				.hide-scrollbar {
					-ms-overflow-style: none;
					scrollbar-width: none;
				}
				.hide-scrollbar::-webkit-scrollbar {
					display: none;
				}
			`}</style>
		</div>
	)
}

export default Home
