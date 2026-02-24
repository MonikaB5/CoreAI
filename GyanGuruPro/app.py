import os
from flask import Flask, render_template, request, jsonify
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

app = Flask(__name__)

def generate_ai_response(prompt):
    try:
        response = client.chat.completions.create(
            model="gpt-4",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.7,
            max_tokens=500
        )
        return response.choices[0].message.content
    except Exception as e:
        return f"❌ Error: {str(e)}"

@app.route('/generate', methods=['POST'])
def generate():
    data = request.get_json()
    topic = data.get('topic')
    level = data.get('level')
    mode = data.get('mode', 'text')

    if not topic:
        return jsonify({'output': "❌ Please enter a topic!"})

    prompt = f"Generate a {level} level explanation on '{topic}'"
    if mode == 'code':
        prompt += " and provide working Python code examples."

    output = generate_ai_response(prompt)
    return jsonify({'output': output})

if __name__ == '__main__':
    app.run(debug=True)