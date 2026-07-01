import Link from 'next/link';
import { getStartupsData } from '../lib/sheets';

export const dynamic = 'force-dynamic';

export default async function Home() {
  let startups: any[] = [];
  try {
    startups = await getStartupsData();
  } catch (e) {
    console.error(e);
  }

  const sorted = [...startups].sort((a, b) => b.average_score - a.average_score);
  const total = startups.length;
  const ddDone = startups.filter((s: any) => s.dd_completed).length;
  const withScores = startups.filter((s: any) => s.scores.length > 0).length;

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="bg-gradient-to-r from-blue-700 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold">🏆 Hult Prize — Incubator Evaluation</h1>
          <p className="text-blue-200 mt-1">Selecting 20 teams for Ashridge Accelerator</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow p-5 border-l-4 border-blue-500">
            <div className="text-3xl font-bold text-blue-600">{total}</div>
            <div className="text-gray-500 text-sm mt-1">Total Startups</div>
          </div>
          <div className="bg-white rounded-xl shadow p-5 border-l-4 border-green-500">
            <div className="text-3xl font-bold text-green-600">{ddDone}</div>
            <div className="text-gray-500 text-sm mt-1">DD Completed</div>
          </div>
          <div className="bg-white rounded-xl shadow p-5 border-l-4 border-purple-500">
            <div className="text-3xl font-bold text-purple-600">{withScores}</div>
            <div className="text-gray-500 text-sm mt-1">Have Pitch Scores</div>
          </div>
          <div className="bg-white rounded-xl shadow p-5 border-l-4 border-orange-500">
            <div className="text-3xl font-bold text-orange-600">20</div>
            <div className="text-gray-500 text-sm mt-1">Target Selection</div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow overflow-hidden">
          <div className="px-6 py-4 border-b bg-gray-50">
            <h2 className="text-xl font-bold text-gray-800">📊 Leaderboard</h2>
            <p className="text-sm text-gray-500 mt-1">Click any startup to view full evaluation details</p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Rank</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Startup</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Region</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Industry</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Avg Score</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Judges</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">DD Status</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {sorted.map((startup: any, index: number) => (
                  <tr
                    key={startup.id}
                    className={`hover:bg-blue-50 transition-colors ${index < 20 ? 'bg-green-50' : 'bg-white'}`}
                  >
                    <td className="px-4 py-3">
                      <span className={`font-bold text-lg ${index < 20 ? 'text-green-600' : 'text-gray-400'}`}>
                        #{index + 1}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-gray-900">{startup.name}</div>
                      <div className="text-xs text-gray-400">{startup.one_liner}</div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700">{startup.region}</td>
                    <td className="px-4 py-3 text-sm text-gray-700">{startup.industry || '—'}</td>
                    <td className="px-4 py-3 text-center">
                      {startup.average_score > 0 ? (
                        <div>
                          <span className="text-xl font-bold text-blue-600">{startup.average_score.toFixed(1)}</span>
                          <span className="text-xs text-gray-400"> /25</span>
                        </div>
                      ) : (
                        <span className="text-gray-400 text-sm">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-center text-sm text-gray-700">{startup.total_evaluations}</td>
                    <td className="px-4 py-3 text-center">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${startup.dd_completed ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                        {startup.dd_completed ? '✓ Done' : '⏳ Pending'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <Link
                        href={`/startup/${startup.id}`}
                        className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-3 py-2 rounded-lg transition-colors whitespace-nowrap"
                      >
                        View →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}