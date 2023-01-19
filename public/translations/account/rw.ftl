# general
group = Itsinda
group-leader = Umuyobozi w'Itsinda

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

### genders
male = Gabo
female = Gore
other = Ibindi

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

info-text = {$entity ->
 *[member] Ibyerekeye abanyamuryango
  [contribution] Ibyerekeye ubwizigame
  [loan] Ibyerekeye inguzanyu
}

active-members = Abanyamuryango bemejwe
inactive-members = Abanyamuryango bataremezwa
view-all-active-members = Reba banyamuryango bemejwe bose
view-all-inactive-members = Reba abanyamuryango bataremezwa bose

member-title = {$filter ->
 *[all] Konti z'banyamuryango bose
  [active] Konti z'banyamuryango bemejwe
  [inactive] Konti z'abanyamuryango bataremezwa
  [deleted] Konti z'abanyamuryango zasibwe
}

show-member = {$filter ->
 *[all] Erekana konti z'banyamuryango bose
  [active] Erekana konti z'banyamuryango bemejwe gusa
  [inactive] Erekana konti z'abanyamuryango bataremezwa gusa
  [deleted] Erekana konti z'abanyamuryango zasibwe gusa
}

update = Guhindura
updating = Guhindura...

empty-member-search = Nta banyamuryango bubahiriza ibyo washatse
no-members = Nta banyamuryango

search = Shakisha

all-filter = Bose
all-many-filter = Byose
active-filter = Bemejwe
inactive-filter = Bataremezwa

edit-member = Hindura ibyerekeye umunyamuryango

joined = Itariki umunyamuryango yinjiriye itsinda

country = Igihugu
province = Intara
district = Akarere
sector = Umurenge
cell = Akagari
village = Umudugudu
