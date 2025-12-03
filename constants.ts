import { ChatSession, Citation } from './types';

export const MOCK_CITATIONS: Record<string, Citation> = {
  '1': {
    id: '1',
    source: 'Nelson Textbook of Pediatrics, 21st Ed.',
    chapter: 'Chapter 178: Fever Without a Focus',
    page: '1284',
    excerpt: 'In infants <29 days of age with fever, a full sepsis evaluation is required due to the higher risk of serious bacterial infection.'
  },
  '2': {
    id: '2',
    source: 'Nelson Textbook of Pediatrics, 21st Ed.',
    chapter: 'Chapter 60: Immunization Practices',
    page: '482',
    excerpt: 'Live attenuated vaccines should typically be avoided in severely immunocompromised patients.'
  },
  '3': {
    id: '3',
    source: 'AAP Guidelines 2023',
    chapter: 'Clinical Practice Guideline',
    page: '12',
    excerpt: 'Febrile infants 29-60 days old with normal inflammatory markers may be managed as outpatients with close follow-up.'
  }
};

export const MOCK_RESPONSES = {
  default: `I can help you with that. According to current pediatric guidelines **[1]**, the approach depends on several factors. 

### Key Considerations
*   **Age of the patient**: This is the primary determinant for risk stratification.
*   **Clinical appearance**: "Toxic" vs "Non-toxic" appearance guides immediate management.
*   **Vaccination status**: Affects the risk of encapsulated organisms.

For infants under 29 days, admission and full sepsis workup is mandatory **[1]**. In older infants (29-60 days), risk stratification using inflammatory markers (Procalcitonin, CRP, ANC) allows for selective outpatient management **[3]**.

> **Note:** Always ensure close follow-up within 24 hours for any infant managed as an outpatient.

Would you like to discuss the specific antibiotic dosages?`,
  
  fever: `**Management of Fever in an Infant (0-90 Days)**

The evaluation of a febrile infant varies significantly by age group.

### Neonates (0-28 Days)
All febrile neonates require a **full sepsis workup** including:
*   Blood culture
*   Urine culture (catheterized)
*   Lumbar puncture (CSF culture/cell count)
*   Hospital admission for parenteral antibiotics (Ampicillin + Cefotaxime/Gentamicin) **[1]**.

### Young Infants (29-60 Days)
The approach is guided by risk stratification (e.g., Rochester, Philadelphia, or Boston criteria, and more recently the AAP 2021 guidelines).
*   **Low Risk**: May be observed or treated with Ceftriaxone (50mg/kg) after partial workup **[3]**.
*   **High Risk**: Requires admission.

Would you like to see the dosing chart for empiric antibiotics?`,
};

export const MOCK_HISTORY: ChatSession[] = [
  {
    id: 'session-1',
    title: 'Kawasaki Disease Criteria',
    lastModified: Date.now() - 10000000,
    mode: 'clinical',
    messages: [
      { id: 'm1', role: 'user', content: 'What are the diagnostic criteria for Kawasaki?', timestamp: Date.now() - 10005000 },
      { id: 'm2', role: 'assistant', content: 'The classic diagnosis requires fever for at least 5 days plus 4 of 5 clinical criteria...', timestamp: Date.now() - 10000000, citations: [] }
    ]
  },
  {
    id: 'session-2',
    title: 'Neonatal Jaundice',
    lastModified: Date.now() - 86400000,
    mode: 'academic',
    messages: [
      { id: 'm1', role: 'user', content: 'Explain physiology of breast milk jaundice.', timestamp: Date.now() - 86405000 },
      { id: 'm2', role: 'assistant', content: 'Breast milk jaundice typically presents after the first week of life due to factors in breast milk that increase enterohepatic circulation...', timestamp: Date.now() - 86400000, citations: [] }
    ]
  }
];

export const SUGGESTED_QUESTIONS = [
  "Management of status epilepticus",
  "Dosing for Amoxicillin in otitis media",
  "Vaccine catch-up schedule for 12mo",
  "Differential diagnosis for limp"
];
