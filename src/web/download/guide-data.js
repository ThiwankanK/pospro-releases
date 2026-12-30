/* POS Pro user guide — English · සිංහල · தமிழ்
   Each section: [title, [paragraphs or lists]]. A list is an array of strings. */
window.GUIDE = {
  en: {
    title: 'POS Pro — User Guide', sub: 'Version 3.24 · Online & offline point of sale · by Qyntrix IT Solutions',
    toc: 'Contents',
    sections: [
      ['1. What is POS Pro?', [
        'POS Pro is a point of sale system for shops: billing, stock, customers, suppliers, cash and reports. It runs on Windows computers, Android phones and tablets, and in any web browser.',
        'It works in two ways:',
        ['<b>Online shop</b> — one shop account used by many tills (computers / phones). Data is saved on the internet and every till sees the same stock and sales. If the internet stops, selling continues and everything is sent when the internet returns.',
          '<b>Offline – this device only</b> — no internet is ever needed. All data stays on that one computer or phone. Good for a single-till shop with no internet.']
      ]],
      ['2. Download and install', [
        ['<b>Web browser</b> (any device): open <b>pospro-lk.web.app</b>. Chrome / Edge: menu → <i>Install app</i>. iPhone Safari: Share → <i>Add to Home Screen</i>.',
          '<b>Windows – Desktop (Lite)</b>: download the ZIP, extract it, double-click <i>Install POS Pro.bat</i>. Two icons appear on the desktop: <i>POS Pro (Online shop)</i> and <i>POS Pro (Offline - this PC)</i>. Needs Microsoft Edge or Chrome (already in Windows 10/11).',
          '<b>Windows – Full installer (.exe)</b>: run <i>POS-Pro-Setup.exe</i>. If “Windows protected your PC” appears, click <i>More info → Run anyway</i>. On first start choose Online or Offline.',
          '<b>Android app (APK)</b>: download the APK, allow “Install unknown apps” for your browser/file manager, and install. If Google Play Protect shows <i>App blocked</i> or <i>Unsafe app</i>, tap <i>More details → Install anyway</i> (it appears because the app is not from the Play Store yet). Choose Online or Offline on first start.']
      ]],
      ['3. First start', [
        '<b>Online shop — register:</b> open the app → <i>Register a new shop</i> → shop name, owner name, phone, address, BR number, email and password. A free trial starts. On every other till sign in with the <b>same shop email</b>; each device becomes Till 1, Till 2…',
        'Then sign in to the till with username <b>admin</b> (or your shop email) and the password you registered with.',
        '<b>Offline:</b> sign in with <b>admin / admin123</b>. You must set a new password immediately.',
        '<b>Free trial and licence:</b> first read and accept the terms. Every feature is free for <b>30 days</b> (the top bar shows <i>Trial · days left</i>). Online shops: open <i>Settings → Licence</i> and send the <b>shop code</b> (SH-XXXX-XXXX-XXXX) to Qyntrix — the shop is renewed on every till automatically. Offline: open <i>Settings → Licence</i>, send the <b>device code</b> (QX-XXXX-XXXX-XXXX) to Qyntrix, and paste the licence key you receive → <b>Activate</b>. If the trial ends, selling pauses but your data is safe and can be downloaded.'
      ]],
      ['4. Shop details, logo and bill', [
        '<i>Settings → Shop / company details</i>: shop name, owner, phone, WhatsApp, email, website, address, BR no., VAT no. and <b>Upload logo</b>. All of these print on every bill.',
        'Also in Settings: currency, tax %, invoice prefix, bill footer, receipt size (58 mm / 80 mm / A4), <i>Print the receipt automatically</i>, maximum cashier discount, auto-lock minutes and <i>Require shift</i>.'
      ]],
      ['5. Staff, roles and shifts', [
        '<i>Staff & audit log → Add user</i>: name, username, role and password. Cashiers do not need an email.',
        ['<b>Admin</b> — everything (staff, settings, backup).', '<b>Manager</b> — products, stock, reports, approves refunds / voids / big discounts.', '<b>Cashier</b> — checkout, own sales, shift open/close, customers.'],
        '<b>Shift:</b> cashier signs in → <i>Shifts & cash → Open shift</i> and enters the opening cash. At the end: <i>Close shift</i>, count the cash, and POS Pro shows over / short. Only one cashier shift per cash drawer at a time.',
        'When a cashier leaves the till: <b>Lock</b> (Ctrl+L). When staff leave the job: edit the user and untick <i>Active</i> (do not delete).'
      ]],
      ['6. Products and stock', [
        ['<i>Products → Add product</i>: name, barcode (scan it, or press <i>Generate</i>), category, unit, cost, selling price, opening stock, low-stock alert, supplier and <b>photo</b> (Upload / Take photo).',
          '<i>Print labels</i>: barcode stickers on A4 sheets or a label printer.',
          '<i>Stock & purchases → Receive goods (GRN)</i>: scan items in, enter cost; stock goes up.',
          '<i>Purchase orders</i>: <i>New purchase order → Add low-stock items → Save & print</i>. When goods arrive press <i>Receive</i> and it becomes a GRN.',
          '<i>Adjust stock</i>: damaged, expired, counted — every change is kept in the stock history.']
      ]],
      ['7. Selling', [
        ['Scan with a USB / Bluetooth barcode scanner — it works on any page. Or press <b>Camera</b> (F3) to scan with the camera, or type a name.',
          'Type <b>3*barcode</b> to add 3 of an item. Scanning an unknown barcode offers to add it as a new product.',
          '<b>Loose items by weight</b> (sugar, flour, dhal, rice, oil): set the product unit to <b>kg</b> (or l) and the price per 1 kg. At checkout tap it, type the grams or kilos (or press 250 g, 1 kg …), or type the money the customer wants — e.g. Rs 100 — and the weight is worked out. Tap the weight on the bill to change it. <b>+ Item</b> adds anything that is not in your products.',
          '<b>Options — portions, sizes, packs</b>: in the product form use <i>Options</i> (Food portion, Bottle, Cup size, Pharmacy, Wholesale, Clothing size) to give one product several prices — e.g. Full / Half rice, Bottle / Half / Quarter, Tablet / Card / Box. “Stock used” is how much stock one sale takes (Half = 0.5, Card of 10 = 10). At checkout tap the product and choose the option.',
          '<b>Vehicle parts shop</b>: Settings → <i>Shop type → Vehicle parts</i>. Products get Part No., OEM No., Brand, Fits vehicles, Rack and Warranty. Search by any of them (e.g. <i>axio brake</i>), scan or type a part number to add it, type the customer\'s vehicle number on the bill. The receipt prints the part number and warranty.',
          '<b>Discount on one item</b>: press <b>% Discount</b> under the item on the bill. Choose 5–50% or type a percent / amount for that item. Tick “every item” to give the same percent to all items. The receipt shows each item\'s discount. The bill discount (Discount button) still works on top.',
          '<b>Special prices for a customer</b>: Customers → open the customer → <i>Special prices & discounts</i> (manager / admin). Give a % on every item, or item by item: % off, Rs off each, or a special price. At checkout choose the customer — the prices come on the bill by themselves (★ Customer).',
          '<b>Delivery vans</b>: Inventory → <i>Delivery vans</i> → <b>+ Add van</b> (name, number, driver = a cashier user). <b>Load stock</b> moves stock from the shop to the van. The driver signs in on his phone — checkout sells only from his van, every bill is marked with the van and comes to your system. At the end <b>Count & settle</b>: type what is left and the cash he gives — shortages and cash difference are saved. <b>Bills & history</b> shows everything.',
          '<b>Plan & add-ons</b>: Settings → <i>Plan & add-ons</i> shows how many devices, cashier users and delivery vans this shop may use. More devices, more than one cashier, or delivery vans are yearly add-ons — contact Qyntrix IT Solutions (0784366058) to add them; a new licence key / renewal turns them on.',
          '<b>Cheques</b>: Checkout → <i>Cheque</i> — customer, cheque number, bank and cheque date. <i>Cheques & bank</i> lists what to deposit today; press Deposited, then ✓ OK in bank when the money arrives. If it bounces press ✗ Returned — the amount goes back on the customer\'s account. Bank transfers can also wait until you check the bank.',
          '<b>Cheque dates & reminders</b>: enter the date you got the cheque, the cheque date (deposit on) and the money-in-bank date. Cheques & bank → 🔔 Cheque reminders — get a notification before each date (on the phone even when the app is closed). ✎ changes the dates.',
          '<b>Who changed the stock</b>: Stock & purchases → Movements shows who changed each item, when and by how much; filter by person, “only changes made by hand”, product or dates, and export CSV.',
          '<b>App update</b>: Windows and Android apps tell you when a new version is ready. Settings → <i>App update</i> → Download & install (Windows installs by itself and opens again; Android: open the downloaded file → Update). Your data stays.',
          '<b>Serial numbers (IMEI / S/N)</b>: Products → edit → tick <i>Has serial numbers</i>. When you sell it, scan or type the S/N of each item (quantity = number of S/Ns); each S/N can be sold only once and prints on the bill. Inventory → <i>Serial numbers</i> (or scan the S/N at checkout) shows the bill, date and customer. Return items → tick the S/N that came back.',
          '<b>Retail / Wholesale / Agent prices</b>: Products → edit → Wholesale price + “from qty”, Agent price + “from qty”. Customers → <i>Price type</i>. On the bill the price follows the customer, and buying the “from qty” gives the lower price by itself. The price box beside the customer changes it for one bill (a manager approves).',
          '<b>Batches (FIFO)</b>: Products → edit → tick <i>Track batches</i>. Every Receive goods (GRN) asks this delivery\'s retail, wholesale and agent price. The bill sells the oldest stock first at its own price; when it runs out the next delivery\'s price follows (the line splits). Product → <i>View batches</i> shows what is left of each.',
          '<b>Each agent\'s own price</b>: Customers → edit → Special prices → <i>Own price each (fixed)</i> = this customer always pays that price, even if the product\'s agent price or batch changes. <i>Rs more each</i> / <i>Rs off each</i> / <i>% off</i> follow the agent price. <i>+ All products</i> lists every item. The bill warns “No agent price — retail used” and “Below cost”.',
          '<b>Paying for POS Pro</b>: Settings → Plan & add-ons → <i>Pay / renew</i> — send the bank deposit / transfer / cheque details and a photo of the slip; you are renewed when the payment is checked.',
          '<b>Hold</b> (F4) / <b>Recall</b> (F8) bills, discount (big discounts need a manager), choose a customer for credit.',
          '<b>Pay</b> (F9): cash, card, bank/QR, customer credit or a mix. Change is shown in large text.',
          'Receipt: Print, WhatsApp, SMS or Email. Scan the barcode on a receipt to open that sale.']
      ]],
      ['8. Returns and cancelled bills', [
        '<i>Sales & returns</i> → open the bill → <b>Refund</b> (choose items and quantity, put stock back) or <b>Void</b> (cancel the whole bill). Both need a manager and are recorded. Bills can never be deleted.'
      ]],
      ['9. Cash, expenses and bank deposits', [
        ['<i>Shifts & cash</i>: cash in / cash out (with reason), close shift, print Z-report.',
          '<i>Expenses</i>: electricity, rent, salaries… Tick <i>paid from drawer</i> when the money came from the till.',
          '<i>Cash deposits</i>: money taken to the bank — date, amount, bank, slip number.']
      ]],
      ['10. Reports and Excel', [
        '<i>Reports</i>: Profit & loss, Sales, Daily cash balancing, Stock, Purchases, Expenses, Customer payments, Cash deposits. Choose dates and <b>Daily / Monthly</b>.',
        'Press <b>All reports → Excel</b> for one Excel file with every report, or <b>Print</b>.'
      ]],
      ['11. Backup and security', [
        ['<b>Windows app:</b> backups are saved automatically to <i>Documents → POS Pro Backups</i> (every 30 minutes and when POS Pro closes). Add a second folder (Google Drive / USB) in <i>Backup & data</i>. <b>Android app:</b> one backup a day in <i>Downloads → POS Pro</i>.',
          '<b>Offline:</b> <i>Backup & data → Choose backup folder</i> (a Google Drive / OneDrive folder or USB) and <b>Set a backup password</b>. Also download an encrypted backup every day.',
          '<b>Online:</b> sales are stored on the server as they happen. <i>Settings → Devices</i> shows every till; use <b>Sign out remotely</b> for a lost or stolen device and change the shop account password.',
          'Give cashiers only their own till username. Only the owner should know the shop account email password.',
          'Protect shop computers with a Windows password.']
      ]],
      ['12. Bluetooth receipt printer (Android app)', [
        ['Turn the printer on. Phone <i>Settings → Bluetooth</i> → pair it (PIN usually 0000 or 1234).',
          'POS Pro → <i>Settings → Bluetooth receipt printer → Find paired printers</i> → choose it → paper width 58 / 80 mm → <b>Test print</b>.',
          'Allow “Nearby devices” when asked. Sinhala and Tamil text and the logo print correctly.']
      ]],
      ['13. Problems and answers', [
        ['<b>“Wrong username or password” at the till</b> — use username <i>admin</i> (or the shop email) and your registration password. Forgot it? Use <i>Forgot the till password?</i> on the sign-in screen (needs internet).',
          '<b>Scanner does nothing</b> — test it in Notepad. Digits should appear and the cursor should go to the next line. Switch the keyboard to English (US). Make sure the barcode is saved on the product.',
          '<b>Camera does not open</b> — allow camera access (lock icon in the address bar, or app permissions on the phone). Close other apps using the camera.',
          '<b>“Offline · saved on this device”</b> — normal without internet; wait for “Online · synced” before switching the computer off.',
          '<b>Subscription ended</b> — selling pauses; your data is safe. Contact your POS provider to renew.']
      ]],
      ['14. Keyboard shortcuts', [
        ['F1 help & guide · F2 search · F3 camera · F4 hold · F8 recall · F9 pay · Esc close · Ctrl+L lock · F11 full screen (desktop app)']
      ]],
      ['15. About the software', [
        'POS Pro is designed and developed by <b>Qyntrix IT Solutions</b>. For help, renewals and new features open <i>About</i> (bottom of the side menu): it shows the support phone, WhatsApp, email and our Facebook page.'
      ]]
    ]
  },

  si: {
    title: 'POS Pro — පරිශීලක මාර්ගෝපදේශය', sub: 'Version 3.24 · Online සහ offline POS පද්ධතිය · Qyntrix IT Solutions නිර්මාණයක්',
    toc: 'පටුන',
    sections: [
      ['1. POS Pro කියන්නේ මොකද්ද?', [
        'POS Pro කියන්නේ කඩවලට හදපු POS පද්ධතියක්. Bill දාන එක, stock, customers, suppliers, මුදල් සහ reports ඔක්කොම මේකෙන් කරන්න පුළුවන්. Windows computers, Android phones/tablets සහ ඕනෑම web browser එකක මේක වැඩ කරනවා.',
        'මේක ක්‍රම දෙකකට පාවිච්චි කරන්න පුළුවන්:',
        ['<b>Online shop</b> — එක shop account එකක් tills (computers / phones) කිහිපයකින් පාවිච්චි කරනවා. Data internet එකේ save වෙන නිසා හැම till එකකටම එකම stock එකයි sales එකයි පේනවා. Internet නැති වුණත් විකුණන්න පුළුවන්. Internet ආවම ඔක්කොම auto sync වෙනවා.',
          '<b>Offline – මේ device එකේ විතරයි</b> — internet කොහෙත්ම ඕනේ නෑ. Data තියෙන්නේ ඒ computer එකේ හෝ phone එකේ විතරයි. Internet නැති, එක till එකක් තියෙන කඩවලට හොඳයි.']
      ]],
      ['2. Download කරලා install කරන හැටි', [
        ['<b>Web browser</b> (ඕනෑම device එකක්): <b>pospro-lk.web.app</b> open කරන්න. Chrome / Edge වල: menu → <i>Install app</i>. iPhone Safari වල: Share → <i>Add to Home Screen</i>.',
          '<b>Windows – Desktop (Lite)</b>: ZIP එක download කරලා extract කරන්න. ඊට පස්සේ <i>Install POS Pro.bat</i> double-click කරන්න. Desktop එකේ icons 2ක් එනවා: <i>POS Pro (Online shop)</i> සහ <i>POS Pro (Offline - this PC)</i>. Microsoft Edge හෝ Chrome ඕනේ. Windows 10/11 වල ඒවා දැනටමත් තියෙනවා.',
          '<b>Windows – Full installer (.exe)</b>: <i>POS-Pro-Setup.exe</i> run කරන්න. “Windows protected your PC” ආවොත් <i>More info → Run anyway</i> click කරන්න. පළමු වතාවට open කරනකොට Online ද Offline ද කියලා තෝරන්න.',
          '<b>Android app (APK)</b>: APK එක download කරලා, browser එකට හෝ file manager එකට “Install unknown apps” allow කරලා install කරන්න. Google Play Protect එකෙන් <i>App blocked</i> කියලා ආවොත් <i>More details → Install anyway</i> ඔබන්න (ඇප් එක තවම Play Store එකේ නැති නිසා මේක එනවා). පළමු වතාවට Online ද Offline ද කියලා තෝරන්න.']
      ]],
      ['3. පළමු වතාවට', [
        '<b>Online shop — register කිරීම:</b> app එක open කරලා <i>Register a new shop</i> click කරන්න. Shop නම, owner නම, phone, address, BR අංකය, email සහ password දාන්න. Free trial එකක් පටන් ගන්නවා. අනිත් හැම till එකකම <b>එකම shop email එකෙන්</b> sign in වෙන්න. හැම device එකක්ම Till 1, Till 2… විදිහට add වෙනවා.',
        'ඊට පස්සේ till එකට login වෙන්න. Username එක <b>admin</b> (නැත්නම් shop email එක), password එක register කරනකොට දාපු එකමයි.',
        '<b>Offline:</b> <b>admin / admin123</b> වලින් login වෙන්න. ඊට පස්සේ අලුත් password එකක් අනිවාර්යයෙන්ම දාන්න ඕනේ.',
        '<b>නොමිලේ trial එක සහ licence එක:</b> මුලින්ම කොන්දේසි කියවලා එකඟ වෙන්න. <b>දින 30ක්</b> සියලුම පහසුකම් නොමිලේ (උඩ bar එකේ <i>Trial · days left</i> පෙන්නනවා). Online කඩ: <i>Settings → Licence</i> එකේ තියෙන <b>shop code</b> එක (SH-XXXX-XXXX-XXXX) Qyntrix එකට යවන්න — හැම till එකම ස්වයංක්‍රීයව renew වෙනවා. Offline: <i>Settings → Licence</i> එකට ගිහින් <b>device code</b> එක (QX-XXXX-XXXX-XXXX) Qyntrix එකට යවලා, ලැබෙන licence key එක paste කරලා <b>Activate</b> ඔබන්න. Trial එක ඉවර වුණොත් විකිණීම නවතිනවා, ඒත් දත්ත ආරක්ෂිතයි, download කරගන්නත් පුළුවන්.'
      ]],
      ['4. Shop විස්තර, logo සහ bill එක', [
        '<i>Settings → Shop / company details</i> එකේ මේවා දාන්න පුළුවන්: shop නම, owner, phone, WhatsApp, email, website, address, BR no., VAT no. සහ <b>Upload logo</b>. මේ ඔක්කොම හැම bill එකකම print වෙනවා.',
        'Settings එකේ මේවත් තියෙනවා: currency, tax %, invoice prefix, bill එකේ පල්ලෙහාට එන text එක, receipt size (58 mm / 80 mm / A4), <i>Print the receipt automatically</i>, cashier ට දෙන්න පුළුවන් උපරිම discount එක, auto-lock විනාඩි ගණන, සහ <i>Require shift</i>.'
      ]],
      ['5. Staff, roles සහ shifts', [
        '<i>Staff & audit log → Add user</i>: නම, username, role එක සහ password එක දාන්න. Cashiers ට email එකක් ඕනේ නෑ.',
        ['<b>Admin</b> — ඔක්කොම කරන්න පුළුවන් (staff, settings, backup).', '<b>Manager</b> — products, stock, reports. Refund, void, ලොකු discounts approve කරන්නේ manager.', '<b>Cashier</b> — checkout, තමන්ගේ sales, shift open/close, customers.'],
        '<b>Shift:</b> cashier login වෙලා <i>Shifts & cash → Open shift</i> කරලා drawer එකේ තියෙන මුදල දානවා. වැඩ ඉවර වුණාම <i>Close shift</i> කරලා සල්ලි ගණන් කරනවා. එතකොට POS Pro එක over / short ගණන පෙන්නනවා. එක drawer එකකට එක වෙලාවකට එක cashier shift එකක් විතරයි තියෙන්න ඕනේ.',
        'Cashier till එකෙන් ඈත් වෙනකොට <b>Lock</b> (Ctrl+L) කරන්න. Staff කෙනෙක් වැඩ ඇරියොත් ඒ user ව delete කරන්න එපා. Edit කරලා <i>Active</i> tick එක අයින් කරන්න.'
      ]],
      ['6. Products සහ stock', [
        ['<i>Products → Add product</i>: නම, barcode (scan කරන්න, නැත්නම් <i>Generate</i>), category, unit, cost, විකුණන මිල, ආරම්භක stock, low-stock alert එක, supplier සහ <b>photo</b> (Upload / Take photo).',
          '<i>Print labels</i>: A4 sheets වලට හෝ label printer එකකට barcode stickers print කරන්න.',
          '<i>Stock & purchases → Receive goods (GRN)</i>: බඩු scan කරලා cost එක දාන්න. Stock එක වැඩි වෙනවා.',
          '<i>Purchase orders</i>: <i>New purchase order → Add low-stock items → Save & print</i>. බඩු ආවම <i>Receive</i> ඔබන්න. එතකොට ඒක GRN එකක් බවට පත් වෙනවා.',
          '<i>Adjust stock</i>: කැඩුණු, කල් ඉකුත් වුණු, ගණන් කරපු බඩු. හැම වෙනසක්ම stock history එකේ තියෙනවා.']
      ]],
      ['7. විකිණීම', [
        ['USB / Bluetooth barcode scanner එකෙන් scan කරන්න. ඒක ඕනෑම page එකක වැඩ කරනවා. නැත්නම් <b>Camera</b> (F3) ඔබලා camera එකෙන් scan කරන්න, නැත්නම් නම type කරන්න.',
          'එකම බඩුව 3ක් add කරන්න <b>3*barcode</b> type කරන්න. System එකේ නැති barcode එකක් scan කළොත් ඒක අලුත් product එකක් විදිහට add කරන්නද කියලා අහනවා.',
          '<b>බරට විකුණන බඩු</b> (සීනි, පිටි, පරිප්පු, හාල්, තෙල්): product එකේ unit එක <b>kg</b> (හෝ l) කරලා 1 kg එකක මිල දාන්න. Checkout එකේ ඒක ඔබලා ග්‍රෑම් / කිලෝ type කරන්න (නැත්නම් 250 g, 1 kg … ඔබන්න). නැත්නම් customer ඉල්ලන මුදල දාන්න — උදා: රු. 100 — බර auto හැදෙනවා. බර වෙනස් කරන්න bill එකේ බර ඔබන්න. Product list එකේ නැති දෙයක් <b>+ Item</b> වලින් දාන්න.',
          '<b>Options — portions / sizes / packs</b>: product form එකේ <i>Options</i> කොටසෙන් (Food portion, Bottle, Cup size, Pharmacy, Wholesale, Clothing size) එක product එකකට මිල කීපයක් දෙන්න — උදා: Full / Half බත්, Bottle / Half / Quarter, Tablet / Card / Box. “Stock used” = එක විකිණීමකින් අඩු වෙන stock ප්‍රමාණය (Half = 0.5, Card of 10 = 10). Checkout එකේ product එක ඔබලා option එක තෝරන්න.',
          '<b>වාහන අමතර කොටස් කඩය</b>: Settings → <i>Shop type → Vehicle parts</i>. Products වලට Part No., OEM No., Brand, Fits vehicles, Rack, Warranty එකතු වෙනවා. ඒවායින් ඕනෑම එකකින් search කරන්න (උදා: <i>axio brake</i>), part number එක scan / type කරලා බිලට දාන්න, බිලේ වාහන අංකය දාන්න. Receipt එකේ part number එකයි warranty එකයි print වෙනවා.',
          '<b>එක item එකකට discount</b>: බිලේ item එක යට <b>% Discount</b> ඔබන්න. 5–50% තෝරන්න, නැත්නම් ඒ item එකට ප්‍රතිශතයක් / මුදලක් දාන්න. “every item” tick කළොත් හැම item එකකටම ඒ ප්‍රතිශතයම යනවා. Receipt එකේ හැම item එකකම discount එක පේනවා. මුළු බිලේ discount (Discount button) එකත් ඊට උඩින් දාන්න පුළුවන්.',
          '<b>Customer කෙනෙකුට විශේෂ මිල</b>: Customers → customer ව open කරන්න → <i>Special prices & discounts</i> (manager / admin). හැම item එකකටම %, නැත්නම් item එකින් එක: % off, Rs off each, special price. Checkout එකේ customer ව තෝරපු ගමන් ඒ මිල බිලට ඉබේම වැටෙනවා (★ Customer).',
          '<b>ඩිලිවරි වාහන</b>: Inventory → <i>Delivery vans</i> → <b>+ Add van</b> (නම, වාහන අංකය, driver = cashier user කෙනෙක්). <b>Load stock</b> කළාම කඩේ stock එකෙන් van එකට යනවා. Driver ඔහුගේ phone එකෙන් sign in වුණාම checkout එකේ විකුණන්නේ van එකේ බඩු විතරයි; හැම බිලක්ම van එකේ නමින් ඔබේ system එකට එනවා. දවස අවසානයේ <b>Count & settle</b>: ඉතුරු බඩු සහ දෙන සල්ලි දාන්න — අඩු/වැඩි ඉබේම සටහන් වෙනවා. <b>Bills & history</b> එකේ ඔක්කොම පේනවා.',
          '<b>Plan සහ add-ons</b>: Settings → <i>Plan & add-ons</i> එකේ මේ කඩේට පාවිච්චි කරන්න පුළුවන් devices, cashier users, delivery vans ගාන පේනවා. Devices වැඩියෙන්, cashier 1කට වඩා, delivery vans — මේවා අවුරුද්දකට ගෙවන add-ons. ඕන නම් Qyntrix IT Solutions (0784366058) අමතන්න; අලුත් licence key / renew එකෙන් ඒවා ක්‍රියාත්මක වෙනවා.',
          '<b>චෙක්පත් (Cheque)</b>: Checkout → <i>Cheque</i> — customer, චෙක් අංකය, බැංකුව, චෙක් දිනය දාන්න. <i>Cheques & bank</i> පිටුවේ අද දාන්න ඕන චෙක් පේනවා; බැංකුවට දැම්මාම Deposited → සල්ලි ආවාම ✓ OK in bank. චෙක් එක return වුණොත් ✗ Returned — මුදල නැවත customer ගේ ණය ගිණුමට එකතු වෙනවා. Bank transfer එකත් බැංකුවේ බලලා OK කරන්න පුළුවන්.',
          '<b>චෙක් දින සහ මතක් කිරීම</b>: චෙක් එක ලැබුණු දිනය, චෙක් දිනය (bank එකට දාන දවස) සහ මුදල් bank එකට එන දිනය දාන්න. Cheques & bank → 🔔 Cheque reminders — දවස් කීයකට කලින්ද, කීයටද කියලා දාලා Save කරන්න; phone එකට app එක වහලා තිබුණත් notification එනවා. ✎ ඔබලා දින වෙනස් කරන්න පුළුවන්.',
          '<b>Stock වෙනස් කළේ කවුද</b>: Stock & purchases → Movements — කවුද, කවදද, කීයක් වෙනස් කළේ කියලා පේනවා. Who / What (Only changes made by hand) / product / දින අනුව filter කරලා Export CSV.',
          '<b>App update</b>: අලුත් version එකක් ආවම Windows / Android app එකේ පහළින් “Update” පේනවා. Settings → <i>App update</i> → Download & install (Windows එක ඉබේම install වෙලා ආයේ open වෙනවා; Android එකේ download වුණ file එක ඔබලා Update). Data නැති වෙන්නේ නෑ.',
          '<b>Serial numbers (IMEI / S/N)</b>: Products → edit → <i>Has serial numbers</i> tick කරන්න. ඒ බඩුව විකුණද්දි හැම එකකම S/N එක scan / type කරන්න (qty = S/N ගාන). එක S/N එකක් විකුණන්න පුළුවන් එක පාරයි; bill එකේ print වෙනවා. Inventory → <i>Serial numbers</i> එකෙන් (නැත්නම් checkout එකේ S/N scan කළාම) bill එක, දිනය, customer පේනවා. ආපහු ආවොත් Return items එකේ ඒ S/N tick කරන්න.',
          '<b>Retail / Wholesale / Agent මිල</b>: Products → edit → Wholesale price + “from qty”, Agent price + “from qty” දාන්න. Customers → <i>Price type</i> (Retail / Wholesale / Agent). Bill එකේ මිල customer අනුව වැටෙනවා; “from qty” ගානට වඩා ගත්තොත් අඩු මිල ඉබේම එනවා. Customer ළඟ තියෙන price box එකෙන් එක bill එකකට වෙනස් කරන්න පුළුවන් (manager approval).',
          '<b>Batches (FIFO)</b>: Products → edit → <i>Track batches</i> tick කරන්න. Receive goods (GRN) එකේ ඒ load එකේ retail / wholesale / agent මිල දාන්න. Bill එකේ පරණ stock එක මුලින්ම ඒකේම මිලට විකිණෙනවා; ඒක ඉවර වුණාම ඊළඟ load එකේ මිල එනවා (line එක දෙකට බෙදෙනවා). Product → <i>View batches</i> එකෙන් load එකකට ඉතුරු ගාන බලන්න.',
          '<b>එක් එක් agent ට වෙනම මිල</b>: Customers → edit → Special prices → <i>Own price each (fixed)</i> දැම්මොත් product එකේ agent මිල හෝ batch එක වෙනස් වුණත් ඒ customer ට හැමවිටම ඒ මිලමයි. <i>Rs more each</i> / <i>Rs off each</i> / <i>% off</i> agent මිලට අනුව වෙනස් වෙනවා. <i>+ All products</i> එකෙන් හැම item එකම list වෙනවා. Bill එකේ “No agent price — retail used” සහ “Below cost” අනතුරු ඇඟවීම් පේනවා.',
          '<b>POS ගාස්තුව ගෙවීම</b>: Settings → Plan & add-ons → <i>Pay / renew</i> — bank deposit / transfer / cheque විස්තර සහ slip photo එක යවන්න. Qyntrix බැංකුව බලලා OK කළාම renew වෙනවා.',
          'Bill එකක් <b>Hold</b> (F4) කරලා පස්සේ <b>Recall</b> (F8) කරන්න පුළුවන්. Discount දෙන්න පුළුවන්, ලොකු discounts වලට manager ඕනේ. ණයට දෙනවා නම් customer කෙනෙක් තෝරන්න.',
          '<b>Pay</b> (F9): cash, card, bank/QR, customer credit, නැත්නම් ඒවා එකතු කරලා. ඉතුරු සල්ලි (change) ලොකු අකුරින් පෙන්නනවා.',
          'Receipt එක: Print, WhatsApp, SMS හෝ Email. Receipt එකේ barcode එක scan කළොත් ඒ bill එක open වෙනවා.']
      ]],
      ['8. Returns සහ cancel කරපු bills', [
        '<i>Sales & returns</i> → bill එක open කරලා <b>Refund</b> (බඩු සහ ප්‍රමාණය තෝරලා stock එකට ආපහු දාන්න) හෝ <b>Void</b> (මුළු bill එකම cancel කරන්න). දෙකටම manager approval ඕනේ, දෙකම record වෙනවා. Bill එකක් කවදාවත් delete කරන්න බෑ.'
      ]],
      ['9. මුදල්, වියදම් සහ බැංකු deposits', [
        ['<i>Shifts & cash</i>: cash in / cash out (හේතුව එක්ක), shift close කිරීම, Z-report print කිරීම.',
          '<i>Expenses</i>: ලයිට් බිල, කුලිය, පඩි වගේ වියදම්. Till එකෙන් ගෙවුවා නම් <i>paid from drawer</i> tick කරන්න.',
          '<i>Cash deposits</i>: බැංකුවට දාපු සල්ලි. දිනය, මුදල, බැංකුව, slip අංකය දාන්න.']
      ]],
      ['10. Reports සහ Excel', [
        '<i>Reports</i>: Profit & loss, Sales, Daily cash balancing, Stock, Purchases, Expenses, Customer payments, Cash deposits. දින පරාසය සහ <b>Daily / Monthly</b> තෝරන්න.',
        '<b>All reports → Excel</b> ඔබපුවාම ඔක්කොම reports එක Excel file එකකට එනවා. <b>Print</b> කරන්නත් පුළුවන්.'
      ]],
      ['11. Backup සහ ආරක්ෂාව', [
        ['<b>Offline:</b> <i>Backup & data → Choose backup folder</i> (Google Drive / OneDrive folder එකක් හෝ USB එකක්) තෝරලා <b>Set a backup password</b> කරන්න. ඒ වගේම හැමදාම encrypted backup එකක් download කරගන්න.',
          '<b>Online:</b> හැම sale එකක්ම ඒ වෙලාවෙම server එකේ save වෙනවා. <i>Settings → Devices</i> එකේ හැම till එකක්ම පේනවා. නැති වෙච්ච හෝ හොරකම් කරපු device එකක් <b>Sign out remotely</b> කරලා shop account password එක වෙනස් කරන්න.',
          'Cashiers ට දෙන්න ඕනේ තමන්ගේ till username එක විතරයි. Shop account email password එක owner විතරක් දැනගෙන ඉන්න.',
          'කඩේ computers වලට Windows password එකක් දාන්න.']
      ]],
      ['12. Bluetooth receipt printer (Android app)', [
        ['Printer එක on කරන්න. Phone එකේ <i>Settings → Bluetooth</i> ගිහින් printer එක pair කරන්න. PIN එක සාමාන්‍යයෙන් 0000 හෝ 1234.',
          'POS Pro → <i>Settings → Bluetooth receipt printer → Find paired printers</i> → printer එක තෝරන්න → paper width 58 / 80 mm → <b>Test print</b>.',
          '“Nearby devices” permission එක ඇහුවොත් Allow කරන්න. සිංහල, දෙමළ අකුරු සහ logo එක හරියටම print වෙනවා.']
      ]],
      ['13. ගැටලු සහ විසඳුම්', [
        ['<b>Till එකේ “Wrong username or password”</b> — username එකට <i>admin</i> (හෝ shop email එක), password එකට register කරපු password එක දාන්න. අමතක වුණා නම් sign-in screen එකේ <i>Forgot the till password?</i> click කරන්න. ඒකට internet ඕනේ.',
          '<b>Scanner එක වැඩ නෑ</b> — Notepad එකේ scan කරලා බලන්න. අංක ටික type වෙලා cursor එක ඊළඟ line එකට යන්න ඕනේ. Keyboard එක English (US) වලට මාරු කරන්න. Product එකට barcode එක save කරලා තියෙනවද බලන්න.',
          '<b>Camera එක open වෙන්නේ නෑ</b> — camera access allow කරන්න. Browser එකේ address bar එකේ lock icon එකෙන්, නැත්නම් phone එකේ app permissions වලින්. Camera එක පාවිච්චි කරන අනිත් apps වහන්න.',
          '<b>“Offline · saved on this device”</b> — internet නැති වෙලාවට මේක සාමාන්‍යයි. Computer එක off කරන්න කලින් “Online · synced” එනකම් ඉන්න.',
          '<b>Subscription එක ඉවරයි</b> — විකිණීම නවතිනවා, ඒත් data ආරක්ෂිතයි. Renew කරන්න POS provider ට කතා කරන්න.']
      ]],
      ['14. Keyboard shortcuts', [
        ['F1 උදව් සහ guide එක · F2 search · F3 camera · F4 hold · F8 recall · F9 pay · Esc වහන්න · Ctrl+L lock · F11 full screen (desktop app)']
      ]],
      ['15. Software එක ගැන', [
        'POS Pro නිර්මාණය කරලා develop කළේ <b>Qyntrix IT Solutions</b>. උදව්, renewals සහ අලුත් features වලට side menu එකේ පල්ලෙහාට තියෙන <i>About</i> open කරන්න. එතන support phone, WhatsApp, email සහ අපේ Facebook page එක තියෙනවා.'
      ]]
    ]
  },

  ta: {
    title: 'POS Pro — பயனர் வழிகாட்டி', sub: 'பதிப்பு 3.24 · ஆன்லைன் மற்றும் ஆஃப்லைன் விற்பனை முனையம் (POS) · Qyntrix IT Solutions தயாரிப்பு',
    toc: 'உள்ளடக்கம்',
    sections: [
      ['1. POS Pro என்றால் என்ன?', [
        'POS Pro கடைகளுக்கான விற்பனை முனைய (POS) அமைப்பு. பில், கையிருப்பு (stock), வாடிக்கையாளர்கள், விநியோகஸ்தர்கள், பணம் மற்றும் அறிக்கைகள் அனைத்தும் இதில் உள்ளன. Windows கணினிகள், Android தொலைபேசிகள் / டேப்லெட்டுகள் மற்றும் எந்த web browser-இலும் இது இயங்கும்.',
        'இதை இரண்டு வழிகளில் பயன்படுத்தலாம்:',
        ['<b>Online shop</b> — ஒரு கடைக் கணக்கை பல tills (கணினிகள் / தொலைபேசிகள்) பயன்படுத்தும். தரவு இணையத்தில் சேமிக்கப்படுவதால் எல்லா tills-களும் ஒரே stock மற்றும் விற்பனையைக் காணும். இணையம் இல்லாவிட்டாலும் விற்பனை தொடரும்; இணையம் திரும்பியதும் அனைத்தும் தானாக ஒத்திசைக்கப்படும்.',
          '<b>Offline – இந்தச் சாதனத்தில் மட்டும்</b> — இணையம் தேவையே இல்லை. எல்லாத் தரவும் அந்தக் கணினியில் அல்லது தொலைபேசியில் மட்டுமே இருக்கும். இணையம் இல்லாத, ஒரு till உள்ள கடைகளுக்கு ஏற்றது.']
      ]],
      ['2. பதிவிறக்கம் மற்றும் நிறுவல்', [
        ['<b>Web browser</b> (எந்தச் சாதனமும்): <b>pospro-lk.web.app</b> திறக்கவும். Chrome / Edge: menu → <i>Install app</i>. iPhone Safari: Share → <i>Add to Home Screen</i>.',
          '<b>Windows – Desktop (Lite)</b>: ZIP-ஐப் பதிவிறக்கி extract செய்து, <i>Install POS Pro.bat</i>-ஐ இருமுறை கிளிக் செய்யவும். Desktop-இல் இரண்டு icons தோன்றும்: <i>POS Pro (Online shop)</i> மற்றும் <i>POS Pro (Offline - this PC)</i>. Microsoft Edge அல்லது Chrome தேவை (Windows 10/11-இல் ஏற்கனவே உள்ளது).',
          '<b>Windows – முழு installer (.exe)</b>: <i>POS-Pro-Setup.exe</i>-ஐ இயக்கவும். “Windows protected your PC” என்று வந்தால் <i>More info → Run anyway</i>. முதல் முறை Online அல்லது Offline தேர்வு செய்யவும்.',
          '<b>Android app (APK)</b>: APK-ஐப் பதிவிறக்கி, உங்கள் browser / file manager-க்கு “Install unknown apps” அனுமதி கொடுத்து நிறுவவும். Google Play Protect <i>App blocked</i> எனக் காட்டினால் <i>More details → Install anyway</i> அழுத்தவும் (செயலி இன்னும் Play Store-இல் இல்லாததால் இது வருகிறது). முதல் முறை Online அல்லது Offline தேர்வு செய்யவும்.']
      ]],
      ['3. முதல் முறை', [
        '<b>Online shop — பதிவு:</b> app-ஐத் திறந்து → <i>Register a new shop</i> → கடையின் பெயர், உரிமையாளர் பெயர், தொலைபேசி, முகவரி, BR எண், email மற்றும் password. இலவச சோதனைக் காலம் தொடங்கும். மற்ற எல்லா tills-இலும் <b>அதே கடை email</b> மூலம் உள்நுழையவும்; ஒவ்வொரு சாதனமும் Till 1, Till 2… ஆகும்.',
        'பின்னர் till-இல் username <b>admin</b> (அல்லது கடை email) மற்றும் பதிவு செய்த password மூலம் உள்நுழையவும்.',
        '<b>Offline:</b> <b>admin / admin123</b> மூலம் உள்நுழையவும். உடனே புதிய password அமைக்க வேண்டும்.',
        '<b>இலவச trial மற்றும் licence:</b> முதலில் நிபந்தனைகளைப் படித்து ஏற்கவும். <b>30 நாட்கள்</b> அனைத்து வசதிகளும் இலவசம் (மேல் பட்டியில் <i>Trial · days left</i> காட்டும்). Online கடைகள்: <i>Settings → Licence</i>-இல் உள்ள <b>shop code</b> (SH-XXXX-XXXX-XXXX) ஐ Qyntrix-க்கு அனுப்பவும் — அனைத்து tills-உம் தானாகப் புதுப்பிக்கப்படும். Offline: <i>Settings → Licence</i> சென்று <b>device code</b> (QX-XXXX-XXXX-XXXX) ஐ Qyntrix-க்கு அனுப்பி, கிடைக்கும் licence key-ஐ ஒட்டி <b>Activate</b> அழுத்தவும். Trial முடிந்தால் விற்பனை நிற்கும், ஆனால் தரவு பாதுகாப்பாக இருக்கும்; பதிவிறக்கவும் முடியும்.'
      ]],
      ['4. கடை விவரங்கள், லோகோ மற்றும் பில்', [
        '<i>Settings → Shop / company details</i>: கடையின் பெயர், உரிமையாளர், தொலைபேசி, WhatsApp, email, website, முகவரி, BR எண், VAT எண் மற்றும் <b>Upload logo</b>. இவை அனைத்தும் ஒவ்வொரு பில்லிலும் அச்சாகும்.',
        'Settings-இல் மேலும்: நாணயம், வரி %, invoice prefix, பில்லின் அடிக்குறிப்பு, receipt அளவு (58 mm / 80 mm / A4), <i>Print the receipt automatically</i>, cashier-க்கான அதிகபட்சத் தள்ளுபடி, auto-lock நிமிடங்கள் மற்றும் <i>Require shift</i>.'
      ]],
      ['5. பணியாளர்கள், பங்குகள் (roles) மற்றும் shifts', [
        '<i>Staff & audit log → Add user</i>: பெயர், username, role மற்றும் password. Cashier-களுக்கு email தேவையில்லை.',
        ['<b>Admin</b> — அனைத்தும் (staff, settings, backup).', '<b>Manager</b> — products, stock, அறிக்கைகள்; refund / void / பெரிய தள்ளுபடிகளை அங்கீகரிப்பவர்.', '<b>Cashier</b> — checkout, தனது விற்பனை, shift திறத்தல்/மூடுதல், வாடிக்கையாளர்கள்.'],
        '<b>Shift:</b> cashier உள்நுழைந்து → <i>Shifts & cash → Open shift</i> செய்து, drawer-இல் உள்ள தொடக்கப் பணத்தை உள்ளிடுவார். முடிவில் <i>Close shift</i> செய்து பணத்தை எண்ண வேண்டும்; POS Pro அதிகம் / குறைவு (over / short) காட்டும். ஒரு drawer-க்கு ஒரே நேரத்தில் ஒரு cashier shift மட்டும்.',
        'Cashier till-ஐ விட்டுச் செல்லும்போது <b>Lock</b> (Ctrl+L) செய்யவும். பணியாளர் வேலையை விட்டால் user-ஐ நீக்க வேண்டாம்; edit செய்து <i>Active</i> tick-ஐ நீக்கவும்.'
      ]],
      ['6. பொருட்கள் மற்றும் கையிருப்பு', [
        ['<i>Products → Add product</i>: பெயர், barcode (scan செய்யவும் அல்லது <i>Generate</i>), வகை, அலகு, அடக்க விலை, விற்பனை விலை, தொடக்க stock, low-stock எச்சரிக்கை, விநியோகஸ்தர் மற்றும் <b>படம்</b> (Upload / Take photo).',
          '<i>Print labels</i>: A4 தாள்களில் அல்லது label printer-இல் barcode stickers.',
          '<i>Stock & purchases → Receive goods (GRN)</i>: பொருட்களை scan செய்து அடக்க விலையை உள்ளிடவும்; stock அதிகரிக்கும்.',
          '<i>Purchase orders</i>: <i>New purchase order → Add low-stock items → Save & print</i>. பொருட்கள் வந்ததும் <i>Receive</i> அழுத்தவும்; அது GRN ஆகிவிடும்.',
          '<i>Adjust stock</i>: சேதமடைந்தவை, காலாவதியானவை, எண்ணிக்கை திருத்தம் — ஒவ்வொரு மாற்றமும் stock வரலாற்றில் சேமிக்கப்படும்.']
      ]],
      ['7. விற்பனை', [
        ['USB / Bluetooth barcode scanner மூலம் scan செய்யவும் — எந்தப் பக்கத்திலும் வேலை செய்யும். அல்லது <b>Camera</b> (F3) அழுத்தி கேமராவால் scan செய்யவும், அல்லது பெயரை type செய்யவும்.',
          'ஒரே பொருளை 3 சேர்க்க <b>3*barcode</b> என type செய்யவும். அறியப்படாத barcode-ஐ scan செய்தால் புதிய பொருளாகச் சேர்க்க கேட்கும்.',
          '<b>எடையில் விற்கும் பொருட்கள்</b> (சீனி, மா, பருப்பு, அரிசி, எண்ணெய்): பொருளின் unit-ஐ <b>kg</b> (அல்லது l) ஆக்கி 1 kg விலையை இடவும். Checkout-இல் அதைத் தொட்டு கிராம் / கிலோ type செய்யவும் (அல்லது 250 g, 1 kg …). அல்லது வாடிக்கையாளர் கேட்கும் தொகையை இடவும் — உ.ம். ரூ. 100 — எடை தானாகக் கணக்கிடப்படும். <b>+ Item</b> மூலம் பட்டியலில் இல்லாததைச் சேர்க்கலாம்.',
          '<b>Options — portion / அளவு / pack</b>: product form-இல் <i>Options</i> (Food portion, Bottle, Cup size, Pharmacy, Wholesale, Clothing size) மூலம் ஒரு பொருளுக்குப் பல விலைகள் — உ.ம். Full / Half, Bottle / Half / Quarter, Tablet / Card / Box. “Stock used” = ஒரு விற்பனையில் குறையும் stock (Half = 0.5, Card of 10 = 10). Checkout-இல் பொருளைத் தொட்டு option-ஐத் தேர்ந்தெடுக்கவும்.',
          '<b>வாகன உதிரிப்பாகக் கடை</b>: Settings → <i>Shop type → Vehicle parts</i>. Part No., OEM No., Brand, Fits vehicles, Rack, Warranty சேர்க்கப்படும். இவற்றில் எதைக் கொண்டும் தேடலாம் (உ.ம். <i>axio brake</i>); பில்லில் வாகன இலக்கத்தை இடவும். Receipt-இல் part number மற்றும் warranty அச்சாகும்.',
          '<b>ஒரு பொருளுக்கு தள்ளுபடி</b>: பில்லில் பொருளின் கீழ் <b>% Discount</b> அழுத்தவும். 5–50% அல்லது சதவீதம் / தொகையை இடவும். “every item” தேர்ந்தால் எல்லாப் பொருட்களுக்கும் அதே சதவீதம். Receipt-இல் ஒவ்வொரு பொருளின் தள்ளுபடியும் தெரியும்.',
          '<b>வாடிக்கையாளருக்கு சிறப்பு விலை</b>: Customers → வாடிக்கையாளர் → <i>Special prices & discounts</i>. எல்லாப் பொருட்களுக்கும் % அல்லது ஒவ்வொரு பொருளுக்கும் % / Rs / சிறப்பு விலை. Checkout-இல் வாடிக்கையாளரைத் தேர்ந்ததும் தானாக பில்லில் வரும்.',
          '<b>விநியோக வாகனங்கள்</b>: Inventory → <i>Delivery vans</i> → <b>+ Add van</b>. <b>Load stock</b> கடையிலிருந்து வாகனத்துக்கு. ஓட்டுநர் தனது phone-இல் உள்நுழைந்தால் வாகனத்தின் பொருட்கள் மட்டும் விற்கப்படும்; ஒவ்வொரு பில்லும் உங்கள் system-க்கு வரும். இறுதியில் <b>Count & settle</b>: மீதமுள்ள பொருட்கள், பணம் — குறைவு/மேலதிகம் பதியப்படும்.',
          '<b>Plan & add-ons</b>: Settings → <i>Plan & add-ons</i> — இந்த கடைக்கு அனுமதிக்கப்பட்ட devices, cashier users, delivery vans எண்ணிக்கை. கூடுதல் devices, ஒன்றுக்கு மேற்பட்ட cashier, delivery vans ஆண்டு add-ons — Qyntrix IT Solutions (0784366058) தொடர்பு கொள்ளவும்.',
          '<b>காசோலை (Cheque)</b>: Checkout → <i>Cheque</i> — வாடிக்கையாளர், காசோலை எண், வங்கி, காசோலை தேதி. <i>Cheques & bank</i> பக்கத்தில் Deposited → ✓ OK in bank; திரும்பினால் ✗ Returned — தொகை வாடிக்கையாளர் கணக்கில் மீண்டும் சேரும். Bank transfer-ஐயும் வங்கியில் சரிபார்த்து OK செய்யலாம்.',
          '<b>காசோலை தேதிகள் & நினைவூட்டல்</b>: பெற்ற தேதி, காசோலை தேதி, வங்கியில் பணம் வரும் தேதி. Cheques & bank → 🔔 Cheque reminders — முன்கூட்டியே notification.',
          '<b>Stock மாற்றியவர்</b>: Stock & purchases → Movements — யார், எப்போது, எவ்வளவு; நபர் / பொருள் / தேதி வடிகட்டி, CSV.',
          '<b>App update</b>: புதிய version வந்தால் Settings → <i>App update</i> → Download & install. உங்கள் தரவு அப்படியே இருக்கும்.',
          '<b>Serial numbers (IMEI / S/N)</b>: Products → edit → <i>Has serial numbers</i>. விற்கும்போது ஒவ்வொன்றின் S/N ஐ scan செய்யவும்; ஒரு S/N ஒரு முறை மட்டுமே விற்கப்படும், bill இல் அச்சிடப்படும். Inventory → <i>Serial numbers</i>.',
          '<b>Retail / Wholesale / Agent விலை</b>: Products → Wholesale / Agent price + “from qty”. Customers → <i>Price type</i>. அளவு அதிகமானால் குறைந்த விலை தானாக வரும்.',
          '<b>Batches (FIFO)</b>: Products → <i>Track batches</i>. ஒவ்வொரு GRN க்கும் தனி விலை; பழைய stock முதலில் அதன் விலையில் விற்கப்படும்.',
          '<b>ஒவ்வொரு agent க்கும் தனி விலை</b>: Customers → Special prices → <i>Own price each (fixed)</i> — product விலை மாறினாலும் இந்த வாடிக்கையாளருக்கு அதே விலை.',
          '<b>POS கட்டணம்</b>: Settings → Plan & add-ons → <i>Pay / renew</i> — வங்கி வைப்பு / transfer / காசோலை விவரங்கள் மற்றும் slip புகைப்படம் அனுப்பவும்.',
          'பில்லை <b>Hold</b> (F4) / <b>Recall</b> (F8) செய்யலாம்; தள்ளுபடி (பெரிய தள்ளுபடிக்கு manager தேவை); கடனுக்கு வாடிக்கையாளரைத் தேர்வு செய்யவும்.',
          '<b>Pay</b> (F9): பணம், card, வங்கி/QR, வாடிக்கையாளர் கடன் அல்லது கலவை. மீதிப் பணம் பெரிய எழுத்தில் காட்டப்படும்.',
          'Receipt: Print, WhatsApp, SMS அல்லது Email. Receipt-இல் உள்ள barcode-ஐ scan செய்தால் அந்த விற்பனை திறக்கும்.']
      ]],
      ['8. திருப்பிக் கொடுத்தல் மற்றும் ரத்து செய்த பில்கள்', [
        '<i>Sales & returns</i> → பில்லைத் திறந்து → <b>Refund</b> (பொருட்கள், அளவு தேர்வு செய்து stock-க்குத் திருப்பவும்) அல்லது <b>Void</b> (முழு பில்லையும் ரத்து). இரண்டுக்கும் manager அனுமதி தேவை; இரண்டும் பதிவு செய்யப்படும். பில்லை ஒருபோதும் நீக்க முடியாது.'
      ]],
      ['9. பணம், செலவுகள் மற்றும் வங்கி வைப்புகள்', [
        ['<i>Shifts & cash</i>: cash in / cash out (காரணத்துடன்), shift மூடுதல், Z-report அச்சிடுதல்.',
          '<i>Expenses</i>: மின்கட்டணம், வாடகை, சம்பளம்… till-இலிருந்து செலுத்தியிருந்தால் <i>paid from drawer</i> tick செய்யவும்.',
          '<i>Cash deposits</i>: வங்கியில் வைப்பிலிட்ட பணம் — தேதி, தொகை, வங்கி, slip எண்.']
      ]],
      ['10. அறிக்கைகள் மற்றும் Excel', [
        '<i>Reports</i>: Profit & loss, Sales, Daily cash balancing, Stock, Purchases, Expenses, Customer payments, Cash deposits. தேதிகளையும் <b>Daily / Monthly</b> தேர்வு செய்யவும்.',
        '<b>All reports → Excel</b> அழுத்தினால் எல்லா அறிக்கைகளும் ஒரே Excel கோப்பில் வரும்; அல்லது <b>Print</b>.'
      ]],
      ['11. Backup மற்றும் பாதுகாப்பு', [
        ['<b>Offline:</b> <i>Backup & data → Choose backup folder</i> (Google Drive / OneDrive folder அல்லது USB) தேர்வு செய்து <b>Set a backup password</b> செய்யவும். தினமும் encrypted backup ஒன்றையும் பதிவிறக்கவும்.',
          '<b>Online:</b> ஒவ்வொரு விற்பனையும் உடனே server-இல் சேமிக்கப்படும். <i>Settings → Devices</i>-இல் எல்லா tills-உம் தெரியும்; தொலைந்த / திருடப்பட்ட சாதனத்திற்கு <b>Sign out remotely</b> செய்து கடைக் கணக்கு password-ஐ மாற்றவும்.',
          'Cashier-களுக்கு அவர்களின் till username மட்டும் கொடுக்கவும். கடைக் கணக்கு email password உரிமையாளருக்கு மட்டும் தெரிந்திருக்க வேண்டும்.',
          'கடைக் கணினிகளுக்கு Windows password அமைக்கவும்.']
      ]],
      ['12. Bluetooth receipt printer (Android app)', [
        ['Printer-ஐ on செய்யவும். தொலைபேசியின் <i>Settings → Bluetooth</i> → printer-ஐ pair செய்யவும் (PIN பொதுவாக 0000 அல்லது 1234).',
          'POS Pro → <i>Settings → Bluetooth receipt printer → Find paired printers</i> → அதைத் தேர்வு செய்து → காகித அகலம் 58 / 80 mm → <b>Test print</b>.',
          '“Nearby devices” அனுமதி கேட்டால் Allow செய்யவும். சிங்களம், தமிழ் எழுத்துகளும் லோகோவும் சரியாக அச்சாகும்.']
      ]],
      ['13. பிரச்சினைகளும் தீர்வுகளும்', [
        ['<b>Till-இல் “Wrong username or password”</b> — username <i>admin</i> (அல்லது கடை email) மற்றும் பதிவு செய்த password. மறந்துவிட்டால் sign-in திரையில் <i>Forgot the till password?</i> (இணையம் தேவை).',
          '<b>Scanner வேலை செய்யவில்லை</b> — Notepad-இல் scan செய்து பாருங்கள்; எண்கள் தோன்றி cursor அடுத்த வரிக்குச் செல்ல வேண்டும். Keyboard-ஐ English (US)-க்கு மாற்றவும். பொருளில் barcode சேமிக்கப்பட்டுள்ளதா எனப் பார்க்கவும்.',
          '<b>Camera திறக்கவில்லை</b> — camera அனுமதி கொடுக்கவும் (address bar-இல் உள்ள lock icon, அல்லது தொலைபேசியின் app permissions). Camera பயன்படுத்தும் பிற apps-ஐ மூடவும்.',
          '<b>“Offline · saved on this device”</b> — இணையம் இல்லாதபோது இது சாதாரணம்; கணினியை அணைக்கும் முன் “Online · synced” வரும் வரை காத்திருக்கவும்.',
          '<b>சந்தா முடிந்தது</b> — விற்பனை நிறுத்தப்படும்; உங்கள் தரவு பாதுகாப்பாக இருக்கும். புதுப்பிக்க POS வழங்குநரைத் தொடர்பு கொள்ளவும்.']
      ]],
      ['14. Keyboard shortcuts', [
        ['F1 உதவி மற்றும் வழிகாட்டி · F2 தேடல் · F3 camera · F4 hold · F8 recall · F9 pay · Esc மூடு · Ctrl+L lock · F11 முழுத் திரை (desktop app)']
      ]],
      ['15. மென்பொருள் பற்றி', [
        'POS Pro-ஐ வடிவமைத்து உருவாக்கியது <b>Qyntrix IT Solutions</b>. உதவி, புதுப்பித்தல் மற்றும் புதிய வசதிகளுக்கு பக்க menu-வின் கீழே உள்ள <i>About</i>-ஐத் திறக்கவும்: அங்கு support தொலைபேசி, WhatsApp, email மற்றும் எங்கள் Facebook பக்கம் உள்ளன.'
      ]]
    ]
  }
};
