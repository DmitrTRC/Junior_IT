def greeting(name, last_name):
    command = input(f"Hi! User {name} {last_name}, enter command -> ")
    return command


prompt = ""
user_name = "Alex"
user_last_name = "Fox"

while prompt != "exit":
    prompt = greeting(user_name, user_last_name)
    print(f"{prompt} command received!")

print("Bye!")
