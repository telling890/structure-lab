"""Export the public course seed from a local tells-408 checkout."""

import argparse
import ast
from collections import Counter
import json
from pathlib import Path
import shutil
import subprocess


def git_output(repo, *args):
    return subprocess.check_output(["git", "-C", str(repo), *args], encoding="utf-8")


def site_data(repo):
    tree = ast.parse(git_output(repo, "show", "HEAD:try/app/seed.py"))
    names = {"COURSE_SEED", "SORTING_LABS", "LABS_BY_TOPIC", "SYSTEM_LABS"}
    assignments = {
        statement.targets[0].id: statement.value
        for statement in tree.body
        if isinstance(statement, ast.Assign)
        and len(statement.targets) == 1
        and isinstance(statement.targets[0], ast.Name)
        and statement.targets[0].id in names
    }
    groups = ast.literal_eval(
        ast.unparse(assignments["LABS_BY_TOPIC"]).replace("SORTING_LABS", ast.unparse(assignments["SORTING_LABS"]))
    )
    topics_to_labs = {(chapter, title): labs for chapter, title, labs in groups}
    system_labs = {
        (slug, topic): [(title, anchor)]
        for slug, labs in ast.literal_eval(assignments["SYSTEM_LABS"]).items()
        for topic, title, anchor in labs
    }
    questions = json.loads(git_output(repo, "show", "HEAD:study-questions.json"))
    subjects = ast.literal_eval(assignments["COURSE_SEED"])
    topic_subjects = {}
    for subject in subjects:
        for chapter_index, chapter in enumerate(subject["chapters"], 1):
            for topic_index, topic in enumerate(chapter["topics"], 1):
                topic["id"] = f"{subject['slug']}-{chapter_index}-{topic_index}"
                topic_subjects[topic["id"]] = subject["slug"]
                if subject["slug"] == "data-structure":
                    topic["labs"] = topics_to_labs.get((chapter["title"], topic["title"]), [])
                else:
                    topic["labs"] = system_labs[(subject["slug"], topic["title"])]
                for stem, options, explanation in questions[topic["id"]]:
                    if not stem or not explanation or len(options) != 4 or len(set(options)) != 4:
                        raise ValueError(f"Invalid choice question for {topic['id']}")
    if topic_subjects.keys() != questions.keys():
        raise ValueError("Practice bank must match the publicly exported topics")
    guides = json.loads(git_output(repo, "show", "HEAD:study-guides.json"))
    if topic_subjects.keys() != guides.keys() or any(
        not guide["steps"] or not guide["pitfall"] or not guide["video"] for guide in guides.values()
    ):
        raise ValueError("Every topic needs a study guide")
    for subject in subjects:
        for chapter in subject["chapters"]:
            for topic in chapter["topics"]:
                if guides[topic["id"]]["title"] != topic["title"]:
                    raise ValueError(f"Study guide title does not match {topic['id']}")
    written = json.loads(git_output(repo, "show", "HEAD:study-written.json"))
    exercises = written["calculations"] + written["comprehensive"]
    by_id = {item["id"]: item for item in exercises}
    if len(by_id) != len(exercises) or any(item["topic"] not in topic_subjects for item in exercises):
        raise ValueError("Every written exercise needs a unique ID and an exported topic")
    for item in exercises:
        if not item["parts"] or any(
            not part["prompt"] or part["points"] <= 0
            or (isinstance(part["answer"], str) and not part.get("rubric"))
            for part in item["parts"]
        ):
            raise ValueError(f"Invalid parts in {item['id']}")
    choice_by_id = {
        f"{topic}-q{index}": topic for topic, items in questions.items() for index in range(1, len(items) + 1)
    }
    for paper in written["papers"]:
        choices = paper["choice"]
        if len(choices) != 40 or len(set(choices)) != 40:
            raise ValueError(f"{paper['id']} must have 40 distinct choice questions")
        parts = [by_id[key] for key in paper["written"]]
        if len(set(paper["written"])) != 7 or len(parts) != 7 or sum(
            part["points"] for item in parts for part in item["parts"]
        ) != 70:
            raise ValueError(f"{paper['id']} must have seven written questions totalling 70 points")
        points = Counter()
        for key in choices:
            points[topic_subjects[choice_by_id[key]]] += 2
        for item in parts:
            points[topic_subjects[item["topic"]]] += sum(part["points"] for part in item["parts"])
        if dict(points) != dict(zip((subject["slug"] for subject in subjects), (45, 45, 35, 25))):
            raise ValueError(f"{paper['id']} has the wrong subject totals")
    revision = git_output(repo, "rev-parse", "HEAD:try/app/seed.py").strip()
    quiz_revision = git_output(repo, "rev-parse", "HEAD:study-questions.json").strip()
    written_revision = git_output(repo, "rev-parse", "HEAD:study-written.json").strip()
    guides_revision = git_output(repo, "rev-parse", "HEAD:study-guides.json").strip()
    return {"sourceBlob": revision, "questionBlob": quiz_revision, "writtenBlob": written_revision,
            "guideBlob": guides_revision, "subjects": subjects, "questions": questions,
            "written": written, "guides": guides}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("repo", type=Path, help="path to a tells-408 checkout")
    args = parser.parse_args()
    target = Path(__file__).resolve().parent.parent
    repo = args.repo.resolve()
    data = site_data(repo)
    content = json.dumps(data, ensure_ascii=False, indent=2)
    (target / "review-data.js").write_text(
        f'"use strict";\n\n// Generated from the public tells-408 course seed.\nconst reviewData = {content};\n',
        encoding="utf-8",
    )
    license_path = target / "licenses" / "tells-408.txt"
    license_path.parent.mkdir(exist_ok=True)
    shutil.copyfile(repo / "LICENSE", license_path)
    totals = [len(chapter["topics"]) for subject in data["subjects"] for chapter in subject["chapters"]]
    print(f"Exported {len(data['subjects'])} subjects and {sum(totals)} topics.")


if __name__ == "__main__":
    main()
