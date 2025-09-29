import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function Match() {
  const { id } = useParams()
  const [match, setMatch] = useState(null)
  const [events, setEvents] = useState([])

  useEffect(() => {
    fetch(`/api/matches/${id}`)
      .then(r => r.json())
      .then(setMatch)

    const es = new EventSource(`/api/matches/${id}/stream`)
    es.onmessage = (e) => {
      try {
        const data = JSON.parse(e.data)
        setEvents(prev => [{ time: Date.now(), data }, ...prev].slice(0, 20))
        if (data.sampleUpdate) {
          setMatch(prev => ({ ...prev, latestSample: data.sampleUpdate }))
        }
      } catch (err) {
        console.error('Invalid SSE', err)
      }
    }
    es.onerror = () => es.close()
    return () => es.close()
  }, [id])

  if (!match) return <div className="p-6 text-gray-600">Loading match...</div>

  return (
    <div className="p-6 space-y-6">
      
      {/* Match header */}
      <div className="bg-white p-6 rounded-xl shadow flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            {match.team1.name} vs {match.team2.name}
          </h2>
          <div className="text-sm text-gray-500 mt-1">
            {match.series} • {match.venue}
          </div>
        </div>
        <span className={`px-3 py-1 rounded text-sm font-semibold
          ${match.status === 'LIVE' ? 'bg-red-100 text-red-600' : 
            match.status === 'UPCOMING' ? 'bg-blue-100 text-blue-600' : 
            'bg-gray-100 text-gray-600'}`}>
          {match.status}
        </span>
      </div>

      {/* Scorecard */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="font-semibold text-lg mb-4">Scorecard</h3>
        {match.innings?.length ? (
          <div className="space-y-6">
            {match.innings.map((inn, i) => (
              <div key={i} className="border-b border-gray-200 pb-4">
                <div className="font-medium text-gray-800 mb-2">
                  {inn.team} – {inn.runs}/{inn.wickets} ({inn.overs} ov)
                </div>

                {/* Batsmen */}
                {inn.batsmen?.length > 0 && (
                  <div className="mb-3">
                    <div className="font-semibold text-sm text-gray-600 mb-1">Batsmen</div>
                    <table className="w-full text-sm">
                      <tbody>
                        {inn.batsmen.map((bat, j) => (
                          <tr key={j} className="border-b border-gray-100">
                            <td className="py-1">{bat.name}</td>
                            <td className="py-1 text-right font-medium">{bat.runs} ({bat.balls})</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Bowlers */}
                {inn.bowlers?.length > 0 && (
                  <div>
                    <div className="font-semibold text-sm text-gray-600 mb-1">Bowlers</div>
                    <table className="w-full text-sm">
                      <tbody>
                        {inn.bowlers.map((bowl, k) => (
                          <tr key={k} className="border-b border-gray-100">
                            <td className="py-1">{bowl.name}</td>
                            <td className="py-1 text-right font-medium">
                              {bowl.overs} ov – {bowl.wickets} wkts – {bowl.runs} runs
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-gray-500 text-sm">No scorecard available yet.</div>
        )}
      </div>

      {/* Live Commentary */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="font-semibold text-lg mb-4">Commentary</h3>
        {match.commentary?.length ? (
          <ul className="space-y-3">
            {match.commentary.map((com, i) => (
              <li key={i} className="border-l-4 border-blue-400 pl-3">
                <div className="text-xs text-gray-500">
                  {new Date(com.time).toLocaleTimeString()}
                </div>
                <div className="text-sm text-gray-800">{com.text}</div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="text-gray-500 text-sm">No commentary yet.</div>
        )}
      </div>

<div className="bg-white p-6 rounded-xl shadow">
  <h3 className="font-semibold text-lg mb-4">Live Updates (SSE)</h3>
  {events.length ? (
    <ul className="space-y-3">
      {events.map((ev, i) => {
        const { type, time, sampleUpdate } = ev.data
        const formattedTime = new Date(time || ev.time).toLocaleTimeString()

        return (
          <li key={i} className="border-l-4 border-green-400 pl-3">
            <div className="text-xs text-gray-500">{formattedTime}</div>
            <div className="text-sm text-gray-800">
              {type === "tick" && (
                <span>Tick event — {sampleUpdate?.lastEvent || "No details"}</span>
              )}
              {type === "hello" && (
                <span>Hello event received</span>
              )}
              {!["tick", "hello"].includes(type) && (
                <span>{JSON.stringify(ev.data)}</span>
              )}
            </div>
          </li>
        )
      })}
    </ul>
  ) : (
    <div className="text-gray-500 text-sm">Waiting for live updates...</div>
  )}
</div>

    </div>
  )
}
