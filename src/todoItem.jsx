import { TrashIcon, PencilIcon } from "@heroicons/react/24/solid";

export default function TodoItem({ tarea, toggleCompleted, eliminarTarea, editTarea }) {
  
  const handleEdit = () => {
    const nuevoTexto = prompt("Editar tarea:", tarea.text);
    if (nuevoTexto && nuevoTexto.trim()) {
      editTarea(tarea.id, nuevoTexto);
    }
  };

  return (
    <div className="flex items-center gap-3 justify-between border-b border-gray-300 py-3 shadow-sm rounded">
      <span className={tarea.completed ? 'line-through text-gray-500': ''}>{tarea.text}</span>
      
      <div className="flex items-center gap-2">
        <input 
          className="w-4 h-4" 
          type="checkbox" 
          checked={tarea.completed} 
          onChange={() => toggleCompleted(tarea.id)} 
        />
        <PencilIcon 
          onClick={handleEdit}
          className="w-4 h-4 text-blue-500 cursor-pointer hover:text-blue-700" 
        />
        <TrashIcon 
          onClick={() => eliminarTarea(tarea.id)} 
          className="w-5 h-5 text-red-500 cursor-pointer hover:text-red-700" 
        />
      </div>
    </div>
  );
}