# Required skills for each job role

job_roles = {
    "Python Developer": [
        "Python", "SQL", "Flask", "Git"
    ],

    "Web Developer": [
        "HTML", "CSS", "JavaScript", "Python"
    ],

    "Data Analyst": [
        "Python", "SQL", "Excel", "Power BI"
    ],

    "Cloud Engineer": [
        "Python", "AWS", "Docker", "Linux"
    ]
}


def analyze_skill_gap(profile):

    existing_skills = [
        skill.lower() for skill in profile["existing_skills"]
    ]

    target_role = profile["target_role"]

    required_skills = job_roles.get(target_role, [])

    missing_skills = []

    for skill in required_skills:
        if skill.lower() not in existing_skills:
            missing_skills.append(skill)

    result = {
        "target_role": target_role,
        "required_skills": required_skills,
        "existing_skills": profile["existing_skills"],
        "missing_skills": missing_skills
    }

    return result


def display_skill_gap(result):

    print("\n----- SKILL GAP ANALYSIS -----")
    print("Target Role:", result["target_role"])
    print("Required Skills:", result["required_skills"])
    print("Missing Skills:", result["missing_skills"])

    return result