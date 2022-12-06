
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
  *[normal] ${-loans-uppercase}
   [pending] Pending {-loans-lowercase}
   [declined] Declined {-loans-lowercase}
   [outstanding] Outstanding {-loans-lowercase}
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

name = Name
monthly = Monthly
actions = Actions
details = Details
paid-over-total-amount = Paid / Total amount
status = Status

approved = Approved
declined = Declined
rejected = Rejected
