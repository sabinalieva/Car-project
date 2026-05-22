// React
import { useState } from "react"

// Components
import {
    ProductsPageTable,
    ProductsPageHeader,
    AddNewProductModal,
} from "./components"

export const ProductsPage = () => {

    const [showAddProductModal, setShowAddProductModal] = useState(false);


    return (
        <div className="flex flex-col flex-1 overflow-auto px-8 py-8 gap-8">
            <ProductsPageHeader showModal={() => setShowAddProductModal(true)} />
            <ProductsPageTable />

            {showAddProductModal && <AddNewProductModal hideModal={() => setShowAddProductModal(false)} />}
        </div>
    )
}    