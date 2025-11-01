type props={
  querySetter: (query: string)=>void
}
export default function SearchBar({querySetter}: props) {
  return (
    <div>
      <input type="text" 
      placeholder="Search..."
      onChange={(e)=> querySetter(e.target.value)}
      className="border rounded p-2 h-9 outline-none focus:ring-1"/>
    </div>
  )
}