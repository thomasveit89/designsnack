-- Adds the rating 'limited': promising results, but from few studies, often by the same team.
alter table principle_evidence drop constraint principle_evidence_rating_check;
alter table principle_evidence add constraint principle_evidence_rating_check
  check (rating in ('established', 'mixed', 'limited', 'contested', 'rule-of-thumb'));
