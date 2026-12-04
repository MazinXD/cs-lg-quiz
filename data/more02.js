/* Lecture 02 – extra questions so that every slide of "Introduction to Windows" is covered */
(function () {
  const S = (lv, ...a) => { const q = Qh.S(...a); q.d = lv; return q; };
  const L = window.LECS['02'];
  L.questions.push(
    S(1, 'n33', 'Which five topics are listed in the content of the Windows lecture?', 'Desktop, Start Menu, Taskbar, File Explorer and Control Panel', [
      ['Desktop, Ribbon, Taskbar, Word and Excel', 'The Ribbon, Word and Excel belong to Office, not to the Windows content list.'],
      ['Start Menu, Email, Slides, File Explorer and Control Panel', 'Email and Slides are other lectures.'],
      ['Taskbar, Clipboard, Charts, Control Panel and Desktop', 'Clipboard and Charts are Office features.'],
      ['Desktop, Header, Footer, Taskbar and Start Menu', 'Header and Footer are Word features.']],
      'The lecture covers the Desktop, the Start Menu, the Taskbar, File Explorer and the Control Panel.'),
    S(1, 'n34', 'Which part of Windows is the main workspace where you interact with applications?', 'The Desktop', [
      ['The Taskbar', 'The taskbar is the bar at the bottom of the screen.'],
      ['The Start Menu', 'The Start Menu is the way to open programs, settings and files.'],
      ['File Explorer', 'File Explorer manages files and folders.'],
      ['The Control Panel', 'The Control Panel is where you configure Windows settings.']],
      'The Desktop is the main workspace where you interact with applications.'),
    S(1, 'n35', 'Which part of Windows is the primary way to access programs, settings and files?', 'The Start Menu', [
      ['The Desktop', 'The Desktop is the main workspace.'],
      ['The Taskbar', 'The taskbar shows running applications and quick tools.'],
      ['The Recycle Bin', 'The Recycle Bin stores deleted files temporarily.'],
      ['The Control Panel', 'The Control Panel configures settings only.']],
      'The Start Menu is the primary way to access programs, settings and files.'),
    S(1, 'n36', 'Which part of Windows sits at the bottom of the screen and shows the running applications?', 'The Taskbar', [
      ['The Desktop', 'The Desktop is the whole workspace behind your windows.'],
      ['The Recycle Bin', 'The Recycle Bin holds deleted files.'],
      ['The Control Panel', 'The Control Panel is a settings window.'],
      ['The Start Menu', 'The Start Menu opens from the taskbar; it is not the bar itself.']],
      'The Taskbar is located at the bottom of the screen and shows running applications.'),
    S(2, 'n37', 'Which three elements of the Desktop are listed in the lecture?', 'Icons, Recycle Bin and Taskbar', [
      ['Icons, Control Panel and Ribbon', 'The Control Panel and the Ribbon are not Desktop elements in the lecture.'],
      ['Recycle Bin, Slides and Taskbar', 'Slides belong to PowerPoint.'],
      ['Icons, Search bar and Power options', 'The Search bar and Power options belong to the Start Menu.'],
      ['Folders, Email and Start Menu', 'Email is a different lecture.']],
      'Desktop elements: Icons (shortcuts), the Recycle Bin and the Taskbar.'),
    S(2, 'n38', 'What happens when you double-click a desktop icon?', 'It opens the file, folder or application that the shortcut points to', [
      ['It deletes the file', 'Deleting is done with right-click › Delete.'],
      ['It restarts the computer', 'Restarting is under Power options.'],
      ['It opens the Control Panel', 'Only the Control Panel icon would do that.'],
      ['It changes the wallpaper', 'Wallpaper is changed in personalization settings.']],
      'Icons are shortcuts: double-clicking opens the file, folder or application.'),
    S(2, 'n39', 'You deleted a file. Where does Windows keep it temporarily until you empty it?', 'In the Recycle Bin', [
      ['In the Control Panel', 'The Control Panel only holds settings.'],
      ['In the Taskbar', 'The taskbar shows running apps.'],
      ['In “All apps”', 'All apps lists installed programs.'],
      ['In Power options', 'Power options restart, shut down or sleep the computer.']],
      'The Recycle Bin is a temporary storage area for deleted files.'),
    S(3, 'n40', 'Which of these is NOT part of the Start Menu in the lecture?', 'Recycle Bin', [
      ['Search bar', 'The Search bar is part of the Start Menu.'],
      ['Most used apps', 'Most used apps is part of the Start Menu.'],
      ['All apps', 'All apps is part of the Start Menu.'],
      ['Power options', 'Power options is part of the Start Menu.']],
      'The Start Menu has a Search bar, Most used apps, All apps and Power options. The Recycle Bin is on the Desktop.'),
    S(2, 'n41', 'Which description of the taskbar matches the lecture?', 'It shows running applications, gives quick access to common tools and lets you switch between open applications', [
      ['It stores deleted files, shows the Recycle Bin and changes the wallpaper', 'That mixes the Recycle Bin and personalization.'],
      ['It creates folders, renames files and moves files', 'Those are File Explorer functions.'],
      ['It configures hardware, network and security', 'That is the Control Panel.'],
      ['It restarts the computer, installs apps and scans for viruses', 'Not the job of the taskbar.']],
      'The taskbar shows running applications, gives quick access to tools such as the clock and search, and switches between open applications.'),
    S(2, 'n42', 'Which of these is a common tool you reach quickly from the taskbar?', 'The clock and the search box', [
      ['Printer ink levels', 'Not a taskbar tool in the lecture.'],
      ['Word formatting tools', 'Those are in the Word ribbon.'],
      ['The contents of the Recycle Bin', 'The Recycle Bin is on the desktop.'],
      ['The list of folders on the disk', 'That is File Explorer.']],
      'The taskbar gives quick access to common tools such as the clock and search.'),
    S(3, 'n43', 'Which statement about File Explorer is FALSE?', 'It configures network connections and internet settings', [
      ['It helps you navigate through folders and files', 'True: navigating is a File Explorer function.'],
      ['It lets you rename files', 'True: renaming is a File Explorer function.'],
      ['It lets you move and delete files', 'True: moving and deleting are File Explorer functions.'],
      ['It lets you organize files into folders', 'True: organizing is a File Explorer function.']],
      'Network and internet settings are configured in the Control Panel, not in File Explorer.'),
    S(2, 'n44', 'In the steps for creating a folder, what do you do after right-clicking inside the desired folder?', 'Select “New” and choose “Folder” (or “Text Document”)', [
      ['Select “Properties” and choose “Folder”', 'Properties shows details about an item; it does not create one.'],
      ['Select “Rename” and choose “Text Document”', 'Rename changes the name of an existing item.'],
      ['Select “Delete” and choose “New”', 'Delete removes an item.'],
      ['Select “Open” and choose “Paste”', 'Not the steps in the lecture.']],
      'Right-click in the folder, select New, then choose Folder or Text Document.'),
    S(2, 'n45', 'Which two items can you choose from the “New” menu in the lecture?', 'Folder and Text Document', [
      ['Control Panel and Taskbar', 'Those are not created from the New menu.'],
      ['Recycle Bin and Desktop', 'Those already exist in Windows.'],
      ['Ribbon and Style', 'Those are Word features.'],
      ['Slide and Cell', 'Those are PowerPoint and Excel items.']],
      'The lecture lists “Folder” and “Text Document” in the New menu.'),
    S(2, 'n46', 'What is the first step to rename a file or folder?', 'Right-click on the file or folder', [
      ['Drag and drop it onto the desktop', 'Dragging moves an item.'],
      ['Open the Control Panel', 'The Control Panel is not used for renaming.'],
      ['Press Power options', 'Power options turn the computer off or restart it.'],
      ['Delete it first', 'Deleting removes the item.']],
      'Right-click on the file or folder, then choose Rename.'),
    S(1, 'n47', 'What is a good way to name a folder?', 'Use a descriptive name', [
      ['Use a single letter', 'A single letter tells you nothing about the content.'],
      ['Leave the default name “New folder” for all of them', 'Several identical names are confusing.'],
      ['Use random numbers only', 'Random numbers are hard to remember.'],
      ['Use the same name for every folder', 'Windows would not even allow that in one place.']],
      'Best practice: use descriptive folder names.'),
    S(3, 'n48', 'A student keeps notes for anatomy, physiology and biochemistry. What does the lecture’s best practice suggest?', 'Create a descriptively named folder for each subject, with subfolders for related files', [
      ['Keep everything loose on the desktop', 'That makes files hard to find.'],
      ['Name every file “New document”', 'Descriptive names are recommended.'],
      ['Move all the notes into the Recycle Bin', 'The Recycle Bin is for deleted files.'],
      ['Put all notes in one folder with no names', 'Folders should be organised and named.']],
      'Use descriptive folder names and create subfolders for related files.'),
    S(1, 'n49', 'Which Control Panel category manages devices and sound settings?', 'Hardware and Sound', [
      ['Network and Internet', 'That category configures network connections and internet settings.'],
      ['Appearance and Personalization', 'That category customises the look of Windows.'],
      ['System and Security', 'That category manages hardware, software and security settings.'],
      ['User Accounts', 'Accounts are managed separately.']],
      'Hardware and Sound: manage devices and sound settings.'),
    S(2, 'n50', 'Which list shows the four Control Panel categories from the lecture?', 'System and Security, Network and Internet, Hardware and Sound, Appearance and Personalization', [
      ['System and Security, Network and Internet, Hardware and Sound, Desktop and Icons', '“Desktop and Icons” is not a Control Panel category in the lecture.'],
      ['System and Security, Email and Calendar, Hardware and Sound, Appearance and Personalization', 'Email and Calendar is not a category.'],
      ['Files and Folders, Network and Internet, Hardware and Sound, Appearance and Personalization', 'Files and Folders is File Explorer, not a category.'],
      ['System and Security, Network and Internet, Slides and Charts, Appearance and Personalization', 'Slides and Charts are Office features.']],
      'The four categories: System and Security, Network and Internet, Hardware and Sound, Appearance and Personalization.'),
    S(2, 'n51', 'You want to change the wallpaper and colours. Which Control Panel category do you open?', 'Appearance and Personalization', [
      ['System and Security', 'That is for hardware, software and security settings.'],
      ['Network and Internet', 'That is for networks and the internet.'],
      ['Hardware and Sound', 'That is for devices and sound.'],
      ['Recycle Bin', 'The Recycle Bin is not a category.']],
      'Appearance and Personalization customises the look and feel of Windows.'),
    S(2, 'n52', 'You need to configure your network connection and internet settings. Which Control Panel category do you open?', 'Network and Internet', [
      ['Appearance and Personalization', 'That only changes how Windows looks.'],
      ['Hardware and Sound', 'That manages devices and sound.'],
      ['System and Security', 'That manages hardware, software and security.'],
      ['Desktop', 'The Desktop is not a Control Panel category.']],
      'Network and Internet: configure network connections and internet settings.'),
    S(3, 'n53', 'Which category would you open to manage security settings?', 'System and Security', [
      ['Appearance and Personalization', 'That is about looks.'],
      ['Hardware and Sound', 'That is about devices and sound.'],
      ['Network and Internet', 'That is about connections.'],
      ['Clock and Region', 'Not one of the four categories in the lecture.']],
      'System and Security manages hardware, software and security settings.'),
    S(3, 'n54', 'Which of these is NOT an option for personalizing your desktop in the lecture?', 'Reformat the hard drive', [
      ['Change the wallpaper', 'This is a personalization option.'],
      ['Adjust the screen resolution', 'This is a personalization option.'],
      ['Customize colors and themes', 'This is a personalization option.'],
      ['Add gadgets or widgets', 'This is a personalization option.']],
      'Personalization options: wallpaper, screen resolution, colours and themes, gadgets or widgets.'),
    S(2, 'n55', 'Adjusting the screen resolution belongs to…', 'Personalizing your desktop', [
      ['Troubleshooting internet problems', 'Troubleshooting is a different topic.'],
      ['Creating user accounts', 'Accounts are a separate topic.'],
      ['Organizing files with folders', 'Folders are managed in File Explorer.'],
      ['Writing a formal email', 'That is the email lecture.']],
      'Screen resolution is one of the options for personalizing your desktop.'),
    S(1, 'n56', 'Which personalization option puts small useful tools, such as a clock or a weather box, on the desktop?', 'Add gadgets or widgets', [
      ['Change the wallpaper', 'That changes the background picture.'],
      ['Adjust the screen resolution', 'That changes the sharpness and size of the display.'],
      ['Empty the Recycle Bin', 'That deletes files permanently.'],
      ['Restart the computer', 'That turns the computer off and on.']],
      'Adding gadgets or widgets is a desktop personalization option.'),
    S(2, 'n57', 'Which list shows the options for managing user accounts?', 'Create new user accounts, change account settings and manage administrator privileges', [
      ['Create folders, rename files and delete files', 'Those are File Explorer actions.'],
      ['Change the wallpaper, resolution and themes', 'Those are personalization options.'],
      ['Restart, shut down and sleep', 'Those are Power options.'],
      ['Search, pinned apps and all apps', 'Those are parts of the Start Menu.']],
      'User account options: create new accounts, change account settings, manage administrator privileges.'),
    S(3, 'n58', 'According to the lecture, who benefits from separate user accounts?', 'Different people who share the same computer', [
      ['Only the computer manufacturer', 'Accounts are for the people using the computer.'],
      ['Only the antivirus program', 'Antivirus does not need user accounts.'],
      ['Only the printer', 'A printer is hardware.'],
      ['Only the Recycle Bin', 'The Recycle Bin is not a user.']],
      'Create separate accounts for the different users of one computer.'),
    S(1, 'n59', 'Slow performance, application crashes and internet connection issues are examples of…', 'Common Windows problems', [
      ['Personalization options', 'Personalization changes the look of Windows.'],
      ['Control Panel categories', 'The categories are System and Security, Network and Internet, and so on.'],
      ['Folder best practices', 'Best practices are about naming and organizing.'],
      ['Start Menu parts', 'The Start Menu has search, most used apps, all apps and power options.']],
      'These are the common problems listed in the troubleshooting slide.'),
    S(2, 'n60', 'Which list shows the common Windows problems from the lecture?', 'Slow performance, application crashes and internet connection issues', [
      ['Broken screens, missing keyboards and dead batteries', 'Those are hardware faults, not the lecture list.'],
      ['Spelling mistakes, wrong fonts and missing images', 'Those are document problems.'],
      ['Unread emails, spam and long subjects', 'Those are email problems.'],
      ['Bad slides, no animations and wrong themes', 'Those are PowerPoint problems.']],
      'Common problems: slow performance, application crashes, internet connection issues.'),
    S(1, 'n61', 'Which is the simplest first troubleshooting tip?', 'Restart your computer', [
      ['Delete the Windows folder', 'That would damage Windows.'],
      ['Rename every file', 'That does not fix problems.'],
      ['Change the wallpaper', 'The wallpaper has nothing to do with performance.'],
      ['Create a new folder', 'That does not fix problems.']],
      'First tip: restart your computer.'),
    S(2, 'n62', 'Which troubleshooting tip helps protect the computer from harmful software?', 'Run antivirus scans', [
      ['Clear browser cache and cookies', 'That helps with browsing problems.'],
      ['Check for updates', 'Updates fix problems and add improvements.'],
      ['Restart your computer', 'A restart refreshes the system.'],
      ['Adjust the screen resolution', 'That changes the display only.']],
      'Running antivirus scans is one of the troubleshooting tips.'),
    S(3, 'n63', 'Which tip is meant for problems with web browsing?', 'Clear browser cache and cookies', [
      ['Run antivirus scans', 'That looks for harmful software.'],
      ['Restart your computer', 'A restart helps in general.'],
      ['Create separate user accounts', 'That is an account setting.'],
      ['Move files to a different folder', 'That organizes files.']],
      'Clearing the browser cache and cookies is a troubleshooting tip.'),
    S(3, 'n64', 'Which one is NOT a troubleshooting tip in the lecture?', 'Delete all your files', [
      ['Restart your computer', 'This is a listed tip.'],
      ['Check for updates', 'This is a listed tip.'],
      ['Run antivirus scans', 'This is a listed tip.'],
      ['Clear browser cache and cookies', 'This is a listed tip.']],
      'Tips: restart, check for updates, run antivirus scans, clear browser cache and cookies.'),
    S(2, 'n65', 'Which statement appears in the lecture summary?', 'File Explorer is used to manage files and folders', [
      ['Word is used to calculate formulas', 'Formulas are Excel work.'],
      ['The Recycle Bin configures settings', 'The Control Panel configures settings.'],
      ['The Control Panel creates folders', 'File Explorer creates folders.'],
      ['The taskbar installs updates', 'The taskbar does not install updates.']],
      'Summary: Windows is a popular operating system; the desktop, Start Menu and taskbar are essential; File Explorer manages files; Control Panel configures settings.'),
    S(1, 'n66', 'Which additional resources does the lecture recommend for Windows?', 'The Microsoft Support website and online tutorials and courses', [
      ['Only printed newspapers', 'Not in the lecture.'],
      ['Only the Recycle Bin', 'The Recycle Bin is not a resource.'],
      ['Only social media posts', 'Not in the lecture.'],
      ['Only the wallpaper settings', 'Not in the lecture.']],
      'Recommended: the Microsoft Support website, online tutorials and courses.'),
    S(4, 'n67', 'Your laptop is slow and a program keeps crashing. Which sequence follows the lecture’s tips?', 'Restart the computer, check for updates, then run an antivirus scan', [
      ['Delete Windows and buy a new laptop', 'Not a listed tip.'],
      ['Rename the folder and move the file', 'That organizes files; it does not fix performance.'],
      ['Change the wallpaper and the colours', 'That only changes the look.'],
      ['Create a new user account and put the laptop to sleep', 'Sleep does not fix crashes.']],
      'For slow performance and crashes: restart, check for updates, run antivirus scans.'),
    S(4, 'n68', 'Which pair of facts is matched correctly?', 'Recycle Bin: temporary storage for deleted files; Taskbar: bottom of the screen', [
      ['Desktop icons: temporary storage for deleted files; Recycle Bin: shortcuts', 'The two descriptions are swapped.'],
      ['Start Menu: shows running apps; Taskbar: lists all installed apps', 'The two descriptions are swapped.'],
      ['File Explorer: configures settings; Control Panel: manages files', 'The two descriptions are swapped.'],
      ['Control Panel: main way to access programs; Start Menu: configures Windows', 'The two descriptions are swapped.']],
      'The Recycle Bin stores deleted files temporarily, and the taskbar is at the bottom of the screen.'),
    S(4, 'n69', 'Which sentence explains the difference between the Start Menu and the Taskbar?', 'The Start Menu opens programs, settings and files; the Taskbar sits at the bottom and shows running apps and quick tools', [
      ['The Start Menu stores deleted files; the Taskbar creates folders', 'Neither does that.'],
      ['The Start Menu shows running apps; the Taskbar lists all installed apps', 'The two jobs are swapped.'],
      ['The Start Menu is the Recycle Bin; the Taskbar is the desktop', 'Those are different things.'],
      ['The Start Menu configures the network; the Taskbar changes the wallpaper', 'Those are Control Panel jobs.']],
      'The Start Menu is the primary way to open things; the Taskbar shows what is running and gives quick tools.')
  );
})();
