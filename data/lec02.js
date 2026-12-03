/* Lecture 02 – Introduction to Windows */
(function () {
  const { Q, TAB, BTN, S } = Qh;
  const TASKBAR = '[0.0,0.955,1,0.045]', STARTBTN = '[0.355,0.955,0.04,0.045]', TSEARCH = '[0.39,0.955,0.12,0.045]', TAPPS = '[0.5,0.955,0.17,0.045]', TRAY = '[0.87,0.955,0.13,0.045]', CLOCK = '[0.93,0.955,0.07,0.045]';
  const SEARCH = '[0.30,0.165,0.40,0.055]', PINNED = '[0.30,0.245,0.40,0.20]', RECENT = '[0.30,0.49,0.40,0.17]', ALL = '[0.30,0.68,0.40,0.24]', POWER = '[0.66,0.90,0.05,0.07]';
  const NAV = '[0.56,0.12,0.10,0.45]', QUICK = '[0.66,0.14,0.30,0.30]', ADDR = '[0.62,0.07,0.33,0.04]', CMD = '[0.58,0.09,0.37,0.04]';
  const T = (t) => `word.Home > ~${TASKBAR} > =${t}`;
  const q = [
    S('n01', 'What is Windows?', 'A popular operating system used by millions of people worldwide', [
      ['A word-processing program', 'That is Word.'],
      ['A spreadsheet program', 'That is Excel.'],
      ['An email service', 'That is Outlook or webmail.'],
      ['A type of computer hardware', 'Windows is software, not hardware.']],
      'Windows is a popular operating system that gives you a graphical interface to use your computer.', '@win_start > =Windows is the operating system that runs your computer.'),
    S('n02', 'What does a graphical user interface (GUI) allow?', 'Interacting with the computer using windows, icons and menus', [
      ['Typing only text commands', 'That is a command-line interface.'],
      ['Speaking to a robot', 'Not what a GUI means.'],
      ['Repairing hardware', 'Not what a GUI means.'],
      ['Connecting to Wi-Fi only', 'Not what a GUI means.']],
      'Windows provides a graphical user interface (GUI) for interacting with your computer.', '@win_start > =Icons, menus and windows make up the GUI.'),
    S('n03', 'Which are the key components of Windows in the lecture?', 'Desktop, Start Menu and Taskbar', [
      ['Ribbon, slide and cell', 'Those are Office terms.'],
      ['Header, footer and page', 'Those are Word terms.'],
      ['To, CC and BCC', 'Those are email terms.'],
      ['Chart, pivot and macro', 'Those are Excel terms.']],
      'Key components: the Desktop, the Start Menu and the Taskbar.', '@win_start > =The Start menu opens from the taskbar on the desktop.'),
    S('n04', 'What is the Desktop?', 'The main workspace where you interact with applications', [
      ['The list of all installed programs', 'That is the All apps list in Start.'],
      ['The bar at the bottom of the screen', 'That is the taskbar.'],
      ['A temporary storage for deleted files', 'That is the Recycle Bin.'],
      ['A tool that manages files and folders', 'That is File Explorer.']],
      'The Desktop is the main workspace; it holds icons, the Recycle Bin and the taskbar.', 'word.Home > =The desktop is the main workspace behind your open windows.'),
    S('n05', 'What are desktop icons?', 'Shortcuts to files, folders and applications', [
      ['Settings for the screen', 'Those are in Control Panel/Settings.'],
      ['Temporary storage for deleted files', 'That is the Recycle Bin.'],
      ['Programs that run in the background only', 'Not what icons are.'],
      ['The Start button', 'The Start button is on the taskbar.']],
      'Icons are shortcuts to files, folders and applications.', 'word.Home > =Double-click an icon to open its file, folder or application.'),
    S('n06', 'What is the Recycle Bin?', 'A temporary storage area for deleted files', [
      ['A tool for creating folders', 'That is File Explorer.'],
      ['A place where programs are installed', 'Not the Recycle Bin.'],
      ['The list of recent apps', 'That is in Start.'],
      ['The antivirus program', 'Not the Recycle Bin.']],
      'The Recycle Bin is a temporary storage area for deleted files.', 'word.Home > =Deleted files wait here until the bin is emptied.'),
    S('n07', 'Where is the taskbar located by default?', 'At the bottom of the screen', [
      ['At the top of the screen', 'It is at the bottom.'],
      ['On the left side only', 'It is at the bottom.'],
      ['Inside File Explorer', 'It is part of the desktop.'],
      ['Inside the Start menu', 'The Start menu opens from the taskbar.']],
      'The taskbar is located at the bottom of the screen.', T('The taskbar runs along the bottom of the screen.')),
    S('n08', 'What does the taskbar show?', 'Running applications and quick access to common tools', [
      ['Only the date', 'It shows more than the date.'],
      ['Only deleted files', 'That is the Recycle Bin.'],
      ['Only the wallpaper', 'Not the taskbar.'],
      ['Only folders', 'That is File Explorer.']],
      'The taskbar shows running applications and provides quick access to common tools such as the clock and search.', 'word.Home > ' + TAPPS + ' > =Icons of open and pinned programs.'),
    S('n09', 'Which tool on the taskbar lets you find programs, files or settings quickly?', 'The search box', [
      ['The clock', 'The clock shows time and date.'],
      ['The Recycle Bin', 'Not on the taskbar.'],
      ['The Start button only', 'The search box is the finder.'],
      ['The speaker icon', 'It controls the volume.']],
      'Search lets you quickly find programs, files or settings.', 'word.Home > ' + TSEARCH + ' > =Type here to search.'),
    S('n10', 'What can you do with the taskbar apps?', 'Switch between open applications', [
      ['Delete files', 'That is done in File Explorer.'],
      ['Change the keyboard layout', 'Not the purpose.'],
      ['Create folders', 'That is File Explorer.'],
      ['Install Windows', 'Not the purpose.']],
      'The taskbar allows switching between open applications.', 'word.Home > ' + TAPPS + ' > =Click an icon to switch to that program.'),
    S('n11', 'What does the clock area of the taskbar show?', 'The time and date', [
      ['The list of installed programs', 'That is in Start › All apps.'],
      ['The battery of the keyboard', 'Not the clock.'],
      ['The file size', 'Not the clock.'],
      ['The antivirus status only', 'Not the clock.']],
      'The clock is a common tool on the taskbar.', 'word.Home > ' + CLOCK + ' > =Time and date at the right end of the taskbar.'),
    S('n12', 'What is the Start Menu?', 'The primary way to access programs, settings and files', [
      ['A list of deleted files', 'That is the Recycle Bin.'],
      ['The workspace behind your windows', 'That is the desktop.'],
      ['A tool to rename files', 'That is File Explorer.'],
      ['A tool to print documents', 'Not the Start menu.']],
      'The Start Menu is the primary way to access programs, settings and files.', '@win_start > =Search, Pinned apps, Recent files and All apps.'),
    S('n13', 'Which part of the Start Menu lets you quickly find programs, files or settings?', 'Search bar', [
      ['Power options', 'Power options shut down or restart.'],
      ['All apps', 'All apps lists installed programs.'],
      ['Recent', 'Recent shows recently used items.'],
      ['Pinned', 'Pinned apps are favourites.']],
      'The search bar quickly finds programs, files or settings.', '@win_start > ' + SEARCH + ' > =Type to search apps, settings and documents.'),
    S('n14', 'Where do you find your frequently used applications in the Start Menu?', 'In the most-used / pinned apps area', [
      ['Only in the power options', 'Power options do not list apps.'],
      ['Only in File Explorer', 'File Explorer manages files.'],
      ['Only in Control Panel', 'Control Panel has settings.'],
      ['Only on the taskbar clock', 'The clock only shows time.']],
      'The Start menu shows your most used (and pinned) apps for quick access.', '@win_start > ' + PINNED + ' > =Pinned apps at the top.'),
    S('n15', 'What does “All apps” show?', 'A list of all installed applications', [
      ['Only the apps that are open', 'That is the taskbar.'],
      ['Only deleted apps', 'Not what it shows.'],
      ['Only Microsoft apps', 'It lists all installed apps.'],
      ['Only recent files', 'That is Recent.']],
      'All apps lists every installed application.', '@win_start > ' + ALL + ' > =All installed applications.'),
    S('n16', 'What can you do with Power options?', 'Restart, shut down or sleep', [
      ['Create folders', 'That is File Explorer.'],
      ['Change the wallpaper', 'That is Personalization.'],
      ['Find files', 'That is search.'],
      ['Delete user accounts', 'That is in account settings.']],
      'Power options: restart, shut down or sleep.', '@win_start > ' + POWER + ' > =The power button: Sleep, Shut down, Restart.'),
    S('n17', 'What is File Explorer used for?', 'Managing files and folders on your computer', [
      ['Writing documents', 'That is Word.'],
      ['Browsing the web', 'That is a web browser.'],
      ['Changing the screen resolution', 'That is in settings.'],
      ['Sending emails', 'That is an email app.']],
      'File Explorer is the tool used to manage files and folders on your computer.', '@win_explorer > =File Explorer shows folders and files.'),
    S('n18', 'Which of these is a function of File Explorer?', 'Navigating through folders and files, creating, renaming, moving and deleting files', [
      ['Checking grammar', 'That is Word.'],
      ['Creating slideshows', 'That is PowerPoint.'],
      ['Calculating formulas', 'That is Excel.'],
      ['Writing emails', 'That is an email program.']],
      'Functions: navigate through folders and files; create, rename, move and delete files; organize files into folders.', '@win_explorer > ' + NAV + ' > ' + QUICK + ' > =Navigate with the left pane and open folders.'),
    S('n19', 'How do you create a new folder?', 'Right-click in the desired folder, choose New, then Folder', [
      ['Double-click the Recycle Bin', 'That opens the Recycle Bin.'],
      ['Press the power button', 'That shuts down the computer.'],
      ['Open Task Manager', 'Not how folders are created.'],
      ['Click the clock', 'The clock shows the date.']],
      'Right-click in the folder, select “New”, then “Folder” (or “Text Document”).', '@win_explorer > ' + CMD + ' > =Use New › Folder in the command bar or right-click menu.'),
    S('n20', 'How do you rename a file or folder?', 'Right-click on it and choose Rename', [
      ['Double-click it', 'That opens it.'],
      ['Drag it to the Recycle Bin', 'That deletes it.'],
      ['Press the Start button', 'That opens the Start menu.'],
      ['Shut down the computer', 'Not related.']],
      'Right-click on the file or folder to rename it.', '@win_explorer > ' + QUICK + ' > =Right-click a folder › Rename, then type the new name.'),
    S('n21', 'How do you move a file to a different folder?', 'Drag and drop it into the other folder', [
      ['Right-click it and choose Print', 'That prints it.'],
      ['Click the clock', 'Not related.'],
      ['Restart the computer', 'Not related.'],
      ['Open Control Panel', 'Not related.']],
      'Drag and drop files to a different folder to move them.', '@win_explorer > ' + QUICK + ' > =Drag the file onto the destination folder.'),
    S('n22', 'How do you delete a file?', 'Right-click on it and select Delete', [
      ['Double-click it', 'That opens it.'],
      ['Press Start', 'That opens the Start menu.'],
      ['Drag it to the clock', 'Not a way to delete.'],
      ['Rename it', 'That only changes its name.']],
      'To delete a file, right-click on it and select “Delete”.', '@win_explorer > ' + QUICK + ' > =Right-click › Delete sends the file to the Recycle Bin.'),
    S('n23', 'Why create folders?', 'To keep your files organized and easy to find', [
      ['To make the computer faster', 'Folders organise; they do not speed up the PC.'],
      ['To increase the screen size', 'Not related.'],
      ['To remove viruses', 'Not related.'],
      ['To save electricity', 'Not related.']],
      'Creating folders helps keep your files organized and easy to find.', '@win_explorer > ' + NAV + ' > =Folders such as Documents, Pictures, Downloads.'),
    S('n24', 'Which is a best practice for folders?', 'Use descriptive folder names and create subfolders for related files', [
      ['Name every folder “New folder”', 'Use descriptive names.'],
      ['Put all files on the desktop', 'Use folders to organise.'],
      ['Never use subfolders', 'Subfolders help.'],
      ['Use the same name for all files', 'Use descriptive names.']],
      'Best practices: use descriptive folder names and create subfolders for related files.', '@win_explorer > ' + NAV + ' > =Clear names make files easy to find.'),
    S('n25', 'What is the Control Panel?', 'A central location for configuring Windows settings', [
      ['A tool for managing files', 'That is File Explorer.'],
      ['A place to store deleted files', 'That is the Recycle Bin.'],
      ['A list of installed apps only', 'It configures settings.'],
      ['The bottom bar of the screen', 'That is the taskbar.']],
      'Control Panel is a central location for configuring Windows settings.', '@win_start > ' + SEARCH + ' > =Search “Control Panel” to open it.'),
    S('n26', 'Which Control Panel category manages hardware, software and security settings?', 'System and Security', [
      ['Network and Internet', 'That configures connections.'],
      ['Hardware and Sound', 'That manages devices and sound.'],
      ['Appearance and Personalization', 'That customises the look.'],
      ['Clock and Region', 'Not the one described.']],
      'System and Security manages hardware, software and security settings.', '@win_start > ' + SEARCH + ' > =Categories: System and Security, Network and Internet, Hardware and Sound, Appearance and Personalization.'),
    S('n27', 'Which category configures network connections and internet settings?', 'Network and Internet', [
      ['System and Security', 'That manages hardware, software and security.'],
      ['Hardware and Sound', 'That manages devices and sound.'],
      ['Appearance and Personalization', 'That customises the look.'],
      ['User Accounts', 'That manages accounts.']],
      'Network and Internet: configure network connections and internet settings.', '@win_start > ' + SEARCH + ' > =Wi-Fi and internet are under Network and Internet.'),
    S('n28', 'Which category customises the look and feel of Windows?', 'Appearance and Personalization', [
      ['System and Security', 'Not this one.'],
      ['Network and Internet', 'Not this one.'],
      ['Hardware and Sound', 'Not this one.'],
      ['Programs', 'Not this one.']],
      'Appearance and Personalization: customise the look and feel of Windows.', '@win_start > ' + SEARCH + ' > =Wallpaper, colours and themes are here.'),
    S('n29', 'Which is an option for personalising your desktop?', 'Change the wallpaper and customise colours and themes', [
      ['Format the hard drive', 'Not personalising.'],
      ['Delete the Recycle Bin', 'Not personalising.'],
      ['Uninstall Windows', 'Not personalising.'],
      ['Disable the keyboard', 'Not personalising.']],
      'Options: change wallpaper, adjust screen resolution, customise colours and themes, add widgets.', 'word.Home > =Right-click the desktop › Personalize.'),
    S('n30', 'Why create separate user accounts?', 'So different users have their own settings on the same computer', [
      ['To make the computer faster', 'Not the reason.'],
      ['To increase memory', 'Not the reason.'],
      ['To remove the taskbar', 'Not the reason.'],
      ['To stop using the Start menu', 'Not the reason.']],
      'Create separate accounts for different users on the computer, change account settings and manage administrator privileges.', '@win_start > ' + SEARCH + ' > =Settings › Accounts.'),
    S('n31', 'Which is NOT a common Windows problem in the lecture?', 'A broken keyboard key', [
      ['Slow performance', 'It is listed.'],
      ['Application crashes', 'It is listed.'],
      ['Internet connection issues', 'It is listed.'],
      ['—', 'Not listed.']],
      'Common problems: slow performance, application crashes and internet connection issues.', 'word.Home > =Slow performance, crashes and connection issues are the common problems.'),
    S('n32', 'Which is a troubleshooting tip?', 'Restart your computer, check for updates, run antivirus scans, clear browser cache and cookies', [
      ['Throw the computer away', 'Not a tip.'],
      ['Never install updates', 'Check for updates.'],
      ['Disable the antivirus', 'Run antivirus scans.'],
      ['Open more programs', 'That may make it slower.']],
      'Tips: restart your computer, check for updates, run antivirus scans, clear browser cache and cookies.', '@win_start > ' + POWER + ' > =Restart is the first thing to try.')
  ];
  q[30].opts[4] = { t: 'Network not working', ok: false, demo: ['=Internet connection issues are listed.'], res: 'Internet connection issues are listed in the lecture.' };
  window.LECS['02'] = { id: '02', title: 'Windows', first: 'win_start', questions: q };
})();
