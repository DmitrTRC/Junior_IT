def is_age_correct(current_age):
    AGE_LIMIT = 21
    result = False

    if current_age > AGE_LIMIT: # Error >=
        result = True

    return result

print('Begin')

ages = [12,21,45,32,12,45,77,43,21,33,87,5,32,14,14,6,15,22,23,48]

for age in ages:
    if is_age_correct (age):
        print ("Guest Passed. Age ", age)
    else:
        print ("Guest Declined. Age ", age )

print ('All guests ')
