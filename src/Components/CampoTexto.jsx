
export default function CampoTexto({label , placeholder , obrigatorio , valor , aoAlterado}) {
    return (
    <div className="flex flex-col ">
        <label className="font-semibold">{label}</label>
        <input
        className="px-4 py-2 border border-gray-300 rounded-2xl placeholder:text-sm "
        type="text"
        placeholder= {placeholder}
        required={obrigatorio} 
        value={valor}
        onChange={(event) => aoAlterado(event.target.value)} 
        />
    </div>
    )
}