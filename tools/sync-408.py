"""Export the public course seed from a local tells-408 checkout."""

import argparse
import ast
import json
from pathlib import Path
import shutil
import subprocess


def git_output(repo, *args):
    return subprocess.check_output(["git", "-C", str(repo), *args], encoding="utf-8")


def site_data(repo):
    tree = ast.parse(git_output(repo, "show", "HEAD:try/app/seed.py"))
    names = {"COURSE_SEED", "SORTING_LABS", "LABS_BY_TOPIC"}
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
    subjects = ast.literal_eval(assignments["COURSE_SEED"])
    for subject in subjects:
        for chapter_index, chapter in enumerate(subject["chapters"], 1):
            for topic_index, topic in enumerate(chapter["topics"], 1):
                topic["id"] = f"{subject['slug']}-{chapter_index}-{topic_index}"
                if subject["slug"] == "data-structure":
                    topic["labs"] = topics_to_labs.get((chapter["title"], topic["title"]), [])
    revision = git_output(repo, "rev-parse", "HEAD:try/app/seed.py").strip()
    return {"sourceBlob": revision, "subjects": subjects}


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
