import React from 'react'

export default function Table({ columns = [], data = [] }) {
  return (
    <div className="overflow-x-auto bg-white dark:bg-gray-800 p-3 rounded border dark:border-gray-700 shadow-sm">
      <table className="min-w-full text-sm divide-y divide-gray-100 dark:divide-gray-700">
        <thead className="bg-gray-50 dark:bg-gray-700">
          <tr>
            {columns.map((c) => (
              <th key={c.key} className="text-left p-3 font-medium text-gray-700 dark:text-gray-200">{c.title}</th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white dark:bg-gray-800">
          {data.map((row, idx) => (
            <tr key={idx} className="odd:bg-white even:bg-gray-50 dark:odd:bg-gray-800 dark:even:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700">
              {columns.map((c) => (
                <td key={c.key} className="p-3 align-top text-gray-800 dark:text-gray-100">{c.render ? c.render(row) : row[c.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
