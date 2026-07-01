export async function getStartupsData() {
  const SHEET_ID = '1pslJrtYM7HPgvudodM5O2cM3Lhic5b6-eoknaIK30t8';

  const startups_url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=Startups%20Board&range=A3:AR200`;
  const scores_url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=Scores&range=A3:M500`;

  try {
    const startups_response = await fetch(startups_url, { cache: 'no-store' });
    const startups_text = await startups_response.text();
    const startups_json = JSON.parse(startups_text.substring(47).slice(0, -2));

    const scores_response = await fetch(scores_url, { cache: 'no-store' });
    const scores_text = await scores_response.text();
    const scores_json = JSON.parse(scores_text.substring(47).slice(0, -2));

    const startups = startups_json.table.rows
      .filter(row => row.c && row.c[3]?.v)
      .map((row, index) => {
        const cells = row.c;
        return {
          id: index + 1,
          name: cells[3]?.v || '',
          community_manager: cells[1]?.v || '',
          region: cells[6]?.v || '',
          country: cells[7]?.v || '',
          university: cells[9]?.v || '',
          industry: cells[11]?.v || '',
          development_stage: cells[12]?.v || '',
          sdg: cells[14]?.v || '',
          one_liner: cells[15]?.v || '',
          pitch_deck: cells[20]?.v || '',
          pitch_video: cells[21]?.v || '',
          website: cells[22]?.v || '',
          linkedin: cells[24]?.v || '',
          key_insights: cells[26]?.v || '',
          strengths: cells[27]?.v || '',
          risks: cells[28]?.v || '',
          dd_in_charge: cells[32]?.v || '',
          eval_founders_agreement: cells[36]?.v || '',
          eval_demo_tech: cells[37]?.v || '',
          eval_usp_evidence: cells[38]?.v || '',
          eval_incorporation: cells[39]?.v || '',
          eval_bank_account: cells[40]?.v || '',
          eval_traction_proof: cells[41]?.v || '',
          dd_completed: cells[42]?.v || false,
        };
      });

    const scores = scores_json.table.rows
      .filter(row => row.c && row.c[2]?.v)
      .map(row => {
        const cells = row.c;
        return {
          startup_name: cells[2]?.v || '',
          judge_name: cells[5]?.v || '',
          judge_email: cells[4]?.v || '',
          business_viability: cells[6]?.v || '',
          team: cells[7]?.v || '',
          impact: cells[8]?.v || '',
          traction: cells[9]?.v || '',
          scalability: cells[10]?.v || '',
          total_score: cells[11]?.v || '',
          comment: cells[12]?.v || '',
        };
      });

    return startups.map(startup => {
      const startupScores = scores.filter(score => {
        const scoreName = score.startup_name.toLowerCase().trim();
        const startupName = startup.name.toLowerCase().trim();
        return scoreName.includes(startupName) || startupName.includes(scoreName);
      });

      let avgScore = 0;
      if (startupScores.length > 0) {
        const totals = startupScores.map(s => {
          const match = String(s.total_score).match(/(\d+)/);
          return match ? parseInt(match[1]) : 0;
        });
        avgScore = totals.reduce((a, b) => a + b, 0) / totals.length;
      }

      return {
        ...startup,
        scores: startupScores,
        average_score: avgScore,
        total_evaluations: startupScores.length,
      };
    });

  } catch (error) {
    console.error('Error fetching data:', error);
    return [];
  }
}

export async function getStartupById(id) {
  const startups = await getStartupsData();
  return startups.find(s => s.id === parseInt(id));
}