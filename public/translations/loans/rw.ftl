
### vars
-loans-lowercase = inguzanyo
-loans-uppercase = Inguzanyo

### titles
loans = {$capitalization ->
  *[uppercase] {-loans-uppercase}
   [lowercase] {-loans-lowercase}
}
loan-history = Inguzanyo zose
edit-loan = Hindura Inguzanyo
view-loan = Inguzanyo
view-loans = Reba ingazunyo wasabye
update-loan = Guhindura inguzanyo

### actions
submitting-loan = Gusaba inguzanyo...
submitting-update-loan = Guhindura inguzanyo...

request-loan = {$format ->
  *[normal] Saba inguzanyo
   [brief] Saba inguzanyo
   [title] Saba inguzanyo
   [action] Gusaba inguzanyo
}

### text
loan-data = Ibyerekeye inguzanyo wasabye
loans-month = Inguzanyo wasabye uku kwezi
lent-money-month = Amafaranga wasabye nk'inguzanyo uku kwezi

### # state
loan-state = {$state ->
  *[normal] ${-loans-uppercase}
   [pending] {-loans-uppercase} zitaremezwa
   [declined] {-loans-uppercase} zanzwe
   [outstanding] {-loans-uppercase} zitarishyurwa
}
loan-state-text = {$state ->
  *[normal] {-loans-uppercase} wasabye.
   [pending] Izi ni {-loans-lowercase} wasabye ariko zikaba zitaremerwa.
   [declined] Izi ni {-loans-lowercase} wasabye ariko zikaba zifite
      ibibazo cyangwa amakosa. Kosora amakosa maze ugerageze nanone.
   [outstanding] Izi ni {-loans-lowercase} wasabye ariko ukaba utarazishyura zose.
}

no-loan-state = {$state ->
  *[normal] Nta nguzanyo wasabye
   [pending] Nta nguzanyo iteramezwa
   [declined] Nta nguzanyo yanzwe
    [outstanding] Nta nguzanyo itarishyurwa
}
loan-summary = Ibyerekeye inguzanyo wasabye
loan-summary-month = Ibyerekeye inguzanyo wasabye uyu mwaka ukurikije
  buri kwezi

outstanding-balance = Amafaranga y'inguzanyo

name-of-loan = Igisobanuro cy'inguzanyo
repayment-date = Itariki yanyumwa yo kwishyura inguzanyo
pay-monthly = Uzajya wishyura inguzanyo buri kwezi?
amount-paid-monthly = Amafaranga yishyurwa buri kwezi
max-loan-amount = Amafaranga ntarenzwa y'inguzanyo
interest-rate = Inyungu
months-to-repay = Amezi bizatwara kwishyura inguzanyo
monthly-loan = Yishyurwa buri kwezi
application-date = Itariki inguzanyo yasabwe

name = Igisobanuro
monthly = Buri kwezi
actions = Ibikorwa
details = Ibyerekeye
paid-over-total-amount = Amafaranga yishyuwe / yose
status = Icyiciro

approved = Byemejwe
declined = Byanzwe
rejected = Byanzwe
