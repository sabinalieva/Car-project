export const ProductCard = () => {
    return (
        <div
            className="group flex flex-col gap-3 rounded-xl bg-white dark:bg-[#1a2632] p-3 shadow-sm hover:shadow-md transition-shadow border border-transparent hover:border-gray-100 dark:border-gray-800">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
                <div className="absolute right-2 top-2 z-10">
                    <button
                        className="flex size-8 items-center justify-center rounded-full bg-white/90 text-gray-500 hover:text-red-500 transition-colors shadow-sm backdrop-blur-sm">
                        <span className="material-symbols-outlined text-[20px]">favorite</span>
                    </button>
                </div>
                <div className="h-full w-full bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
                    data-alt="White Tesla Model 3 parked on asphalt"
                    style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDBJ7zhcZa2WxSImyKGQzckxKJ9b5i1HujKgGGj4hkgMSMDZPyAFHwfPdltZ8Zbv7AAaJRaZt59Gq9hsd_aTBPSm1ZhbHQ0Q9plz5DyNJmspNWTkdvtjLjtmOErz0k6lhqBLajd3Vue3NlT5J4_M0h_NgcwRxzZTTfPqprWIdCqeavLLEf54Qf2Y6yfGLWB2dLta5Au4Jtm74CpbsaycegFIyk3HNhtJawNXsbAPKslpWuE2PHcsabu5gEOqBVQRkXgR_WqXNjFBT4')" }}>
                </div>
                <div className="absolute bottom-2 left-2">
                    <span
                        className="inline-flex items-center rounded-md bg-white/90 px-2 py-1 text-xs font-bold text-black shadow-sm backdrop-blur-sm">Certified</span>
                </div>
            </div>
            <div className="flex flex-col gap-1 px-1">
                <div className="flex justify-between items-start">
                    <h3 className="text-[#0d141b] dark:text-white text-lg font-bold leading-tight">2023 Tesla
                        Model 3</h3>
                </div>
                <p className="text-[#4c739a] text-sm font-medium">Long Range • Electric • 12k miles</p>
                <div className="mt-2 flex items-center justify-between">
                    <p className="text-primary text-xl font-bold">$38,900</p>
                    <span className="text-xs text-[#4c739a]">$645/mo</span>
                </div>
            </div>
        </div>
    )   
}