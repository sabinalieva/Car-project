export const ProductsPageHeader = ({ showModal }) => {
    return (
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
                <h2 className="text-3xl font-bold text-text-charcoal tracking-tight">Vehicle Inventory</h2>
                <p className="text-gray-500">Manage your car listings and inventory status</p>
            </div>
            <button
                onClick={showModal}
                className="flex items-center justify-center gap-2 bg-accent-blue hover:bg-[#0055B3] text-white px-5 py-2.5 rounded-lg shadow-lg shadow-accent-blue/20 transition-all active:scale-95">
                <span className="material-symbols-outlined text-[20px]">add</span>A
                <span className="text-sm font-bold">Add New Car</span>
            </button>
        </div>
    )
}