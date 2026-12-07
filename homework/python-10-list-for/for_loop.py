# For loops, List

months = ['January', 'February', 'March', 'April', 'May', 'June', 'July','August', 'September' ]

# print ( months[0])
# months[6] = "Jul"
# print ( months)
# print ( len( months))
# print ( months )

i = 0

while i < len (months):
    print (f'Index = {i}, Value = {months[i]}')
    i += 1

for i, x  in enumerate(months):
    print ("Index = ", i, " Value =  ",x)

for month in months:
    print ( month )

months.append("October")

print ( months )
