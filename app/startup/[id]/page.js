import Link from 'next/link';
import { getStartupById } from '../../../lib/sheets';

export const dynamic = 'force-dynamic';

export default async function StartupDetail({ params }) {
  const { id } = await params;
  const startup = await getStartupById(id);

  if (!startup) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Startup not found</h1>
          <Link href="/" className="text-blue-600 hover:underline mt-4 block">
            ← Back to leaderboard
          </Link>
        </div>
      </div>
    );
  }

  const criteria = [
    { key: 'eval_founders_agreement', label: 'Founders Agreement', icon: '📝' },
    { key: 'eval_demo_tech', label: 'Product / Demo', icon: '💻' },
    { key: 'eval_usp_evidence', label: 'USP Evidence', icon: '🎯' },
    { key: 'eval_incorporation', label: 'Articles of Incorporation', icon: '🏢' },
    { key: 'eval_bank_account', label: 'Bank Account', icon: '🏦' },
    { key: 'eval_traction_proof', label: 'Proof of Traction', icon: '📈' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="bg-gradient-to-r from-blue-700 to-blue-900 text-white">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <Link href="/" className="text-blue-200 hover:text-white text-sm mb-3 block">
            ← Back to leaderboard
          </Link>
          <h1 className="text-3xl font-bold">{startup.name}</h1>
          <p className="text-blue-200 mt-1">{startup.one_liner}</p>
          <div className="flex gap-3 mt-3 flex-wrap">
            {startup.region && <span className="bg-blue-800 px-3 py-1 rounded-full text-sm">{startup.region}</span>}
            {startup.industry && <span className="bg-blue-800 px-3 py-1 rounded-full text-sm">{startup.industry}</span>}
            {startup.sdg && <span className="bg-blue-800 px-3 py-1 rounded-full text-sm">SDG: {startup.sdg}</span>}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">

        <div className="space-y-6">

          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-lg font-bold mb-4">📊 Pitch Score</h2>
            <div className="text-center">
              <div className="text-5xl font-bold text-blue-600">
                {startup.average_score > 0 ? startup.average_score.toFixed(1) : '—'}
              </div>
              <div className="text-gray-400 mt-1">out of 25</div>
              <div className="text-sm text-gray-500 mt-1">{startup.total_evaluations} judge evaluation(s)</div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-lg font-bold mb-4">ℹ️ Info</h2>
            <div className="space-y-3 text-sm">
              {[
                ['University', startup.university],
                ['Country', startup.country],
                ['Stage', startup.development_stage],
                ['DD In Charge', startup.dd_in_charge],
              ].map(([label, value]) => value ? (
                <div key={label} className="flex justify-between">
                  <span className="text-gray-500">{label}</span>
                  <span className="font-medium text-gray-900 text-right ml-2">{value}</span>
                </div>
              ) : null)}
            </div>
            <div className="mt-4 pt-4 border-t space-y-2">
              {startup.website && <a href={startup.website} target="_blank" rel="noopener noreferrer" className="block text-blue-600 hover:underline text-sm">🌐 Website</a>}
              {startup.linkedin && <a href={startup.linkedin} target="_blank" rel="noopener noreferrer" className="block text-blue-600 hover:underline text-sm">💼 LinkedIn</a>}
              {startup.pitch_deck && <a href={startup.pitch_deck} target="_blank" rel="noopener noreferrer" className="block text-blue-600 hover:underline text-sm">📊 Pitch Deck</a>}
              {startup.pitch_video && <a href={startup.pitch_video} target="_blank" rel="noopener noreferrer" className="block text-blue-600 hover:underline text-sm">🎥 Pitch Video</a>}
            </div>
          </div>

        </div>

        <div className="lg:col-span-2 space-y-6">

          <div className="bg-white rounded-xl shadow p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold">🔍 Due Diligence Evaluation</h2>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${startup.dd_completed ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                {startup.dd_completed ? '✓ Completed' : '⏳ In Progress'}
              </span>
            </div>
            <div className="space-y-5">
              {criteria.map((c, i) => (
                <div key={c.key} className="border-b pb-5 last:border-b-0 last:pb-0">
                  <div className="flex gap-2 mb-2">
                    <span className="text-xl">{c.icon}</span>
                    <span className="font-semibold text-gray-900">{i + 1}. {c.label}</span>
                  </div>
                  <div className="ml-8 bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm text-gray-700">
                    {startup[c.key] || <span className="text-gray-400 italic">Not yet evaluated</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {startup.scores && startup.scores.length > 0 && (
            <div className="bg-white rounded-xl shadow p-6">
              <h2 className="text-lg font-bold mb-6">🎤 Pitch Evaluations ({startup.scores.length})</h2>
              <div className="space-y-6">
                {startup.scores.map((score, i) => (
                  <div key={i} className="border-b pb-6 last:border-b-0 last:pb-0">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="font-semibold text-gray-900">{score.judge_name}</div>
                        <div className="text-xs text-gray-400">{score.judge_email}</div>
                      </div>
                      <div className="text-2xl font-bold text-blue-600">{score.total_score}</div>
                    </div>
                    <div className="grid grid-cols-5 gap-2 mb-3">
                      {[
                        ['Viability', score.business_viability],
                        ['Team', score.team],
                        ['Impact', score.impact],
                        ['Traction', score.traction],
                        ['Scalability', score.scalability],
                      ].map(([label, val]) => (
                        <div key={label} className="text-center bg-gray-50 rounded p-2">
                          <div className="text-xs text-gray-500">{label}</div>
                          <div className="font-semibold text-sm">{val}</div>
                        </div>
                      ))}
                    </div>
                    {score.comment && (
                      <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 text-sm text-gray-700">
                        <span className="font-semibold text-blue-800">Comment: </span>
                        {score.comment}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}