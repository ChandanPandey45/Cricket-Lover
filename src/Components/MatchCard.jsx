import React from 'react'
import { Link } from 'react-router-dom'

export default function MatchCard({ match }) {
  return (
  <Link 
  to={`/match/${match._id}`} 
  className="block p-5 bg-white rounded-xl shadow hover:shadow-lg transition duration-200 min-h-[250px]"
>
      <div className="flex justify-between">
        <div className="w-300px">
          <div className="font-semibold text-lg text-gray-800 hover:text-red-600 pt-10">
            {match.team1.name} vs {match.team2.name}
          </div>
          <div className="text-sm text-gray-500 mt-1">
            {match.series} • {match.venue}
          </div>
        </div>
        <div className="text-right">
          <div className={`font-bold text-xs px-2 py-1 rounded inline-block
            ${match.status === 'Live' ? 'bg-red-100 text-red-600' : 
              match.status === 'Upcoming' ? 'bg-blue-100 text-blue-600' : 
              'bg-gray-100 text-gray-600'}`}>
            {match.status}
          </div>

          {match.innings?.[0]?.runs && (
            <div className="mt-2 text-sm font-medium text-gray-700">
              {match.innings[0].runs}/{match.innings[0].wickets} 
              <span className="text-xs text-gray-500"> ({match.innings[0].overs} ov)</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}
