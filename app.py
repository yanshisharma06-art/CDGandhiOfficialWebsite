from flask import Flask, render_template, request

app = Flask(__name__)

messages = []

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/contact", methods=["POST"])
def contact():
    name = request.form.get("name")
    email = request.form.get("email")
    message = request.form.get("message")

    messages.append({
        "name": name,
        "email": email,
        "message": message
    })
    print("New test message received!")
    print(messages)
    return "Your message has been received!"


if __name__ == "__main__":
    app.run(debug=False)