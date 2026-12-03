import type { VerbBook, VerbTables, VerbTense } from './types';

// Modern Greek: the 200 most used verbs with every tense. Each verb gives its
// principal parts – present, past (aorist), the stem for the future and the
// subjunctive (γράψω), and the imperative; the endings and the moving stress
// (έγραψα – γράψαμε) are worked out from them.

const PERSONS = ['εγώ', 'εσύ', 'αυτός / αυτή / αυτό', 'εμείς', 'εσείς', 'αυτοί / αυτές / αυτά'];

/** present | meaning | aorist (εγώ) | dependent (θα …) | imperative (εσύ, εσείς) | aorist (εμείς) if irregular | imperfect (εγώ) for -ω verbs */
const DATA = `
είμαι|to be||||ήμασταν|
έχω|to have|είχα|έχω|έχε,έχετε|είχαμε|
κάνω|to do, to make|έκανα|κάνω|κάνε,κάντε||έκανα
λέω|to say|είπα|πω|πες,πείτε|είπαμε|έλεγα
πάω|to go|πήγα|πάω|πήγαινε,πηγαίνετε|πήγαμε|πήγαινα
έρχομαι|to come|ήρθα|έρθω|έλα,ελάτε|ήρθαμε|
βλέπω|to see|είδα|δω|δες,δείτε|είδαμε|έβλεπα
ξέρω|to know|ήξερα|ξέρω||ξέραμε|ήξερα
θέλω|to want|θέλησα|θελήσω|||ήθελα
μπορώ|can|μπόρεσα|μπορέσω|||
δίνω|to give|έδωσα|δώσω|δώσε,δώστε||έδινα
παίρνω|to take|πήρα|πάρω|πάρε,πάρτε|πήραμε|έπαιρνα
τρώω|to eat|έφαγα|φάω|φάε,φάτε|φάγαμε|έτρωγα
πίνω|to drink|ήπια|πιω|πιες,πιείτε|ήπιαμε|έπινα
μιλάω|to speak|μίλησα|μιλήσω|μίλα,μιλήστε||
ακούω|to hear, to listen|άκουσα|ακούσω|άκου,ακούστε||άκουγα
γράφω|to write|έγραψα|γράψω|γράψε,γράψτε||έγραφα
διαβάζω|to read|διάβασα|διαβάσω|διάβασε,διαβάστε||διάβαζα
μένω|to live, to stay|έμεινα|μείνω|μείνε,μείνετε||έμενα
δουλεύω|to work|δούλεψα|δουλέψω|δούλεψε,δουλέψτε||δούλευα
αγαπάω|to love|αγάπησα|αγαπήσω|αγάπα,αγαπήστε||
βρίσκω|to find|βρήκα|βρω|βρες,βρείτε|βρήκαμε|έβρισκα
ψάχνω|to look for|έψαξα|ψάξω|ψάξε,ψάξτε||έψαχνα
αγοράζω|to buy|αγόρασα|αγοράσω|αγόρασε,αγοράστε||αγόραζα
πουλάω|to sell|πούλησα|πουλήσω|πούλα,πουλήστε||
πληρώνω|to pay|πλήρωσα|πληρώσω|πλήρωσε,πληρώστε||πλήρωνα
ανοίγω|to open|άνοιξα|ανοίξω|άνοιξε,ανοίξτε||άνοιγα
κλείνω|to close|έκλεισα|κλείσω|κλείσε,κλείστε||έκλεινα
αρχίζω|to begin|άρχισα|αρχίσω|άρχισε,αρχίστε||άρχιζα
τελειώνω|to finish|τελείωσα|τελειώσω|τελείωσε,τελειώστε||τελείωνα
περιμένω|to wait|περίμενα|περιμένω|περίμενε,περιμένετε|περιμέναμε|περίμενα
φεύγω|to leave|έφυγα|φύγω|φύγε,φύγετε||έφευγα
μπαίνω|to enter|μπήκα|μπω|μπες,μπείτε|μπήκαμε|έμπαινα
βγαίνω|to go out|βγήκα|βγω|βγες,βγείτε|βγήκαμε|έβγαινα
ανεβαίνω|to go up|ανέβηκα|ανέβω|ανέβα,ανεβείτε|ανεβήκαμε|ανέβαινα
κατεβαίνω|to go down|κατέβηκα|κατέβω|κατέβα,κατεβείτε|κατεβήκαμε|κατέβαινα
γυρίζω|to return, to turn|γύρισα|γυρίσω|γύρισε,γυρίστε||γύριζα
φτάνω|to arrive|έφτασα|φτάσω|φτάσε,φτάστε||έφτανα
ταξιδεύω|to travel|ταξίδεψα|ταξιδέψω|ταξίδεψε,ταξιδέψτε||ταξίδευα
οδηγώ|to drive|οδήγησα|οδηγήσω|οδήγησε,οδηγήστε||
περπατάω|to walk|περπάτησα|περπατήσω|περπάτα,περπατήστε||
τρέχω|to run|έτρεξα|τρέξω|τρέξε,τρέξτε||έτρεχα
κολυμπάω|to swim|κολύμπησα|κολυμπήσω|κολύμπα,κολυμπήστε||
χορεύω|to dance|χόρεψα|χορέψω|χόρεψε,χορέψτε||χόρευα
τραγουδάω|to sing|τραγούδησα|τραγουδήσω|τραγούδα,τραγουδήστε||
παίζω|to play|έπαιξα|παίξω|παίξε,παίξτε||έπαιζα
μαγειρεύω|to cook|μαγείρεψα|μαγειρέψω|μαγείρεψε,μαγειρέψτε||μαγείρευα
πλένω|to wash|έπλυνα|πλύνω|πλύνε,πλύντε||έπλενα
καθαρίζω|to clean|καθάρισα|καθαρίσω|καθάρισε,καθαρίστε||καθάριζα
κοιμάμαι|to sleep|κοιμήθηκα|κοιμηθώ|κοιμήσου,κοιμηθείτε|κοιμηθήκαμε|
ξυπνάω|to wake up|ξύπνησα|ξυπνήσω|ξύπνα,ξυπνήστε||
σηκώνομαι|to get up|σηκώθηκα|σηκωθώ|σήκω,σηκωθείτε|σηκωθήκαμε|
κάθομαι|to sit|κάθισα|καθίσω|κάθισε,καθίστε||
σκέφτομαι|to think|σκέφτηκα|σκεφτώ|σκέψου,σκεφτείτε|σκεφτήκαμε|
θυμάμαι|to remember|θυμήθηκα|θυμηθώ|θυμήσου,θυμηθείτε|θυμηθήκαμε|
ξεχνάω|to forget|ξέχασα|ξεχάσω|ξέχνα,ξεχάστε||
καταλαβαίνω|to understand|κατάλαβα|καταλάβω|κατάλαβε,καταλάβετε||καταλάβαινα
μαθαίνω|to learn|έμαθα|μάθω|μάθε,μάθετε||μάθαινα
διδάσκω|to teach|δίδαξα|διδάξω|δίδαξε,διδάξτε||δίδασκα
ρωτάω|to ask|ρώτησα|ρωτήσω|ρώτα,ρωτήστε||
απαντάω|to answer|απάντησα|απαντήσω|απάντα,απαντήστε||
εξηγώ|to explain|εξήγησα|εξηγήσω|εξήγησε,εξηγήστε||
βοηθάω|to help|βοήθησα|βοηθήσω|βοήθα,βοηθήστε||
χρειάζομαι|to need|χρειάστηκα|χρειαστώ||χρειαστήκαμε|
αρέσω|to please (to like)|άρεσα|αρέσω|||άρεσα
νομίζω|to think, to believe|νόμισα|νομίσω|||νόμιζα
πιστεύω|to believe|πίστεψα|πιστέψω|πίστεψε,πιστέψτε||πίστευα
ελπίζω|to hope|ήλπισα|ελπίσω|||ήλπιζα
φοβάμαι|to be afraid|φοβήθηκα|φοβηθώ|φοβήσου,φοβηθείτε|φοβηθήκαμε|
γελάω|to laugh|γέλασα|γελάσω|γέλα,γελάστε||
κλαίω|to cry|έκλαψα|κλάψω|κλάψε,κλάψτε||έκλαιγα
χαίρομαι|to be glad|χάρηκα|χαρώ||χαρήκαμε|
γίνομαι|to become|έγινα|γίνω|γίνε,γίνετε|γίναμε|
ζω|to live|έζησα|ζήσω|ζήσε,ζήστε||
πεθαίνω|to die|πέθανα|πεθάνω|||πέθαινα
γεννιέμαι|to be born|γεννήθηκα|γεννηθώ||γεννηθήκαμε|
μεγαλώνω|to grow up|μεγάλωσα|μεγαλώσω|μεγάλωσε,μεγαλώστε||μεγάλωνα
αλλάζω|to change|άλλαξα|αλλάξω|άλλαξε,αλλάξτε||άλλαζα
στέλνω|to send|έστειλα|στείλω|στείλε,στείλτε||έστελνα
φέρνω|to bring|έφερα|φέρω|φέρε,φέρτε||έφερνα
βάζω|to put|έβαλα|βάλω|βάλε,βάλτε||έβαζα
αφήνω|to leave, to let|άφησα|αφήσω|άφησε,αφήστε||άφηνα
κρατάω|to hold, to keep|κράτησα|κρατήσω|κράτα,κρατήστε||
χάνω|to lose|έχασα|χάσω|χάσε,χάστε||έχανα
κερδίζω|to win|κέρδισα|κερδίσω|κέρδισε,κερδίστε||κέρδιζα
δείχνω|to show|έδειξα|δείξω|δείξε,δείξτε||έδειχνα
τηλεφωνώ|to phone|τηλεφώνησα|τηλεφωνήσω|τηλεφώνησε,τηλεφωνήστε||
γνωρίζω|to know, to meet|γνώρισα|γνωρίσω|γνώρισε,γνωρίστε||γνώριζα
συναντάω|to meet|συνάντησα|συναντήσω|συνάντα,συναντήστε||
επισκέπτομαι|to visit|επισκέφτηκα|επισκεφτώ|επισκέψου,επισκεφτείτε|επισκεφτήκαμε|
καλώ|to call, to invite|κάλεσα|καλέσω|κάλεσε,καλέστε||
προσκαλώ|to invite|προσκάλεσα|προσκαλέσω|προσκάλεσε,προσκαλέστε||
φιλάω|to kiss|φίλησα|φιλήσω|φίλα,φιλήστε||
αγκαλιάζω|to hug|αγκάλιασα|αγκαλιάσω|αγκάλιασε,αγκαλιάστε||αγκάλιαζα
παντρεύομαι|to marry|παντρεύτηκα|παντρευτώ||παντρευτήκαμε|
χωρίζω|to separate|χώρισα|χωρίσω|χώρισε,χωρίστε||χώριζα
ετοιμάζω|to prepare|ετοίμασα|ετοιμάσω|ετοίμασε,ετοιμάστε||ετοίμαζα
κόβω|to cut|έκοψα|κόψω|κόψε,κόψτε||έκοβα
σπάω|to break|έσπασα|σπάσω|σπάσε,σπάστε||
φτιάχνω|to make, to fix|έφτιαξα|φτιάξω|φτιάξε,φτιάξτε||έφτιαχνα
χτίζω|to build|έχτισα|χτίσω|χτίσε,χτίστε||έχτιζα
ζωγραφίζω|to paint|ζωγράφισα|ζωγραφίσω|ζωγράφισε,ζωγραφίστε||ζωγράφιζα
σχεδιάζω|to plan, to draw|σχεδίασα|σχεδιάσω|σχεδίασε,σχεδιάστε||σχεδίαζα
αποφασίζω|to decide|αποφάσισα|αποφασίσω|αποφάσισε,αποφασίστε||αποφάσιζα
διαλέγω|to choose|διάλεξα|διαλέξω|διάλεξε,διαλέξτε||διάλεγα
προσπαθώ|to try|προσπάθησα|προσπαθήσω|προσπάθησε,προσπαθήστε||
δοκιμάζω|to try, to taste|δοκίμασα|δοκιμάσω|δοκίμασε,δοκιμάστε||δοκίμαζα
συνεχίζω|to continue|συνέχισα|συνεχίσω|συνέχισε,συνεχίστε||συνέχιζα
σταματάω|to stop|σταμάτησα|σταματήσω|σταμάτα,σταματήστε||
μετακομίζω|to move house|μετακόμισα|μετακομίσω|||μετακόμιζα
νοικιάζω|to rent|νοίκιασα|νοικιάσω|νοίκιασε,νοικιάστε||νοίκιαζα
δανείζω|to lend|δάνεισα|δανείσω|δάνεισε,δανείστε||δάνειζα
κλείνω_|to book|||||
χαιρετάω|to greet|χαιρέτησα|χαιρετήσω|χαιρέτα,χαιρετήστε||
ευχαριστώ|to thank|ευχαρίστησα|ευχαριστήσω|||
συγχωρώ|to forgive|συγχώρεσα|συγχωρέσω|συγχώρεσε,συγχωρέστε||
γιορτάζω|to celebrate|γιόρτασα|γιορτάσω|γιόρτασε,γιορτάστε||γιόρταζα
ξεκουράζομαι|to rest|ξεκουράστηκα|ξεκουραστώ|ξεκουράσου,ξεκουραστείτε|ξεκουραστήκαμε|
περνάω|to pass, to spend|πέρασα|περάσω|πέρνα,περάστε||
πετάω|to fly, to throw|πέταξα|πετάξω|πέτα,πετάξτε||
πέφτω|to fall|έπεσα|πέσω|πέσε,πέστε||έπεφτα
βρέχει|it rains|έβρεξε|βρέξει|||
χιονίζει|it snows|χιόνισε|χιονίσει|||
φοράω|to wear|φόρεσα|φορέσω|φόρα,φορέστε||
ντύνομαι|to get dressed|ντύθηκα|ντυθώ|ντύσου,ντυθείτε|ντυθήκαμε|
μοιράζομαι|to share|μοιράστηκα|μοιραστώ||μοιραστήκαμε|
κουράζομαι|to get tired|κουράστηκα|κουραστώ||κουραστήκαμε|
αρρωσταίνω|to fall ill|αρρώστησα|αρρωστήσω|||αρρώσταινα
μετράω|to count|μέτρησα|μετρήσω|μέτρα,μετρήστε||
ζητάω|to ask for|ζήτησα|ζητήσω|ζήτα,ζητήστε||
προτιμάω|to prefer|προτίμησα|προτιμήσω|||
χρησιμοποιώ|to use|χρησιμοποίησα|χρησιμοποιήσω|χρησιμοποίησε,χρησιμοποιήστε||
μεταφράζω|to translate|μετέφρασα|μεταφράσω|μετάφρασε,μεταφράστε||μετέφραζα
επαναλαμβάνω|to repeat|επανέλαβα|επαναλάβω|επανάλαβε,επαναλάβετε||επαναλάμβανα
υπόσχομαι|to promise|υποσχέθηκα|υποσχεθώ||υποσχεθήκαμε|
πονάω|to hurt|πόνεσα|πονέσω|||
ακολουθώ|to follow|ακολούθησα|ακολουθήσω|ακολούθησε,ακολουθήστε||
κουβαλάω|to carry|κουβάλησα|κουβαλήσω|κουβάλα,κουβαλήστε||
σπρώχνω|to push|έσπρωξα|σπρώξω|σπρώξε,σπρώξτε||έσπρωχνα
τραβάω|to pull|τράβηξα|τραβήξω|τράβα,τραβήξτε||
πιάνω|to catch, to grab|έπιασα|πιάσω|πιάσε,πιάστε||έπιανα
ρίχνω|to throw|έριξα|ρίξω|ρίξε,ρίξτε||έριχνα
σώζω|to save|έσωσα|σώσω|σώσε,σώστε||έσωζα
προστατεύω|to protect|προστάτεψα|προστατέψω|προστάτεψε,προστατέψτε||προστάτευα
κλέβω|to steal|έκλεψα|κλέψω|||έκλεβα
κρύβω|to hide|έκρυψα|κρύψω|κρύψε,κρύψτε||έκρυβα
ψήνω|to grill, to bake|έψησα|ψήσω|ψήσε,ψήστε||έψηνα
μυρίζω|to smell|μύρισα|μυρίσω|μύρισε,μυρίστε||μύριζα
αισθάνομαι|to feel|αισθάνθηκα|αισθανθώ||αισθανθήκαμε|
νιώθω|to feel|ένιωσα|νιώσω|||ένιωθα
ονειρεύομαι|to dream|ονειρεύτηκα|ονειρευτώ||ονειρευτήκαμε|
ανησυχώ|to worry|ανησύχησα|ανησυχήσω|||
θυμώνω|to get angry|θύμωσα|θυμώσω|||θύμωνα
λείπω|to be missing, to be away|έλειψα|λείψω|||έλειπα
γεμίζω|to fill|γέμισα|γεμίσω|γέμισε,γεμίστε||γέμιζα
αδειάζω|to empty|άδειασα|αδειάσω|άδειασε,αδειάστε||άδειαζα
χαρίζω|to give (a gift)|χάρισα|χαρίσω|χάρισε,χαρίστε||χάριζα
στρίβω|to turn|έστριψα|στρίψω|στρίψε,στρίψτε||έστριβα
σβήνω|to switch off, to erase|έσβησα|σβήσω|σβήσε,σβήστε||έσβηνα
ανάβω|to switch on, to light|άναψα|ανάψω|άναψε,ανάψτε||άναβα
εργάζομαι|to work|εργάστηκα|εργαστώ||εργαστήκαμε|
σπουδάζω|to study (at university)|σπούδασα|σπουδάσω|σπούδασε,σπουδάστε||σπούδαζα
ψωνίζω|to go shopping|ψώνισα|ψωνίσω|ψώνισε,ψωνίστε||ψώνιζα
παραγγέλνω|to order|παρήγγειλα|παραγγείλω|παράγγειλε,παραγγείλτε||παρήγγελνα
ενδιαφέρομαι|to be interested|ενδιαφέρθηκα|ενδιαφερθώ||ενδιαφερθήκαμε|
απολαμβάνω|to enjoy|απόλαυσα|απολαύσω|απόλαυσε,απολαύστε||απολάμβανα
κοιτάζω|to look at|κοίταξα|κοιτάξω|κοίταξε,κοιτάξτε||κοίταζα
χαμογελάω|to smile|χαμογέλασα|χαμογελάσω|χαμογέλα,χαμογελάστε||
φωνάζω|to shout, to call|φώναξα|φωνάξω|φώναξε,φωνάξτε||φώναζα
ακουμπάω|to touch|ακούμπησα|ακουμπήσω|ακούμπα,ακουμπήστε||
ανεβάζω|to raise, to upload|ανέβασα|ανεβάσω|ανέβασε,ανεβάστε||ανέβαζα
κατεβάζω|to lower, to download|κατέβασα|κατεβάσω|κατέβασε,κατεβάστε||κατέβαζα
συμφωνώ|to agree|συμφώνησα|συμφωνήσω|||
διαφωνώ|to disagree|διαφώνησα|διαφωνήσω|||
συζητάω|to discuss|συζήτησα|συζητήσω|συζήτα,συζητήστε||
λύνω|to solve|έλυσα|λύσω|λύσε,λύστε||έλυνα
μοιάζω|to look like|έμοιασα|μοιάσω|||έμοιαζα
ταιριάζω|to suit, to match|ταίριαξα|ταιριάξω|||ταίριαζα
φυτεύω|to plant|φύτεψα|φυτέψω|φύτεψε,φυτέψτε||φύτευα
κοστίζω|to cost|κόστισα|κοστίσω|||κόστιζα
τρομάζω|to be frightened|τρόμαξα|τρομάξω|||τρόμαζα
εμφανίζομαι|to appear|εμφανίστηκα|εμφανιστώ||εμφανιστήκαμε|
εξαφανίζομαι|to disappear|εξαφανίστηκα|εξαφανιστώ||εξαφανιστήκαμε|
κρυώνω|to be cold|κρύωσα|κρυώσω|||κρύωνα
ζεσταίνομαι|to be hot|ζεστάθηκα|ζεσταθώ||ζεσταθήκαμε|
πεινάω|to be hungry|πείνασα|πεινάσω|||
διψάω|to be thirsty|δίψασα|διψάσω|||
βιάζομαι|to be in a hurry|βιάστηκα|βιαστώ|βιάσου,βιαστείτε|βιαστήκαμε|
αργώ|to be late|άργησα|αργήσω|||
ξεκινάω|to start out|ξεκίνησα|ξεκινήσω|ξεκίνα,ξεκινήστε||
πετυχαίνω|to succeed|πέτυχα|πετύχω|||πετύχαινα
αποτυγχάνω|to fail|απέτυχα|αποτύχω|||αποτύγχανα
φτάνω_|x|||||
ελέγχω|to check|έλεγξα|ελέγξω|έλεγξε,ελέγξτε||έλεγχα
παρκάρω|to park|πάρκαρα|παρκάρω|πάρκαρε,παρκάρετε|παρκάραμε|πάρκαρα
κλειδώνω|to lock|κλείδωσα|κλειδώσω|κλείδωσε,κλειδώστε||κλείδωνα
φωτογραφίζω|to photograph|φωτογράφισα|φωτογραφίσω|φωτογράφισε,φωτογραφίστε||φωτογράφιζα
ξοδεύω|to spend|ξόδεψα|ξοδέψω|ξόδεψε,ξοδέψτε||ξόδευα
μαζεύω|to collect|μάζεψα|μαζέψω|μάζεψε,μαζέψτε||μάζευα
κρέμομαι|to hang|κρεμάστηκα|κρεμαστώ||κρεμαστήκαμε|
σέβομαι|to respect|σεβάστηκα|σεβαστώ||σεβαστήκαμε|
παίρνω_|x|||||
γνωρίζομαι|to get acquainted|γνωρίστηκα|γνωριστώ||γνωριστήκαμε|
`;

type Entry = { verb: string; meaning: string; aorist: string; dependent: string; imperative: string[]; aorist1pl?: string; imperfect?: string };

const ENTRIES: Entry[] = DATA.trim().split('\n').map((line) => line.split('|')).filter(([verb, meaning]) => meaning && !verb.endsWith('_'))
  .map(([verb, meaning, aorist, dependent, imperative, aorist1pl, imperfect]) => ({
    verb, meaning, aorist, dependent, imperative: imperative ? imperative.split(',') : [], aorist1pl: aorist1pl || undefined, imperfect: imperfect || undefined,
  }));

const VERBS = ENTRIES.slice(0, 200);

// ---- Stress helpers --------------------------------------------------------------

const PLAIN: Record<string, string> = { ά: 'α', έ: 'ε', ή: 'η', ί: 'ι', ό: 'ο', ύ: 'υ', ώ: 'ω', ΐ: 'ϊ', ΰ: 'ϋ' };
const TONOS: Record<string, string> = { α: 'ά', ε: 'έ', η: 'ή', ι: 'ί', ο: 'ό', υ: 'ύ', ω: 'ώ' };
const unaccent = (word: string) => [...word].map((char) => PLAIN[char] ?? char).join('');
const DIPHTHONGS = ['αι', 'ει', 'οι', 'ου', 'υι', 'αυ', 'ευ', 'ηυ'];

/** Vowel groups (syllable nuclei) as [start, length]. */
function nuclei(word: string): [number, number][] {
  const out: [number, number][] = [];
  for (let index = 0; index < word.length; index++) {
    if (!'αεηιουωϊϋ'.includes(word[index])) continue;
    const pair = word.slice(index, index + 2);
    if (DIPHTHONGS.includes(pair)) { out.push([index, 2]); index++; } else out.push([index, 1]);
  }
  return out;
}

/** Puts the stress on the syllable `fromEnd` (1 = last, 3 = antepenult). */
function stress(word: string, fromEnd: number): string {
  const plain = unaccent(word);
  const groups = nuclei(plain);
  if (groups.length < 2) return plain;
  const [start, length] = groups[Math.max(0, groups.length - fromEnd)];
  const at = length === 2 ? start + 1 : start;
  return plain.slice(0, at) + (TONOS[plain[at]] ?? plain[at]) + plain.slice(at + 1);
}

// ---- Conjugation -------------------------------------------------------------------

type Kind = 'A' | 'B1' | 'B2' | 'mai' | 'amai' | 'impersonal' | 'eimai';

function kindOf(verb: string): Kind {
  if (verb === 'είμαι') return 'eimai';
  if (/ει$/.test(verb)) return 'impersonal';
  if (/άμαι$|ιέμαι$/.test(verb)) return 'amai';
  if (/ομαι$/.test(verb)) return 'mai';
  if (/άω$/.test(verb) || verb === 'λέω' || verb === 'τρώω' || verb === 'κλαίω' || verb === 'ακούω') return verb.endsWith('άω') ? 'B1' : 'A';
  if (/ώ$/.test(verb)) return 'B2';
  return 'A';
}

function present(entry: Entry, kind: Kind): string[] {
  const verb = entry.verb;
  const special: Record<string, string[]> = {
    είμαι: ['είμαι', 'είσαι', 'είναι', 'είμαστε', 'είστε', 'είναι'],
    λέω: ['λέω', 'λες', 'λέει', 'λέμε', 'λέτε', 'λένε'],
    τρώω: ['τρώω', 'τρως', 'τρώει', 'τρώμε', 'τρώτε', 'τρώνε'],
    κλαίω: ['κλαίω', 'κλαις', 'κλαίει', 'κλαίμε', 'κλαίτε', 'κλαίνε'],
    ακούω: ['ακούω', 'ακούς', 'ακούει', 'ακούμε', 'ακούτε', 'ακούνε'],
    πάω: ['πάω', 'πας', 'πάει', 'πάμε', 'πάτε', 'πάνε'],
    ζω: ['ζω', 'ζεις', 'ζει', 'ζούμε', 'ζείτε', 'ζουν'],
    γεννιέμαι: ['γεννιέμαι', 'γεννιέσαι', 'γεννιέται', 'γεννιόμαστε', 'γεννιέστε', 'γεννιούνται'],
  };
  if (special[verb]) return special[verb];
  switch (kind) {
    case 'A': { const stem = verb.slice(0, -1); return ['ω', 'εις', 'ει', 'ουμε', 'ετε', 'ουν'].map((ending) => stem + ending); }
    case 'B1': { const stem = verb.slice(0, -2); return ['άω', 'άς', 'άει', 'άμε', 'άτε', 'άνε'].map((ending) => stem + ending); }
    case 'B2': { const stem = verb.slice(0, -1); return ['ώ', 'είς', 'εί', 'ούμε', 'είτε', 'ούν'].map((ending) => stem + ending); }
    case 'mai': {
      const stem = verb.slice(0, -4);
      return [verb, stem + 'εσαι', stem + 'εται', unaccent(stem) + 'όμαστε', stem + 'εστε', stem + 'ονται'];
    }
    case 'amai': {
      const stem = verb.slice(0, -4);
      return [verb, stem + 'άσαι', stem + 'άται', stem + 'όμαστε', stem + 'άστε', stem + 'ούνται'];
    }
    default: return [verb];
  }
}

function imperfect(entry: Entry, kind: Kind, forms: string[]): string[] {
  if (kind === 'eimai') return ['ήμουν', 'ήσουν', 'ήταν', 'ήμασταν', 'ήσασταν', 'ήταν'];
  if ((kind === 'B1' || kind === 'B2') && !entry.imperfect) {
    const stem = unaccent(entry.verb.replace(/(άω|ώ)$/, ''));
    return ['ούσα', 'ούσες', 'ούσε', 'ούσαμε', 'ούσατε', 'ούσαν'].map((ending) => stem + ending);
  }
  if (kind === 'mai' || kind === 'amai') {
    const stem = unaccent(entry.verb.replace(/(ομαι|άμαι|ιέμαι)$/, entry.verb.endsWith('ιέμαι') ? 'ι' : ''));
    return [stem + 'όμουν', stem + 'όσουν', stem + 'όταν', stem + 'όμασταν', stem + 'όσασταν', kind === 'amai' ? stem + 'όνταν' : stress(stem + 'ονταν', 3)];
  }
  if (kind === 'impersonal') return [];
  const first = entry.imperfect ?? forms[0].replace(/ω$/, 'α');
  const stem = first.slice(0, -1);
  // With an augment (έγραφα) the plural uses the present stem (γράφαμε); otherwise the past stem (πηγαίναμε).
  const augmented = /^[έή]/.test(first) && !/^[έή]/.test(forms[0]);
  const plainStem = augmented ? first.slice(1, -1) : stem;
  return [first, stem + 'ες', stem + 'ε', stress(plainStem + 'αμε', 3), stress(plainStem + 'ατε', 3), stem + 'αν'];
}

function aorist(entry: Entry): string[] {
  const stem = entry.aorist.slice(0, -1);
  const we = entry.aorist1pl ?? stress(entry.dependent.replace(/ω$/, '') + 'αμε', 3);
  const you = we.replace(/αμε$/, 'ατε');
  return [entry.aorist, stem + 'ες', stem + 'ε', we, you, stem + 'αν'];
}

function dependentForms(dependent: string): string[] {
  const special: Record<string, string[]> = {
    φάω: ['φάω', 'φας', 'φάει', 'φάμε', 'φάτε', 'φάνε'],
    πάω: ['πάω', 'πας', 'πάει', 'πάμε', 'πάτε', 'πάνε'],
  };
  if (special[dependent]) return special[dependent];
  if (/^[^αεηιουωάέήίόύώ]*[αεηιουω]*ω$/.test(dependent) && nuclei(unaccent(dependent)).length === 1) {
    // δω, πω, βρω, βγω, μπω, πιω: monosyllables take no accent.
    const stem = dependent.slice(0, -1);
    return [dependent, stem + 'εις', stem + 'ει', stem + 'ούμε', stem + 'είτε', stem + 'ουν'];
  }
  if (dependent.endsWith('ώ')) {
    const stem = dependent.slice(0, -1);
    return ['ώ', 'είς', 'εί', 'ούμε', 'είτε', 'ούν'].map((ending) => stem + ending);
  }
  const stem = dependent.slice(0, -1);
  return ['ω', 'εις', 'ει', 'ουμε', 'ετε', 'ουν'].map((ending) => stem + ending);
}

export function conjugate(verb: string): VerbTables {
  const entry = ENTRIES.find((item) => item.verb === verb)!;
  const kind = kindOf(verb);
  const rows = (list: string[], prefix = ''): [string, string][] => list.map((form, index) => [PERSONS[index], prefix + form]);
  if (kind === 'impersonal') {
    const one = (name: string, hint: string, form: string): VerbTense => ({ name, hint, rows: [['αυτό', form]] });
    const dep = entry.dependent;
    return {
      infinitive: verb, meaning: entry.meaning, extra: [],
      tenses: [
        one('Ενεστώτας', 'present', verb), one('Αόριστος', 'simple past', entry.aorist),
        one('Μέλλοντας', 'will', `θα ${dep}`), one('Παρακείμενος', 'has done', `έχει ${dep}`),
      ],
    };
  }
  const presentForms = present(entry, kind);
  const tenses: VerbTense[] = [{ name: 'Ενεστώτας', hint: 'present', rows: rows(presentForms) }];
  const past = imperfect(entry, kind, presentForms);
  if (past.length) tenses.push({ name: 'Παρατατικός', hint: 'used to / was doing', rows: rows(past) });
  if (kind === 'eimai') {
    tenses.push({ name: 'Μέλλοντας', hint: 'will', rows: rows(presentForms, 'θα ') });
  } else {
    const dependent = dependentForms(entry.dependent);
    const participle = dependent[2];
    tenses.push(
      { name: 'Αόριστος', hint: 'simple past (once, finished)', rows: rows(aorist(entry)) },
      { name: 'Μέλλοντας εξακολουθητικός', hint: 'will (repeatedly, in progress)', rows: rows(presentForms, 'θα ') },
      { name: 'Μέλλοντας στιγμιαίος', hint: 'will (once)', rows: rows(dependent, 'θα ') },
      { name: 'Παρακείμενος', hint: 'have done', rows: rows(['έχω', 'έχεις', 'έχει', 'έχουμε', 'έχετε', 'έχουν'].map((aux) => `${aux} ${participle}`)) },
      { name: 'Υπερσυντέλικος', hint: 'had done', rows: rows(['είχα', 'είχες', 'είχε', 'είχαμε', 'είχατε', 'είχαν'].map((aux) => `${aux} ${participle}`)) },
      { name: 'Υποτακτική', hint: 'that … / to … (να)', rows: rows(dependent, 'να ') },
      { name: 'Υποθετική', hint: 'would', rows: rows(past.length ? past : presentForms, 'θα ') },
    );
    if (entry.imperative.length) {
      tenses.push({ name: 'Προστακτική', hint: 'commands', rows: [['εσύ', `${entry.imperative[0]}!`], ['εσείς', `${entry.imperative[1]}!`], ['όχι (μη)', `${/^([αεηιουωάέήίόύώ]|[κπτξψ]|μπ|ντ|γκ|τσ|τζ)/.test(dependent[1]) ? 'μην' : 'μη'} ${dependent[1]}!`]] });
    }
  }
  return { infinitive: verb, meaning: entry.meaning, extra: [['Αόριστος', entry.aorist]], tenses };
}

export const greekVerbs: VerbBook = {
  verbs: VERBS.map((entry) => [entry.verb, entry.meaning]),
  conjugate,
  ambiguous: ['να', 'θα', 'είναι'],
};
