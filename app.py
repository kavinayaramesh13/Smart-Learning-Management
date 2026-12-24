
from flask import Flask, render_template, request

from modules.profile import create_profile
from modules.skill_gap import analyze_skill_gap
from modules.recommendations import recommend_courses
from modules.progress import track_progress

app = Flask(__name__)

# Temporary in-memory storage
learning_data = {}

@app.route('/', methods=['GET', 'POST'])
def home():

    if request.method == 'POST':

        action = request.form.get('action')

        # Step 1: Analyze learner skills
        if action == 'analyze':

            name = request.form.get('name')
            skills = request.form.get('skills', '')
            target_role = request.form.get('target_role')

            existing_skills = [
                skill.strip()
                for skill in skills.split(',')
                if skill.strip()
            ]

            profile = create_profile(
                name, existing_skills, target_role
            )

            gap_result = analyze_skill_gap(profile)

            recommendations = recommend_courses(
                gap_result['missing_skills']
            )

            learning_data.clear()
            learning_data['profile'] = profile
            learning_data['gap'] = gap_result
            learning_data['recommendations'] = recommendations
            learning_data['completed'] = []
            learning_data['scores'] = []

        # Step 2: Update learning progress
        elif action == 'progress' and learning_data:

            completed = request.form.getlist('completed_courses')

            score = request.form.get('score')

            learning_data['completed'] = completed

            if score:
                try:
                    score = float(score)
                    if 0 <= score <= 100:
                        learning_data['scores'] = [score]
                except ValueError:
                    pass

        # Generate progress report
        if learning_data:

            progress = track_progress(
                learning_data['recommendations'],
                learning_data['completed'],
                learning_data['scores']
            )

            learning_data['progress'] = progress

    return render_template(
        'index.html',
        data=learning_data
    )


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
