import {
    ProductsPageGrid,
    ProductsPageFilter,
    ProductsPageHeader,
} from "./components";



export const ProductsPage = () => {
    return (
        <main className="flex-1">
            <div className="container mx-auto px-4 md:px-6 lg:px-8 py-8 max-w-7xl">
                <ProductsPageHeader />
                <ProductsPageFilter />
                <ProductsPageGrid />
            </div>
        </main>
    )
};