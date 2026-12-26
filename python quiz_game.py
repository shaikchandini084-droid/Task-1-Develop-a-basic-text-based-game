# Where Data Meets Intelligence - Text-Based Quiz Game

import sys  # built into Python

# Let older Windows terminals print emojis without crashing
if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

# Each question: (question, option A, option B, option C, option D, correct letter)
QUESTIONS = [
    ("What does CPU stand for?",
     "Central Processing Unit", "Computer Personal Unit",
     "Central Program Utility", "Control Processing User", "A"),
    ("Which planet is known as the Red Planet?",
     "Venus", "Mars", "Jupiter", "Saturn", "B"),
    ("Which symbol starts a comment in Python?",
     "//", "<!--", "#", "**", "C"),
    ("What is the capital of India?",
     "Mumbai", "Kolkata", "Chennai", "New Delhi", "D"),
    ("Which of these is an input device?",
     "Monitor", "Keyboard", "Printer", "Speaker", "B"),
    ("Which number system do computers use internally?",
     "Binary", "Decimal", "Octal", "Roman", "A"),
    ("Which is the largest ocean on Earth?",
     "Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean", "C"),
    ("What does RAM stand for?",
     "Read Access Memory", "Random Access Memory",
     "Run All Memory", "Rapid Action Machine", "B"),
    ("Which function displays output in Python?",
     "input()", "show()", "echo()", "print()", "D"),
    ("How many bits are there in one byte?",
     "4", "16", "8", "32", "C"),
]


def show_welcome():
    """Display the title and the rules."""
    print("=" * 55)
    print("🧠SmartQuiz")
    print("      📊 Text-Based Quiz Game 🤖")
    print("=" * 55)
    print("📜 Rules:")
    print("  1. There are 10 multiple-choice questions.")
    print("  2. Type A, B, C or D and press Enter.")
    print("  3. Each correct answer earns 1 point.")
    print("  4. There is no negative marking.")
    print("=" * 55)


def get_answer():
    """Keep asking until the player types A, B, C or D."""
    while True:
        answer = input("👉 Your answer (A/B/C/D): ").strip().upper()
        if answer == "A" or answer == "B" or answer == "C" or answer == "D":
            return answer
        else:
            print("⚠️  Invalid input! Please type only A, B, C or D.")


def play_quiz():
    """Ask all the questions and return the score."""
    score = 0
    number = 0

    while number < len(QUESTIONS):
        question, a, b, c, d, correct = QUESTIONS[number]

        print(f"\n❓ Question {number + 1} of {len(QUESTIONS)}")
        print(question)
        print(f"   A. {a}")
        print(f"   B. {b}")
        print(f"   C. {c}")
        print(f"   D. {d}")

        answer = get_answer()

        if answer == correct:
            score = score + 1
            print("✅ Correct! Well done.")
        else:
            if correct == "A":
                correct_text = a
            elif correct == "B":
                correct_text = b
            elif correct == "C":
                correct_text = c
            else:
                correct_text = d
            print(f"❌ Incorrect! Correct answer: {correct}. {correct_text}")

        print(f"⭐ Score: {score}")
        number = number + 1

    return score


def show_result(score):
    """Display the final score and a performance message."""
    total = len(QUESTIONS)
    print("\n" + "=" * 55)
    print(f"🏁 Quiz finished! Your final score: {score}/{total}")

    if score == total:
        print("🏆 Outstanding! A perfect score!")
    elif score >= 8:
        print("🌟 Excellent! You know your stuff.")
    elif score >= 5:
        print("👍 Good effort! A little more practice will help.")
    else:
        print("📚 Keep learning! You can do better next time.")

    print("=" * 55)


def play_again():
    """Return True for yes and False for no."""
    while True:
        choice = input("\n🔁 Play again? (yes/no): ").strip().lower()
        if choice == "yes" or choice == "y":
            return True
        elif choice == "no" or choice == "n":
            return False
        else:
            print("⚠️  Please type yes or no.")


def main():
    playing = True
    while playing:
        show_welcome()
        final_score = play_quiz()
        show_result(final_score)
        playing = play_again()
    print("👋 Thank you for playing. Goodbye!")


try:
    main()
except (KeyboardInterrupt, EOFError):
    # Runs if the player presses Ctrl+C or the input is closed
    print("\n👋 Game stopped. Goodbye!")
