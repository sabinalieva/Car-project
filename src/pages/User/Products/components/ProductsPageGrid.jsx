import {
    Pagination,
    ProductCard
} from "@/components/ui";

export const ProductsPageGrid = () => {
    return (
        <>
            <div className="flex justify-between items-center mb-6 px-1">
                <p className="text-[#0d141b] dark:text-white font-medium">Showing 128 results</p>
                <div className="flex items-center gap-2">
                    <span className="text-sm text-[#4c739a]">Sort by:</span>
                    <select
                        className="bg-transparent border-none text-sm font-bold text-[#0d141b] dark:text-white focus:ring-0 cursor-pointer pr-8 py-0">
                        <option>Newest Listings</option>
                        <option>Price: Low to High</option>
                        <option>Price: High to Low</option>
                        <option>Mileage: Low to High</option>
                    </select>
                </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                <ProductCard />
                <ProductCard />
                <ProductCard />
                <ProductCard />
                <ProductCard />
                <ProductCard />
                <ProductCard />
                <ProductCard />
            </div>
            <Pagination />
        </>
    )
}