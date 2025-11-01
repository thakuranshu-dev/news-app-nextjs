type props={
  category: string,
  setter: (category: string)=>void,
}
export default function FilterBar({category, setter}: props) {
  const categories = ["business", "entertainment", "general", "health", "science", "sports", "technology"];
  return (
    <div>
      <select value={category}
      onChange={(e)=>setter(e.target.value)}
      className="border outline-none rounded p-2 h-9 focus:ring-1"
      >
        <option value="">All</option>
        {categories.map((itm, idx)=>(
          <option key={idx} value={itm}>{itm.charAt(0).toUpperCase() + itm.slice(1)}</option>
        ))}
      </select>
    </div>
  )
}

