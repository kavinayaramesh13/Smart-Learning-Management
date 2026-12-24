def create_profile(name, existing_skills, target_role):
    
    profile = {
        "name": name,
        "existing_skills": existing_skills,
        "target_role": target_role
    }

    return profile


def display_profile(profile):

    print("\n----- LEARNER PROFILE -----")
    print("Name:", profile["name"])
    print("Existing Skills:", ", ".join(profile["existing_skills"]))
    print("Target Job Role:", profile["target_role"])

    return profile