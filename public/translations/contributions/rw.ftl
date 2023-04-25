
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
  *[normal] {-contributions-uppercase}
   [pending] {-contributions-uppercase} buteramezwa
   [declined] {-contributions-uppercase} bwanzwe
   [new] {-contributions-uppercase} bushya
   [updated] {-contributions-uppercase} bwahinduwe
   [approved] {-contributions-uppercase} bwemejwe
   [monthly] {-contributions-uppercase} buri kwezi ugereranije
   [total] {-contributions-uppercase} bwose
   [monthly-total] {-contributions-uppercase} bwose uku kwezi
   [monthly-approved] {-contributions-uppercase} bwemejwe uku kwezi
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

all-contributions = Ubwizigame bwose
actions = Actions
