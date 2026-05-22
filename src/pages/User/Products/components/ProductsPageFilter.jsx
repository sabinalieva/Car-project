// React
import { useState } from "react"

// Components
import { DropDown } from "@/components/ui"

export const ProductsPageFilter = () => {


    const brands = [
        "BWM",
        "AUDI",
        "CHANGAN",
        "MERCEDES",
        "PORSCHE",
        "CHEVROLET",
        "TESLA",
        "TOYOTA",
        "LEXUS"
    ]


    const [selectedBrand, setSelectedBrand] = useState("All")


    return (
        <div
            className="bg-white dark:bg-[#1a2632] rounded-xl shadow-sm border border-[#e7edf3] dark:border-gray-800 p-4 mb-8">
            <div className="mb-4">
                <label
                    className="flex w-full items-center rounded-lg bg-[#f6f8fa] dark:bg-gray-800 px-3 py-3 border border-transparent focus-within:border-primary transition-colors">
                    <span className="material-symbols-outlined text-[#4c739a] mr-3">search</span>
                    <input
                        className="w-full bg-transparent border-none p-0 text-base text-[#0d141b] dark:text-white placeholder-[#4c739a] focus:ring-0"
                        placeholder="Search by make, model, or keyword..." type="text" />
                </label>
            </div>
            <div className="flex w-full bg-dark flex-wrap gap-3 items-center">
                {/* Brands */}
                <DropDown
                    title="Brands"
                    values={brands}
                    value={selectedBrand}
                    onChange={setSelectedBrand}
                />
                <div className="ml-auto">
                    <button className="text-primary text-sm font-bold hover:underline">Reset Filters</button>
                </div>
            </div>
        </div>
    )
}