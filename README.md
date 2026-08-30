# Probabilistic Model of Neurodevelopmental Disorder Diagnosis

## Overview

This project uses **WebPPL** to model how diagnostic beliefs can change as new clinical evidence becomes available. The model is based on **Bayesian updating**: it begins with prior probabilities for several neurodevelopmental disorders and updates those probabilities after conditioning on observed symptoms, assessment results, or genetic tests.

The project focuses on four disorders discussed in the accompanying report:

- Down Syndrome (DS)
- Williams Syndrome (WS)
- Fetal Alcohol Syndrome (FAS)
- Attention Deficit/Hyperactivity Disorder (ADHD)

The goal is not to produce a clinically accurate diagnostic tool. Instead, the model is a simplified demonstration of how prior probabilities and new evidence can interact in probabilistic reasoning.

## Model Structure

The model is organized around a simplified diagnostic process with progressively more informative evidence.

### 1. Base Rates

Each disorder is assigned a prior probability using `flip(...)`. These values represent the model's initial beliefs before any patient-specific evidence is observed.

Example:

```javascript
var downSyndrome = flip(0.005)
var williamSyndrome = flip(0.001)
var FAS = flip(0.02)
var ADHD = flip(0.10)
```

The probability values are intentionally simplified and were chosen to make the behavior of the model easier to observe.

### 2. Preliminary Observations

The first stage represents findings that may be noticed during an initial interaction with a patient, such as:

- short stature
- general cognitive impairment
- high sociability

Some findings may be associated with multiple disorders and may also occur independently by chance.

### 3. Physical Examination

The second stage adds physical characteristics that are more strongly associated with particular disorders, including:

- slanted eyes
- flattened face
- broad brows
- widely spaced teeth
- thin upper lip

These variables are also given a background probability so that the symptom can occasionally occur even when the associated disorder is absent.

### 4. Neuropsychological Assessment

The third stage represents more specific cognitive findings, such as:

- visuo-spatial deficit
- language deficit

These findings provide additional evidence that can strengthen or weaken the probability of particular diagnoses.

### 5. Genetic Testing

The final stage includes genetic tests for Down Syndrome and Williams Syndrome.

```javascript
var DS_genetic_test = downSyndrome ? 1 : 0
var WS_genetic_test = williamSyndrome ? 1 : 0
```

In this simplified model, these tests are deterministic: a positive test corresponds directly to the presence of the associated disorder.

## Conditioning on Evidence

The `condition(...)` statement represents evidence that has been observed in a particular patient.

For example:

```javascript
condition(shortStature)
```

conditions the model on a patient having short stature.

Multiple observations can be combined:

```javascript
condition(shortStature && gen_cog_impair)
```

or:

```javascript
condition(shortStature && gen_cog_impair && slanted_eyes)
```

Adding evidence allows the model to update its posterior belief about which disorder is most likely.

## Running Inference

After the model is defined, WebPPL's `Infer` function is used to generate a posterior distribution:

```javascript
var distribution = Infer(model)
```

The resulting distribution can then be visualized using:

```javascript
viz(distribution)
```

## Experiments Represented in the Code

The code includes several exploratory versions of the model. These were used to investigate different aspects of probabilistic diagnosis.

### Genetic Test Certainty

Some versions demonstrate that conditioning on a positive Down Syndrome genetic test drives the posterior probability of Down Syndrome to certainty in the simplified model.

### Background Symptom Probability

Other versions allow symptoms to occur randomly even when the associated disorder is absent. This prevents a symptom from functioning as perfect evidence for a diagnosis.

### Equal Priors

One experiment assigns all disorders the same initial probability. This helps isolate the effect of observed symptoms from the effect of different base rates.

### Base-Rate Effects

Another experiment conditions only on general cognitive impairment. Because the disorders begin with different prior probabilities and have different probabilities of producing the symptom, their posterior probabilities shift by different amounts.

### Accumulating Diagnostic Evidence

Later models combine multiple physical and neuropsychological findings to show how several pieces of evidence can progressively increase confidence in a particular diagnosis.

## Example Workflow

A simple diagnostic sequence might look like this:

```javascript
// Stage 1
condition(shortStature)
```

Then additional evidence can be added:

```javascript
condition(shortStature && gen_cog_impair)
```

Then a physical finding can be incorporated:

```javascript
condition(shortStature && gen_cog_impair && slanted_eyes)
```

Each change to the evidence produces a new posterior distribution when the model is run again.

## Important Limitations

This project is intended as a conceptual demonstration of probabilistic reasoning, not as a medical diagnostic system.

- The disease base rates are simplified approximations.
- Symptom probabilities are intentionally contrived for demonstration purposes.
- Many real-world causes of the modeled symptoms are omitted.
- Relationships between symptoms and disorders are simplified.
- Genetic tests are treated as perfectly deterministic in the model.
- The model does not account for the full complexity of clinical diagnosis.

Future versions could use more realistic prevalence estimates, empirically supported symptom likelihoods, additional diagnoses, and more sophisticated dependency structures.

## Running the Code

1. Open a WebPPL environment.
2. Paste the desired model into the editor.
3. Add or modify the `condition(...)` statement to represent the evidence you want to test.
4. Run the program.
5. Inspect the distribution produced by `Infer` and displayed by `viz`.

## File Organization

The code contains multiple numbered model versions followed by a final model. The numbered versions represent experiments and intermediate stages of development, while the final model combines the main components into one reusable structure.

For readability, each major section of the code is documented with comments indicating whether it represents base rates, preliminary observations, physical examination findings, neuropsychological assessments, genetic tests, conditioning, or inference.

## Naming Note

The accompanying report describes the fourth disorder as **ADHD**. If the final version of the code uses the variable name `ASD`, that naming should be made consistent before the project is finalized.

## Project Context

This project was developed as a probabilistic model of diagnostic reasoning in WebPPL. Its central idea is that diagnostic beliefs are not fixed: they change as evidence accumulates. The model demonstrates how Bayesian updating provides a formal way to represent those changes in belief.
