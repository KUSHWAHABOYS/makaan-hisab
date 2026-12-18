/* ===== English dictionary (Hindi source text → English). Unknown words fall back to transliteration. ===== */
const EN = Object.assign(Object.create(null), {
  'हि': 'हि', 'और': 'and', 'सब': 'All', 'को': 'to', 'के': 'of', 'है': 'is', 'या': 'or', 'से': 'from', 'का': 'of', 'की': 'of', 'में': 'in', 'पर': 'on',
  // months & numbers
  'जन': 'Jan', 'फ़र': 'Feb', 'मार्च': 'Mar', 'अप्रै': 'Apr', 'मई': 'May', 'जून': 'Jun', 'जुला': 'Jul', 'अग': 'Aug', 'सित': 'Sep', 'अक्टू': 'Oct', 'नव': 'Nov', 'दिस': 'Dec',
  'लाख': 'lakh', 'करोड़': 'crore', 'हज़ार': 'thousand', 'रुपये': 'rupees', 'प्रति': 'per',
  // units
  'नग': 'pc', 'सेट': 'set', 'फुट': 'ft', 'दिन': 'days', 'बोरी': 'bags', 'किलो': 'kg', 'लीटर': 'litre', 'पीस': 'pcs', 'ट्रॉली': 'trolley', 'पॉइंट': 'points', 'डिब्बे': 'cans',
  'वर्ग फुट': 'sq ft', 'घन फुट': 'cu ft', 'रनिंग फुट': 'running ft',
  // states & tiers
  'असम': 'Assam', 'गोवा': 'Goa', 'केरल': 'Kerala', 'बिहार': 'Bihar', 'ओडिशा': 'Odisha', 'झारखंड': 'Jharkhand', 'दिल्ली': 'Delhi', 'गुजरात': 'Gujarat', 'हरियाणा': 'Haryana', 'कर्नाटक': 'Karnataka',
  'राजस्थान': 'Rajasthan', 'तेलंगाना': 'Telangana', 'छत्तीसगढ़': 'Chhattisgarh', 'उत्तराखंड': 'Uttarakhand', 'महाराष्ट्र': 'Maharashtra', 'मध्य प्रदेश': 'Madhya Pradesh', 'उत्तर प्रदेश': 'Uttar Pradesh',
  'आंध्र प्रदेश': 'Andhra Pradesh', 'पश्चिम बंगाल': 'West Bengal', 'हिमाचल प्रदेश': 'Himachal Pradesh', 'पंजाब / चंडीगढ़': 'Punjab / Chandigarh', 'तमिलनाडु / पुडुचेरी': 'Tamil Nadu / Puducherry',
  'अंडमान / लक्षद्वीप': 'Andaman / Lakshadweep', 'जम्मू-कश्मीर / लद्दाख': 'Jammu & Kashmir / Ladakh', 'पूर्वोत्तर (अन्य': 'Northeast (others', 'दिल्ली NCR': 'Delhi NCR', 'NCR': 'NCR',
  'गाँव / कस्बा': 'Village / small town', 'छोटा शहर': 'Small city', 'बड़ा शहर': 'Big city', 'महानगर': 'Metro', 'उत्तर भारत का छोटा शहर': 'a small city in North India',
  // quality
  'साधारण': 'Basic', 'अच्छा': 'Good', 'बढ़िया': 'Premium',
  // nav & titles
  'होम': 'Home', 'काम': 'Work', 'बजट': 'Budget', 'नक्शा': 'Plan', 'मुख्य मेनू': 'Main menu', 'मकान हिसाब': 'House Ledger', 'मेरा मकान': 'My house', 'खुल रहा है': 'Opening', 'खुल रहा है…': 'Opening…',
  'मकान हिसाब-किताब, बजट, ठेकेदार-मिस्त्री का खाता, सामान, हाज़िरी': 'House accounts, budget, contractor and mason ledger, materials, attendance',
  'मकान बनाने का पूरा हिसाब: हर काम का खाता, बजट अंदाज़ा, मिस्त्री-लेबर की हाज़िरी, बोलकर एंट्री': 'Complete house construction accounts: a ledger per job, budget estimate, mason and labour attendance, voice entry',
  // stages
  'मिट्टी भराई': 'Earth filling', 'नींव': 'Foundation', 'कुर्सी व': 'Plinth &', 'कुर्सी': 'Plinth', 'प्लिंथ बीम': 'Plinth beam', 'दीवार चिनाई': 'Brickwork', 'लिंटर, बैंड': 'Lintel, band', 'छत ढलाई': 'Roof slab', 'सीढ़ी': 'Stairs',
  'प्लास्टर': 'Plaster', 'फ़र्श व टाइल': 'Flooring & tiles', 'बिजली व वायरिंग': 'Electrical & wiring', 'पानी व प्लंबिंग': 'Water & plumbing', 'शौचालय व बाथरूम': 'Toilet & bathroom',
  'दरवाज़े व खिड़की': 'Doors & windows', 'ग्रिल, रेलिंग, गेट': 'Grill, railing, gate', 'पुट्टी व पेंट': 'Putty & paint', 'रसोई': 'Kitchen', 'बाउंड्री व बाहर का काम': 'Boundary & outside work', 'फुटकर व अन्य': 'Misc & other',
  'खुदाई समेत': 'incl. digging', 'कॉलम-फ़ुटिंग': 'Column footing', 'भराई, कुटाई': 'filling, ramming', 'अंदर की भराई': 'Inside filling', 'कॉलम, बीम, लिंटर': 'Columns, beams, lintel', 'ऊपर की छत': 'Top roof',
  'अंदर का प्लास्टर': 'Inside plaster', 'बाहर का प्लास्टर': 'Outside plaster', 'अंदर पेंट': 'Inside paint', 'बाहर पेंट': 'Outside paint', 'वाटरप्रूफ़िंग': 'Waterproofing', 'ढलाई के दिन': 'Casting days',
  // items
  'सीमेंट': 'Cement', 'सरिया': 'Steel bars', 'ईंट': 'Bricks', 'बालू / मौरंग': 'Sand', 'गिट्टी': 'Aggregate', 'मिट्टी': 'Earth', 'फ़र्श टाइल': 'Floor tiles', 'दीवार टाइल': 'Wall tiles', 'टाइल मसाला': 'Tile adhesive',
  'पुट्टी': 'Putty', 'प्राइमर': 'Primer', 'पेंट': 'Paint', 'मीटर बोर्ड': 'Meter board', 'बिजली पॉइंट (तार, स्विच, पाइप': 'Electric point (wire, switch, pipe', 'बाथरूम फ़िटिंग (सीट, बेसिन, नल': 'Bathroom fittings (seat, basin, taps',
  'बाथरूम पाइप लाइन': 'Bathroom pipeline', 'रसोई पाइप, सिंक, नल': 'Kitchen pipe, sink, taps', 'पानी टंकी': 'Water tank', 'पानी टंकी (लीटर': 'Water tank (litre', 'मोटर': 'Motor', 'बोरिंग': 'Boring', 'सेप्टिक टैंक / सोख्ता': 'Septic tank / soak pit',
  'दरवाज़ा (चौखट': 'Door (frame', 'पल्ला': 'shutter', 'खिड़की (ग्रिल, शीशा': 'Window (grill, glass', 'मेन गेट': 'Main gate', 'रेलिंग / ग्रिल': 'Railing / grill', 'रसोई स्लैब (ग्रेनाइट': 'Kitchen slab (granite',
  'सेंटरिंग / शटरिंग किराया': 'Centring / shuttering hire', 'फुटकर: ढुलाई, पानी, कनेक्शन, छोटा सामान': 'Misc: transport, water, connection, small items', 'मिस्त्री': 'Mason', 'लेबर / बेलदार': 'Labourer',
  'बिजली मिस्त्री': 'Electrician', 'प्लंबर': 'Plumber', 'बढ़ई / फ़िटिंग': 'Carpenter / fitting', 'पेंटर': 'Painter', 'टाइल लगाई': 'Tile laying', 'फ़र्श का मसाला': 'Floor mortar', 'लेबर': 'Labour', 'फुटकर': 'Misc',
  // statuses / types / roles
  'बाकी': 'To do', 'चालू': 'Ongoing', 'पूरा': 'Done', 'पूरे': 'done', 'सामान': 'Material', 'मज़दूरी': 'Labour', 'ठेका': 'Contract', 'अन्य': 'Other', 'ठेकेदार': 'Contractor', 'दुकान': 'Shop',
  // home
  'अपना राज्य चुनें': 'Choose your state', 'अब तक खर्च': 'Spent so far', 'सुनें': 'Listen', 'बजट': 'Budget', 'काम पूरे': 'jobs done', 'कुल बजट': 'Total budget', 'और लगेगा': 'Still needed', 'उधार': 'Owed',
  'हाज़िरी': 'Attendance', 'भुगतान': 'Payment', 'कुछ काम हो चुका है': 'Some work already done', 'बताएँ': 'Tell', 'बैकअप लें': 'Back up now', 'चल रहा काम': 'Ongoing work', 'कोई काम चालू नहीं': 'No work ongoing',
  'काम चुनें': 'Pick work', 'दिया': 'Paid', 'हाल के खर्च': 'Recent expenses', 'माइक दबाकर बोलें': 'Tap the mic and say', 'नींव में सीमेंट 50 बोरी 380 रुपये': 'Foundation cement 50 bags 380 rupees', 'अभी कोई खर्च नहीं': 'No expenses yet',
  'खर्च जोड़ें': 'Add expense', 'और लगेगा': 'Still needed', 'अंदाज़ा': 'Estimate', 'चीज़': 'Item', 'मात्रा': 'Qty', 'रेट': 'Rate', 'रकम': 'Amount',
  // kaam / stage
  'वापस': 'Back', 'खर्च': 'Spent', 'ज़्यादा लगा': 'Over budget', 'बचत': 'Saved', 'अंदाज़ा लगाएँ': 'Estimate', 'पुराना खर्च': 'Past cost', 'हाज़िरी से मज़दूरी': 'Wages from attendance', 'अंदाज़े का हिसाब': 'Estimate breakdown',
  // budget
  'कुल लागत': 'Total cost', 'मंज़िल': 'floor', 'कमरे': 'rooms', 'बाथरूम': 'bathroom', 'कॉलम-बीम': 'Column-beam', 'दीवार पर छत': 'Load-bearing', 'शुरू का अंदाज़ा': 'First estimate', 'मकान की जानकारी': 'House details',
  'पूरे काम का खर्च नहीं लिखा': 'finished jobs have no cost entered', 'अंदाज़े से भरें': 'Fill from estimate', 'हर काम का बजट': 'Budget by job', 'कुल सामान': 'Total materials', 'दूसरे साइज़ का अंदाज़ा': 'Estimate another size',
  'कुल वर्ग फुट': 'Total sq ft', 'फिनिशिंग': 'Finishing', 'लगभग': 'About', 'रिपोर्ट': 'Report', 'मज़बूती (नींव, सरिया) इंजीनियर से ज़रूर जँचवाएँ': 'Have an engineer check the structure (foundation, steel)',
  // more menu
  'और': 'More', 'रेट सूची': 'Rate list', 'लोग व हाज़िरी': 'People & attendance', 'सारे खर्च': 'All expenses', 'बैकअप': 'Backup', 'सेटिंग': 'Settings', 'इलाके के ताज़ा रेट लाएँ': 'Get latest local rates',
  'राज्य': 'State', 'चुनें': 'Choose', 'जगह': 'Area', 'ज़िला / शहर': 'District / city', 'जैसे: गोरखपुर': 'e.g. Gorakhpur', 'ताज़ा रेट लाएँ': 'Get latest rates', 'ढाँचे का सामान': 'Structure materials', 'आपका': 'Yours',
  'पुराना रेट': 'Reset rate', 'जोड़ें': 'Add', 'आज की हाज़िरी': "Today's attendance", 'एडवांस': 'Advance', 'मिस्त्री, लेबर, दुकान जोड़ें': 'Add masons, labour, shops', 'खोजें': 'Search', 'कुछ नहीं मिला': 'Nothing found',
  'भुगतान लिखें': 'Add payment', 'अभी कोई भुगतान नहीं': 'No payments yet', 'डेटा इसी': 'Data is saved on this', 'फ़ोन / PC और आपके Claude खाते': 'phone / PC and your Claude account', 'फ़ोन / PC': 'phone / PC', 'में सेव है': '',
  'हफ़्ते में एक बार बैकअप फ़ाइल WhatsApp / Drive में रख लें': 'Once a week, keep a backup file in WhatsApp / Drive', 'पिछला बैकअप': 'Last backup', 'कभी नहीं': 'Never', 'बैकअप बनाएँ': 'Create backup', 'वापस लाएँ': 'Restore',
  'कॉपी / चिपकाकर': 'Copy / paste', 'बैकअप कॉपी करें': 'Copy backup', 'बैकअप यहाँ चिपकाएँ': 'Paste backup here', 'बैकअप चिपकाएँ': 'Paste backup', 'चिपकाया हुआ लाएँ': 'Restore pasted', 'वापसी पॉइंट': 'Restore points',
  'भाषा': 'Language', 'रंग': 'Theme', 'फ़ोन जैसा': 'System', 'हल्का': 'Light', 'गहरा': 'Dark', 'AI से रेट': 'AI rates', 'Claude से ताज़ा रेट आते हैं': 'Latest rates come from Claude', 'Gemini API चाबी': 'Gemini API key',
  'मुफ़्त चाबी': 'Free key', 'सिर्फ़ इसी फ़ोन में रहती है': 'stays on this phone only', 'मकान': 'House', 'पूरी जानकारी फिर से भरें': 'Fill full details again', 'हो चुका काम बताएँ': 'Mark finished work', 'सब मिटाएँ': 'Erase all',
  'हिंदी में देखें': 'हिंदी में देखें', 'रंग: फ़ोन जैसा': 'Theme: system', 'रंग: हल्का': 'Theme: light', 'रंग: गहरा': 'Theme: dark',
  // sheets: common
  'बंद करें': 'Close', 'पक्का': 'Sure', 'हाँ': 'Yes', 'नहीं': 'No', 'सेव करें': 'Save', 'सेव': 'Save', 'मिटाएँ': 'Delete', 'बदलें': 'Change', 'आगे': 'Next', 'पीछे': 'Back', 'ठीक है': 'OK', 'बाद में': 'Later', 'कुल': 'Total',
  'बोलकर भरें': 'Fill by voice', 'बोलकर बताएँ': 'Speak', 'मर्ज़ी से': 'optional', 'नोट': 'Note', 'तारीख़': 'Date', 'फ़ोटो': 'Photo', 'फ़ोटो है': 'Photo added', 'पर्ची की फ़ोटो': 'Bill photo', 'पर्ची': 'bill',
  // entry sheet
  'खर्च बदलें': 'Edit expense', 'क्या खर्च है': 'What kind of expense', 'कौन सा काम': 'Which job', 'कौन सा सामान': 'Which material', 'दूसरा': 'Other', 'सामान का नाम': 'Material name', 'किसकी मज़दूरी': 'Whose wages',
  'किस काम का ठेका': 'Contract for which work', 'किस चीज़ का खर्च': 'Expense for what', 'जैसे: प्लास्टर का ठेका': 'e.g. plaster contract', 'जैसे: ढुलाई, पानी, चाय-नाश्ता': 'e.g. transport, water, tea', 'मात्रा': 'Qty',
  'रेट (₹': 'Rate (₹', 'कुल रकम (₹': 'Total amount (₹', 'कुल रकम': 'Total amount', 'पैसा दिया': 'Paid?', 'पूरा दिया': 'Paid fully', 'कुछ दिया': 'Part paid', 'कितना दिया (₹': 'How much paid (₹', 'कितना दिया': 'How much paid',
  'किसको / कहाँ से (दुकान, मिस्त्री': 'To whom / from where (shop, mason', 'नाम (मर्ज़ी से': 'Name (optional', 'यह अंदाज़े वाला (मोटा) हिसाब है': 'This is a rough estimate', 'रकम डालें': 'Enter amount',
  'सामान / काम का नाम चुनें': 'Choose material / job name', 'सेव हो गया': 'Saved', 'रेट सूची में भी': 'also in the rate list', 'का रेट': 'rate', 'सेव हुआ': 'saved', 'यह खर्च मिटा दें': 'Delete this expense', 'मिट गया': 'Deleted',
  // pay / person / attendance
  'भुगतान बदलें': 'Edit payment', 'किसको दिया': 'Paid to', 'किसको दिया, चुनें': 'Choose who was paid', 'या नया नाम': 'or a new name', 'कितने रुपये': 'How many rupees', 'यह भुगतान मिटा दें': 'Delete this payment',
  'दिए, सेव हुआ': 'paid, saved', 'नया व्यक्ति': 'New person', 'नाम': 'Name', 'नाम डालें': 'Enter name', 'एक दिन की मज़दूरी': 'Daily wage', 'को हटा दें? उनकी हाज़िरी भी हटेगी': 'Remove? Their attendance will be removed too',
  'हटाएँ': 'Remove', 'हट गया': 'Removed', 'पहले मिस्त्री / लेबर जोड़ें': 'Add a mason / labourer first', 'नया मिस्त्री / लेबर': 'New mason / labourer', 'आज कौन सा काम': 'Which work today', 'आधा': 'Half',
  'आज की मज़दूरी': "Today's wages", 'हाज़िरी सेव हुई': 'Attendance saved', 'सब पूरा': 'All full',
  // profile
  'मकान का नाम': 'House name', 'कितनी मंज़िल': 'How many floors', 'नीचे की मंज़िल': 'Ground floor', 'वीं मंज़िल': 'floor', 'कितने वर्ग फुट': 'how many sq ft', 'ढाँचा': 'Structure', 'कॉलम-बीम वाला': 'Column-beam',
  'सिर्फ़ दीवार पर छत': 'Load-bearing walls', 'सिर्फ़ दीवार': 'Walls only', 'फिनिशिंग (टाइल, फ़िटिंग, पेंट': 'Finishing (tiles, fittings, paint', 'नक्शे से साइज़ भरें': 'Fill size from plan', 'मकान की जानकारी सेव हुई': 'House details saved',
  'नक्शे से भरा': 'Filled from plan', 'चिप दबाने पर हर मंज़िल में वही साइज़ भर जाएगा': 'Tap a chip to use the same size for every floor',
  // onboarding
  'नमस्ते': 'Welcome', 'आपके मकान का पूरा हिसाब और बजट, बिना कुछ भरे शुरू': 'Your house accounts and budget, ready without filling anything', 'आपकी जगह ढूँढ रहे हैं': 'Finding your location',
  'उसी इलाके के रेट अपने-आप लगेंगे': 'Local rates will be used automatically', 'जगह जाँच रहे हैं': 'Checking location', 'इसी इलाके के रेट लगे हैं': 'Using local rates', 'जगह अपने-आप नहीं मिली': 'Location not found',
  'एक बार राज्य चुन लें, रेट उसी हिसाब से लगेंगे': 'Choose your state once, rates will follow it', 'मकान किस राज्य में है': 'Which state is the house in', 'एक मंज़िल कितने वर्ग फुट': 'Sq ft per floor', 'अपना': 'Own',
  'अपना साइज़': 'Custom size', 'शुरू करें': 'Start', 'कमरे, फिनिशिंग वगैरह भी भरें': 'Add rooms, finishing and more', 'बजट तैयार है': 'Budget is ready', 'मकान की पूरी जानकारी': 'Full house details', 'या लंबाई (फुट': 'or length (ft',
  'लंबाई (फुट': 'Length (ft', 'चौड़ाई (फुट': 'Width (ft', 'फिनिशिंग कैसी चाहिए': 'Finishing quality', 'बजट नई जानकारी से बदल गया': 'Budget updated with new details', 'कौन-सा काम हो चुका': 'Which work is done',
  'काम पर दबाएँ: एक बार': 'Tap a job: once', 'दो बार': 'twice', 'पुराना खर्च भरें': 'Fill past costs', 'काम पूरे हैं पर उनका खर्च नहीं लिखा। अंदाज़े से भर दें? बाद में हर काम में जाकर असली रकम बदल सकते हैं': 'jobs are done but have no cost entered. Fill from the estimate? You can change the real amounts in each job later',
  'हाँ, भर दें': 'Yes, fill', 'या पूरे काम का कुल खर्च एक साथ (₹': 'Or the whole job total at once (₹', 'या पूरे काम का कुल खर्च एक साथ': 'Or the whole job total at once', 'लगभग कब': 'Roughly when', 'का कुल खर्च': 'total cost',
  'अंदाज़े से भरा': 'Filled from estimate', 'पुराना खर्च जुड़ गया': 'Past cost added', 'अंदाज़े वाले खर्च जुड़े': 'estimated expenses added',
  // wizard questions
  'सवाल': 'Question', 'कितने बाथरूम / शौचालय': 'How many bathrooms / toilets', 'कितने दरवाज़े': 'How many doors', 'कितनी खिड़की': 'How many windows', 'एक खिड़की कितने वर्ग फुट': 'Sq ft per window', 'मेन गेट लगेगा': 'Main gate needed',
  'कुर्सी कितनी ऊँची (फुट': 'Plinth height (ft', 'कितनी सीढ़ी (मंज़िल के हिसाब से': 'How many staircases (per floor', 'बोरिंग / मोटर लगेगी': 'Boring / motor needed', 'सेप्टिक टैंक / सोख्ता बनेगा': 'Septic tank / soak pit needed',
  'हर कमरे में कितने पॉइंट': 'Points per room', 'रसोई के पॉइंट': 'Kitchen points', 'बाथरूम के पॉइंट (कुल': 'Bathroom points (total', 'बाहर / सीढ़ी के पॉइंट': 'Outside / stair points', 'रसोई, टंकी, मेन लाइन': 'Kitchen, tank, main line',
  'स्लैब कितने फुट लंबा': 'Slab length (ft', 'बाउंड्री दीवार कितने फुट लंबी': 'Boundary wall length (ft', 'रेलिंग कितने फुट (सीढ़ी, छज्जा': 'Railing length (stairs, balcony', 'फुटकर खर्च कितने': 'Misc expenses',
  'बरामदा / छज्जा (वर्ग फुट': 'Veranda / balcony (sq ft', 'बाहर की दीवार / एलिवेशन (वर्ग फुट': 'Outer wall / elevation (sq ft', 'वर्ग फुट (दीवार समेत': 'sq ft (incl. walls', 'कितनी ऊँची (फुट': 'Height (ft', 'टाइल का अंदाज़ा': 'Tile estimate',
  'कमरों के फ़र्श पर': 'on room floors', 'बाथरूम के फ़र्श पर': 'on bathroom floors', 'बाथरूम की दीवार पर': 'on bathroom walls', 'रसोई की दीवार पर': 'on kitchen wall', 'नीचे पट्टी (स्कर्टिंग': 'Skirting', 'बाथरूम फ़र्श': 'Bathroom floor',
  'का अंदाज़ा': 'estimate', 'अंदाज़े वाला रेट': 'Default rate', 'अंदाज़े वाला रेट लगा': 'Default rate restored', 'रेट सेव हुआ': 'Rate saved',
  // AI rates
  'इलाके के ताज़ा रेट': 'Latest local rates', 'इलाका': 'Area', 'चुना नहीं': 'not chosen', 'पहले रेट सूची में राज्य और ज़िला चुनें, तब रेट सही आएँगे': 'Choose state and district in the rate list first for accurate rates', 'रेट लाएँ': 'Get rates',
  'नीचे बटन से सवाल कॉपी करें': 'Copy the question with the button below', 'में चिपकाकर भेजें': 'paste and send it there', 'उसका जवाब यहाँ चिपकाएँ': 'Paste its answer here', 'सवाल कॉपी करें': 'Copy question', 'जवाब यहाँ चिपकाएँ': 'Paste the answer here',
  'रेट देखें': 'See rates', 'जवाब से रेट नहीं मिले। फिर कोशिश करें': 'No rates found in the answer. Try again', 'नए रेट': 'New rates', 'वाले बदलेंगे': 'ones will change', 'चुने हुए रेट लगाएँ': 'Apply selected rates',
  'के रेट अंदाज़ा हैं, अपनी दुकान से मिलाकर पक्का करें': 'rates are estimates, confirm with your shop', 'नए रेट लग गए': 'New rates applied', 'रेट ढूँढ रहे हैं': 'Finding rates', 'इंटरनेट या': 'Internet or',
  'से जवाब नहीं आया। थोड़ी देर बाद कोशिश करें': 'did not respond. Try again later', 'फिर से लाएँ': 'Fetch again', 'सवाल कॉपी हुआ, अब': 'Question copied, now', 'में चिपकाएँ': 'paste it', 'से रेट': 'rates',
  // report / share
  'पर भेजें': 'Send on', 'कॉपी': 'Copy', 'कॉपी हो गया': 'Copied', 'कॉपी नहीं हुआ': 'Could not copy', 'हिसाब रिपोर्ट': 'Accounts report', 'काम के हिसाब से': 'By job', 'हालत': 'Status', 'कुल अनुमानित': 'Total estimate',
  'कुल अनुमानित लागत': 'Total estimated cost', 'खर्च हो चुका': 'Spent', 'आगे लगेगा': 'Still needed', 'कुल सामान (अंदाज़ा': 'Total materials (estimate', 'बाकी देना': 'Owed', 'कुछ नहीं': 'Nothing', 'प्रकार': 'Type', 'इकाई': 'Unit', 'किसको': 'To',
  'अंदाज़ा आम मात्रा और रेट सूची से बना है। मकान की मज़बूती इंजीनियर से जँचवाएँ': 'The estimate uses typical quantities and your rate list. Have an engineer check the structure',
  'फ़ाइल सेव हो गई': 'File saved', 'फ़ाइल डाउनलोड हो गई': 'File downloaded', 'फ़ाइल सेव नहीं हुई': 'File not saved', 'डाउनलोड यहाँ नहीं चलता, डेटा कॉपी हो गया': 'Download does not work here, data copied',
  // backup
  'यह बैकअप फ़ाइल नहीं है': 'This is not a backup file', 'बैकअप में': 'The backup has', 'खर्च हैं। अभी का डेटा इससे बदल दें? (अभी का डेटा': 'expenses. Replace current data with it? (Current data stays in', 'में रहेगा': '',
  'बैकअप वापस आ गया': 'Backup restored', 'बैकअप कॉपी हुआ, इसे कहीं चिपकाकर रख लें': 'Backup copied, paste it somewhere safe', 'बैकअप लाने से पहले': 'Before restoring backup', 'इस दिन का डेटा वापस लाएँ? अभी का डेटा बदल जाएगा': "Restore this day's data? Current data will be replaced",
  'पुराना डेटा वापस आया': 'Old data restored', 'सारा डेटा मिटा दें? यह वापस नहीं आएगा (बैकअप फ़ाइल हो तो उससे ला सकते हैं': 'Erase all data? It cannot be undone (you can restore from a backup file', 'सब मिट गया': 'Everything erased',
  'चाबी सेव हुई': 'Key saved', 'दूसरे फ़ोन': 'other phone', 'का ताज़ा डेटा आ गया': 'latest data loaded', 'खाते': 'account',
  // plan
  'मकान का नक्शा': 'House plan', 'नक्शा बनाएँ': 'Make a plan', 'नक्शा अभी खाली है': 'The plan is empty', 'एक दबाव में आपके मकान के हिसाब से नक्शा बन जाएगा, फिर उसे बदल सकते हैं': 'One tap makes a plan for your house, then you can change it',
  'तैयार नक्शा': 'Ready plan', 'कमरा जोड़ें': 'Add room', 'कमरा': 'Room', 'कौन सा कमरा': 'Which room', 'कमरा किस काम का': 'Room type', 'नक्शे से बजट': 'Budget from plan', 'बजट में भरें': 'Use in budget', 'बजट नक्शे से अपडेट हुआ': 'Budget updated from plan',
  'मकान की जानकारी नक्शे से भर दें': 'Fill house details from the plan', 'इस मंज़िल के कमरे': 'Rooms on this floor', 'में कमरे बनाएँ': 'make rooms in', 'प्लॉट लंबाई (फुट': 'Plot length (ft', 'प्लॉट चौड़ाई (फुट': 'Plot width (ft', 'प्लॉट': 'Plot',
  'सड़क / सामने': 'Road / front', 'दरवाज़ा / खिड़की किस तरफ़': 'Door / window side', 'दरवाज़ा': 'Door', 'खिड़की': 'Window', 'ऊपर': 'Top', 'नीचे': 'Bottom', 'बाएँ': 'Left', 'दाएँ': 'Right', 'घुमाएँ': 'Rotate',
  'बड़ा करें': 'Zoom in', 'छोटा करें': 'Zoom out', 'पूरा दिखाएँ': 'Fit', 'हॉल / बैठक': 'Hall / living', 'हॉल': 'Hall', 'पूजा': 'Puja', 'स्टोर': 'Store', 'बरामदा': 'Veranda', 'पार्किंग': 'Parking', 'सीढ़ी पर': 'on stairs',
  'भूतल': 'Ground', 'वीं': 'th', 'तैयार नक्शा लगा, अब कमरे खींचकर बदलें': 'Ready plan added, drag rooms to change', 'फुट के लिए नक्शा बनेगा। इस मंज़िल के अभी के कमरे हट जाएँगे': 'ft plan will be made. Current rooms on this floor will be removed',
  'नई मंज़िल में नीचे वाले कमरे कॉपी कर दें': 'Copy rooms from the floor below to the new floor', 'हाँ, कॉपी करें': 'Yes, copy', 'कमरे को खींचकर हटाएँ, कोने के गोले से छोटा-बड़ा करें। कमरे पर दबाकर नाम, साइज़, दरवाज़ा-खिड़की बदलें': 'Drag rooms to move, use the corner dot to resize. Tap a room to change name, size, doors and windows',
  'दबाएँ या कमरा जोड़ें': 'or add a room', 'उँगली से घुमाकर हर तरफ़ से देखें। दो उँगली से पास-दूर': 'Drag to look around. Pinch to zoom', 'पास': 'near', 'दूर': 'far', 'बंद': 'Close', 'छत': 'Roof',
  'यह नक्शा घर समझने और प्लान करने के लिए है। नींव, कॉलम और सरिया का साइज़ इंजीनियर से तय कराएँ': 'This plan is for understanding and planning. Get foundation, column and steel sizes from an engineer', 'टूट': 'gap', 'रखें': 'Keep', 'अभी': 'Now', 'पहले': 'First',
  'कुछ नहीं लगेगा': 'Nothing needed', 'अभी कोई नहीं': 'None yet', 'जैसे': 'e.g.', 'अब तक': 'So far', 'दिन': 'days', 'हाँ, कॉपी करें': 'Yes, copy',
  // voice
  'समझ नहीं आया': 'Did not understand', 'नंबर समझ नहीं आया': 'Number not understood', 'आवाज़ नहीं आई, फिर बोलें': 'No voice heard, speak again', 'सुन रहे हैं': 'Listening', 'बस, हो गया': 'Done', 'जाँच कर सेव करें': 'Check and save',
  'माइक की इजाज़त दें': 'Allow the microphone', 'माइक की इजाज़त नहीं मिली': 'Microphone permission denied', 'माइक शुरू नहीं हुआ': 'Microphone did not start', 'इस ब्राउज़र में बोलकर भरना नहीं चलता': 'Voice input does not work in this browser',
  'बोलकर भरने के लिए इंटरनेट चाहिए': 'Voice input needs internet', 'बोलिए': 'Speak', 'बाद में देंगे': 'will pay later', 'दे दिया': 'paid', 'खर्च हुआ। पूरा मकान लगभग': 'spent. The whole house will cost about', 'का बनेगा। आगे': '. Still needed:',
  'और आपके': 'and your', 'मकान का': 'house',
  'हज़ार और लगेगा': 'thousand more needed', 'लाख और लगेगा': 'lakh more needed', 'ट्रेडर्स': 'Traders', 'देवरिया': 'Deoria', 'लखनऊ': 'Lucknow', 'चाबी': 'key', 'खींचकर हटाएँ, कोने से छोटा-बड़ा, दबाकर बदलें': 'Drag to move, corner to resize, tap to edit', 'घुमाकर देखें': 'Drag to rotate'
});
