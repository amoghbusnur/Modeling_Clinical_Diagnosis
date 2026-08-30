// ============================================================
// MODEL 1
// Demonstrates certainty from a positive Down Syndrome genetic test.
// ============================================================

var model1 = function(){

  // Prior/base rates for each disorder.
  var downSyndrome = flip(0.001)
  var williamSyndrome = flip(0.00005)
  var FAS = flip(0.03)
  var ADHD = flip(0.114)

  // Preliminary observations that may be associated with multiple disorders.
  var gen_cog_impair = downSyndrome || williamSyndrome || FAS || ADHD
  var shortStature = downSyndrome || williamSyndrome || FAS

  // Genetic tests are modeled as perfectly identifying DS or WS.
  var DS_genetic_test = downSyndrome ? 1 : 0
  var WS_genetic_test = williamSyndrome ? 1 : 0

  // Condition on the patient's observed evidence.
  // A positive DS genetic test guarantees Down Syndrome in this model.
  condition(gen_cog_impair == 1 && shortStature == 1 && DS_genetic_test)

  return {"DS": downSyndrome}
}

// Infer the posterior probability after observing the evidence.
var distribution = Infer(model1)
viz(distribution)





// ============================================================
// MODEL 2
// Adds background/random occurrence of symptoms.
// ============================================================

var model1 = function(){

  // Prior/base rates.
  var downSyndrome = flip(0.001)
  var williamSyndrome = flip(0.00005)
  var FAS = flip(0.03)
  var ADHD = flip(0.114)

  // Preliminary symptoms can either result from one of the disorders
  // or occur independently by random chance.
  var gen_cog_impair =
      downSyndrome || williamSyndrome || FAS || ADHD || flip(0.01)

  var shortStature =
      downSyndrome || williamSyndrome || FAS || flip(0.1)

  // Physical characteristics.
  var slanted_eyes = downSyndrome || flip(0.2)
  var broad_brows = williamSyndrome || flip(0.2)
  var thin_upper_lip = FAS || flip(0.2)

  // Genetic tests.
  var DS_genetic_test = downSyndrome ? 1 : 0
  var WS_genetic_test = williamSyndrome ? 1 : 0

  // Observe cognitive impairment, short stature, and a positive DS test.
  condition(gen_cog_impair == 1 && shortStature == 1 && DS_genetic_test)

  return {"DS": downSyndrome}
}

var distribution = Infer(model1)
viz(distribution)





// ============================================================
// MODEL 3
// Experiment with equal prior probabilities for all disorders.
// This reduces the influence of different base rates.
// ============================================================

var model1 = function(){

  // Set equal priors so each disorder begins equally probable.
  var downSyndrome = flip(0.2)
  var williamSyndrome = flip(0.2)
  var FAS = flip(0.2)
  var ADHD = flip(0.2)

  // Preliminary observations.
  var gen_cog_impair =
      downSyndrome || williamSyndrome || FAS || ADHD || flip(0.01)

  var shortStature =
      downSyndrome || williamSyndrome || FAS || flip(0.1)

  // Physical examination findings.
  var slanted_eyes = downSyndrome || flip(0.01)
  var broad_brows = williamSyndrome || flip(0.01)
  var thin_upper_lip = FAS || flip(0.01)

  // Genetic tests.
  var DS_genetic_test = downSyndrome ? 1 : 0
  var WS_genetic_test = williamSyndrome ? 1 : 0

  // Simple symptom-based definition used here for the DS hypothesis.
  var DS = gen_cog_impair && shortStature && slanted_eyes

  // Evidence observed in the patient.
  condition(slanted_eyes == 1 && shortStature == 1 && gen_cog_impair)

  return {"DS": DS}
}

var distribution = Infer(model1)
viz(distribution)





// ============================================================
// MODEL 4
// Demonstrates how a general symptom such as cognitive impairment
// updates beliefs differently because the disorders have different
// prior probabilities and different symptom likelihoods.
// ============================================================

var model1 = function(){

  // Approximate prior/base rates.
  var downSyndrome = flip(0.001)
  var williamSyndrome = flip(0.00005)
  var FAS = flip(0.02)
  var ADHD = flip(0.10)

  // Probability of general cognitive impairment differs by disorder.
  var gen_cog_impair =
      (downSyndrome && flip(0.90)) ||
      (williamSyndrome && flip(0.95)) ||
      (FAS && flip(0.8)) ||
      (ADHD && flip(0.3))

  // Other possible preliminary/physical findings.
  var shortStature =
      downSyndrome || williamSyndrome || FAS || flip(0.1)

  var slanted_eyes = downSyndrome || flip(0.01)
  var broad_brows = williamSyndrome || flip(0.01)
  var thin_upper_lip = FAS || flip(0.01)

  // Genetic tests.
  var DS_genetic_test = downSyndrome ? 1 : 0
  var WS_genetic_test = williamSyndrome ? 1 : 0

  // Observe only general cognitive impairment.
  // The posterior then reflects both the base rates and how strongly
  // each disorder predicts cognitive impairment.
  condition(gen_cog_impair)

  return {"DS": downSyndrome, "ADHD": ADHD}
}

// Could alternatively experiment with a specific inference method.
// var distribution = Infer({method: 'rejection', samples: 1}, model1)

var distribution = Infer(model1)
viz(distribution)





// ============================================================
// MODEL 5
// Focuses on accumulating evidence associated with Down Syndrome.
// Evidence comes from physical and neuropsychological assessments.
// ============================================================

var model1 = function(){

  // Prior/base rates.
  var downSyndrome = flip(0.001)
  var williamSyndrome = flip(0.00005)
  var FAS = flip(0.02)
  var ADHD = flip(0.10)

  // Exploratory variable intended to represent an intuitive DS judgment
  // from combinations of symptoms. It is not used in the final inference
  // or return value in this version of the model.
  var DS_intuit =
      (gen_cog_impair + slanted_eyes + shortStature) == 3 ||
      (gen_cog_impair + slanted_eyes + flattened_face) == 3 ||
      (gen_cog_impair + flattened_face + shortStature) == 3
      ? flip(0.001)
      : flip(0.5)

  // Preliminary observation.
  var gen_cog_impair =
      (downSyndrome && flip(0.95)) ||
      (williamSyndrome && flip(0.95)) ||
      (FAS && flip(0.7)) ||
      (ADHD && flip(0.3))

  var shortStature =
      downSyndrome || williamSyndrome || FAS || flip(0.2)

  // Physical examination findings.
  var slanted_eyes = downSyndrome || flip(0.1)
  var flattened_face = downSyndrome || flip(0.1)
  var broad_brows = williamSyndrome || flip(0.1)
  var thin_upper_lip = FAS || flip(0.1)

  // Neuropsychological assessment.
  // Visuo-spatial deficit is strongly associated with DS in this model.
  var visuo_spatial_deficit =
      (downSyndrome && flip(0.95)) || flip(0.01)

  var language_deficit =
      williamSyndrome && flip(0.95)

  // Genetic tests.
  var DS_genetic_test = downSyndrome ? 1 : 0
  var WS_genetic_test = williamSyndrome ? 1 : 0

  // Condition on several pieces of evidence associated with DS.
  condition(
      visuo_spatial_deficit &&
      slanted_eyes &&
      gen_cog_impair &&
      flattened_face
  )

  return {"downSyndrome": downSyndrome}
}

// var distribution = Infer({method: 'rejection', samples: 1}, model1)

var distribution = Infer(model1)
viz(distribution)





// ============================================================
// MODEL 6
// Focuses on evidence associated with Williams Syndrome.
// Also uses negative evidence to rule out competing diagnoses.
// ============================================================

var model1 = function(){

  // Prior/base rates.
  var downSyndrome = flip(0.001)
  var williamSyndrome = flip(0.00005)
  var FAS = flip(0.02)
  var ADHD = flip(0.10)

  // Preliminary observation.
  var gen_cog_impair =
      (downSyndrome && flip(0.95)) ||
      (williamSyndrome && flip(0.95)) ||
      (FAS && flip(0.7)) ||
      (ADHD && flip(0.3))

  var shortStature =
      downSyndrome || williamSyndrome || FAS || flip(0.2)

  // High sociability is associated here with DS and WS.
  var high_sociability =
      downSyndrome || williamSyndrome

  // Physical examination findings.
  var slanted_eyes = downSyndrome || flip(0.1)
  var flattened_face = downSyndrome || flip(0.1)
  var broad_brows = williamSyndrome || flip(0.1)
  var thin_upper_lip = FAS || flip(0.1)

  // Neuropsychological assessment.
  var visuo_spatial_deficit =
      (downSyndrome && flip(0.95)) || flip(0.01)

  var language_deficit =
      (williamSyndrome && flip(0.95)) || flip(0.01)

  // Genetic tests.
  var DS_genetic_test = downSyndrome ? 1 : 0
  var WS_genetic_test = williamSyndrome ? 1 : 0

  // Evidence supporting Williams Syndrome:
  // high sociability, language deficit, broad brows, and cognitive impairment.
  // Negative evidence rules out DS, FAS, ADHD, and a visuo-spatial deficit.
  condition(
      high_sociability &&
      language_deficit &&
      !visuo_spatial_deficit &&
      broad_brows &&
      gen_cog_impair &&
      !FAS &&
      !ADHD &&
      !downSyndrome
  )

  return {"williamSyndrome": williamSyndrome}
}

// var distribution = Infer({method: 'rejection', samples: 1}, model1)

var distribution = Infer(model1)
viz(distribution)





// ============================================================
// FINAL MODEL
//
// General Bayesian model of neurodevelopmental diagnosis.
//
// The model begins with prior/base rates and represents evidence
// becoming available across progressively more detailed assessments:
//
//   Stage 1: Preliminary observations
//   Stage 2: Physical examination
//   Stage 3: Neuropsychological assessment
//   Stage 4: Genetic testing
//
// condition(...) can be changed to represent the evidence observed
// for a particular patient. Infer then produces the posterior
// probability distribution after incorporating that evidence.
//
// NOTE: Probability values are simplified for demonstration and are
// not intended to represent clinically accurate diagnostic rates.
// ============================================================

var model = function(){

  // ----------------------------------------------------------
  // Base rates
  // Prior probability of each disorder before observing symptoms.
  // ----------------------------------------------------------

  var downSyndrome = flip(0.005)
  var williamSyndrome = flip(0.001)
  var FAS = flip(0.02)
  var ASD = flip(0.10)


  // ----------------------------------------------------------
  // Stage 1: Preliminary observations
  // Findings that may be noticed during initial interaction.
  // ----------------------------------------------------------

  // Short stature can be associated with DS, WS, or FAS,
  // but can also occur independently.
  var shortStature =
      downSyndrome || williamSyndrome || FAS || flip(0.2)

  // General cognitive impairment can arise with different
  // probabilities depending on the underlying disorder.
  var gen_cog_impair =
      (downSyndrome && flip(0.95)) ||
      (williamSyndrome && flip(0.95)) ||
      (FAS && flip(0.7)) ||
      (ASD && flip(0.3)) ||
      flip(0.01)

  // High sociability is associated with DS and WS in this model,
  // while still having some probability of occurring independently.
  var high_sociability =
      downSyndrome || williamSyndrome || flip(0.2)


  // ----------------------------------------------------------
  // Stage 2: Physical examination
  // Disorder-associated physical characteristics, each of which
  // can also occur independently with some background probability.
  // ----------------------------------------------------------

  // Down Syndrome-associated features.
  var slanted_eyes = downSyndrome || flip(0.1)
  var flattened_face = downSyndrome || flip(0.1)

  // Williams Syndrome-associated features.
  var broad_brows = williamSyndrome || flip(0.1)
  var widely_spaced_teeth = williamSyndrome || flip(0.1)

  // Fetal Alcohol Syndrome-associated feature.
  var thin_upper_lip = FAS || flip(0.1)


  // ----------------------------------------------------------
  // Stage 3: Neuropsychological assessment
  // More specific cognitive deficits provide additional evidence.
  // ----------------------------------------------------------

  // Visuo-spatial deficits are strongly associated with DS here.
  var visuo_spatial_deficit =
      (downSyndrome && flip(0.95)) || flip(0.01)

  // Language deficits are strongly associated with WS here.
  var language_deficit =
      (williamSyndrome && flip(0.95)) || flip(0.01)


  // ----------------------------------------------------------
  // Stage 4: Genetic testing
  // DS and WS genetic tests are treated as deterministic:
  // the test is positive exactly when the corresponding disorder
  // is present.
  // ----------------------------------------------------------

  var DS_genetic_test = downSyndrome ? 1 : 0
  var WS_genetic_test = williamSyndrome ? 1 : 0


  // ----------------------------------------------------------
  // Evidence / Bayesian conditioning
  //
  // Add a condition() statement here depending on which findings
  // have been observed.
  //
  // Examples:
  //
  // condition(shortStature)
  //
  // condition(shortStature && gen_cog_impair)
  //
  // condition(shortStature && gen_cog_impair && slanted_eyes)
  //
  // condition(DS_genetic_test)
  // ----------------------------------------------------------


  // Return the hypothesis whose posterior probability we want to inspect.
  return {"downSyndrome": downSyndrome}
}


// Run Bayesian inference over the model.
var distribution = Infer(model)

// Visualize the resulting posterior probability distribution.
viz(distribution)