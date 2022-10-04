group = Group

# basic

## empty
table-empty = No rows to display
blank = (Blank)

## form
if-applicable = If applicable

## errors
error-invalid = The data you provided is invalid. Please double check and try
  again.
error-generic = An unexpected error occured
error-code = Code

# session

## login

### titles
account = Account
login = Login
forgot-password = Forgot password
change-password = Change Password

### text
already-logged-in = User { $user } is already logged in

### fields
email = E-mail
password = Password

## register

### titles
signup = Sign Up

### actions
signup-action = Sign Up
submitting-signup = Signing up...

### text
already-have-an-account = Already have an account?
no-account-yet = No account yet?
provide-crendentials = Provide your credentials
provide-crendentials-text = Enter the required details to create an account.
  After you create your account, the administration of your group will have to
  approve the account before you can log in. You'll get a notification when your
  account is approved.

### fields
names = Names
enter-new-password = Enter new password
confirm-password = Confirm new password
gender = Gender
phone = Phone number
idcard = ID Card Number

### genders
male = Male
female = Female
other = Other

# member

## dashboard

### links
dashboard = Dashboard
history = History
member = Member

### actions
view = View
edit = Edit
delete = Delete
reactivate = Reactivate

### text
member-details = Member details
not-yet-reviewed = Not yet reviewed

### fields
amount = Amount
currency = Currency
details = Details
tx-number = Transaction number
error-message = Error message
total-amount = Total Amount ({ $currency })

### datetime
time = Time
month = Month

### state
reviewed = Reviewed
confirmed = Confirmed

## account

### titles
account-details = Account details
edit-account = Edit Account
logout = Log out

### actions
update-account = Update Account...
submitting-update-account = Updating account...
update-password = Update Password
submitting-update-password = Updating Password...

### fields
registered-at = Registered at

## contributions

### vars
-contributions-lowercase = contributions
-contributions-uppercase = Contributions

### titles
contributions = {$capitalization ->
  *[uppercase] {-contributions-uppercase}
   [lowercase] {-contributions-lowercase}
}
contribution-history = Contribution History
edit-contribution = Edit Contribution
view-contribution  = View Contribution
view-contributions = {$format ->
  *[normal] View Contributions
   [brief] View
}
update-contribution = Update Contribution

### actions
submitting-contribution = Submitting contribution...
submitting-update-contribution = Updating Contribution...

contribute = {$format ->
  *[normal] Contribute
   [brief] Contribute
   [title] New Contribution
   [action] Contribute
}

### text
contribution-data = Data about your contributions
contributions-month = Contributions this month
contributed-money-month = Contributed money this month

### # state
contribution-state = {$state ->
  *[normal] ${-contributions-uppercase}
   [pending] Pending {-contributions-lowercase}
   [declined] Declined {-contributions-lowercase}
}
contribution-state-text = {$state ->
  *[normal] Your {-contributions-lowercase}.
   [pending] These are {-contributions-lowercase} that haven't been confirmed
    yet.
   [declined] These are {-contributions-lowercase} that were reviewed but were
      declined. Check and resolve errors and try again.
}
no-contribution-state = {$state ->
  *[normal] No {-contributions-lowercase}
   [pending] No pending {-contributions-lowercase}
   [declined] No declined {-contributions-lowercase}
}
contribution-summary = Contributions summary
contribution-summary-text = Your past contributions for this year grouped by month

contribution-method = Contribution Method

### # contribution methods
contrib-bank = Bank transfer
contrib-cash = Cash
contrib-momo = Mobile money
contrib-other = Other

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
}
loan-state-text = {$state ->
  *[normal] Your {-loans-lowercase}.
   [pending] These are {-loans-lowercase} that haven't been confirmed
    yet.
   [declined] These are {-loans-lowercase} that were reviewed but were
      declined. Check and
      resolve errors and try again.
}
no-loan-state = {$state ->
  *[normal] No {-loans-lowercase}
   [pending] No pending {-loans-lowercase}
   [declined] No declined {-loans-lowercase}
}
loan-summary = Contributions summary
loan-summary-month = Your past contributions for this year grouped by month

# leader

## dashboard

### titles
create-member = Create Member account
leader-dashboard = Group Leader dashboard
leader = Group Leader
members = Members
notifications = Notifications
groups = Groups

### actions
submitting-member = Creating Member...

### fields
active = Active
deleted = Deleted
