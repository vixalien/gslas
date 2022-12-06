
## contributions

### vars
-contributions-lowercase = ubwizigame
-contributions-uppercase = Ubwizigame

### titles
contributions = {$capitalization ->
  *[uppercase] {-contributions-uppercase}
   [lowercase] {-contributions-lowercase}
}
contribution-history = Ubwizigame bwose
edit-contribution = Hindura ubwizigame
view-contribution = Ubwizigame
view-contributions = {$format ->
  *[normal] Reba ubwizigame
   [brief] Reba
}
update-contribution = Guhindura ubwizigame

### actions
submitting-contribution = "Kwizigamira..."
submitting-update-contribution = Guhindura ubwizigame...

contribute = {$format ->
  *[normal] Izigamire
   [brief] Izigamire
   [title] Izigamire
   [action] Kwizigamira
}

### text
contribution-data = Ibyerekeye ubwizigame bwawe
contributions-month = Kwizigama uku kwezi
contributed-money-month = Amafaranga wizigamye uku kwezi

### # state
contribution-state = {$state ->
  *[normal] ${-contributions-uppercase}
   [pending] {-contributions-uppercase} buteramezwa
   [declined] {-contributions-uppercase} bwanzwe
   [new] {-contributions-uppercase} bushya
   [updated] {-contributions-uppercase} bwahinduwe
}
contribution-state-text = {$state ->
  *[normal] {-contributions-uppercase} bwatanzwe.
   [pending] Ubu ni {-contributions-lowercase} watanze ariko bukaba butaremerwa.
   [declined] Ubu ni {-contributions-lowercase} watanze ariko bukaba bufite
      ibibazo cyangwa amakosa. Kosora amakosa maze ugerageze nanone.
}
no-contribution-state = {$state ->
  *[normal] Nta bwizigame watanze
   [pending] Nta bwizigame buteramezwa
   [declined] Nta bwizigame bwanzwe
}
contribution-summary = Ibyerekeye ubwizigame watanze
contribution-summary-text = Ibyerekeye ubwizigame uyu mwaka ukurikije
  buri kwezi

contribution-method = Uburyo wizigamye

### # contribution methods
contrib-bank = Kohereza kuri banki
contrib-cash = Amafaranga mu ntoki
contrib-momo = Mobile money/Amafaranga kuri telefoni
contrib-other = Ubundi buryo

contributions-this-month = Ubwizigame uku kwezi

nothing = Ntakintu na kimwe gihari

filter-by-member = Nonosora ukurikije umunyamuryango
filter-by-status = Nonosora ukurikije icyiciro

approving = Kwemeza...
rejecting = Rejecting...
cancel = Subira inyuma
approve-title = {$entity ->
 *[contribution] Kwemeza ubwizigame
  [loan] Kwemeza inguzanyo
  [deposit] Kwemeza ubwishyu
}
approve-text = {$entity ->
 *[contribution] Ese urashaka kwemeza buno bwizigame koko?
  [loan] Ese urashaka kwemeza ino nguzanyo koko?
  [deposit] Ese urashaka kwemeza ubu bwishyu koko?
}
reject-title = {$entity ->
 *[contribution] Kwanga ubwizigame
  [loan] Kwanga inguzanyo
  [deposit] Kwanga ubwishyu
}
reject-text = {$entity ->
 *[contribution] Ese urashaka kwanga buno bwizigame koko? Niba koko ushaka kubwanga, tanga impamvu ubwanze.
  [loan] Ese urashaka kwanga ino nguzanyo koko? Niba koko ushaka kuyanga, tanga impamvu uyanze.
  [deposit] Ese urashaka kwanga ubu bwishyu koko? Niba koko ushaka kubwanga, tanga impamvu uyanze.
}
reason-why-rejected = {$entity ->
 *[contribution] Impamvu yatumye wanga ubwizigame
  [loan] Impamvu yatumye wanga inguzanyo
  [deposit] Impamvu yatumye wanga ubwishyu
}

all-contributions = Ubwizigame bwose
actions = Actions
