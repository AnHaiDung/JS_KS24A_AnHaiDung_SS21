import React from 'react'

export default function B5() {
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="relative w-80 h-48 bg-sky-200 rounded-lg p-4">
        <p className="text-sky-900 font-semibold">Relative parent</p>
        <div className="absolute bottom-2 left-2 bg-sky-500 text-white px-3 py-1 rounded-lg font-semibold">
          Absolute child
        </div>
      </div>
    </div>
  )
}
