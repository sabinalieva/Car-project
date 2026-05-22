// RTK Query
import {
    useGetProductsQuery,
    useDeleteProductMutation
} from "@/redux/services/admin/productsApi";


export const ProductsPageTable = () => {
    const { data, isLoading } = useGetProductsQuery();
    const [deleteProduct] = useDeleteProductMutation();

    return (
        <div
            className="bg-background-primary border border-border-lightgray rounded-xl shadow-sm overflow-hidden flex flex-col min-w-[800px]">
            <div
                className="grid grid-cols-12 gap-4 px-6 py-4 border-b border-border-lightgray bg-surface-secondary">
                <div className="col-span-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Vehicle</div>
                <div className="col-span-2 text-xs font-bold text-gray-500 uppercase tracking-wider">Price</div>
                <div className="col-span-2 text-xs font-bold text-gray-500 uppercase tracking-wider">Milleage</div>
                <div className="col-span-1 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Actions</div>
            </div>
            <div className="divide-y divide-border-lightgray">
                {
                    data?.products?.map(product => {
                        return (
                            <div
                                key={product._id}
                                className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-surface-secondary transition-colors group">
                                <div className="col-span-4 flex items-center gap-4">
                                    <div
                                        className="h-12 w-20 flex-shrink-0 rounded-lg bg-gray-200 bg-cover bg-center overflow-hidden border border-border-lightgray relative">
                                        <div className="absolute inset-0 bg-black/10"></div>
                                        <div className="w-full h-full bg-cover bg-center"
                                            data-alt="White Tesla Model 3 front view"
                                            style={{ backgroundImage: `url(${import.meta.env.VITE_IMAGE_URL + product.image})` }}>
                                        </div>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-sm font-bold text-text-charcoal">{product.brand} {product.model}</span>
                                    </div>
                                </div>
                                <div className="col-span-2 flex items-center">
                                    <span className="text-sm font-semibold text-text-charcoal">${product.price}</span>
                                </div>
                                <div className="col-span-2 flex items-center">
                                    <span className="text-sm font-semibold text-text-charcoal">{product.milleage}</span>
                                </div>
                                <div
                                    className="col-span-1 flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button
                                        className="p-1.5 rounded-md hover:bg-surface-secondary text-gray-500 transition-colors"
                                        title="Edit">
                                        <span className="material-symbols-outlined text-[20px]">edit</span>
                                    </button>
                                    <button onClick={() => deleteProduct(product._id)} className="p-1.5 rounded-md hover:bg-red-100 text-red-500 transition-colors"
                                        title="Delete">
                                        <span className="material-symbols-outlined text-[20px]">delete</span>
                                    </button>
                                </div>
                            </div>
                        )
                    })
                }


            </div>
            {/* <div
                className="px-6 py-4 border-t border-border-lightgray flex items-center justify-between bg-surface-secondary">
                <p className="text-xs text-gray-500">Showing <span className="font-medium text-text-charcoal">1-5</span>
                    of <span className="font-medium text-text-charcoal">50</span> vehicles</p>
                <div className="flex items-center gap-2">
                    <button
                        className="p-1 rounded hover:bg-surface-secondary text-gray-500 disabled:opacity-50 transition-colors"
                        disabled="">
                        <span className="material-symbols-outlined">chevron_left</span>
                    </button>
                    <button
                        className="px-3 py-1 text-xs font-medium rounded bg-accent-blue text-white shadow-sm">1</button>
                    <button
                        className="px-3 py-1 text-xs font-medium rounded text-gray-600 hover:bg-surface-secondary transition-colors">2</button>
                    <button
                        className="px-3 py-1 text-xs font-medium rounded text-gray-600 hover:bg-surface-secondary transition-colors">3</button>
                    <span className="text-gray-400 text-xs">...</span>
                    <button className="p-1 rounded hover:bg-surface-secondary text-gray-500 transition-colors">
                        <span className="material-symbols-outlined">chevron_right</span>
                    </button>
                </div>
            </div> */}
        </div >
    );
}