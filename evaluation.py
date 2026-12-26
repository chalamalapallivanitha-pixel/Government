"""Evaluate NavaSetu-style eligibility and recommendation quality.

The benchmark labels are deterministic rules derived from the dataset fields.
Replace actual_eligibility() and predict_eligibility() with reviewed labels and
an API/client call when production ground truth is available.
"""

from __future__ import annotations

import csv
import json
import math
import time
from pathlib import Path
from typing import Any

from sklearn.metrics import accuracy_score, f1_score, precision_score, recall_score

ROOT = Path(__file__).resolve().parent
K = 5
PROFILE_COUNT = 50


def load_opportunities() -> list[dict[str, Any]]:
    datasets = (
        ("scheme", ROOT / "backend" / "data" / "schemes.json", "scheme_name"),
        ("scholarship", ROOT / "backend" / "data" / "scholarships.json", "scholarship_name"),
        ("loan", ROOT / "backend" / "data" / "loans.json", "loan_name"),
    )
    opportunities: list[dict[str, Any]] = []
    for kind, path, name_field in datasets:
        with path.open(encoding="utf-8") as file:
            rows = json.load(file)
        for row in rows:
            row["kind"] = kind
            row["name"] = row.get(name_field, "Unnamed opportunity")
            row["income_limit"] = float(row.get("income_limit") or 0)
            opportunities.append(row)
    return opportunities


def build_profiles() -> list[dict[str, Any]]:
    base = {
        "age": 25,
        "gender": "Female",
        "education": "Degree",
        "occupation": "Student",
        "annual_income": 120000,
        "state": "Andhra Pradesh",
        "category": "OBC",
        "disability": "No",
    }
    states = ["Andhra Pradesh", "Assam", "Kerala", "Maharashtra", "Punjab"]
    profiles = []
    for index in range(PROFILE_COUNT):
        profile = base.copy()
        profile["age"] = 20 + index % 31
        profile["state"] = states[index % len(states)]
        profile["annual_income"] = 120000 + (index % 10) * 100000
        profile["occupation"] = "Student" if index % 3 == 0 else "Farmer"
        profile["category"] = "OBC" if index % 2 == 0 else "General"
        profiles.append(profile)
    profiles[0] = base
    return profiles


def actual_eligibility(profile: dict[str, Any], opportunity: dict[str, Any]) -> int:
    """Benchmark label based on explicit income and state requirements."""
    income_ok = not opportunity["income_limit"] or profile["annual_income"] <= opportunity["income_limit"]
    opportunity_state = opportunity.get("state", "All India").strip().lower()
    state_ok = opportunity_state in {"all india", profile["state"].strip().lower()}
    return int(income_ok and state_ok)


def predict_score(profile: dict[str, Any], opportunity: dict[str, Any]) -> float:
    """Mirror the current rule-based scoring behavior in the TypeScript engine."""
    score = {"scheme": 50, "scholarship": 40, "loan": 45}[opportunity["kind"]]
    limit = opportunity["income_limit"]
    if limit and profile["annual_income"] <= limit:
        score += 25
    elif limit and profile["annual_income"] > limit:
        score -= 30

    opportunity_state = opportunity.get("state", "All India").strip().lower()
    if opportunity_state in {"all india", profile["state"].strip().lower()}:
        score += 15

    description = f"{opportunity.get('description', '')} {opportunity.get('eligibility', '')}".lower()
    if profile["occupation"].lower() in description:
        score += 15 if opportunity["kind"] == "scheme" else 30
    if profile["education"].lower() in opportunity.get("education", "").lower():
        score += 25
    return max(10, min(100, score))


def ndcg_at_k(relevance: list[int], k: int) -> float:
    ranked = relevance[:k]
    dcg = sum(value / math.log2(rank + 2) for rank, value in enumerate(ranked))
    ideal = sorted(relevance, reverse=True)[:k]
    idcg = sum(value / math.log2(rank + 2) for rank, value in enumerate(ideal))
    return dcg / idcg if idcg else 0.0


def evaluate(profiles: list[dict[str, Any]], opportunities: list[dict[str, Any]]) -> dict[str, float]:
    actual: list[int] = []
    predicted: list[int] = []
    precision_at_k: list[float] = []
    quality_at_k: list[float] = []
    start = time.perf_counter()

    for profile in profiles:
        labels = [actual_eligibility(profile, opportunity) for opportunity in opportunities]
        scores = [predict_score(profile, opportunity) for opportunity in opportunities]
        predictions = [int(score >= 40) for score in scores]
        ranked = sorted(range(len(scores)), key=lambda index: scores[index], reverse=True)
        top_k = ranked[:K]
        top_k_relevance = [labels[index] for index in top_k]

        actual.extend(labels)
        predicted.extend(predictions)
        precision_at_k.append(sum(top_k_relevance) / K)
        quality_at_k.append(ndcg_at_k(top_k_relevance, K))

    elapsed = time.perf_counter() - start
    return {
        "accuracy": accuracy_score(actual, predicted),
        "precision": precision_score(actual, predicted, zero_division=0),
        "recall": recall_score(actual, predicted, zero_division=0),
        "f1": f1_score(actual, predicted, zero_division=0),
        "precision_at_k": sum(precision_at_k) / len(precision_at_k),
        "recommendation_quality": sum(quality_at_k) / len(quality_at_k),
        "average_response_time_ms": elapsed * 1000 / len(profiles),
    }


def main() -> None:
    profiles = build_profiles()
    opportunities = load_opportunities()
    metrics = evaluate(profiles, opportunities)

    print(f"Profiles evaluated: {len(profiles)}")
    print(f"Opportunities evaluated: {len(opportunities)}")
    print(f"Eligibility Accuracy: {metrics['accuracy'] * 100:.2f}%")
    print(f"Precision: {metrics['precision'] * 100:.2f}%")
    print(f"Recall: {metrics['recall'] * 100:.2f}%")
    print(f"F1-Score: {metrics['f1'] * 100:.2f}%")
    print(f"Precision@{K}: {metrics['precision_at_k'] * 100:.2f}%")
    print(f"Recommendation Quality (nDCG@{K}): {metrics['recommendation_quality'] * 100:.2f}%")
    print(f"Average Response Time: {metrics['average_response_time_ms']:.3f} ms/profile")
    print("Note: benchmark labels use dataset income/state rules; validate with reviewed real-user labels for production claims.")


if __name__ == "__main__":
    main()
