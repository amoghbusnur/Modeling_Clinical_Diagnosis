// Illustrative Bayesian model of neurodevelopmental diagnoses.
// Run with: npm run scenario -- --scenario stage3
// See README.md for all scenarios and interpretation.

// These are independent hypotheses, so multiple diagnoses can be true.
// Probabilities are deliberately simplified and are not clinical estimates.
var priors = {DS: 0.005, WS: 0.001, FAS: 0.02, ADHD: 0.10};

// Evidence is cumulative in the first five scenarios. Other scenarios
// reproduce the report's base-rate, syndrome-specific, and genetic examples.
var observations = {
  prior: [],
  stage1: ['shortStature'],
  stage1_cognitive: ['shortStature', 'cognitiveImpairment'],
  stage2: ['shortStature', 'cognitiveImpairment', 'slantedEyes'],
  stage3: ['shortStature', 'cognitiveImpairment', 'slantedEyes', 'visuospatialDeficit'],
  cognitive_only: ['cognitiveImpairment'],
  fas_evidence: ['cognitiveImpairment', 'thinUpperLip'],
  ws_evidence: ['cognitiveImpairment', 'broadBrows', 'languageDeficit'],
  ds_genetic_test: ['dsGeneticTest']
};

var scenario = argv.scenario || 'prior';
if (!observations[scenario]) {
  error('Unknown scenario: ' + scenario + '. See README.md for valid names.');
}
var observed = observations[scenario];
var hasEvidence = function(name) { return observed.indexOf(name) !== -1; };

var model = function() {
  var ds = flip(priors.DS);
  var ws = flip(priors.WS);
  var fas = flip(priors.FAS);
  var adhd = flip(priors.ADHD);

  // Stage 1: preliminary observations. Background flips allow findings
  // without any modeled diagnosis. Draw only findings selected as evidence.
  if (hasEvidence('shortStature')) {
    condition(ds || ws || fas || flip(0.2));
  }
  if (hasEvidence('cognitiveImpairment')) {
    condition((ds && flip(0.95)) || (ws && flip(0.95)) ||
              (fas && flip(0.7)) || (adhd && flip(0.3)) || flip(0.01));
  }
  if (hasEvidence('highSociability')) {
    condition(ds || ws || flip(0.2));
  }

  // Stage 2: physical examination. Each feature has a 10% background rate.
  if (hasEvidence('slantedEyes')) { condition(ds || flip(0.1)); }
  if (hasEvidence('flattenedFace')) { condition(ds || flip(0.1)); }
  if (hasEvidence('broadBrows')) { condition(ws || flip(0.1)); }
  if (hasEvidence('widelySpacedTeeth')) { condition(ws || flip(0.1)); }
  if (hasEvidence('thinUpperLip')) { condition(fas || flip(0.1)); }

  // Stage 3: more specific neuropsychological findings.
  if (hasEvidence('visuospatialDeficit')) {
    condition((ds && flip(0.95)) || flip(0.01));
  }
  if (hasEvidence('languageDeficit')) {
    condition((ws && flip(0.95)) || flip(0.01));
  }

  // Stage 4: idealized, perfectly identifying genetic tests.
  if (hasEvidence('dsGeneticTest')) { condition(ds); }
  if (hasEvidence('wsGeneticTest')) { condition(ws); }

  return {DS: ds, WS: ws, FAS: fas, ADHD: adhd};
};

// Exact enumeration is feasible for these small, selected evidence sets.
// Marginal probabilities need not sum to 100%: diagnoses can co-occur.
var posterior = Infer({method: 'enumerate'}, model);
display('Scenario: ' + scenario);
display('Observed true: ' + (observed.length ? observed.join(', ') : 'none'));
var probability = function(name) {
  var value = expectation(posterior, function(x) { return x[name] ? 1 : 0; });
  return Math.round(value * 1000000) / 1000000;
};
var probabilities = {
  DS: probability('DS'),
  WS: probability('WS'),
  FAS: probability('FAS'),
  ADHD: probability('ADHD')
};
probabilities;
