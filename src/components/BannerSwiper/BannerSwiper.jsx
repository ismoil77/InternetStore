import { useRef } from 'react'
// Import Swiper React components
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { Swiper, SwiperSlide } from 'swiper/react'
// Import Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

import './styles.css'

// import required modules
import AppleIcon from '@mui/icons-material/Apple'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
export default function BannerSwiper() {
	const progressCircle = useRef(null)
	const progressContent = useRef(null)
	const onAutoplayTimeLeft = (s, time, progress) => {
		progressCircle.current.style.setProperty('--progress', 1 - progress)
		progressContent.current.textContent = `${Math.ceil(time / 1000)}s`
	}
	return (
		<>
			<Swiper
				spaceBetween={30}
				centeredSlides={true}
				//   autoplay={{
				//     delay: 2500,
				//     disableOnInteraction: false,
				//   }}
				pagination={{
					clickable: true,
				}}
				modules={[Autoplay, Pagination, Navigation]}
				className='mySwiper'
			>
				<SwiperSlide>
					<div className="bg-black text-white flex items-center justify-center  p-4 h-full w-[100%]">
  <div className="w-full max-w-7xl mx-auto">
    <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12 h-full py-8">
      
      {/* Левая часть — текст и кнопка */}
      <div className="w-full lg:w-5/12 flex flex-col justify-center items-start gap-6 text-left">
        {/* Логотип и заголовок */}
        <div className="flex items-center gap-3">
          <AppleIcon fontSize="large" sx={{ fontSize: '2.5rem', color: 'white' }} />
          <h2 className="text-2xl font-semibold">iPhone 14 Series</h2>
        </div>

        {/* Основной заголовок */}
        <h1 className="font-bold text-4xl md:text-5xl leading-tight max-w-md">
          Up to 10% off Voucher
        </h1>

        {/* Кнопка */}
        <button className="flex items-center gap-2 text-lg text-white hover:underline transition">
          Shop Now <ArrowForwardIcon fontSize="small" />
        </button>
      </div>

      {/* Правая часть — изображение */}
      <div className="w-full lg:w-7/12 flex justify-center">
        <img
          src="/hero_endframe__cvklg0xk3w6e_large 2.png" // автоматически из public/
          alt="iPhone 14 Series"
          className="w-full max-w-lg h-auto object-contain drop-shadow-2xl"
        />
      </div>
    </div>
  </div>
</div>
				</SwiperSlide>
				<SwiperSlide>
					{' '}
					<div class='max-w-7xl w-full h-[475px] bg-black rounded-xl overflow-hidden shadow-2xl relative flex'>
						<div class='flex-1 p-10 flex flex-col text-left gap-6'>
							<span class='text-green-500 text-sm font-medium'>Categories</span>
							<h1 class='text-4xl md:text-5xl text-white font-bold leading-tight'>
								Enhance Your
								<br />
								Music Experience
							</h1>

							<div class='flex gap-3 mt-6'>
								<div class='flex flex-col items-center'>
									<div class='w-12 h-12 bg-white text-gray-800 rounded-full flex items-center justify-center font-bold text-lg'>
										23
									</div>
									<span class='text-xs text-gray-400 mt-1'>DAYS</span>
								</div>
								<div class='flex flex-col items-center'>
									<div class='w-12 h-12 bg-white text-gray-800 rounded-full flex items-center justify-center font-bold text-lg'>
										05
									</div>
									<span class='text-xs text-gray-400 mt-1'>HOURS</span>
								</div>
								<div class='flex flex-col items-center'>
									<div class='w-12 h-12 bg-white text-gray-800 rounded-full flex items-center justify-center font-bold text-lg'>
										59
									</div>
									<span class='text-xs text-gray-400 mt-1'>MINUTES</span>
								</div>
								<div class='flex flex-col items-center'>
									<div class='w-12 h-12 bg-white text-gray-800 rounded-full flex items-center justify-center font-bold text-lg'>
										35
									</div>
									<span class='text-xs text-gray-400 mt-1'>SECONDS</span>
								</div>
							</div>

							<button class='mt-6 px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition duration-200'>
								Buy Now!
							</button>
						</div>

						<div class='flex-1 relative '>
							<img

								src='./public/Frame 694.svg'
								alt='JBL Bluetooth Speaker'
								className='w-full h-full object-contain'
							/>
						</div>
					</div>
				</SwiperSlide>
				<SwiperSlide>Slide 3</SwiperSlide>

				<div className='autoplay-progress' slot='container-end'>
					<svg viewBox='0 0 48 48' ref={progressCircle}>
						<circle cx='24' cy='24' r='20'></circle>
					</svg>
					<span ref={progressContent}></span>
				</div>
			</Swiper>
		</>
	)
}
