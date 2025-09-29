import React from 'react'
import useSWR from 'swr'
import MatchCard from '../Components/MatchCard.jsx'

const fetcher = url => fetch(url).then(r => r.json())

export default function Home() {
  const { data, error } = useSWR('/api/matches', fetcher, { refreshInterval: 15000 })

  if (error) return <div className="text-red-500 p-6"> Failed to load matches.</div>

  return (
    <div className="p-6 ">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Live & Upcoming Matches</h2>
        <div className="text-sm text-gray-500 italic">Auto-refresh every 15s</div>
      </div>

      {data ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {data.map(m => (
            <MatchCard key={m._id} match={m} />
          ))}
        </div>
      ) : (
        <div className="text-gray-600">Loading matches...</div>
      )}
    </div>
  )
}
