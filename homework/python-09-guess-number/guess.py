secret_number = int(input('Введи секретное число: '))
attempts_left = 3
is_found = False

while attempts_left > 0 and not is_found:
    attempts_left -= 1
    guess = int(input('Твой ответ: '))

    if guess == secret_number:
        is_found = True
    elif guess > secret_number:
        print('Секретное число меньше.')
    else:
        print('Секретное число больше.')

if is_found:
    print('Победа!')
else:
    print('Попытки закончились.')
