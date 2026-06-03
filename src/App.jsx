import React, { useState } from 'react'
import { NotebookPen } from 'lucide-react'
import bgImage from './assets/b.png'

const App = () => {
  const [heading, setHeading] = useState('')
  const [note, setNote] = useState('')
  const [tasks, setTasks] = useState([])

  const formhandler = (e) => {
    e.preventDefault()

    const copytask = [...tasks]
    copytask.push({ heading, note })

    setTasks(copytask)

    setHeading('')
    setNote('')
  }

  const deleteNote = (index) => {
    const copytask = [...tasks]
    copytask.splice(index, 1)
    setTasks(copytask)
  }

  return (
    <div className="bg-black w-screen h-screen flex flex-col p-5 overflow-x-hidden">

      {/* Header */}
      <h1 className="text-2xl font-bold text-white flex items-center gap-2">
        <NotebookPen />
        NoteIt
      </h1>

      <h2 className="text-lg font-semibold text-gray-300 mt-2">
        Capture your thoughts
      </h2>

      {/* Form */}
      <div className="bg-gray-800 lg:w-1/2 rounded-lg p-5 flex flex-col gap-5 mt-5">
        <form onSubmit={formhandler} className="flex flex-col gap-4">

          <input
            className="w-full p-3 rounded-lg bg-gray-700 text-white text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="text"
            placeholder="Notes Heading..."
            value={heading}
            onChange={(e) => setHeading(e.target.value)}
          />

          <textarea
            className="w-full p-3 rounded-lg bg-gray-700 text-white text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Write your notes here..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />

          <button
            type="submit"
            className="bg-blue-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-800 active:scale-95"
          >
            Add Note
          </button>

        </form>
      </div>

      {/* Notes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-2 overflow-y-auto max-h-[55vh] pr-2 scrollbar-none">

        {tasks.map((task, index) => (
          <div
            key={index}
            className="bg-no-repeat bg-[size:100%] bg-[position:center_42%] aspect-square w-full flex flex-col justify-start break-words px-[16%] pt-[34%] pb-[12%] relative"
            style={{ backgroundImage: `url(${bgImage})` }}
          >

            <h3 className="font-bold text-sm text-gray-900 mb-1 line-clamp-1 border-b border-yellow-600/20 pt-1">
              {task.heading}
            </h3>

            <p className="text-gray-800 text-xs font-semibold leading-relaxed overflow-y-auto max-h-[45%] pr-1 pt-1 scrollbar-none">
              {task.note}
            </p>

            <button
              onClick={() => deleteNote(index)}
              className="absolute bottom-[14%] left-1/2 -translate-x-1/2 w-[68%] cursor-pointer active:scale-95 bg-gray-700 hover:bg-gray-900  text-xs py-1 rounded font-bold text-white shadow-md text-center z-10"
            >
              Delete
            </button>

          </div>
        ))}

      </div>

    </div>
  )
}

export default App