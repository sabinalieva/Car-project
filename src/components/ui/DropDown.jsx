import { useState } from "react";


export const DropDown = ({ title, value = null, values = [], width = 250, onChange }) => {
    const [show, setShow] = useState(false);
    const [query, setQuery] = useState("");

    const filteredValues = values.filter(v => v.toLocaleLowerCase().includes(query.toLocaleLowerCase().trim()));



    return (
        <div style={{ width }} className="relative flex flex-col gap-2 z-50">
            <label className="text-primary text-sm font-medium">{title}</label>
            <button
                onClick={() => setShow(!show)}
                className="flex w-full items-center justify-between rounded-lg border-2 border-primary bg-white dark:bg-slate-900 h-14 px-4 text-base text-slate-900 dark:text-white shadow-sm focus:outline-none">
                <span className="truncate font-medium">{value}</span>
                <span className="material-symbols-outlined text-primary">
                    {
                        show ? "keyboard_arrow_up" : "keyboard_arrow_down"
                    }
                </span>
            </button>
            {
                (show && values.length > 0) && <div
                    className="absolute top-full left-0 mt-2 w-full bg-white dark:bg-slate-800 rounded-lg shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                    <ul className="max-h-[320px] overflow-y-auto">
                        <li
                            className="px-3 py-2 border-b border-slate-100 dark:border-slate-700 sticky top-0 bg-white dark:bg-slate-800 z-10">
                            <div className="relative">
                                <span
                                    className="material-symbols-outlined absolute left-2 top-1/2 -translate-y-1/2 text-slate-400 text-lg">search</span>
                                <input
                                    onInput={(e) => setQuery(e.target.value)}
                                    className="w-full pl-8 pr-3 py-1.5 text-sm bg-slate-50 dark:bg-slate-900 border-none rounded focus:ring-0 text-slate-700 dark:text-slate-200 placeholder:text-slate-400"
                                    placeholder="Search make..." type="text" />
                            </div>
                        </li>
                        {
                            filteredValues.map((v) => (
                                <li className="w-full">
                                    <button

                                        onClick={() => {
                                            onChange(v);
                                            setShow(false);
                                        }}
                                        className="w-full flex items-center justify-between px-4 py-3 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors group">
                                        <span>{v}</span>
                                    </button>
                                </li>
                            ))
                        }
                    </ul>
                </div>
            }
        </div >
    )
};