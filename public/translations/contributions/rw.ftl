# general
group = Itsinda

# basic

## empty
table-empty = Nta kintu cyo kwerekana
blank = (Ntakintu gihari)

# form
if-applicable = Niba ari ngombwa/bikenewe

## errors
error-invalid = Amakuru watanze ntabwo yuzuye cyangwa arapfuye. Reba neza maze
  ukosore amakosa.
error-generic = Ikibazo kitari kiteguwe cyabaye
error-code = Kode y'ikibazo

# session

## login

### titles
account = Konti
login = Injira
forgot-password = Nibagiwe ijambo ry'ibanga
change-password = Guhindura umubare w'ibanga

## text
already-logged-in = Umukoresha { $user } wamaze kwinjira

### fields
email = Imeri
password = Ijambo ry'ibanga

## register

### titles
signup = Iyandikishe

### actions
signup-action = Kwiyandikisha
submitting-signup = Kwiyandikisha...

### text
already-have-an-account = Usanzwe ufite konti?
no-account-yet = Nta konti usanzwe ufite?
provide-credentials = Injizamo imyirindoro.
provide-credentials-text = Injizamo imyirondoro yawe. Nyuma yo
  kwiyandikisha, abayobozi b'itsinda ryawe bazabanza bemeze konti yawe. Nibamara
  kuyemeza, uzabona itangazo maze utangire gukoresha iyi serivisi.

### fields
names = Amazina
enter-new-password = Shyiramo ijambo ry'ibanga rishya
confirm-password = Shyiramo ijambo ry'ibanga nanone
gender = Igitsina
phone = Nimero ya telefoni
idcard = Nimero y'indangamuntu

### genders
male = Gabo
female = Gore
other = Ibindi

# member

## dashboard

### links
dashboard = Ikibaho
history = Amateka
member = Umunyamuryango

# actions
view = Reba
edit = Hindura
delete = Siba
reactivate = Kugarura ibyasibamwe

### text
member-details = Ibyerekeye umunyamuryango
not-yet-reviewed = Ntabwo birakirwa

### fields
amount = Umubare
currency = Amafaranga
details = Ibisobanuro
tx-number = Umubare werekeye
error-message = Ikosa
total-amount = Amafaranga yose ({ $currency })

### datetime
time = Igihe
month = Ukwezi

### state
reviewed = Byakiriwe
confirmed = Byemejwe

## account

### titles
account-details = Ibyerekeye konti
edit-account = Hindura ibyerekeye konti
logout = Gusohoka

### actions
update-account = Guhindura konti
submitting-update-account = Guhindura konti...
update-password = Guhindura umubare w'ibanga
submitting-update-password = Guhindura umubare w'ibanga...

# fields
registered-at = Igiye cyo kwiyandikisha

## contributions

### vars
-contributions-lowercase = imisanzu
-contributions-uppercase = Imisanzu

### titles
contributions = {$capitalization ->
  *[uppercase] {-contributions-uppercase}
   [lowercase] {-contributions-lowercase}
}
contribution-history = Imisanzu yose
edit-contribution = Hindura umusanzu
view-contribution = Umusanzu
view-contributions = {$format ->
  *[normal] Reba imisanzu watanze
   [brief] Reba
}
update-contribution = Guhindura umusanzu

### actions
submitting-contribution = "Gutanga umusanzu..."
submitting-update-contribution = Guhindura umusanzu...

contribute = {$format ->
  *[normal] Tanga umusanzu
   [brief] Tanga umusanzu
   [title] Tanga umusanzu
   [action] Gutanga umusanzu
}

### text
contribution-data = Ibyerekeye imisanzu yawe
contributions-month = Imisanzu watanze uku kwezi
contributed-money-month = Amafaranga watanze nk'imisanzu uku kwezi

### # state
contribution-state = {$state ->
  *[normal] ${-contributions-uppercase}
   [pending] {-contributions-uppercase} iteramezwa
   [declined] {-contributions-uppercase} yanzwe
}
contribution-state-text = {$state ->
  *[normal] {-contributions-uppercase} zatanzwe.
   [pending] Izi ni {-contributions-lowercase} watanze ariko ikaba itaremerwa.
   [declined] Izi ni {-contributions-lowercase} watanze ariko ikaba ifite
      ibibazo cyangwa amakosa. Kosora amakosa maze ugerageze nanone.
}
no-contribution-state = {$state ->
  *[normal] Nta {-contributions-lowercase} watanze
   [pending] Nta {-contributions-lowercase} iteramezwa
   [declined] Nta {-contributions-lowercase} yanzwe
}
contribution-summary = Ibyerekeye imisanzu watanze
contribution-summary-month = Ibyerekeye imisanzu watanze uyu mwaka ukurikije
  buri kwezi

contribution-method = Uburyo watanze umusanzu

### # contribution methods
contrib-bank = Kohereza kuri banki
contrib-cash = Amafaranga mu ntoki
contrib-momo = Mobile money/Amafaranga kuri telefoni
contrib-other = Ubundi buryo

## loans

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
}
loan-state-text = {$state ->
  *[normal] {-loans-uppercase} wasabye.
   [pending] Izi ni {-loans-lowercase} wasabye ariko zikaba zitaremerwa.
   [declined] Izi ni {-loans-lowercase} wasabye ariko zikaba zifite
      ibibazo cyangwa amakosa. Kosora amakosa maze ugerageze nanone.
}

no-loan-state = {$state ->
  *[normal] Nta nguzanyo wasabye
   [pending] Nta nguzanyo iteramezwa
   [declined] Nta nguzanyo yanzwe
}
loan-summary = Ibyerekeye inguzanyo wasabye
loan-summary-month = Ibyerekeye inguzanyo wasabye uyu mwaka ukurikije
  buri kwezi

# leader

## member

### titles
create-member = Gukora konti y'umunyamuryango
leader-dashboard = Ikibaho cy'abayobozi
leader = Ubuyobozi
members = Abanyamuryango
notifications = Amatangazo
groups = Amatsinda

### actions
submitting-member = Gukora konti y'umunyamuryango...

### fields
active = Irakora
deleted = Byarasibwe
