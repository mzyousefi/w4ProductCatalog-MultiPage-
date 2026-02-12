import { useState } from "react"

export default function SearchBox({ value, searchFun }) {

    return (
        <div className="search_box">
            <span className="">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-search"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg>
            </span>
            <input className="form-control" id="search_val" value={value} type="text" onChange={(e) => searchFun({val:e.target.value})} />
        </div>
    )
}