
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
  *[normal] {-loans-uppercase}
   [pending] {-loans-uppercase} zitaremezwa
   [declined] {-loans-uppercase} zanzwe
   [outstanding] {-loans-uppercase} zitarishyurwa
   [new] {-loans-uppercase} nshya
   [updated] {-loans-uppercase} zahinduwe
   [approved] {-loans-uppercase} zemejwe
   [paid] {-loans-uppercase} zarangije kwishyurwa
   [requested] {-loans-uppercase} zasabwe
   [monthly-total] {-loans-uppercase} zose uku kwezi
   [monthly-approved] {-loans-uppercase} zemejwe uku kwezi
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

outstanding-balance = Amafaranga y'inguzanyo zitarishyurwa

name-of-loan = Igisobanuro cy'inguzanyo
repayment-date = Itariki yanyumwa yo kwishyura inguzanyo
pay-monthly = Uzajya wishyura inguzanyo buri kwezi?
amount-paid-monthly = Amafaranga yishyurwa buri kwezi
max-loan-amount = Amafaranga ntarenzwa y'inguzanyo
interest-rate = Inyungu
months-to-repay = Amezi bizatwara kwishyura inguzanyo
monthly-loan = Yishyurwa buri kwezi
application-date = Itariki inguzanyo yasabwe

amount-to-pay-this-month = Amafaranga yishyurwa uku kwezi
pay-before = Ishyura mbere ya
balance = Amafaranga yasagutse/umwenda
balance-text = Harimo ihazabu n'arenzeho

name = Igisobanuro
monthly = Buri kwezi
actions = Ibikorwa
details = Ibyerekeye
paid-over-total-amount = Amafaranga yishyuwe / yose
status = Icyiciro

pay = Ishyura
approve = Kwemeza
reject = Kwanga

approved = Byemejwe
declined = Byanzwe
rejected = Byanzwe

pay = Ishyura

pay-for-loan = Ishyura inguzanyo
loan-details = Ibyerekeye inguzanyo

deposit = {$format ->
 *[action] Ishyura
}
submitting-deposit = Kwishyura...

deposit-method = Uburyo wishyuye inguzanyo
deposit-history = Ubwishyu bwose

year = Umwaka
month = Ukwezi
number-of-deposits = Inshuro wishyuye
total-deposited-amount = Amafaranga yose wishyuye
fined-amount = Ihazabu

loans-this-month = Inguzanyo uku kwezi

all-loans = Inguzanyo zose

deposits = Ubwishyu
loan = Inguzanyo

-deposits-lowercase = ubwishyu
-deposits-uppercase = Ubwishyu

deposit-state = {$state ->
  *[normal] ${-deposits-uppercase}
   [pending] {-deposits-uppercase} butaremezwa
   [declined] {-deposits-uppercase} bwanzwe
   [new] {-deposits-uppercase} bushya
   [updated] {-deposits-uppercase} bwahinduwe
}
deposits-this-month = Ubwishyu bw'uku kwezi

all-deposits = Ubwishyu bwose
view-deposit = Reba ubwishyu

fully-paid = Inguzanyo yarishyuwe ryose

paid-title = {$paid ->
  *[not-paid] Uremeza ko iyi nguzanyo yishyuwe yose?
   [paid] Uremeza ko iyi nguzanyo itarishyurwa yose?
}

mark-as-paid = {$paid ->
  *[not-paid] Emeza ko inguzanyo yishyuwe yose
   [paid] Emeza ko inguzanyo itarishyurwa yose
}

marking-as-paid = {$paid ->
  *[not-paid] Kwemeza ko inguzanyo yishyuwe yose...
   [paid] Kwemeza ko inguzanyo itarishyurwa yose...
}

paid-text = {$paid ->
  *[not-paid] Uremeza ko iyi nguzanyo yishyuwe ijana ku ijana bityo rero umwenda wose ukaba wishyuwe?
   [paid] Uremeza ko iyi nguzanyo itarishyurwa ijana ku ijana bityo rero umwenda ukaba ukirimo?
}

loan-min-repayment = Itariki ya hafi warangirizaho kwishyurira ideni ni {$date}
