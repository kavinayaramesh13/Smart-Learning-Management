# Predefined courses mapped to skills

courses = {
    "Python": "Python Programming for Beginners",
    "SQL": "SQL and Database Fundamentals",
    "Flask": "Web Development using Flask",
    "Git": "Git and GitHub Essentials",
    "HTML": "HTML Fundamentals",
    "CSS": "CSS Complete Guide",
    "JavaScript": "JavaScript for Web Development",
    "Excel": "Excel for Data Analysis",
    "Power BI": "Power BI Beginner to Advanced",
    "AWS": "AWS Cloud Practitioner",
    "Docker": "Docker for Beginners",
    "Linux": "Linux Command Line Essentials"
}


def recommend_courses(missing_skills):

    recommendations = []

    for skill in missing_skills:

        if skill in courses:

            course = {
                "skill": skill,
                "course_name": courses[skill]
            }

            recommendations.append(course)

    return recommendations


def display_recommendations(recommendations):

    print("\n----- RECOMMENDED COURSES -----")

    for course in recommendations:
        print("Skill:", course["skill"])
        print("Course:", course["course_name"])
        print("----------------------")

    return recommendations