



price = 60
quantity = 5
total_cost = price * quantity
amount_paid = 500
change = amount_paid- total_cost

print(f"total cost: ksh {total_cost}")
print(f"change: ksh {change}")





hourly_rate = 350
hours_worked = 40
deductions = 1500
gross_salary = hourly_rate *hours_worked
net_salary =  gross_salary - deductions

print(f" gross salary: ksh {gross_salary}")
print(f"net salary: ksh {net_salary}")





mathematics = 85
english = 75
science = 90
history = 70

total_marks = mathematics+ english + science + history
average_score = total_marks / 4

print (f" total marks : {total_marks}")
print(f"average score : {average_score}")


if average_score >= 80:
    print("Grade A")
elif average_score >= 70:
    print("Grade B")
elif average_score >= 60:
    print("Grade C")
elif average_score >= 50:
    print("Grade D")
else:
    print("Grade E")

if average_score >= 80:
    print(f"Your average is {average_score}. Grade A")
elif average_score >= 70:
    print(f"Your average is {average_score}. Grade B")
elif average_score >= 60:
    print(f"Your average is {average_score}. Grade C")
elif average_score >= 50:
    print(f"Your average is {average_score}. Grade D")
else:
    print(f"Your average is {average_score}. Grade E")

if average_score >= 80:
    grade = "A"
elif average_score >= 70:
    grade = "B"
elif average_score >= 60:
    grade = "C"
elif average_score >= 50:
    grade = "D"
else:
    grade = "E"

print(f"Your average is {average_score}. Grade {grade}")










# quiz 5 
balance_amount = 10000
withdraw_amount = 4000

if withdraw_amount <= 0:
    print("Invalid amount")
elif withdraw_amount > balance_amount:
    print("Insufficient funds")
else:
    balance_amount -= withdraw_amount
    print(f"Remaining balance: KSh {balance_amount}")



    #modulus operator  %

    sweets = 17
    children = 5

    remainder = sweets % children 
    print(remainder)

# quiz 2

mango = 47
children = 6
remainder = mango % children
print(f"Remaining mangoes: {remainder}")


#floor division //


mangoes = 47
children = 6
mango_per_child = mangoes // children
remainder = mango % children
print(f"Each child receives {mango_per_child} mangoes")
print(f"Remaining mangoes: {remainder}")


# Exponentiation **

length = 12
width = 12 
land_area = length * width

print(f" area of the land: {land_area}")



side_length = 12

land_area = side_length ** 2

print(f"Area of the land: {land_area} m²")


roshi_balance = 200000
money_received = 2000
money_sent = 1500
transaction_fee = 50

roshi_balance += money_received
roshi_balance -= money_sent
roshi_balance -= transaction_fee

print(f"Final balance: KSh {roshi_balance}")



#Comparison Operators

saved_password = "python123"
entered_password = "python456"
if  saved_password == entered_password:
    print("access granted") 
else:
    print("access denied")


saved_username = "roshi"
saved_password = "python123"
entered_username = "roshi"
entered_password = "python456"
if saved_username == entered_username and saved_password == entered_password:
    print("access granted")
else:
    print("access denied")



    customers_age = 20
    if customers_age <18 or customers_age >=60:
        print("grant discount")
    else:
        print("no discount")



is_blocked = False

if not is_blocked:
    print("Access granted")
else:
    print("Account blocked")
    

#nested condition


saved_pin = 1234




# nested conditions


saved_pin = "1234"
entered_pin = "1234"
balance = 200000
withdraw_amount = 50000

if entered_pin == saved_pin:
    if withdraw_amount <= balance:
        balance -= withdraw_amount
        print(f"Remaining balance: KSh {balance}")
    else:
        print("Insufficient funds")
else:
    print("Incorrect PIN")


# there is innser condition and outer condition in this question , the pin is the outer conditon and the enough money in the account


# inner else handles the insufficient amout  and the outer else handles the incorrect pin




# final assessment - online shopping 







# 1. Declare variables
customer_name = "Roshi"
account_balance = 50000
product_price = 8000
product_quantity = 3
discount_rate = 0.10
account_blocked = False

# 2. Calculate total cost
total_cost = product_price * product_quantity

# 3. Check account status
if not account_blocked:

    # 4. Calculate discount
    if total_cost >= 20000:
        discount = total_cost * discount_rate
    else:
        discount = 0

    final_cost = total_cost - discount

    # 5. Check sufficient funds
    if account_balance >= final_cost:
        print("Sufficient funds")

        # 6. Deduct final cost
        account_balance -= final_cost

        # 7. Display results
        print(f"Customer: {customer_name}")
        print(f"Discount: KSh {discount}")
        print(f"Final cost: KSh {final_cost}")
        print(f"Remaining balance: KSh {account_balance}")

    # 8. Handle insufficient funds
    else:
        print("Insufficient funds")

# 8. Handle blocked accounts
else:
    print("Account blocked")