export default function Button({ children }) {
    return (
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-2xl cursor-pointer my-2">
            {children}
        </button>
    )
}