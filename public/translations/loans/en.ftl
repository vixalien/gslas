
# loans

### vars
-loans-lowercase = loans
-loans-uppercase = Loans

### titles
loans = {$capitalization ->
  *[uppercase] {-loans-uppercase}
   [lowercase] {-loans-lowercase}
}
loan-history = Loan History
edit-loan = Edit Loan
view-loan = View Loan
view-loans = View Loans
update-loan = Update loan

### actions
submitting-loan = Applying loan...
submitting-update-loan = Updating loan...

request-loan = {$format ->
  *[normal] Request Loan
   [brief] Request
   [title] Request for a loan
   [action] Apply for a loan
}

### text
loan-data = Data about your loans
loans-month = Loans this month
lent-money-month = Lent money this month

### # state
loan-state = {$state ->
  *[normal] {-loans-uppercase}
   [pending] Pending {-loans-lowercase}
   [declined] Declined {-loans-lowercase}
   [outstanding] Outstanding {-loans-lowercase}
   [new] New {-loans-lowercase}
   [updated] Updated {-loans-lowercase}
   [approved] Approved {-loans-lowercase}
   [paid] Fully paid {-loans-lowercase}
   [requested] Requested {-loans-lowercase}
   [monthly-total] Total monthly {-loans-lowercase}
   [monthly-approved] {-loans-uppercase} approved this month
}
loan-state-text = {$state ->
  *[normal] Your {-loans-lowercase}.
   [pending] These are {-loans-lowercase} that haven't been confirmed
    yet.
   [declined] These are {-loans-lowercase} that were reviewed but were
      declined. Check and
      resolve errors and try again.
   [outstanding] These are {-loans-lowercase} that haven't been paid back
      yet.
}
no-loan-state = {$state ->
  *[normal] No {-loans-lowercase}
   [pending] No pending {-loans-lowercase}
   [declined] No declined {-loans-lowercase}
   [outstanding] No outstanding {-loans-lowercase}
}
loan-summary = Loans summary
loan-summary-month = Your past loans for this year grouped by month

outstanding-balance = Outstanding balance

name-of-loan = Name of loan
repayment-date = Repayment date
pay-monthly = Will you pay monthly?
amount-paid-monthly = Amount paid monthly
max-loan-amount = Max loan amount
interest-rate = Interest rate
months-to-repay = Months to repay
monthly-loan = Monthly loan
application-date = Application date

amount-to-pay-this-month = Amount to pay this month
pay-before = Pay before
balance = Balance
balance-text = Includes fine and overpay

name = Name
monthly = Monthly
actions = Actions
details = Details
paid-over-total-amount = Paid / Total amount
status = Status

pay = Ishyura
approve = Approve
reject = Reject

approved = Approved
declined = Declined
rejected = Rejected

pay = Pay

pay-for-loan = Pay for loan
loan-details = Loan details

deposit = {$format ->
 *[action] Pay
}
submitting-deposit = Paying...

deposit-method = Deposit Method
deposit-history = Deposit history

year = Umwaka
month = Ukwezi
number-of-deposits = Number of deposits
total-deposited-amount = Total deposited amount (RWF)
fined-amount = Fines

loans-this-month = Loans this month

all-loans = All loans

deposits = Deposits
loan = Loan

-deposits-lowercase = deposits
-deposits-uppercase = Deposits

deposit-state = {$state ->
  *[normal] ${-deposits-uppercase}
   [pending] Pending {-deposits-lowercase}
   [declined] Declined {-deposits-lowercase}
   [new] New {-deposits-lowercase}
   [updated] Updated {-deposits-lowercase}
}
deposits-this-month = Deposits this month

all-deposits = All deposits
view-deposit = View deposit

fully-paid = Fully Paid

paid-title = {$paid ->
  *[not-paid] Mark this loan as fully paid?
   [paid] Mark this loan as not fully paid?
}

mark-as-paid = {$paid ->
  *[not-paid] Mark as fully paid
   [paid] Mark as not fully paid
}

marking-as-paid = {$paid ->
  *[not-paid] Marking as fully paid...
   [paid] Marking as not fully paid...
}

paid-text = {$paid ->
  *[not-paid] Are you sure you want to mark this loan as fully paid?
   [paid] Are you sure you want to mark this loan as not fully paid?
}

loan-min-repayment = Closest repayment date is {$date}
