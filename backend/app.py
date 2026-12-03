from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
import json
import os

app = Flask(__name__)
CORS(app)
SCORES_FILE = os.path.join(os.path.dirname(__file__), "jsondata", "scores.json")
FRONTEND_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "frontend")


@app.route("/")
def home():
    return send_from_directory(FRONTEND_DIR, "index.html")


# API-rajapinnan testaus
@app.route("/api/test")
def test_api():
    return jsonify({"message": "Hello from Flask!", "status": "success"})


# Flask voi tarjota sivut, hakemiston ja esim assets kansion sisällön oikein
@app.route("/<path:filename>")
def serve_static(filename):
    return send_from_directory(FRONTEND_DIR, filename)


# Lukee scores.json tiedoston ja palauttaa pisteet JSON-muodossa frontendille
@app.route("/api/scores", methods=["GET"])
def get_scores():
    scores = load_scores()
    return jsonify(scores)


# Lukee datan, validoi pisteet ja nimen, lisää listaan, järjestää laskevaan järkkään ja tallentaa takaisin JSON-tiedostoon
@app.route("/api/scores", methods=["POST"])
def add_score():
    data = request.get_json()

    if not data or "name" not in data or "score" not in data:
        return jsonify({"error": "Name and score are required"}), 400

    name = data.get("name")
    if not isinstance(name, str) or not name.strip():
        return jsonify({"error": "Name cannot be empty"}), 400
    score = data.get("score")
    if type(score) is not int or score < 0:
        return jsonify({"error": "Score must be a non-negative integer"}), 400

    scores = load_scores()

    scores.append({"name": name, "score": score})

    scores.sort(key=lambda x: x["score"], reverse=True)

    with open(SCORES_FILE, "w") as file:
        json.dump(scores, file, indent=4)

    return jsonify({"message": "Score saved successfully!"}), 201


# Lukee pisteet tiedostosta
def load_scores():
    with open(SCORES_FILE, "r") as file:
        return json.load(file)


if __name__ == "__main__":
    app.run(debug=True)
