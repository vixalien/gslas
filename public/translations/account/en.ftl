group = Group
group-leader = Group Leader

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

### genders
male = Male
female = Female
other = Other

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


info-text = {$entity ->
 *[member] Information about members
  [contribution] Information about contributions
  [loan] Information about loans
}

active-members = Active members
inactive-members = Inactive members
view-all-active-members = Active members
view-all-inactive-members = Inactive members

member-title = {$filter ->
 *[all] All member accounts
  [active] Active member accounts
  [inactive] Inactive member accounts
  [deleted] Deleted member accounts
}

show-member = {$filter ->
 *[all] Show all member accounts
  [active] Show active member accounts
  [inactive] Show inactive member accounts
  [deleted] Show deleted member accounts
}

update = Update
updating = Updating...

empty-member-search = Your search didn't match any members
no-members = No members

search = Search

all-filter = All
all-many-filter = All
active-filter = Active
inactive-filter = Inactive

edit-member = Edit member

joined = Joined group at

country = Country
province = Province
district = District
sector = Sector
cell = Cell
village = Village
