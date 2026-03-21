const fs = require('fs');
let code = fs.readFileSync('apps/web/src/components/forms/student-profile-scan-form.tsx', 'utf-8');

code = code.replace(/aiAnalysisRecommendedActions:\s*editedAnalysis\.recommendedActions\.map\(\s*\(a: any\) => \(typeof a === "string" \? a : JSON\.stringify\(a\)\),\s*\),/, `aiAnalysisRecommendedActions: editedAnalysis.recommendedActions.map(
              (a: any) => (typeof a === "string" ? a : JSON.stringify(a))
            ),
            profileStrength: editedAnalysis.profileStrength ?? analysis?.profileStrength ?? initialData?.profileStrength,
            academicScore: editedAnalysis.academicScore ?? analysis?.academicScore ?? initialData?.academicScore,
            leadershipScore: editedAnalysis.leadershipScore ?? analysis?.leadershipScore ?? initialData?.leadershipScore,
            impactScore: editedAnalysis.impactScore ?? analysis?.impactScore ?? initialData?.impactScore,
            consistencyScore: editedAnalysis.consistencyScore ?? analysis?.consistencyScore ?? initialData?.consistencyScore,
            researchScore: editedAnalysis.researchScore ?? analysis?.researchScore ?? initialData?.researchScore,
            communicationScore: editedAnalysis.communicationScore ?? analysis?.communicationScore ?? initialData?.communicationScore`);

fs.writeFileSync('apps/web/src/components/forms/student-profile-scan-form.tsx', code);
console.log('done!');
