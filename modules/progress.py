def track_progress(recommendations, completed_courses, scores):

    total_courses = len(recommendations)
    completed_count = len(completed_courses)

    if total_courses == 0:
        completion_percentage = 100
    else:
        completion_percentage = (
            completed_count / total_courses
        ) * 100

    if len(scores) == 0:
        average_score = 0
    else:
        average_score = sum(scores) / len(scores)

    progress = {
        "total_courses": total_courses,
        "completed_courses": completed_count,
        "completion_percentage": round(completion_percentage, 2),
        "average_score": round(average_score, 2)
    }

    return progress


def generate_report(progress):

    print("\n----- LEARNING PROGRESS REPORT -----")

    print("Total Courses:", progress["total_courses"])
    print("Completed Courses:", progress["completed_courses"])

    print(
        "Completion Percentage:",
        str(progress["completion_percentage"]) + "%"
    )

    print("Average Assessment Score:", progress["average_score"])

    return progress