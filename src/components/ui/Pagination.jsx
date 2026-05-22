export const Pagination = () => {
    return (
        <div className="mt-12 flex justify-center">
            <div className="flex items-center gap-2">
                <button
                    className="flex size-10 items-center justify-center rounded-lg border border-[#e7edf3] bg-white dark:bg-[#1a2632] dark:border-gray-700 text-[#0d141b] dark:text-white hover:bg-[#f6f8fa] dark:hover:bg-gray-800 disabled:opacity-50">
                    <span className="material-symbols-outlined text-[20px]">chevron_left</span>
                </button>
                <button
                    className="flex size-10 items-center justify-center rounded-lg bg-primary text-white font-bold text-sm">1</button>
                <button
                    className="flex size-10 items-center justify-center rounded-lg border border-[#e7edf3] bg-white dark:bg-[#1a2632] dark:border-gray-700 text-[#0d141b] dark:text-white hover:bg-[#f6f8fa] dark:hover:bg-gray-800 font-medium text-sm">2</button>
                <button
                    className="flex size-10 items-center justify-center rounded-lg border border-[#e7edf3] bg-white dark:bg-[#1a2632] dark:border-gray-700 text-[#0d141b] dark:text-white hover:bg-[#f6f8fa] dark:hover:bg-gray-800 font-medium text-sm">3</button>
                <span className="text-[#4c739a] px-2">...</span>
                <button
                    className="flex size-10 items-center justify-center rounded-lg border border-[#e7edf3] bg-white dark:bg-[#1a2632] dark:border-gray-700 text-[#0d141b] dark:text-white hover:bg-[#f6f8fa] dark:hover:bg-gray-800 font-medium text-sm">12</button>
                <button
                    className="flex size-10 items-center justify-center rounded-lg border border-[#e7edf3] bg-white dark:bg-[#1a2632] dark:border-gray-700 text-[#0d141b] dark:text-white hover:bg-[#f6f8fa] dark:hover:bg-gray-800">
                    <span className="material-symbols-outlined text-[20px]">chevron_right</span>
                </button>
            </div>
        </div>
    )
}