# Probabilistic Model of Neurodevelopmental Disorder Diagnosis

## Overview

This project uses **WebPPL** to demonstrate how diagnostic beliefs can change as new clinical evidence is observed. The model follows the idea of **Bayesian updating**: it starts with prior probabilities for several neurodevelopmental disorders and updates those beliefs after conditioning on symptoms, assessment results, or genetic tests.

The project focuses on:
- Down Syndrome (DS)
- Williams Syndrome (WS)
- Fetal Alcohol Syndrome (FAS)
- Attention Deficit/Hyperactivity Disorder (ADHD)

The model is intended as a conceptual demonstration of probabilistic reasoning, not as a clinically accurate diagnostic tool.

## How the Model Works

The code represents a simplified diagnostic process with several types of evidence:

- **Base rates:** initial probabilities assigned to each disorder.
- **Preliminary observations:** findings such as short stature, general cognitive impairment, and high sociability.
- **Physical examination:** features associated with particular disorders, such as flattened face, broad brows, widely spaced teeth, or thin upper lip.
- **Neuropsychological assessment:** more specific findings such as visuo-spatial or language deficits.
- **Genetic testing:** deterministic tests for Down Syndrome and Williams Syndrome in this simplified model.

Observed evidence is added using `condition(...)`. WebPPL's `Infer` function then calculates the posterior probability distribution, and `viz` displays the result.

## What the Code Demonstrates

The numbered model versions explore different aspects of probabilistic diagnosis, including the influence of base rates, the effect of accumulating symptoms, background symptom probabilities, equal prior probabilities, and the certainty produced by genetic testing. The final model combines these ideas into one overall representation of the diagnostic process.

## Important Note

The probabilities used in this project are simplified and intentionally chosen to make the model's behavior easy to observe. They should not be interpreted as real clinical prevalence rates or diagnostic probabilities.
