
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
