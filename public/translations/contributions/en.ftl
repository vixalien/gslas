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
