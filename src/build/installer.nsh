; POS Pro installer — extra pages and texts (Qyntrix IT Solutions)

; licence page: a tick box "I accept" must be ticked before Next works
!define MUI_LICENSEPAGE_CHECKBOX
!define MUI_LICENSEPAGE_CHECKBOX_TEXT "I accept the terms and agree to pay after the 30-day free trial"
!define MUI_LICENSEPAGE_TEXT_TOP "Please read the POS Pro licence and subscription terms (English and Sinhala)."
!define MUI_LICENSEPAGE_TEXT_BOTTOM "POS Pro is free for 30 days. After that a paid licence (offline) or subscription (online shop) is needed. Tick the box to continue."

!macro customWelcomePage
  !define MUI_WELCOMEPAGE_TITLE "Welcome to POS Pro ${VERSION}"
  !define MUI_WELCOMEPAGE_TEXT "This will install POS Pro on your computer.$\r$\n$\r$\nPOS Pro is a point of sale system for shops: billing, barcode scanning, stock, customers, cash and reports — online (shop account, many tills) or offline (this computer only).$\r$\n$\r$\nEvery feature is free for 30 days.$\r$\n$\r$\nSoftware by Qyntrix IT Solutions$\r$\nfacebook.com/QyntrixItSolutions$\r$\n$\r$\nClick Next to continue."
  !insertmacro MUI_PAGE_WELCOME
!macroend

!macro customFinishPage
  Function StartApp
    ${StdUtils.ExecShellAsUser} $0 "$launchLink" "open" ""
  FunctionEnd
  !define MUI_FINISHPAGE_TITLE "POS Pro is installed"
  !define MUI_FINISHPAGE_TEXT "POS Pro has been installed on your computer.$\r$\n$\r$\nOn first start choose ONLINE (shop account) or OFFLINE (this computer only). Your 30-day free trial starts then. Press F1 in POS Pro for help."
  !define MUI_FINISHPAGE_RUN
  !define MUI_FINISHPAGE_RUN_TEXT "Start POS Pro now"
  !define MUI_FINISHPAGE_RUN_FUNCTION "StartApp"
  !define MUI_FINISHPAGE_LINK "Visit Qyntrix IT Solutions on Facebook"
  !define MUI_FINISHPAGE_LINK_LOCATION "https://web.facebook.com/QyntrixItSolutions"
  !insertmacro MUI_PAGE_FINISH
!macroend

; after an update: put the desktop and Start-menu shortcuts back, pointing to the new POS Pro.exe
!macro customInstall
  ${if} ${isUpdated}
    CreateShortCut "$newDesktopLink" "$appExe" "" "$appExe" 0 "" "" "${APP_DESCRIPTION}"
    ClearErrors
    WinShell::SetLnkAUMI "$newDesktopLink" "${APP_ID}"
    ${ifNot} ${FileExists} "$newStartMenuLink"
      !ifdef MENU_FILENAME
        CreateDirectory "$SMPROGRAMS\${MENU_FILENAME}"
      !endif
      CreateShortCut "$newStartMenuLink" "$appExe" "" "$appExe" 0 "" "" "${APP_DESCRIPTION}"
      ClearErrors
      WinShell::SetLnkAUMI "$newStartMenuLink" "${APP_ID}"
    ${endIf}
    System::Call 'Shell32::SHChangeNotify(i 0x8000000, i 0, i 0, i 0)'
  ${endIf}
!macroend
