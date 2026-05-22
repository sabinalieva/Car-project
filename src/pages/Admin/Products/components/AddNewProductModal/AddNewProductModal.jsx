// React
import { useState } from "react";

// External Packages
import toast from "react-hot-toast";

// RTK Query
import { useCreateNewProductMutation } from "@/redux/services/admin/productsApi";

// Swal
import Swal from "sweetalert2";


export const AddNewProductModal = ({ hideModal }) => {

    const [year, setYear] = useState(null);
    const [file, setFile] = useState(null);
    const [brand, setBrand] = useState(null);
    const [model, setModel] = useState(null);
    const [price, setPrice] = useState(null);
    const [milleage, setMilleage] = useState(null);

    console.log({ file });



    const [createNewProduct] = useCreateNewProductMutation();




    const handleSubmit = async () => {
        try {

            if (!year) {
                toast.error("Year is required");
            } else if (!brand) {
                toast.error("Brand is required");
            } else if (!model) {
                toast.error("Model is required");
            } else if (!price) {
                toast.error("Price is required");
            } else if (!milleage) {
                toast.error("Milleage is required");
            } else if (!file) {
                toast.error("File is required");
            }

            const formdata = new FormData();

            formdata.append("year", year);
            formdata.append("product", file);
            formdata.append("brand", brand);
            formdata.append("model", model);
            formdata.append("price", price);
            formdata.append("milleage", milleage);

            await createNewProduct(formdata).unwrap();
            Swal.fire({
                title: "Successfully",
                text: "New product created.",
                icon: "success"
            });
            hideModal();

        } catch (error) {
            console.log(error);
            toast.error("Something went wrong");
        }
    }






    return (
        <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity opacity-100 flex items-center justify-center p-4 z-50">
            <div
                className="z-10 relative bg-surface-light dark:bg-surface-dark w-full max-w-[800px] max-h-[90vh] flex flex-col rounded-xl shadow-2xl ring-1 ring-slate-900/5 overflow-hidden">
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-700">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Add New Listing</h2>
                    <button
                        onClick={hideModal}
                        className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
                        <span className="material-symbols-outlined text-2xl">close</span>
                    </button>
                </div>
                <div className="flex-1 overflow-y-auto p-6 md:p-8">
                    <form className="flex flex-col gap-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium text-slate-900 dark:text-white">Car Model</label>
                                <input
                                    onInput={({ target }) => setModel(target.value)}
                                    className="form-input w-full rounded-lg border-slate-200 bg-slate-50 dark:bg-slate-800 dark:border-slate-700 text-slate-900 dark:text-white h-11 px-4 text-base focus:border-primary focus:ring-primary dark:focus:border-primary placeholder:text-slate-400"
                                    placeholder="e.g. Toyota Camry" type="text" />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium text-slate-900 dark:text-white">Car Brand</label>
                                <input
                                    onInput={({ target }) => setBrand(target.value)}
                                    className="form-input w-full rounded-lg border-slate-200 bg-slate-50 dark:bg-slate-800 dark:border-slate-700 text-slate-900 dark:text-white h-11 px-4 text-base focus:border-primary focus:ring-primary dark:focus:border-primary placeholder:text-slate-400"
                                    placeholder="e.g. Toyota Camry" type="text" />
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium text-slate-900 dark:text-white">Price</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                                    <input
                                        onInput={({ target }) => setPrice(target.value)}
                                        className="form-input w-full rounded-lg border-slate-200 bg-slate-50 dark:bg-slate-800 dark:border-slate-700 text-slate-900 dark:text-white h-11 pl-8 pr-4 text-base focus:border-primary focus:ring-primary dark:focus:border-primary placeholder:text-slate-400"
                                        placeholder="0.00" type="number" />
                                </div>
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium text-slate-900 dark:text-white">Mileage</label>
                                <div className="relative">
                                    <input
                                        onInput={({ target }) => setMilleage(target.value)}
                                        className="form-input w-full rounded-lg border-slate-200 bg-slate-50 dark:bg-slate-800 dark:border-slate-700 text-slate-900 dark:text-white h-11 px-4 text-base focus:border-primary focus:ring-primary dark:focus:border-primary placeholder:text-slate-400"
                                        placeholder="e.g. 15,000" type="number" />
                                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">mi</span>
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 gap-6">
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium text-slate-900 dark:text-white">Year</label>
                                <input
                                    onInput={({ target }) => setYear(target.value)}
                                    className="form-input w-full rounded-lg border-slate-200 bg-slate-50 dark:bg-slate-800 dark:border-slate-700 text-slate-900 dark:text-white h-11 px-4 text-base focus:border-primary focus:ring-primary dark:focus:border-primary placeholder:text-slate-400"
                                    placeholder={new Date().getFullYear()} type="text" />
                            </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-slate-900 dark:text-white">Photos</label>
                            <div
                                className="group relative flex flex-col items-center justify-center w-full h-48 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer">
                                <div className="flex flex-col items-center gap-3 text-center">
                                    <div className="p-3 bg-white dark:bg-slate-700 rounded-full shadow-sm">
                                        <span className="material-symbols-outlined text-primary text-2xl">cloud_upload</span>
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <p className="text-sm font-medium text-slate-900 dark:text-white">Click to upload or drag and drop</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">SVG, PNG, JPG or GIF (max. 10MB)</p>
                                    </div>
                                </div>
                                <input onChange={({ target }) => setFile(target.files[0])} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" multiple="" type="file" />
                            </div>
                        </div>
                    </form>
                </div>
                <div
                    className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/20">
                    <button
                        onClick={hideModal}
                        className="px-5 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        className="px-5 py-2.5 rounded-lg text-sm font-bold text-white bg-primary hover:bg-blue-600 transition-colors shadow-sm shadow-blue-500/20 flex items-center gap-2">
                        <span className="material-symbols-outlined text-[18px]">save</span>
                        Save Listing
                    </button>
                </div>
            </div>
        </div>
    );
}